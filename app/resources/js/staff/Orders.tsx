import { useState } from 'react'
import { Receipt, printOrder, rupiah, place, type Order } from '../Cafe'
import {
    ClipboardList,
    Coffee,
    ChevronRight,
    Search,
    ReceiptText,
    Timer,
    CheckCheck,
    ScanLine,
    HandPlatter,
    type LucideIcon,
} from 'lucide-react'
import {
    type Panel,
    type Run,
    tag,
    labels,
    Blank,
    Stage,
} from '../staff/shared'
export function Queue({
    initial,
    p,
    list,
    run,
    history,
}: {
    p: Panel
    list: Order[]
    run: Run
    initial?: number
    history: boolean
}) {
    const [query, search] = useState(''),
        [filter, choose] = useState('Semua'),
        [id, pick] = useState<number | undefined>(initial)
    const options = history
        ? ['Semua', 'Selesai', 'Dibatalkan']
        : ['Semua', 'Belum bayar', 'Siap diambil']
    const rows = list.filter(
        (o) =>
            (filter === 'Semua' || labels[o.status] === filter) &&
            [tag(o.id), o.customer, place(o.seat)]
                .join(' ')
                .toLowerCase()
                .includes(query.toLowerCase().trim()),
    )
    const current = rows.find((o) => o.id === id) || rows[0]
    return (
        <div className="counter">
            <section className="surface requests">
                <label className="find">
                    <Search size={18} />
                    <input
                        type="search"
                        placeholder="Cari nomor, nama, atau meja"
                        aria-label="Cari pesanan"
                        value={query}
                        onChange={(e) => search(e.target.value)}
                    />
                </label>
                <div className="choose">
                    {options.map((k) => (
                        <button
                            key={k}
                            aria-pressed={filter === k}
                            onClick={() => choose(k)}
                        >
                            {k}{' '}
                            <span>
                                {k === 'Semua'
                                    ? list.length
                                    : list.filter((o) => labels[o.status] === k)
                                          .length}
                            </span>
                        </button>
                    ))}
                </div>
                <div className="orderlist">
                    {rows.map((o) => (
                        <button
                            key={o.id}
                            className="orderpick"
                            aria-pressed={current?.id === o.id}
                            onClick={() => {
                                pick(o.id)
                                if (matchMedia('(max-width:850px)').matches)
                                    document
                                        .querySelector('.detail')
                                        ?.scrollIntoView()
                            }}
                        >
                            <span className="number">{tag(o.id)}</span>
                            <span>
                                <b>{o.customer}</b>
                                <small>
                                    {place(o.seat)} ·{' '}
                                    {o.created_at.slice(11, 16)}
                                </small>
                            </span>
                            <Stage o={o} />
                            <b>{rupiah(o.total)}</b>
                            <ChevronRight size={16} />
                        </button>
                    ))}
                    {!rows.length && (
                        <Blank
                            title={
                                list.length
                                    ? 'Pesanan tidak ditemukan'
                                    : history
                                      ? 'Belum ada transaksi'
                                      : 'Belum ada pesanan aktif'
                            }
                            note={
                                list.length
                                    ? 'Coba nama atau filter lain.'
                                    : history
                                      ? 'Pilih tanggal lain.'
                                      : 'Pesanan dari meja akan muncul di sini.'
                            }
                        />
                    )}
                </div>
            </section>
            <section className="surface detail">
                <div className="sectionhead">
                    <h2>Detail pesanan</h2>
                    <ReceiptText size={20} />
                </div>
                {current ? (
                    <Ticket key={current.id} o={current} p={p} run={run} />
                ) : (
                    <Blank icon={ScanLine} title="Tidak ada pesanan terpilih" />
                )}
            </section>
        </div>
    )
}

