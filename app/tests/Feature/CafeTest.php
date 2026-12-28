<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Tests\TestCase;

class CafeTest extends TestCase
{
    use RefreshDatabase;

    private function cart(): array
    {
        return ['customer' => 'Tamu', 'request_id' => Str::uuid()->toString(), 'seat' => 2, 'method' => 'tunai', 'items' => [['id' => 1, 'qty' => 1, 'size' => 'Besar', 'sugar' => 'Normal', 'ice' => 'Sedikit', 'extra' => false]], 'total' => 29000];
    }

    private function staff(string $role): void
    {
        $this->actingAs(User::factory()->create(['role' => $role, 'active' => true]), 'staff');
    }

    public function test_price_stock_seat_and_discount(): void
    {
        $cart = $this->cart();
        $this->get('/meja/13')->assertNotFound();
        $this->postJson('/pesanan', ['total' => 100] + $cart)->assertUnprocessable();
        $this->postJson('/pesanan', ['seat' => 13] + $cart)->assertUnprocessable();
        DB::table('cafe_settings')->update(['discount' => 10]);
        $this->postJson('/pesanan', $cart)->assertUnprocessable();
        $this->postJson('/pesanan', ['total' => 26100] + $cart)->assertOk();
        DB::table('products')->update(['available' => false]);
        $this->postJson('/pesanan', ['total' => 26100] + $this->cart())->assertUnprocessable();
    }

    public function test_duplicate_and_session_scope(): void
    {
        $cart = $this->cart();
        $this->postJson('/pesanan', $cart)->assertOk()->assertJsonMissingPath('owner');
        $this->postJson('/pesanan', $cart)->assertOk();
        $this->assertDatabaseCount('orders', 1);
        $this->getJson('/pesanan')->assertJsonCount(1);
        $this->flushSession();
        $this->getJson('/pesanan')->assertJsonCount(0);
        $this->getJson('/panel')->assertUnauthorized();
    }

    public function test_cash_shift_and_production_permissions(): void
    {
        $this->postJson('/pesanan', $this->cart())->assertOk();
        $url = '/proses/1';
        $pay = ['status' => 'paid', 'received' => 50000];
        $this->staff('barista');
        $this->getJson('/panel')->assertJsonCount(0, 'orders');
        $this->postJson($url, $pay)->assertForbidden();
        $this->staff('kasir');
        $this->postJson('/kelola/kedai', [])->assertForbidden();
        $this->postJson($url, $pay)->assertUnprocessable();
        $this->postJson('/shift', ['open' => true])->assertOk();
        $this->postJson($url, ['received' => 10000] + $pay)->assertUnprocessable();
        $this->postJson($url, $pay)->assertOk();
        $this->postJson($url, $pay)->assertConflict();
        $this->postJson($url, ['status' => 'making'])->assertForbidden();
        $this->staff('barista');
        $this->getJson('/panel')->assertJsonCount(1, 'orders')->assertJsonMissingPath('orders.0.total');
        $this->postJson($url, ['status' => 'ready'])->assertConflict();
        foreach (['making', 'ready', 'done'] as $status) {
            $this->postJson($url, compact('status'))->assertOk();
        }
        $this->staff('admin');
        $this->getJson('/panel')->assertJsonPath('monthly', 29000)->assertJsonCount(7, 'week')->assertJsonPath('week.6.amount', 29000)->assertJsonPath('week.0.amount', 0);
    }

    public function test_qris_and_cancellation(): void
    {
        $this->postJson('/pesanan', ['method' => 'qris'] + $this->cart())->assertOk();
        $this->postJson('/pesanan', $this->cart())->assertOk();
        $this->staff('kasir');
        $this->postJson('/shift', ['open' => true])->assertOk();
        $this->postJson('/proses/1', ['status' => 'paid'])->assertOk();
        $this->postJson('/proses/1', ['status' => 'cancelled'])->assertConflict();
        $this->postJson('/proses/2', ['status' => 'cancelled'])->assertOk();
        $this->assertDatabaseHas('orders', ['id' => 1, 'received' => 29000]);
    }

    public function test_only_identical_variants_are_grouped(): void
    {
        $payload = $this->cart();
        $item = $payload['items'][0];
        $payload['items'] = [$item, $item, ['sugar' => 'Tanpa'] + $item];
        $payload['total'] = 87000;
        $this->postJson('/pesanan', $payload)->assertOk()->assertJsonCount(2, 'items')->assertJsonPath('items.0.qty', 2)->assertJsonPath('items.1.qty', 1)->assertJsonPath('items.1.variant', 'Besar, tanpa gula, es sedikit');
    }

    public function test_reviews_require_completed_own_order_and_are_unique(): void
    {
        $this->assertDatabaseHas('products', ['name' => 'Americano', 'price' => 18000]);
        $id = $this->postJson('/pesanan', $this->cart())->assertOk()->json('id');
        $url = "/pesanan/$id/ulasan";
        $data = ['rating' => 4, 'highlight' => 'Rasa'];
        $this->postJson($url, $data)->assertConflict();
        DB::table('orders')->where('id', $id)->update(['status' => 'done']);
        $this->postJson($url, ['rating' => 6])->assertUnprocessable();
        $this->postJson($url, $data)->assertOk()->assertJsonPath('count', 1)->assertJsonPath('points', 4);
        $this->postJson($url, $data)->assertConflict();
        $other = $this->postJson('/pesanan', $this->cart())->assertOk()->json('id');
        DB::table('orders')->where('id', $other)->update(['status' => 'done']);
        $this->flushSession();
        $this->postJson($url, $data)->assertForbidden();
        $this->postJson('/pesanan', $this->cart())->assertOk();
        $this->postJson("/pesanan/$other/ulasan", $data)->assertConflict();
        $this->assertDatabaseHas('orders', ['id' => $other, 'rating' => null]);
        $this->getJson('/panel')->assertUnauthorized();
        $this->postJson('/kelola/kedai', ['tables' => 3])->assertUnauthorized();
    }

    public function test_staff_scope_settings_and_catalog(): void
    {
        $this->assertDatabaseCount('products', 12);
        $this->assertDatabaseHas('products', ['name' => 'Paket Kopi & Kroisan']);
        config(['kedai.services' => ['Nextcloud' => 'https://cloud.example.test', 'Zabbix' => 'https://monitor.example.test', 'WiFi tamu' => 'http://example.test']]);
        $this->staff('kasir');
        $this->getJson('/panel')->assertOk()->assertJsonMissingPath('staff')->assertJsonMissingPath('services.Zabbix');
        $this->postJson('/kelola/akun', [])->assertForbidden();
        $this->staff('barista');
        $this->postJson('/kelola/menu', [])->assertForbidden();
        $this->getJson('/panel')->assertJsonMissingPath('products')->assertJsonMissingPath('staff');
        $this->staff('admin');
        $this->getJson('/panel')->assertOk()->assertJsonPath('services.Zabbix', 'https://monitor.example.test')->assertJsonMissingPath('services.WiFi tamu');
        $this->postJson('/kelola/kedai', ['tables' => 101, 'discount' => 0])->assertUnprocessable();
        $this->postJson('/kelola/kedai', ['tables' => 3, 'discount' => 0])->assertOk();
        $this->get('/meja/4')->assertNotFound();
        $this->get('/meja/3')->assertOk();
        $this->postJson('/kelola/menu', ['id' => 9999])->assertNotFound();
        $this->postJson('/kelola/menu', ['id' => 'abc'])->assertUnprocessable();
    }
}
