"""Run a disposable, loopback-only KopiKita browser test after Compose is installed."""
from pathlib import Path
from subprocess import run, check_output
from time import sleep
from uuid import uuid4
from urllib.request import urlopen
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
name = 'kopikita-test-' + uuid4().hex[:12]
setup = '''
mkdir /tmp/test
cp -R app bootstrap config database public resources routes tests vendor artisan composer.json composer.lock phpunit.xml /tmp/test
cd /tmp/test
mkdir -p storage/logs storage/framework/cache/data storage/framework/views storage/framework/sessions
touch .env /tmp/test.sqlite
export APP_ENV=local APP_URL=http://127.0.0.1:18089 DB_CONNECTION=sqlite DB_DATABASE=/tmp/test.sqlite SESSION_DRIVER=file CACHE_STORE=file
export KEDAI_QR_ORIGIN=https://kopikita.example
export APP_KEY="base64:$(php -r 'echo base64_encode(random_bytes(32));')"
php artisan migrate --force
php artisan kedai:akun
cd public
exec php -S 0.0.0.0:8000 ../vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php
'''
url = 'http://127.0.0.1:18089'


def click(page, label):
    page.get_by_role('button', name=label, exact=True).first.click()


def test(pw, credentials):
    browser = pw.chromium.launch()
    context = browser.new_context(reduced_motion='reduce')
    errors = []

    def new(width=1280):
        p = context.new_page()
        p.set_viewport_size({'width': width, 'height': 860})
        p.set_default_timeout(16000)
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.on('response', lambda r: errors.append(r.status) if r.status >= 500 else None)
        return p

    def staff(role):
        p = new()
        p.goto(url + '/staf')
        account = role + '@kopikita.lan'
        p.locator('[name=email]').fill(account)
        p.locator('[name=password]').fill(credentials[account])
        click(p, 'Masuk')
        p.locator('.work.' + role).wait_for()
        return p

    try:
        c = new(390)
        c.goto(url + '/meja/3#menu')
        c.locator('.table-flag').wait_for()
        assert c.locator('.product').count() == 12
        c.evaluate("async()=>{for(const i of document.images){i.loading='eager';await i.decode()}}")
        assert c.request.get(url+'/panel',headers={'Accept':'application/json'}).status == 401
        assert c.request.get(url+'/meja/101').status == 404
        click(c, 'Pilih Kopi Susu Aren')
        c.locator('.commit .btn').click()
        click(c, 'Lanjut ke pembayaran')
        assert 'Meja 3' in c.locator('.seat-note').inner_text()
        c.locator('[name=customer]').fill('Demo')
        c.get_by_text('Kirim pesanan ·').first.click()
        c.locator('.journey').wait_for()
        k = staff('kasir')
        click(k, 'Buka shift')
        click(k, 'Rp50.000')
        click(k, 'Terima pembayaran')
        k.get_by_text('Cetak struk').first.wait_for()
        bar = staff('barista')
        for text in ['Mulai buat', 'Siap diambil', 'Sudah diserahkan']:
            click(bar, text)
        click(c, '5 bintang')
        c.locator('.rate select').select_option('Rasa')
        click(c, 'Kirim penilaian')
        c.get_by_text('Terima kasih untuk penilaianmu', exact=False).wait_for()
        c.reload()
        c.locator('.score strong').wait_for()
        admin = staff('admin')
        for page, role in [(admin, 'admin'), (bar, 'barista'), (k, 'kasir')]:
            page.reload()
            page.locator('.work.' + role).wait_for()
        assert admin.request.get(url+'/panel', headers={'Accept':'application/json'}).status == 401
        admin_tab = admin.evaluate("sessionStorage.getItem('kopikita.staff.tab')")
        other = browser.new_context()
        try:
            assert other.request.get(url+'/panel', headers={
                'Accept': 'application/json', 'X-Staff-Tab': admin_tab,
            }).status == 401
        finally:
            other.close()
        with admin.expect_popup() as popup:
            admin.evaluate("window.open('/staf', '_blank')")
        popup.value.locator('[name=email]').wait_for()
        popup.value.close()
        click(admin, 'Kedai')
        admin.get_by_label('Nomor meja').select_option('3')
        qr_url = admin.locator('.codes a').get_attribute('href')
        assert qr_url == 'https://kopikita.example/meja/3#menu'
        qr = urlsplit(qr_url)
        phone = new(390)
        phone.goto(f'{url}{qr.path}#{qr.fragment}')
        phone.locator('.table-flag').get_by_text('Meja 3', exact=True).wait_for()
        phone.close()
        click(admin, 'Laporan')
        with admin.expect_download() as download:
            admin.get_by_text('Unduh CSV').click()
        assert '24000' in download.value.path().read_text()
        click(k, 'Tutup shift')
        k.get_by_text('Buka shift', exact=True).wait_for()
        for p, role in [(admin, 'admin'), (k, 'kasir'), (bar, 'barista')]:
            p.reload()
            p.locator('.work.' + role).wait_for()
            tab = p.evaluate("sessionStorage.getItem('kopikita.staff.tab')")
            click(p, 'Keluar')
            p.locator('[name=email]').wait_for()
            assert p.request.get(url+'/panel', headers={
                'Accept': 'application/json', 'X-Staff-Tab': tab,
            }).status == 401
        c.reload()
        click(c, 'Pesanan saya')
        c.locator('.journey').wait_for()
        assert not errors, errors
        print('OK: pelanggan, kasir, barista, admin, pembayaran, status, ulasan, QR dan laporan')
    finally:
        browser.close()


def main():
    run(['docker', 'compose', 'run', '--no-deps', '-d', '--name', name,
         '-p', '127.0.0.1:18089:8000', 'app', 'sh', '-ec', setup], cwd=root, check=True)
    try:
        for _ in range(90):
            try:
                with urlopen(url+'/up', timeout=2) as response:
                    if response.status == 200:
                        break
            except OSError:
                sleep(1)
        else:
            raise RuntimeError('Container pengujian tidak siap. Periksa dependensi Composer.')
        raw = check_output(['docker', 'exec', name, 'cat', '/tmp/test/.env.akun-lokal'], text=True)
        with sync_playwright() as pw:
            test(pw, dict(line.split() for line in raw.splitlines()))
    finally:
        run(['docker', 'rm', '-f', name], check=True)


if __name__ == '__main__':
    main()
