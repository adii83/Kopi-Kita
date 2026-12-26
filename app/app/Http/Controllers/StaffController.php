<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class StaffController extends Controller
{
    private function allow(...$roles)
    {
        $u = Auth::user();
        abort_unless($u && $u->active && in_array($u->role, ['admin', ...$roles], true), 403, 'Hak akses tidak sesuai.');

        return $u;
    }

    private function logEvent($event)
    {
        DB::table('activities')->insert(['user_id' => Auth::id(), 'event' => $event, 'at' => now()]);
    }

    public function login(Request $r)
    {
        $v = $r->validate(['email' => 'required|email', 'password' => 'required|string|max:150']);
        abort_unless(Auth::attempt($v + ['active' => true]), 422, 'Periksa kembali email dan kata sandi.');
        if (! in_array(Auth::user()->role, ['admin', 'kasir', 'barista'], true)) {
            Auth::logout();
            abort(422, 'Periksa kembali email dan kata sandi.');
        }
        $r->session()->regenerate();

        return ['ok' => true];
    }

    public function logout(Request $r)
    {
        Auth::logout();
        $r->session()->invalidate();
        $r->session()->regenerateToken();

        return ['ok' => true];
    }

    private function currentShift()
    {
        return DB::table('shifts')->where('user_id', Auth::id())->whereNull('closed')->first();
    }

    public function panel(Request $r)
    {
        $u = $this->allow('kasir', 'barista');
        $r->validate(['date' => 'nullable|date_format:Y-m-d']);
        $date = $r->input('date') ?: today()->toDateString();
        $orders = DB::table('orders')->orderByDesc('id');
        if ($u->role === 'barista') {
            $orders->whereIn('status', ['paid', 'making', 'ready']);
        } else {
            $orders->where(fn ($q) => $q->whereNotIn('status', ['done', 'cancelled'])->orWhereDate('paid_at', $date)->orWhereDate('created_at', $date));
        }
        $result = ['user' => $u->only('id', 'name', 'role'), 'orders' => $orders->get()->map(function ($o) use ($u) {
            if ($u->role === 'barista') {
                unset($o->received,$o->total,$o->method);
            }

            return CafeController::present($o);
        }), 'date' => $date, 'shift' => $this->currentShift()];
        if ($u->role !== 'barista') {
            $result += CafeController::catalog();
        }
        if ($u->role === 'admin') {
            $result['staff'] = DB::table('users')->select('id', 'name', 'email', 'role', 'active')->whereNotNull('role')->orderBy('id')->get();
            $result['logs'] = DB::table('activities')->join('users', 'users.id', '=', 'activities.user_id')->select('name', 'event', 'at')->orderByDesc('activities.id')->limit(80)->get();
            $end = Carbon::parse($date);
            $start = $end->copy()->subDays(6);
            $totals = DB::table('orders')->whereBetween('paid_at', [$start, $end->copy()->endOfDay()])
                ->selectRaw('DATE(paid_at) as day, SUM(total) as amount')->groupByRaw('DATE(paid_at)')->pluck('amount', 'day');
            $result['week'] = collect(range(0, 6))->map(function ($offset) use ($start, $totals) {
                $day = $start->copy()->addDays($offset)->toDateString();

                return ['day' => $day, 'amount' => (int) ($totals[$day] ?? 0)];
            });
            $result['monthly'] = DB::table('orders')->whereBetween('paid_at', [$dateFirst = substr($date, 0, 7).'-01', Carbon::parse($dateFirst)->endOfMonth()])->sum('total');
        }
        $result['services'] = array_filter(config('kedai.services'), fn ($url, $name) => is_string($url) && str_starts_with($url, 'https://') && filter_var($url, FILTER_VALIDATE_URL) && ($u->role === 'admin' || in_array($name, ['Nextcloud', 'Status layanan'])), ARRAY_FILTER_USE_BOTH);

        return $result;
    }

    public function shift(Request $r)
    {
        $u = $this->allow('kasir');
        $r->validate(['open' => 'required|boolean']);
        DB::transaction(function () use ($r, $u) {
            DB::table('users')->where('id', $u->id)->lockForUpdate()->first();
            $s = $this->currentShift();
            if ($r->boolean('open') && ! $s) {
                DB::table('shifts')->insert(['user_id' => $u->id, 'opened' => now()]);
                $this->logEvent('Buka shift');
            } elseif (! $r->boolean('open') && $s) {
                DB::table('shifts')->where('id', $s->id)->update(['closed' => now()]);
                $this->logEvent('Tutup shift');
            }
        });

        return ['ok' => true];
    }

    public function process(Request $r, int $id)
    {
        $v = $r->validate(['status' => 'required|in:paid,making,ready,done,cancelled', 'received' => 'nullable|integer|min:0|max:99999999999']);
        $to = $v['status'];
        $this->allow(in_array($to, ['paid', 'cancelled']) ? 'kasir' : 'barista', $to === 'done' ? 'kasir' : 'admin');

        return DB::transaction(function () use ($id, $to, $v) {
            $o = DB::table('orders')->where('id', $id)->lockForUpdate()->first();
            abort_unless($o, 404);
            $previous = ['paid' => 'pending', 'cancelled' => 'pending', 'making' => 'paid', 'ready' => 'making', 'done' => 'ready'];
            abort_unless($previous[$to] === $o->status, 409, 'Status telah berubah. Periksa antrean.');
            $changes = ['updated_at' => now(), 'status' => $to];
            if ($to === 'paid') {
                $shift = DB::table('shifts')->where('user_id', Auth::id())->whereNull('closed')->lockForUpdate()->first();
                abort_unless($shift, 422, 'Buka shift sebelum menerima pembayaran.');
                $cash = $o->method === 'qris' ? $o->total : ($v['received'] ?? 0);
                abort_if($cash < $o->total, 422, 'Uang yang diterima kurang.');
                $changes += ['shift_id' => $shift->id, 'paid_at' => now(), 'received' => $cash];
            }
            DB::table('orders')->where('id', $id)->update($changes);
            $this->logEvent("Pesanan #$id · $to");

            return ['ok' => true];
        });
    }

    public function save(Request $r, string $section)
    {
        $u = $this->allow();
        $r->validate(['id' => 'sometimes|integer|min:1']);
        $id = $r->integer('id');
        if ($id && in_array($section, ['menu', 'akun'], true)) {
            $table = $section === 'menu' ? 'products' : 'users';
            abort_unless(DB::table($table)->where('id', $id)->exists(), 404);
        }
        if ($section === 'menu') {
            $data = $r->validate(['name' => 'required|string|max:60', 'category' => 'required|in:Kopi,Nonkopi,Roti', 'description' => 'required|string|max:180', 'price' => 'required|integer|between:1000,1000000', 'photo' => 'required|integer|between:0,11', 'available' => 'required|boolean', 'archived' => 'sometimes|boolean']);
            if ($id) {
                DB::table('products')->where('id', $id)->update($data);
            } else {
                DB::table('products')->insert($data);
            }
        } elseif ($section === 'kedai') {
            $data = $r->validate(['tables' => 'required|integer|between:1,100', 'discount' => 'required|integer|between:0,90', 'hours' => 'nullable|string|max:100', 'address' => 'nullable|string|max:180', 'contact' => 'nullable|string|max:90']);
            DB::table('cafe_settings')->where('id', 1)->update($data);
        } elseif ($section === 'akun') {
            $data = $r->validate(['name' => 'required|string|max:60', 'email' => ['required', 'email', 'max:100', Rule::unique('users')->ignore($id)], 'role' => 'required|in:barista,kasir,admin', 'active' => 'required|boolean', 'password' => [$id ? 'nullable' : 'required', 'string', 'min:12', 'max:72']]);
            abort_if($id === $u->id && (! $data['active'] || $data['role'] !== 'admin'), 422, 'Akun admin sendiri harus tetap aktif.');
            if (! empty($data['password'])) {
                $data['password'] = Hash::make($data['password']);
            } else {
                unset($data['password']);
            }
            if ($id) {
                DB::table('users')->where('id', $id)->update($data);
            } else {
                DB::table('users')->insert($data);
            }
        } else {
            abort(404);
        }
        $this->logEvent("Simpan $section · ".($id ?: 'baru'));

        return ['ok' => true];
    }
}