export function Kitchen({ p, run }: { p: Panel; run: Run }) {
    const columns: [Order['status'], string, LucideIcon][] = [
        ['paid', 'Pesanan masuk', ClipboardList],
        ['making', 'Sedang dibuat', Coffee],
        ['ready', 'Siap diambil', HandPlatter],
    ]
    return (
        <div className="board">
            <div className="jump">
                {columns.map(([key, title]) => (
                    <a key={key} href={'#' + key}>
                        {title} (
                        {p.orders.filter((o) => o.status === key).length})
                    </a>
                ))}
            </div>
            {columns.map(([stage, title, Icon]) => {
                const list = p.orders
                    .filter((o) => o.status === stage)
                    .sort(
                        (a, b) =>
                            a.paid_at!.localeCompare(b.paid_at!) || a.id - b.id,
                    )
                return (
                    <section
                        key={stage}
                        id={stage}
                        className={'lane ' + stage}
                        style={{
                            gridRow: `1 / span ${1 + Math.max(1, list.length)}`,
                        }}
                    >
                        <div className="sectionhead">
                            <Icon size={20} />
                            <h2>{title}</h2>
                            <span>{list.length}</span>
                        </div>
                        {list.map((o) => (
                            <Ticket key={o.id} o={o} p={p} run={run} />
                        ))}
                        {!list.length && (
                            <Blank
                                icon={stage === 'ready' ? CheckCheck : Icon}
                                title={
                                    stage === 'paid'
                                        ? 'Menunggu pesanan'
                                        : stage === 'making'
                                          ? 'Belum ada yang dibuat'
                                          : 'Belum ada yang siap'
                                }
                            />
                        )}
                    </section>
                )
            })}
        </div>
    )
}

function Ticket({ o, p, run }: { o: Order; p: Panel; run: Run }) {
    const [cash, set] = useState('')
    const kitchen = p.user.role === 'barista',
        pos = p.user.role === 'kasir'
    const process = (status: string) =>
        run('/proses/' + o.id, { status, received: cash || null })
    const mins = Math.max(
        0,
        Math.floor(
            (Date.now() -
                Date.parse(
                    (o.paid_at || o.created_at).replace(' ', 'T') + '+07:00',
                )) /
                60000,
        ),
    )
    return (
        <article className="card fields">
            {kitchen ? (
                <>
                    <div className="stub">
                        <strong>{tag(o.id)}</strong>
                        <b>{place(o.seat)}</b>
                        <span className={mins >= 15 ? 'late' : ''}>
                            <Timer size={16} />
                            {mins} mnt
                        </span>
                    </div>
                    <div className="guest">{o.customer}</div>
                    {o.items.map((l, i) => (
                        <div key={i} className="drink">
                            <b>{l.qty}×</b>
                            <div>
                                {l.name}
                                <small>{l.variant}</small>
                            </div>
                        </div>
                    ))}
                    {o.note && <p className="memo">{o.note}</p>}
                </>
            ) : (
                <Receipt order={o} />
            )}

            {o.status === 'pending' && (
                <>
                    {' '}
                    {o.method === 'tunai' && (
                        <label>
                            Uang diterima (Rp)
                            <input
                                inputMode="numeric"
                                value={cash}
                                onChange={(e) =>
                                    set(e.target.value.replace(/\D/g, ''))
                                }
                            />
                        </label>
                    )}
                    {o.method === 'tunai' && (
                        <div className="cashkeys">
                            {[
                                o.total,
                                ...[20000, 50000, 100000].filter(
                                    (v) => v > o.total,
                                ),
                            ].map((v, i) => (
                                <button key={v} onClick={() => set(String(v))}>
                                    {i ? rupiah(v) : 'Uang pas'}
                                </button>
                            ))}
                        </div>
                    )}
                    {Number(cash) >= o.total && (
                        <p>Kembali {rupiah(Number(cash) - o.total)}</p>
                    )}
                    <button
                        className="btn"
                        disabled={
                            !p.shift ||
                            (o.method === 'tunai' && Number(cash) < o.total)
                        }
                        onClick={() => process('paid')}
                    >
                        {p.shift
                            ? o.method === 'tunai'
                                ? 'Terima pembayaran'
                                : 'Konfirmasi QRIS simulasi'
                            : 'Buka shift untuk menerima'}
                    </button>
                    <button
                        className="link"
                        onClick={() =>
                            confirm('Batalkan pesanan #' + o.id + '?') &&
                            process('cancelled')
                        }
                    >
                        Batalkan pesanan
                    </button>
                </>
            )}
            {!pos && o.status === 'paid' && (
                <button className="btn" onClick={() => process('making')}>
                    Mulai buat
                </button>
            )}
            {!pos && o.status === 'making' && (
                <button className="btn" onClick={() => process('ready')}>
                    Siap diambil
                </button>
            )}
            {o.status === 'ready' && (
                <button className="btn" onClick={() => process('done')}>
                    Sudah diserahkan
                </button>
            )}
            {!kitchen && o.paid_at && (
                <button className="link" onClick={() => printOrder(o)}>
                    Cetak struk
                </button>
            )}
        </article>
    )
}
