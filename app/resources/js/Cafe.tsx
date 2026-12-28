import koleksi from '../images/koleksi.webp'
import { Stock } from './Stock'
import { Star } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import {
    Minus,
    Plus,
    X,
    ArrowLeft,
    Check,
    ShoppingBag,
    Trash2,
    Printer,
} from 'lucide-react'
export type Product = {
    id: number
    name: string
    category: string
    price: number
    photo: number
    description: string
    available: boolean
}
export type Shop = {
    tables: number
    discount: number
    address: string | null
    hours: string | null
    contact: string | null
}
export type Reviews = {
    count: number
    points: number
    highlights: Record<string, number>
}
export type Store = {
    reviews: Reviews
    products: Product[]
    shop: Shop
    seat: number
    hasOrders: boolean
}
export const statuses = {
    pending: 'Menunggu pembayaran',
    paid: 'Sudah dibayar',
    making: 'Sedang dibuat',
    ready: 'Siap diambil',
    done: 'Selesai',
    cancelled: 'Dibatalkan',
}
export type Order = {
    rating?: number | null
    id: number
    customer: string
    seat: number
    status: keyof typeof statuses
    total: number
    received: number | null
    discount: number
    method: string
    note: string
    paid_at: string | null
    created_at: string
    items: { name: string; variant: string; price: number; qty: number }[]
}
export const rupiah = (v: number) => 'Rp' + Number(v).toLocaleString('id-ID')
export const place = (s: number) => (s ? 'Meja ' + s : 'Bawa pulang')
export async function api<T = unknown>(
    path: string,
    data?: unknown,
    staffTab?: string,
): Promise<T> {
    const res = await fetch(path, {
        method: data ? 'POST' : 'GET',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            ...(staffTab ? { 'X-Staff-Tab': staffTab } : {}),
            'X-CSRF-TOKEN': document.querySelector<HTMLMetaElement>(
                'meta[name=csrf-token]',
            )!.content,
        },
        body: data ? JSON.stringify(data) : undefined,
        cache: 'no-store',
    })
    if (res.status === 401) throw Error('Masuk kembali')
    const result = await res.json().catch(() => null)
    if (!res.ok)
        throw Error(
            res.status === 419
                ? 'Sesi berakhir. Muat ulang halaman.'
                : res.status === 429
                  ? 'Tunggu sebentar sebelum mencoba lagi.'
                  : res.status >= 500
                    ? 'Server belum bisa dihubungi.'
                    : result?.message || 'Periksa isian.',
        )
    return result
}
export function Receipt({
    order: o,
    kitchen = false,
}: {
    order: Order
    kitchen?: boolean
}) {
    return (
        <section className="receipt">
            <strong>
                #{o.id} · {o.customer}
            </strong>
            <p>
                {place(o.seat)} · {o.created_at.slice(0, 16)}
            </p>
            <b className="stage">{statuses[o.status]}</b>
            {o.items.map((item, i) => (
                <div key={i} className="pair">
                    <div>
                        {item.qty} × {item.name}
                        <small>{item.variant}</small>
                    </div>
                    {!kitchen && <span>{rupiah(item.qty * item.price)}</span>}
                </div>
            ))}
            {o.note && <p>Catatan — {o.note}</p>}
            {!kitchen && (
                <>
                    <div className="pair">
                        <b>
                            Total{' '}
                            {o.discount > 0 && '(diskon ' + o.discount + '%)'}
                        </b>
                        <strong>{rupiah(o.total)}</strong>
                    </div>
                    <p>
                        {o.method === 'tunai' ? 'Tunai' : 'QRIS simulasi'}
                        {o.received != null &&
                            o.method === 'tunai' &&
                            ' ' +
                                rupiah(o.received) +
                                ' · Kembali ' +
                                rupiah(o.received - o.total)}
                    </p>
                </>
            )}
        </section>
    )
}
const defaults = (id: number) => ({
    id,
    qty: 1,
    size: 'Reguler',
    ice: 'Normal',
    sugar: 'Normal',
    extra: false,
})
type Line = ReturnType<typeof defaults>
function restore(products: Product[], key: string): Line[] {
    try {
        return JSON.parse(sessionStorage.getItem(key) || '[]').filter(
            (l: Line) =>
                products.some((p) => p.id === l.id && p.available) &&
                Number.isInteger(l.qty) &&
                ['Reguler', 'Besar'].includes(l.size) &&
                ['Normal', 'Sedikit', 'Tanpa'].includes(l.sugar) &&
                ['Normal', 'Sedikit', 'Tanpa'].includes(l.ice) &&
                typeof l.extra === 'boolean' &&
                l.qty > 0 &&
                l.qty <= 99,
        )
    } catch {
        return []
    }
}
export function printOrder(o: Order) {
    const slip = document.createElement('pre')
    slip.id = 'printout'
    slip.textContent = [
        'KopiKita',
        '#' + o.id + ' · ' + o.customer,
        place(o.seat),
        o.paid_at,
        '',
        ...o.items.map(
            (l) =>
                l.qty +
                ' × ' +
                l.name +
                '   ' +
                rupiah(l.price * l.qty) +
                '\n' +
                l.variant,
        ),
        'Diskon ' + o.discount + '%',
        'Total ' + rupiah(o.total),
        o.method === 'tunai'
            ? 'Tunai ' +
              rupiah(o.received!) +
              '\nKembali ' +
              rupiah(o.received! - o.total)
            : 'QRIS simulasi',
        'Terima kasih!',
    ].join('\n')
    document.body.append(slip)
    window.print()
    slip.remove()
}

