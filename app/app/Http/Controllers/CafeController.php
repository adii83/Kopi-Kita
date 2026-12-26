<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CafeController extends Controller
{
    public static function catalog()
    {
        return ['products' => DB::table('products')->where('archived', false)->orderBy('id')->get(), 'shop' => DB::table('cafe_settings')->first()];
    }

    public function home(Request $r, int $seat = 0)
    {
        $catalog = self::catalog();
        abort_if($r->route('seat') !== null && ($seat < 1 || $seat > $catalog['shop']->tables), 404);

        return Inertia::render('Kedai', $catalog + ['reviews' => $this->reviews(), 'seat' => $seat, 'hasOrders' => $r->session()->has('visitor')]);
    }

    private function reviews(): array
    {
        $rows = DB::table('orders')->where('status', 'done')->whereNotNull('rating')
            ->selectRaw('highlight, count(*) as votes, sum(rating) as points')
            ->groupBy('highlight')->orderByDesc('votes')->get();

        return ['count' => $rows->sum('votes'), 'points' => $rows->sum('points'),
            'highlights' => $rows->whereNotNull('highlight')->pluck('votes', 'highlight')];
    }

    public function review(Request $r, int $id)
    {
        $visitor = $r->session()->get('visitor');
        abort_unless($visitor, 403);
        $data = $r->validate([
            'rating' => 'required|integer|between:1,5',
            'highlight' => 'nullable|string|in:Rasa,Sajian,Pelayanan,Suasana',
        ]);
        $updated = DB::table('orders')->where('id', $id)->where('owner', $visitor)
            ->where('status', 'done')->whereNull('rating')->update($data);
        abort_unless($updated, 409, 'Pesanan belum selesai atau sudah dinilai.');

        return $this->reviews();
    }

    public static function present($order)
    {
        $order->items = json_decode($order->items);
        unset($order->owner,$order->request_id);

        return $order;
    }

    public function mine(Request $r)
    {
        if (! $r->session()->has('visitor')) {
            return [];
        }

        return DB::table('orders')->where('owner', $r->session()->get('visitor'))->latest('id')->limit(10)->get()->map(self::present(...));
    }

    public function place(Request $r)
    {
        $v = $r->validate(['request_id' => 'required|uuid', 'customer' => 'required|string|max:50', 'seat' => 'required|integer|min:0', 'note' => 'nullable|string|max:220', 'method' => 'required|in:tunai,qris', 'total' => 'required|integer|min:1', 'items' => 'required|array|min:1|max:40', 'items.*.id' => 'required|integer', 'items.*.qty' => 'required|integer|between:1,99', 'items.*.size' => 'required|in:Reguler,Besar', 'items.*.sugar' => 'required|in:Normal,Sedikit,Tanpa', 'items.*.ice' => 'required|in:Normal,Sedikit,Tanpa', 'items.*.extra' => 'required|boolean']);
        $owner = $r->session()->get('visitor') ?? Str::random(44);
        $r->session()->put('visitor', $owner);

        return DB::transaction(function () use ($v, $owner) {
            $shop = DB::table('cafe_settings')->sharedLock()->first();
            abort_if($v['seat'] > $shop->tables, 422, 'Nomor meja tidak tersedia.');
            $products = DB::table('products')->whereIn('id', array_column($v['items'], 'id'))->where('available', true)->where('archived', false)->sharedLock()->get()->keyBy('id');
            $items = [];
            $gross = 0;
            foreach ($v['items'] as $line) {
                $p = $products->get($line['id']);
                abort_unless($p, 422, 'Ada menu yang habis. Muat ulang halaman untuk melihat menu terbaru.');
                $drink = $p->category !== 'Roti';
                $extra = $drink && $line['extra'];
                abort_if($extra && in_array($p->name, ['Jus Jeruk', 'Teh Lemon'], true), 422, 'Ekstra susu tidak tersedia untuk menu ini.');
                $price = $p->price + ($drink && $line['size'] === 'Besar' ? 5000 : 0) + ($extra ? 4000 : 0);
                $variant = $drink ? $line['size'].', '.($line['sugar'] === 'Tanpa' ? 'tanpa gula' : 'gula '.strtolower($line['sugar'])).', '.($line['ice'] === 'Tanpa' ? 'tanpa es' : 'es '.strtolower($line['ice'])).($extra ? ', ekstra susu' : '') : '';
                $key = $p->id.'|'.$variant;
                $items[$key] ??= ['name' => $p->name, 'price' => $price, 'qty' => 0, 'variant' => $variant];
                $items[$key]['qty'] += (int) $line['qty'];
                abort_if($items[$key]['qty'] > 99, 422, 'Maksimal 99 per pilihan menu.');
                $gross += $price * $line['qty'];
            }
            $total = (int) round($gross * (100 - $shop->discount) / 100);
            abort_if($total !== (int) $v['total'], 422, 'Harga berubah. Muat ulang halaman dan periksa jumlahnya.');
            DB::table('orders')->insertOrIgnore(['owner' => $owner, 'customer' => $v['customer'], 'request_id' => $v['request_id'], 'seat' => $v['seat'], 'note' => $v['note'] ?? null, 'items' => json_encode(array_values($items)), 'discount' => $shop->discount, 'total' => $total, 'method' => $v['method'], 'created_at' => now(), 'updated_at' => now()]);
            $row = DB::table('orders')->where(['owner' => $owner, 'request_id' => $v['request_id']])->first();
            abort_unless($row, 409, 'Permintaan sudah diproses.');

            return self::present($row);
        });
    }
}
