import { useEffect, useState, useRef } from 'react'
import { api } from '../Cafe'
import {
    LayoutDashboard,
    ClipboardList,
    History,
    Coffee,
    Store,
    Users,
    ChartColumn,
    ScrollText,
    Blocks,
    LogOut,
    CalendarDays,
    Plus,
    Maximize,
    CircleCheck,
    WalletCards,
    type LucideIcon,
} from 'lucide-react'
import { Wordmark } from '../Brand'
import { Services } from '../Services'
import {
    type Panel,
    type Run,
    values,
    prettyDate,
    Blank,
} from '../staff/shared'
import { Overview, Directory, Settings, Report } from '../staff/Admin'
import { Queue, Kitchen } from '../staff/Orders'

const storageKey = 'kopikita.staff.tab'

// A new window can inherit a copy of the opener's sessionStorage.
// Only a reload of the staff page should restore the previous login.
function restoreLogin() {
    const [navigation] = performance.getEntriesByType('navigation')
    if ((navigation as PerformanceNavigationTiming)?.type === 'reload') {
        return sessionStorage.getItem(storageKey)
    }
    sessionStorage.removeItem(storageKey)
    return null
}

function endLogin() {
    sessionStorage.removeItem(storageKey)
    location.reload()
}

const icons: Record<string, LucideIcon> = {
    Ringkasan: LayoutDashboard,
    Antrean: ClipboardList,
    Riwayat: History,
    Menu: Coffee,
    Kedai: Store,
    Staf: Users,
    Laporan: ChartColumn,
    Aktivitas: ScrollText,
    Layanan: Blocks,
}

const logo = (
    <a href="/">
        <Wordmark />
    </a>
)