type Screen = 'detail' | 'cart' | 'checkout' | 'orders'
function same(a: Line, b: Line) {
    return (
        a.id === b.id &&
        a.size === b.size &&
        a.sugar === b.sugar &&
        a.ice === b.ice &&
        a.extra === b.extra
    )
}
function combine(lines: Line[]) {
    const result: Line[] = []
    for (const line of lines) {
        const previous = result.find((l) => same(l, line))
        if (previous) previous.qty += line.qty
        else result.push({ ...line })
    }
    return result
}
function price(p: Product, l: Line) {
    return (
        p.price +
        (p.category === 'Roti'
            ? 0
            : (l.size === 'Besar' ? 5000 : 0) + (l.extra ? 4000 : 0))
    )
}
function describe(l: Line) {
    return [
        l.size,
        l.sugar === 'Tanpa' ? 'tanpa gula' : 'gula ' + l.sugar.toLowerCase(),
        l.ice === 'Tanpa' ? 'tanpa es' : 'es ' + l.ice.toLowerCase(),
        l.extra ? 'ekstra susu' : '',
    ]
        .filter(Boolean)
        .join(' · ')
}
export function ProductPhoto({ p }: { p: Product }) {
    if (p.photo >= 3)
        return (
            <div className="picture">
                <Stock index={p.photo - 3} />
            </div>
        )
    return (
        <div className="picture">
            <img
                src={koleksi}
                alt=""
                width="3000"
                height="1000"
                loading="lazy"
                style={{
                    transform:
                        'translateX(-' +
                        (p.photo * 100) / 3 +
                        '%) scale(var(--photo-scale, 1))',
                    transformOrigin: ((p.photo + 0.5) * 100) / 3 + '% center',
                }}
            />
        </div>
    )
}
export function useBasket({ products, shop, hasOrders, seat }: Store) {
    const key = 'kopikita-lines-v4-' + seat
    const [lines, set] = useState(() => combine(restore(products, key)))
    const [history, setHistory] = useState(hasOrders)
    const [tab, choose] = useState<Screen>('cart')
    const [draft, edit] = useState<Line>()
    const [index, at] = useState(-1)
    const [active, activate] = useState(false)
    const modal = useRef<HTMLDialogElement>(null)
    useEffect(() => {
        try {
            sessionStorage.setItem(key, JSON.stringify(lines))
        } catch {
            /* Private mode */
        }
    }, [lines, key])
    function view(t: Screen) {
        choose(t)
        activate(true)
        modal.current?.showModal()
        modal.current?.scrollTo(0, 0)
    }
    function customize(p: Product, i = -1) {
        edit(lines[i] || defaults(p.id))
        at(i)
        view('detail')
    }
    const count = (id: number) =>
        lines.reduce((n, l) => n + (l.id === id ? l.qty : 0), 0)
    const qty = lines.reduce((n, l) => n + l.qty, 0)
    const rows = lines.map((l) => {
        const p = products.find((p) => p.id === l.id)!
        return { ...l, p, amount: l.qty * price(p, l) }
    })
    const gross = rows.reduce((n, l) => n + l.amount, 0),
        total = Math.round((gross * (100 - shop.discount)) / 100)
    const change = (i: number, n: number) =>
        set((old) =>
            old
                .map((l, j) => (i === j ? { ...l, qty: n } : l))
                .filter((l) => l.qty > 0),
        )
    function save() {
        if (!draft) return
        set((old) =>
            combine(
                index < 0
                    ? [...old, draft]
                    : old.map((l, i) => (i === index ? draft : l)),
            ),
        )
        view('cart')
    }
    return {
        active,
        activate,
        tab,
        modal,
        history,
        view,
        lines,
        rows,
        count,
        qty,
        total,
        gross,
        customize,
        draft,
        edit,
        index,
        save,
        change,
        success: () => {
            set([])
            setHistory(true)
            view('orders')
        },
    }
}
type Basket = ReturnType<typeof useBasket>
function Stepper({
    value,
    max,
    onChange,
}: {
    value: number
    max: number
    onChange: (n: number) => void
}) {
    return (
        <div className="stepper">
            <button
                type="button"
                aria-label="Kurangi jumlah"
                disabled={value <= 1}
                onClick={() => onChange(value - 1)}
            >
                <Minus size={16} />
            </button>
            <b>{value}</b>
            <button
                type="button"
                aria-label="Tambah jumlah"
                disabled={value >= max}
                onClick={() => onChange(value + 1)}
            >
                <Plus size={16} />
            </button>
        </div>
    )
}
function Options({
    label,
    choices,
    current,
    select,
}: {
    label: string
    choices: string[]
    current: string
    select: (v: string) => void
}) {
    return (
        <fieldset className="options">
            <legend>{label}</legend>
            <div>
                {choices.map((v) => (
                    <button
                        type="button"
                        key={v}
                        aria-pressed={current === v}
                        onClick={() => select(v)}
                    >
                        {v}
                        {v === 'Besar' && <small>+Rp5.000</small>}
                    </button>
                ))}
            </div>
        </fieldset>
    )
}
function Detail({ b, p }: { b: Basket; p: Product }) {
    const line = b.draft!,
        editing = b.index >= 0
    const max = 99 - b.count(p.id) + (editing ? b.lines[b.index].qty : 0)
    const full =
        !editing && b.lines.length >= 40 && !b.lines.some((l) => same(l, line))
    const levels = ['Normal', 'Sedikit', 'Tanpa']
    return (
        <div className="customize">
            <ProductPhoto p={p} />
            <div className="recipe">
                <h2 id="picked" tabIndex={-1}>
                    {p.name}
                </h2>
                <p>{p.description}</p>
                <strong>{rupiah(p.price)}</strong>
                {p.category !== 'Roti' && p.available && (
                    <>
                        <Options
                            label="Ukuran"
                            choices={['Reguler', 'Besar']}
                            current={line.size}
                            select={(size) => b.edit({ ...line, size })}
                        />
                        <Options
                            label="Gula"
                            choices={levels}
                            current={line.sugar}
                            select={(sugar) => b.edit({ ...line, sugar })}
                        />
                        <Options
                            label="Es"
                            choices={levels}
                            current={line.ice}
                            select={(ice) => b.edit({ ...line, ice })}
                        />
                        {!['Jus Jeruk', 'Teh Lemon'].includes(p.name) && (
                            <label className="extra">
                                <input
                                    type="checkbox"
                                    checked={line.extra}
                                    onChange={(e) =>
                                        b.edit({
                                            ...line,
                                            extra: e.target.checked,
                                        })
                                    }
                                />
                                Ekstra susu <span>+Rp4.000</span>
                            </label>
                        )}
                    </>
                )}
                {!p.available ? (
                    <p>Menu ini sedang habis.</p>
                ) : max <= 0 || full ? (
                    <p>
                        Batas keranjang tercapai. Kurangi pesanan untuk menambah
                        pilihan ini.
                    </p>
                ) : (
                    <div className="commit">
                        <Stepper
                            value={line.qty}
                            max={max}
                            onChange={(qty) => b.edit({ ...line, qty })}
                        />
                        <button className="btn" onClick={b.save}>
                            {editing ? 'Simpan' : 'Tambah'} ·{' '}
                            {rupiah(price(p, line) * line.qty)}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
const progress = ['pending', 'paid', 'making', 'ready', 'done'] as const
const hints = {
    pending: 'Tunjukkan nomor pesanan ini saat membayar di kasir.',
    paid: 'Pembayaran diterima. Pesananmu sudah masuk antrean barista.',
    making: 'Barista sedang menyiapkan pesananmu.',
    ready: 'Silakan ambil pesananmu di meja bar.',
    done: 'Terima kasih sudah mampir ke KopiKita.',
    cancelled: 'Pesanan ini dibatalkan oleh staf kedai.',
}
type ReviewProps = { onReview: (reviews: Reviews) => void }
function Review({ order, onReview }: { order: Order } & ReviewProps) {
    const [rating, rate] = useState(0)
    const [highlight, pick] = useState('')
    const [busy, lock] = useState(false)
    const [sent, confirm] = useState(false)
    const [error, warn] = useState('')
    if (order.rating || sent)
        return (
            <p role="status">
                Terima kasih untuk penilaianmu · {order.rating || rating}/5
            </p>
        )
    return (
        <form
            className="rate"
            onSubmit={async (e) => {
                e.preventDefault()
                if (!rating || busy) return
                lock(true)
                warn('')
                try {
                    onReview(
                        await api<Reviews>('/pesanan/' + order.id + '/ulasan', {
                            rating,
                            highlight: highlight || null,
                        }),
                    )
                    confirm(true)
                } catch (err) {
                    warn((err as Error).message)
                } finally {
                    lock(false)
                }
            }}
        >
            <strong>Bagaimana pesananmu?</strong>
            <div role="group" aria-label="Beri nilai">
                {[1, 2, 3, 4, 5].map((n) => (
                    <button
                        key={n}
                        type="button"
                        aria-label={n + ' bintang'}
                        aria-pressed={n === rating}
                        onClick={() => rate(n)}
                    >
                        <Star fill={n <= rating ? 'currentColor' : 'none'} />
                    </button>
                ))}
            </div>
            <label>
                Apa yang paling kamu sukai?
                <select
                    value={highlight}
                    onChange={(e) => pick(e.target.value)}
                >
                    <option value="">Lewati (opsional)</option>
                    {['Rasa', 'Sajian', 'Pelayanan', 'Suasana'].map((x) => (
                        <option key={x}>{x}</option>
                    ))}
                </select>
            </label>
            <small>Penilaian masuk ke ringkasan publik tanpa nama.</small>
            {error && <p role="alert">{error}</p>}
            <button disabled={!rating || busy} className="btn">
                Kirim penilaian
            </button>
        </form>
    )
}
function Tracking({ seed, onReview }: { seed?: Order } & ReviewProps) {
    const [list, set] = useState<Order[] | undefined>(
            seed ? [seed] : undefined,
        ),
        [error, warn] = useState(false)
    const [id, select] = useState<number>()
    useEffect(() => {
        let live = true,
            timer: number
        async function poll() {
            try {
                const rows = await api<Order[]>('/pesanan')
                if (live) {
                    set(rows)
                    warn(false)
                }
            } catch {
                if (live) warn(true)
            }
            if (live) timer = window.setTimeout(poll, 4500)
        }
        poll()
        return () => {
            live = false
            clearTimeout(timer)
        }
    }, [])
    const o = list?.find((l) => l.id === id) || list?.[0]
    const step = progress.findIndex((s) => s === o?.status)
    return (
        <>
            {error && (
                <p role="alert">Menunggu koneksi untuk memperbarui status…</p>
            )}
            {!o ? (
                <p>
                    {list
                        ? 'Belum ada pesanan di sesi ini.'
                        : 'Memuat pesanan…'}
                </p>
            ) : (
                <>
                    {list && list.length > 1 && (
                        <select
                            aria-label="Pilih pesanan"
                            value={o.id}
                            onChange={(e) => select(Number(e.target.value))}
                        >
                            {list.map((l) => (
                                <option key={l.id} value={l.id}>
                                    #{l.id} · {place(l.seat)} ·{' '}
                                    {statuses[l.status]}
                                </option>
                            ))}
                        </select>
                    )}
                    <section className="journey" aria-live="polite">
                        <div>
                            Pesanan #{o.id} · {place(o.seat)}
                        </div>
                        <h3>{statuses[o.status]}</h3>
                        {step >= 0 && (
                            <ol>
                                {progress.map((s, i) => (
                                    <li
                                        key={s}
                                        className={i <= step ? 'reached' : ''}
                                        aria-current={
                                            i === step ? 'step' : undefined
                                        }
                                    >
                                        <span>
                                            {i < step ? (
                                                <Check size={13} />
                                            ) : (
                                                i + 1
                                            )}
                                        </span>
                                        {
                                            [
                                                'Dipesan',
                                                'Dibayar',
                                                'Dibuat',
                                                'Siap',
                                                'Selesai',
                                            ][i]
                                        }
                                    </li>
                                ))}
                            </ol>
                        )}
                        <p>{hints[o.status]}</p>
                    </section>
                    <div className="brief">
                        <b>{o.customer}</b>
                        <span>{o.created_at.slice(0, 16)}</span>
                    </div>
                    {o.items.map((l, i) => (
                        <div className="brief" key={i}>
                            <div>
                                {l.qty} × {l.name}
                                <small>{l.variant}</small>
                            </div>
                            <b>{rupiah(l.price * l.qty)}</b>
                        </div>
                    ))}
                    {o.note && <p>Catatan · {o.note}</p>}
                    <div className="brief">
                        <b>
                            Total{' '}
                            {o.discount > 0 && '(diskon ' + o.discount + '%)'}
                        </b>
                        <b>{rupiah(o.total)}</b>
                    </div>
                    <p>
                        {o.method === 'qris' ? 'QRIS simulasi' : 'Tunai'}
                        {o.method === 'tunai' &&
                            o.received != null &&
                            ' ' +
                                rupiah(o.received) +
                                ' · Kembali ' +
                                rupiah(o.received - o.total)}
                    </p>
                    {o.status === 'done' && (
                        <Review key={o.id} order={o} onReview={onReview} />
                    )}
                    {o.paid_at && (
                        <button className="link" onClick={() => printOrder(o)}>
                            <Printer size={16} />
                            Cetak struk
                        </button>
                    )}
                </>
            )}
        </>
    )
}
export function Cart({
    basket: b,
    store,
    onReview,
}: { basket: Basket; store: Store } & ReviewProps) {
    const [busy, lock] = useState(false),
        [error, warn] = useState('')
    const [name, customer] = useState(''),
        [note, write] = useState(''),
        [seat, choose] = useState(store.seat),
        [method, pay] = useState('Tunai')
    const [receipt, issued] = useState<Order>()
    const request = useRef<{ id: string; payload: string } | null>(null)
    const dialog = b.modal
    const checkout = b.tab === 'checkout',
        cart = b.tab === 'cart',
        detail = b.tab === 'detail'
    const close = () => dialog.current?.close()
    const back = () =>
        checkout || (detail && b.index >= 0) ? b.view('cart') : close()
    useEffect(() => {
        if (b.active) {
            dialog.current?.scrollTo(0, 0)
            dialog.current
                ?.querySelector<HTMLElement>('#picked')
                ?.focus({ preventScroll: true })
        }
    }, [b.tab, b.active, dialog])
    return (
        <dialog
            ref={dialog}
            className={'checkout orderdialog ' + b.tab}
            aria-labelledby="picked"
            onClose={() => {
                b.activate(false)
                warn('')
            }}
            onCancel={(e) => {
                if (busy) e.preventDefault()
            }}
        >
            <div className="orderhead">
                {(checkout || (detail && b.index >= 0)) && (
                    <button disabled={busy} aria-label="Kembali" onClick={back}>
                        <ArrowLeft size={20} />
                    </button>
                )}
                {!detail && (
                    <h2 id="picked" tabIndex={-1}>
                        {cart
                            ? 'Keranjang' +
                              (store.seat ? ' · Meja ' + store.seat : '')
                            : checkout
                              ? 'Konfirmasi pesanan'
                              : 'Pesanan saya'}
                    </h2>
                )}
                <button
                    className="dismiss"
                    disabled={busy}
                    aria-label="Tutup"
                    onClick={close}
                >
                    <X size={21} />
                </button>
            </div>
            {detail && b.draft && (
                <Detail
                    b={b}
                    p={store.products.find((p) => p.id === b.draft?.id)!}
                />
            )}
            {b.tab === 'orders' && b.active && (
                <Tracking seed={receipt} onReview={onReview} />
            )}
            {(cart || checkout) && (
                <>
                    {!b.qty ? (
                        <div className="emptylist">
                            <ShoppingBag />
                            <p>Keranjangmu masih kosong.</p>
                        </div>
                    ) : (
                        <>
                            {b.rows.map((l, i) => (
                                <div className="lineitem" key={i}>
                                    <ProductPhoto p={l.p} />
                                    <div>
                                        <div className="linefirst">
                                            <b>
                                                {l.qty} × {l.p.name}
                                            </b>
                                            <b>{rupiah(l.amount)}</b>
                                        </div>
                                        {l.p.category !== 'Roti' && (
                                            <small>{describe(l)}</small>
                                        )}
                                        {cart && (
                                            <div className="lineedit">
                                                <button
                                                    onClick={() =>
                                                        b.customize(l.p, i)
                                                    }
                                                >
                                                    Ubah
                                                </button>
                                                <Stepper
                                                    value={l.qty}
                                                    max={
                                                        99 -
                                                        b.count(l.id) +
                                                        l.qty
                                                    }
                                                    onChange={(qty) =>
                                                        b.change(i, qty)
                                                    }
                                                />
                                                <button
                                                    aria-label={
                                                        'Hapus ' + l.p.name
                                                    }
                                                    onClick={() =>
                                                        b.change(i, 0)
                                                    }
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {store.shop.discount > 0 && (
                                <div className="brief">
                                    <span>Diskon {store.shop.discount}%</span>
                                    <span>−{rupiah(b.gross - b.total)}</span>
                                </div>
                            )}
                            <div className="brief sum">
                                <b>Total</b>
                                <strong>{rupiah(b.total)}</strong>
                            </div>
                            {cart ? (
                                <button
                                    className="btn"
                                    onClick={() => b.view('checkout')}
                                >
                                    Lanjut ke pembayaran
                                </button>
                            ) : (
                                <form
                                    className="fields"
                                    onSubmit={async (e) => {
                                        e.preventDefault()
                                        if (busy) return
                                        if (!name.trim()) {
                                            warn('Isi nama pemesan.')
                                            return
                                        }
                                        lock(true)
                                        warn('')
                                        try {
                                            if (!crypto.randomUUID)
                                                throw Error(
                                                    'Gunakan alamat HTTPS kedai atau localhost untuk memesan.',
                                                )
                                            const payload = JSON.stringify([
                                                name.trim(),
                                                seat,
                                                note,
                                                method,
                                                b.lines,
                                                b.total,
                                            ])
                                            if (
                                                request.current?.payload !==
                                                payload
                                            ) {
                                                request.current = {
                                                    id: crypto.randomUUID(),
                                                    payload,
                                                }
                                            }
                                            const order = await api<Order>(
                                                '/pesanan',
                                                {
                                                    customer: name.trim(),
                                                    seat,
                                                    note,
                                                    method:
                                                        method === 'Tunai'
                                                            ? 'tunai'
                                                            : 'qris',
                                                    request_id:
                                                        request.current.id,
                                                    items: b.lines,
                                                    total: b.total,
                                                },
                                            )
                                            request.current = null
                                            issued(order)
                                            write('')
                                            customer('')
                                            choose(store.seat)
                                            pay('Tunai')
                                            b.success()
                                        } catch (err) {
                                            warn((err as Error).message)
                                        } finally {
                                            lock(false)
                                        }
                                    }}
                                >
                                    <fieldset disabled={busy}>
                                        <label>
                                            Nama pemesan
                                            <input
                                                name="customer"
                                                autoComplete="given-name"
                                                required
                                                maxLength={50}
                                                value={name}
                                                onChange={(e) =>
                                                    customer(e.target.value)
                                                }
                                            />
                                        </label>
                                        {store.seat ? (
                                            <p className="seat-note">
                                                Pesanan untuk{' '}
                                                <strong>
                                                    Meja {store.seat}
                                                </strong>
                                                . Pindai QR baru jika pindah
                                                meja.
                                            </p>
                                        ) : (
                                            <label>
                                                Meja atau bawa pulang
                                                <select
                                                    name="seat"
                                                    value={seat}
                                                    onChange={(e) =>
                                                        choose(+e.target.value)
                                                    }
                                                >
                                                    {Array.from(
                                                        {
                                                            length:
                                                                store.shop
                                                                    .tables + 1,
                                                        },
                                                        (_, n) => (
                                                            <option
                                                                key={n}
                                                                value={n}
                                                            >
                                                                {place(n)}
                                                            </option>
                                                        ),
                                                    )}
                                                </select>
                                            </label>
                                        )}
                                        <label>
                                            Catatan (opsional)
                                            <input
                                                name="note"
                                                value={note}
                                                onChange={(e) =>
                                                    write(e.target.value)
                                                }
                                                maxLength={220}
                                                placeholder="Misalnya, roti dipotong dua"
                                            />
                                        </label>
                                        <Options
                                            label="Bayar di kasir"
                                            choices={['Tunai', 'QRIS simulasi']}
                                            current={method}
                                            select={pay}
                                        />
                                        <p className="payhint">
                                            Pesanan dibuat setelah kasir
                                            mengonfirmasi pembayaran.
                                        </p>
                                        {error && <p role="alert">{error}</p>}
                                        <button className="btn" disabled={busy}>
                                            {busy
                                                ? 'Mengirim…'
                                                : 'Kirim pesanan · ' +
                                                  rupiah(b.total)}
                                        </button>
                                    </fieldset>
                                </form>
                            )}
                        </>
                    )}
                </>
            )}
            {!detail && !checkout && (
                <div className="morelinks">
                    <a className="link" href="#menu" onClick={close}>
                        {cart ? 'Pilih menu lain' : 'Kembali ke menu'}
                    </a>
                    {cart && b.history && (
                        <button
                            className="link"
                            onClick={() => b.view('orders')}
                        >
                            Pesanan saya
                        </button>
                    )}
                </div>
            )}
        </dialog>
    )
}
