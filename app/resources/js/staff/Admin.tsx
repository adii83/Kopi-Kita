import { photoNames } from '../Stock'
import { useState, useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { rupiah, place, type Product, type Shop } from '../Cafe'
import {
    Coffee,
    ArrowUpRight,
    Plus,
    ReceiptText,
    Wallet,
    ShoppingBag,
    Clock3,
    X,
    Pencil,
    Printer,
    ArrowRight,
    type LucideIcon,
} from 'lucide-react'
import {
    type Person,
    type Panel,
    type Run,
    values,
    prettyDate,
    tag,
    totalItems,
    Thumb,
    Blank,
    Stage,
} from '../staff/shared'
export function Overview({
    p,
    go,
}: {
    p: Panel
    go: (tab: string, id?: number) => void
}) {
    const paid = p.orders.filter((o) => o.paid_at?.startsWith(p.date))
    const active = p.orders.filter(
        (o) => !['done', 'cancelled'].includes(o.status),
    )
    const byName = new Map<string, number>()
    paid.forEach((o) =>
        o.items.forEach((l) =>
            byName.set(l.name, (byName.get(l.name) || 0) + l.qty),
        ),
    )
    const best = [...byName.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3)
    const maximum = Math.max(...p.week.map((w) => w.amount), 1)
    const weekTotal = p.week.reduce((n, w) => n + w.amount, 0)
    const top = Math.ceil(maximum / 4000) * 4000
    const tiles: [LucideIcon, string, string | number][] = [
        [Wallet, 'Penjualan', rupiah(p.week[6].amount)],
        [ReceiptText, 'Transaksi lunas', paid.length],
        [
            ShoppingBag,
            'Produk terjual',
            paid.reduce((n, o) => n + totalItems(o), 0),
        ],
        [Clock3, 'Pesanan aktif', active.length],
    ]
    return (
        <>
            <div className="stats">
                {tiles.map(([Icon, label, n]) => (
                    <div
                        className="surface stat"
                        style={
                            label === 'Penjualan'
                                ? {
                                      backgroundImage:
                                          'linear-gradient(115deg,#0c382b 20%,#103c2fee 59%,#0d392b40),url(/brand/aren.webp)',
                                  }
                                : undefined
                        }
                        key={label}
                    >
                        <span>
                            <Icon size={18} />
                            {label}
                        </span>
                        <strong>{n}</strong>
                    </div>
                ))}
            </div>
            <div className="insights">
                <section className="surface">
                    <div className="sectionhead">
                        <h2>Tren penjualan</h2>
                        <span>7 hari terakhir</span>
                    </div>
                    <strong className="weektotal">{rupiah(weekTotal)}</strong>
                    <div className="chart" aria-label="Penjualan tujuh hari">
                        <div className="ticks">
                            {[4, 3, 2, 1, 0].map((n) => (
                                <span key={n}>
                                    {weekTotal || !n
                                        ? new Intl.NumberFormat('id-ID', {
                                              notation: 'compact',
                                              maximumFractionDigits: 2,
                                          }).format((n * top) / 4)
                                        : ''}
                                </span>
                            ))}
                        </div>
                        <div className="plot">
                            {p.week.map(({ day, amount }, i) => (
                                <div
                                    className="day"
                                    key={day}
                                    tabIndex={0}
                                    aria-label={day + ' ' + rupiah(amount)}
                                >
                                    <i
                                        style={{
                                            height: amount
                                                ? Math.max(
                                                      2,
                                                      (amount / top) * 100,
                                                  ) + '%'
                                                : '0%',
                                        }}
                                    />
                                    <span>{prettyDate(day, true)}</span>
                                    <b>
                                        {day.slice(8)}/{day.slice(5, 7)} ·{' '}
                                        {rupiah(amount)}
                                    </b>
                                </div>
                            ))}
                            {!weekTotal && (
                                <span className="nodata">
                                    Belum ada penjualan
                                </span>
                            )}
                        </div>
                    </div>
                </section>
                <section className="surface best">
                    <div className="sectionhead">
                        <h2>Menu terlaris</h2>
                        <button
                            aria-label="Ke laporan"
                            onClick={() => go('Laporan')}
                        >
                            <ArrowUpRight size={18} />
                        </button>
                    </div>
                    {best.length ? (
                        best.map(([name, qty]) => {
                            const product = p.products.find(
                                (item) => item.name === name,
                            )
                            return (
                                <div className="topitem" key={name}>
                                    {product ? (
                                        <Thumb photo={product.photo} />
                                    ) : (
                                        <Coffee />
                                    )}
                                    <div>
                                        <b>{name}</b>
                                        <small>
                                            {product?.category || 'Arsip'}
                                        </small>
                                    </div>
                                    <strong>
                                        {qty} <small>terjual</small>
                                    </strong>
                                </div>
                            )
                        })
                    ) : (
                        <Blank
                            icon={Coffee}
                            title="Belum ada menu terjual"
                            note="Peringkat mengikuti transaksi lunas."
                        />
                    )}
                </section>
            </div>
            <section className="surface latest">
                <div className="sectionhead">
                    <h2>Pesanan terbaru</h2>
                    <button onClick={() => go('Riwayat')}>
                        Lihat riwayat <ArrowRight size={16} />
                    </button>
                </div>
                {p.orders
                    .filter((o) => o.created_at.startsWith(p.date))
                    .slice(0, 5)
                    .map((o) => (
                        <button
                            className="latestrow"
                            key={o.id}
                            onClick={() =>
                                go(
                                    ['done', 'cancelled'].includes(o.status)
                                        ? 'Riwayat'
                                        : 'Antrean',
                                    o.id,
                                )
                            }
                        >
                            <b>{tag(o.id)}</b>
                            <span>{o.customer}</span>
                            <span>{place(o.seat)}</span>
                            <span>{o.created_at.slice(11, 16)}</span>
                            <Stage o={o} />
                            <b>{rupiah(o.total)}</b>
                        </button>
                    ))}
                {!p.orders.some((o) => o.created_at.startsWith(p.date)) && (
                    <Blank title="Belum ada pesanan hari ini" />
                )}
            </section>
        </>
    )
}

export function Directory({
    p,
    menu,
    run,
    error,
    clear,
}: {
    error: string
    clear: () => void
    p: Panel
    menu: boolean
    run: Run
}) {
    const modal = useRef<HTMLDialogElement>(null)
    const [id, edit] = useState(-1)
    function open(n: number) {
        edit(n)
        modal.current?.showModal()
    }
    const save: Run = async (path, d) => {
        const ok = await run(path, d)
        if (ok) modal.current?.close()
        return ok
    }
    const item = p.products.find((i) => i.id === id),
        user = p.staff.find((u) => u.id === id)
    return (
        <section className="surface directory">
            <div className="sectionhead">
                <h2>{menu ? 'Daftar menu' : 'Akun staf'}</h2>
                <button className="btn" onClick={() => open(0)}>
                    <Plus size={17} />
                    Tambah {menu ? 'menu' : 'staf'}
                </button>
            </div>
            {(menu ? p.products : p.staff).map((i) => (
                <button
                    className="dirrow"
                    onClick={() => open(i.id)}
                    key={i.id}
                >
                    {'photo' in i ? (
                        <Thumb photo={i.photo} />
                    ) : (
                        <span className="avatar">{i.name[0]}</span>
                    )}
                    <span>
                        <b>{i.name}</b>
                        <small>{'photo' in i ? i.category : i.email}</small>
                    </span>
                    <span>{'price' in i ? rupiah(i.price) : i.role}</span>
                    <span>
                        {'available' in i
                            ? i.available
                                ? 'Tersedia'
                                : 'Habis'
                            : i.active
                              ? 'Aktif'
                              : 'Nonaktif'}
                    </span>
                    <Pencil size={17} />
                </button>
            ))}
            <dialog
                aria-label={menu ? 'Editor menu' : 'Editor staf'}
                ref={modal}
                onClose={() => {
                    edit(-1)
                    clear()
                }}
            >
                <button
                    className="x"
                    aria-label="Tutup"
                    onClick={() => modal.current?.close()}
                >
                    <X size={18} />
                </button>
                {error && (
                    <p role="alert" className="dialogerror">
                        {error}
                    </p>
                )}
                {menu ? (
                    <MenuEditor key={id} item={item} run={save} />
                ) : (
                    <Account key={id} user={user} run={save} />
                )}
            </dialog>
        </section>
    )
}

function MenuEditor({ item, run }: { item?: Product; run: Run }) {
    return (
        <form
            className="card fields"
            onSubmit={(e) => {
                e.preventDefault()
                const f = e.currentTarget
                const d = values(e)
                run('/kelola/menu', {
                    ...d,
                    id: item?.id,
                    available: !!d.available,
                }).then((ok) => {
                    if (ok && !item) f.reset()
                })
            }}
        >
            <h3>{item?.name || 'Menu baru'}</h3>
            <label>
                Nama menu
                <input
                    name="name"
                    required
                    defaultValue={item?.name}
                    maxLength={60}
                />
            </label>
            <label>
                Deskripsi
                <input
                    name="description"
                    required
                    defaultValue={item?.description}
                    maxLength={180}
                />
            </label>
            <label>
                Harga (Rp)
                <input
                    name="price"
                    type="number"
                    min="1000"
                    max="1000000"
                    required
                    defaultValue={item?.price}
                />
            </label>
            <div className="columns">
                <label>
                    Kategori
                    <select name="category" defaultValue={item?.category}>
                        <option>Kopi</option>
                        <option>Nonkopi</option>
                        <option>Roti</option>
                    </select>
                </label>
                <label>
                    Foto
                    <select name="photo" defaultValue={item?.photo}>
                        <option value="0">Kopi susu</option>
                        <option value="1">Matcha</option>
                        <option value="2">Kroisan</option>
                        {photoNames.map((name, i) => (
                            <option key={name} value={i + 3}>
                                {name}
                            </option>
                        ))}
                    </select>
                </label>
            </div>
            <label>
                <input
                    type="checkbox"
                    name="available"
                    defaultChecked={item?.available ?? true}
                />{' '}
                Tersedia
            </label>
            <button className="btn">
                {item ? 'Simpan menu' : 'Tambah menu'}
            </button>
            {item && (
                <button
                    type="button"
                    className="link"
                    onClick={() =>
                        confirm('Arsipkan ' + item.name + '?') &&
                        run('/kelola/menu', { ...item, archived: true })
                    }
                >
                    Arsipkan
                </button>
            )}
        </form>
    )
}

function Account({ user, run }: { user?: Person; run: Run }) {
    return (
        <form
            className="card fields"
            onSubmit={(e) => {
                e.preventDefault()
                const d = values(e)
                const f = e.currentTarget
                run('/kelola/akun', {
                    ...d,
                    id: user?.id,
                    active: !!d.active,
                }).then((ok) => {
                    if (ok) f.reset()
                })
            }}
        >
            <h3>{user?.name || 'Staf baru'}</h3>
            <label>
                Nama
                <input required name="name" defaultValue={user?.name} />
            </label>
            <label>
                Email
                <input
                    required
                    type="email"
                    name="email"
                    defaultValue={user?.email}
                />
            </label>
            <label>
                Peran
                <select name="role" defaultValue={user?.role}>
                    <option>kasir</option>
                    <option>barista</option>
                    <option>admin</option>
                </select>
            </label>
            <label>
                {user ? 'Ganti kata sandi (opsional)' : 'Kata sandi'}
                <input
                    type="password"
                    autoComplete="new-password"
                    required={!user}
                    minLength={12}
                    maxLength={72}
                    placeholder="Minimal 12 karakter"
                    name="password"
                />
            </label>
            <label>
                <input
                    type="checkbox"
                    name="active"
                    defaultChecked={user?.active ?? true}
                />{' '}
                Aktif
            </label>
            <button className="btn">Simpan akun</button>
        </form>
    )
}

export function Settings({
    shop,
    run,
    qrOrigin,
}: {
    shop: Shop
    run: Run
    qrOrigin?: string | null
}) {
    const [selectedTable, selectTable] = useState(0)
    const table = selectedTable <= shop.tables ? selectedTable : 0
    const tables = Array.from({ length: shop.tables }, (_, i) => i + 1)
    const shown = table ? [table] : tables
    // Satu lembar A4 memuat enam kartu.
    const sheets = Array.from({ length: Math.ceil(shown.length / 6) }, (_, i) =>
        shown.slice(i * 6, i * 6 + 6),
    )
    const publicUrl =
        qrOrigin && URL.canParse(qrOrigin) ? new URL(qrOrigin) : null
    const origin =
        publicUrl?.protocol === 'https:' ? publicUrl.origin : location.origin
    const localQr = ['localhost', '127.0.0.1', '[::1]'].includes(
        new URL(origin).hostname,
    )
    return (
        <>
            <form
                className="fields card"
                onSubmit={(e) => {
                    e.preventDefault()
                    run('/kelola/kedai', values(e))
                }}
            >
                <div className="columns">
                    <label>
                        Jumlah meja
                        <input
                            type="number"
                            name="tables"
                            min="1"
                            max="100"
                            required
                            defaultValue={shop.tables}
                        />
                    </label>
                    <label>
                        Diskon semua menu (%)
                        <input
                            type="number"
                            name="discount"
                            min="0"
                            max="90"
                            required
                            defaultValue={shop.discount}
                        />
                    </label>
                </div>
                <label>
                    Jam buka
                    <input name="hours" defaultValue={shop.hours ?? ''} />
                </label>
                <label>
                    Alamat
                    <input name="address" defaultValue={shop.address ?? ''} />
                </label>
                <label>
                    Kontak
                    <input name="contact" defaultValue={shop.contact ?? ''} />
                </label>
                <button className="btn">Simpan pengaturan</button>
            </form>
            <div className="qr-tools">
                <h3>QR meja</h3>
                <label>
                    Nomor meja
                    <select
                        value={table}
                        onChange={(e) => selectTable(Number(e.target.value))}
                    >
                        <option value={0}>Semua meja</option>
                        {tables.map((n) => (
                            <option key={n} value={n}>
                                Meja {n}
                            </option>
                        ))}
                    </select>
                </label>
                <button className="soft" onClick={() => window.print()}>
                    <Printer size={17} aria-hidden="true" />
                    {table ? 'Cetak QR meja ' + table : 'Cetak semua QR'}
                </button>
            </div>
            <p className="qr-info">
                {localQr
                    ? 'Pratinjau lokal. Setel KEDAI_QR_ORIGIN ke alamat HTTPS kedai yang bisa dibuka dari HP.'
                    : 'QR meja mengarah ke ' + origin + '.'}
            </p>
            <div className="gridstaff codes">
                {sheets.map((sheet) => (
                    <div className="qr-sheet" key={sheet[0]}>
                        {sheet.map((n) => {
                            const url = new URL(`/meja/${n}#menu`, origin)
                            return (
                                <a
                                    className="qr-card"
                                    key={n}
                                    href={url.href}
                                    target="_blank"
                                    rel="noopener"
                                >
                                    <img
                                        src="/brand/kopikita.svg"
                                        width="144"
                                        alt="KopiKita"
                                    />
                                    <QRCodeSVG
                                        value={url.href}
                                        level="Q"
                                        marginSize={4}
                                        size={190}
                                        title={'QR meja ' + n}
                                    />
                                    <strong>Meja {n}</strong>
                                    <span>Pindai untuk memesan</span>
                                    <small>{url.host + url.pathname}</small>
                                </a>
                            )
                        })}
                    </div>
                ))}
            </div>
        </>
    )
}

export function Report({ p }: { p: Panel }) {
    const paid = p.orders.filter((o) => o.paid_at?.startsWith(p.date))
    const byProduct = new Map<string, number>()
    paid.forEach((o) =>
        o.items.forEach((l) =>
            byProduct.set(l.name, (byProduct.get(l.name) || 0) + l.qty),
        ),
    )
    const sales = paid.reduce((n, o) => n + o.total, 0)
    const csv = [
        'Nomor,Waktu,Meja,Metode,Total',
        ...paid.map((o) =>
            [o.id, o.paid_at, o.seat, o.method, o.total].join(','),
        ),
    ].join('\r\n')
    return (
        <section className="card report">
            <h3>KopiKita · {p.date}</h3>
            <div className="pair">
                Harian ({paid.length} transaksi)<b>{rupiah(sales)}</b>
            </div>
            <div className="pair">
                Bulan {p.date.slice(0, 7)}
                <b>{rupiah(p.monthly)}</b>
            </div>
            {[...byProduct.entries()]
                .sort((a, b) => b[1] - a[1])
                .map(([name, n]) => (
                    <div className="pair" key={name}>
                        {name}
                        <meter
                            min={0}
                            max={Math.max(...byProduct.values())}
                            value={n}
                        />
                        {n}
                    </div>
                ))}
            {paid.map((o) => (
                <div key={o.id} className="pair">
                    #{o.id} · {place(o.seat)} ·{' '}
                    {o.method === 'tunai' ? 'Tunai' : 'QRIS simulasi'}
                    <b>{rupiah(o.total)}</b>
                </div>
            ))}
            <a
                className="link"
                download={'kopikita-' + p.date + '.csv'}
                href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)}
            >
                Unduh CSV
            </a>
            <button className="link" onClick={() => window.print()}>
                Cetak / PDF
            </button>
        </section>
    )
}