export default function Staf() {
    const [staffTab] = useState(restoreLogin)
    const [p, show] = useState<Panel | null | undefined>(staffTab ? undefined : null),
        [orderId, focusOrder] = useState<number>(),
        [date, setDate] = useState(''),
        [tab, select] = useState(''),
        [version, refresh] = useState(0),
        [error, warn] = useState(''),
        [message, notify] = useState(''),
        [offline, network] = useState(false)
    useEffect(() => {
        if (!staffTab) return
        let live = true,
            timer: number
        async function load() {
            try {
                const res = await api<Panel>(
                    '/panel?date=' + date,
                    undefined,
                    staffTab ?? undefined,
                )
                if (!live) return
                show(res)
                network(false)
            } catch (err) {
                if (!live) return
                const msg = (err as Error).message
                if (
                    msg === 'Masuk kembali' ||
                    msg === 'Hak akses tidak sesuai.'
                ) {
                    endLogin()
                    return
                }
                network(true)
            }
            if (live) timer = window.setTimeout(load, 4500)
        }
        load()
        return () => {
            live = false
            clearTimeout(timer)
        }
    }, [date, version, staffTab])
    useEffect(() => {
        if (message) {
            const t = setTimeout(() => notify(''), 2600)
            return () => clearTimeout(t)
        }
    }, [message])
    const submitting = useRef(false)
    const run: Run = async (path, data) => {
        if (submitting.current) return false
        submitting.current = true
        warn('')
        notify('')
        try {
            if (path === '/masuk') {
                const result = await api<{ tab: string }>(path, data)
                sessionStorage.setItem(storageKey, result.tab)
                location.reload()
                return true
            }
            await api(path, data, staffTab ?? undefined)
            if (path === '/keluar') {
                endLogin()
                return true
            }
            refresh((v) => v + 1)
            notify('Perubahan tersimpan.')
            return true
        } catch (err) {
            warn((err as Error).message)
            return false
        } finally {
            submitting.current = false
        }
    }
    const alert = error ? (
        <p role="alert" onClick={() => warn('')}>
            {error}
        </p>
    ) : null
    if (p === undefined)
        return (
            <main className="wrap desk">
                {offline
                    ? 'Koneksi terputus. Mencoba kembali…'
                    : 'Membuka ruang staf…'}
            </main>
        )
    if (!p)
        return (
            <main className="sign">
                <div>
                    <div className="login">
                        {logo}
                        <h1>
                            Ruang <em>staf</em>
                        </h1>
                        <form
                            className="fields"
                            onSubmit={(e) => {
                                e.preventDefault()
                                run('/masuk', values(e)).catch(() => {})
                            }}
                        >
                            <label>
                                Email
                                <input
                                    required
                                    type="email"
                                    autoComplete="username"
                                    name="email"
                                />
                            </label>
                            <label>
                                Kata sandi
                                <input
                                    required
                                    type="password"
                                    autoComplete="current-password"
                                    name="password"
                                />
                            </label>
                            {alert}
                            <button className="btn">Masuk</button>
                        </form>
                        <a className="link" href="/">
                            Kembali ke kedai
                        </a>
                    </div>
                </div>
                <img alt="" src="/kedai/teras-jogja.webp" />
            </main>
        )
    const admin = p.user.role === 'admin',
        barista = p.user.role === 'barista'
    const selected = tab || (admin ? 'Ringkasan' : 'Antrean')
    const history = selected === 'Riwayat',
        queue = selected === 'Antrean'
    const tabs = [
        ...(admin ? ['Ringkasan'] : []),
        'Antrean',
        ...(!barista ? ['Riwayat'] : []),
        ...(admin ? ['Laporan', 'Menu', 'Staf', 'Kedai', 'Aktivitas'] : []),
        'Layanan',
    ]
    const go = (t: string, id?: number) => {
        focusOrder(id)
        select(t)
        warn('')
        if (!['Laporan', 'Riwayat'].includes(t)) setDate('')
    }
    const list = history
        ? p.orders.filter(
              (o) =>
                  o.created_at.startsWith(p.date) ||
                  o.paid_at?.startsWith(p.date),
          )
        : p.orders
              .filter((o) => !['done', 'cancelled'].includes(o.status))
              .reverse()
    const title = queue
        ? barista
            ? 'Antrean barista'
            : 'Antrean pesanan'
        : selected === 'Ringkasan'
          ? 'Kedai hari ini'
          : selected === 'Riwayat'
            ? 'Riwayat pesanan'
            : selected
    return (
        <div className={'work ' + p.user.role}>
            <aside className="rail">
                <a href="/" className="brand">
                    <Wordmark light />
                </a>
                {admin && (
                    <select
                        className="mobiletabs"
                        value={selected}
                        onChange={(e) => go(e.target.value)}
                        aria-label="Halaman admin"
                    >
                        {tabs.map((t) => (
                            <option key={t}>{t}</option>
                        ))}
                    </select>
                )}
                <div className="tabs" aria-label="Navigasi staf" role="group">
                    {tabs.map((t) => {
                        const Icon = icons[t]
                        return (
                            <button
                                key={t}
                                aria-pressed={selected === t}
                                onClick={() => go(t)}
                            >
                                <Icon size={18} />
                                {t}
                            </button>
                        )
                    })}
                </div>
                <div className="identity">
                    <span className="avatar">{p.user.name[0]}</span>
                    <span>
                        {p.user.name}
                        <small>
                            {admin
                                ? 'Pengelola'
                                : barista
                                  ? 'Produksi'
                                  : p.shift
                                    ? 'Shift aktif'
                                    : 'Shift tutup'}
                        </small>
                    </span>
                    <button
                        aria-label="Keluar"
                        title="Keluar"
                        onClick={() => run('/keluar', {})}
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>
            <main className="desk">
                <div className="headrow">
                    <div>
                        <div className="dateline">
                            <span className={offline ? 'dot off' : 'dot'} />
                            {offline
                                ? 'Terputus'
                                : admin
                                  ? 'Admin'
                                  : barista
                                    ? 'Barista'
                                    : 'Kasir'}
                            <span> / </span>
                            {prettyDate(p.date)}
                        </div>
                        <h1>{title}</h1>
                    </div>
                    <div className="actions">
                        {(history || selected === 'Laporan') && (
                            <label className="datepick">
                                <CalendarDays size={17} />
                                <input
                                    aria-label="Tanggal"
                                    type="date"
                                    value={date || p.date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </label>
                        )}
                        {selected === 'Ringkasan' && (
                            <button
                                className="soft"
                                onClick={() => go('Laporan')}
                            >
                                <ChartColumn size={17} />
                                Lihat laporan
                            </button>
                        )}
                        {queue && !barista && (
                            <>
                                <button
                                    className="soft"
                                    onClick={() =>
                                        run('/shift', { open: !p.shift })
                                    }
                                >
                                    <WalletCards size={18} />
                                    {p.shift ? 'Tutup shift' : 'Buka shift'}
                                </button>
                                <a
                                    className="btn"
                                    href="/#menu"
                                    target="_blank"
                                    rel="noopener"
                                >
                                    <Plus size={19} />
                                    Pesanan baru
                                </a>
                            </>
                        )}
                        {barista && (
                            <>
                                <Clock />
                                <button
                                    className="soft"
                                    aria-label="Layar penuh"
                                    onClick={() =>
                                        document.fullscreenElement
                                            ? document.exitFullscreen()
                                            : document.documentElement
                                                  .requestFullscreen()
                                                  .catch(() =>
                                                      warn(
                                                          'Layar penuh tidak tersedia.',
                                                      ),
                                                  )
                                    }
                                >
                                    <Maximize size={18} />
                                </button>
                            </>
                        )}
                    </div>
                </div>
                {offline ? (
                    <p role="alert">Koneksi terputus. Menunggu data terbaru…</p>
                ) : (
                    alert
                )}
                {message && (
                    <p role="status">
                        <CircleCheck size={16} />
                        {message}
                    </p>
                )}
                {admin && selected === 'Ringkasan' && (
                    <Overview p={p} go={go} />
                )}
                {queue && barista && <Kitchen p={p} run={run} />}
                {(history || queue) && !barista && (
                    <Queue
                        initial={orderId}
                        key={selected}
                        p={p}
                        list={list}
                        history={history}
                        run={run}
                    />
                )}
                {admin && ['Menu', 'Staf'].includes(selected) && (
                    <Directory
                        error={error}
                        clear={() => warn('')}
                        key={selected}
                        menu={selected === 'Menu'}
                        p={p}
                        run={run}
                    />
                )}
                {admin && selected === 'Kedai' && (
                    <Settings shop={p.shop} run={run} qrOrigin={p.qrOrigin} />
                )}
                {admin && selected === 'Laporan' && <Report p={p} />}
                {admin && selected === 'Aktivitas' && (
                    <section className="surface">
                        {p.logs.map((l, i) => (
                            <div className="pair" key={i}>
                                {l.name} · {l.event}
                                <small>{l.at}</small>
                            </div>
                        ))}
                        {!p.logs.length && (
                            <Blank title="Belum ada aktivitas" />
                        )}
                    </section>
                )}
                {selected === 'Layanan' && (
                    <Services urls={p.services} admin={admin} />
                )}
            </main>
        </div>
    )
}

function Clock() {
    const [now, set] = useState(() => new Date())
    useEffect(() => {
        const t = setInterval(() => set(new Date()), 1000)
        return () => clearInterval(t)
    }, [])
    return (
        <time>
            {now
                .toLocaleTimeString('id-ID', {
                    timeZone: 'Asia/Jakarta',
                    hour: '2-digit',
                    minute: '2-digit',
                })
                .replace('.', ':')}{' '}
            WIB
        </time>
    )
}
