import { useState, useRef, useEffect } from 'react'
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    MoveRight,
    Search,
    Menu,
    X,
    Plus,
    ShoppingBag,
    ArrowUp,
} from 'lucide-react'

import '../../css/motion.css'
import '../../css/landing.css'
import { Star, QrCode, Coffee, ReceiptText } from 'lucide-react'
import { Wordmark, Burst } from '../Brand'
import { Cart, ProductPhoto, useBasket, rupiah, type Store } from '../Cafe'
function CoffeeHero({ onSelect }: { onSelect?: () => void }) {
    const frame = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const el = frame.current!
        const media = window.matchMedia(
            '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)',
        )
        let raf = 0
        function reset() {
            cancelAnimationFrame(raf)
            el.style.removeProperty('--drift-x')
            el.style.removeProperty('--drift-y')
        }
        function move(e: PointerEvent) {
            if (e.pointerType !== 'mouse' || !media.matches) return
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                const box = el.getBoundingClientRect()
                el.style.setProperty(
                    '--drift-x',
                    ((e.clientX - box.left) / box.width - 0.5) * 18 + 'px',
                )
                el.style.setProperty(
                    '--drift-y',
                    ((e.clientY - box.top) / box.height - 0.5) * 14 + 'px',
                )
            })
        }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', reset)
        el.addEventListener('pointercancel', reset)
        media.addEventListener('change', reset)
        return () => {
            reset()
            el.removeEventListener('pointermove', move)
            el.removeEventListener('pointerleave', reset)
            el.removeEventListener('pointercancel', reset)
            media.removeEventListener('change', reset)
        }
    }, [])
    const photo = (
        <img
            src="/brand/kopi-susu.webp"
            alt="Kopi susu gula aren dengan es dalam gelas KopiKita"
            width="1254"
            height="1254"
            fetchPriority="high"
        />
    )
    return (
        <div ref={frame} className="splash">
            {onSelect ? (
                <button
                    type="button"
                    className="coffee-focus"
                    aria-label="Pilih Kopi Susu Aren dari sampul"
                    onClick={onSelect}
                >
                    {photo}
                </button>
            ) : (
                <div className="coffee-focus">{photo}</div>
            )}
        </div>
    )
}
const links = [
    ['beranda', 'Beranda'],
    ['menu', 'Menu'],
    ['cerita', 'Cerita kami'],
    ['ulasan', 'Ulasan'],
]

const scenes = [
    ['Teras KopiKita', '/kedai/teras-jogja.webp'],
    ['Di balik bar', '/kedai/bar.webp'],
    ['Kopi dan kroisan', '/kedai/pastri.webp'],
]
function Photo({ index }: { index: number }) {
    const [title, src] = scenes[index]
    return (
        <div className="scene">
            <img className="stock" alt={title} src={src} loading="lazy" />
        </div>
    )
}

const steps = [
    [
        QrCode,
        'Pindai QR meja',
        'Buka kamera dan pindai kode di meja. Untuk bawa pulang, langsung pilih menu.',
    ],
    [
        ReceiptText,
        'Pesan dan bayar',
        'Atur ukuran, gula, dan es. Tunjukkan nomor pesanan ke kasir untuk membayar.',
    ],
    [
        Coffee,
        'Ambil di bar',
        'Buka Pesanan saya di perangkat ini. Saat statusnya Siap diambil, temui barista di bar.',
    ],
] as const

export default function Kedai(store: Store) {
    const { products: menu, shop, seat } = store
    const featured = menu.find(
        (p) =>
            p.name === 'Kopi Susu Aren' && p.category === 'Kopi' && p.available,
    )
    const [reviews, updateReviews] = useState(
        store.reviews ?? { count: 0, points: 0, highlights: {} },
    )
    const basket = useBasket(store)
    const { qty, total, view, customize, count, history } = basket
    const [slide, setSlide] = useState(0)
    const gallery = useRef<HTMLDialogElement>(null)
    const current = scenes[slide]
    const advance = (direction: number) =>
        setSlide((i) => (i + direction + scenes.length) % scenes.length)
    const controls = (
        <div className="slide-controls">
            <div className="index" aria-live="polite" aria-atomic="true">
                0{slide + 1}{' '}
                <span className="track">
                    <i
                        style={{
                            transform: 'translateX(' + slide * 100 + '%)',
                        }}
                    />
                </span>{' '}
                <span>03</span>
                <small>{current[0]} · Visual konsep</small>
            </div>
            <div className="arrows">
                <button
                    aria-label="Foto sebelumnya"
                    onClick={() => advance(-1)}
                >
                    <ChevronLeft />
                </button>
                <button aria-label="Foto berikutnya" onClick={() => advance(1)}>
                    <ChevronRight />
                </button>
            </div>
        </div>
    )
    const [search, find] = useState('')
    const [filter, setFilter] = useState('Semua')
    const visible = menu.filter(
        (p) =>
            (filter === 'Semua' || filter === p.category) &&
            p.name.toLowerCase().includes(search.trim().toLowerCase()),
    )
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState('beranda')
    const navButton = useRef<HTMLButtonElement>(null)
    useEffect(() => {
        const sections = links.map(([id]) => document.getElementById(id)!)
        function sync() {
            const section = sections
                .filter(
                    (el) =>
                        el.getBoundingClientRect().top <=
                        window.innerHeight * 0.35,
                )
                .at(-1)
            setActive(
                window.scrollY + innerHeight >=
                    document.documentElement.scrollHeight - 2
                    ? 'ulasan'
                    : section?.id || 'beranda',
            )
        }
        const target = document.getElementById(location.hash.slice(1))
        target?.scrollIntoView({ behavior: 'instant' })
        sync()
        window.addEventListener('scroll', sync, { passive: true })
        return () => window.removeEventListener('scroll', sync)
    }, [])

    return (
        <div id="beranda">
            <a href="#menu" className="skip">
                Langsung ke menu
            </a>
            <header
                onKeyDown={(e) => {
                    if (open && e.key === 'Escape') {
                        setOpen(false)
                        navButton.current?.focus()
                    }
                }}
                onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget))
                        setOpen(false)
                }}
            >
                <div className="wrap bar">
                    <a
                        href="#beranda"
                        className="logo"
                        onClick={() => setOpen(false)}
                    >
                        <Wordmark />
                    </a>
                    <button
                        type="button"
                        className="hamb"
                        aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'}
                        ref={navButton}
                        aria-expanded={open}
                        aria-controls="navigation"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X /> : <Menu />}
                    </button>
                    <nav id="navigation" className={open ? 'visible' : ''}>
                        {links.map(([hash, title]) => (
                            <a
                                key={hash}
                                href={'#' + hash}
                                aria-current={
                                    active === hash ? 'location' : undefined
                                }
                                onClick={() => setOpen(false)}
                            >
                                {title}
                            </a>
                        ))}
                        <button
                            onClick={() => {
                                setOpen(false)
                                gallery.current?.showModal()
                            }}
                        >
                            Galeri
                        </button>
                        {history && (
                            <button
                                onClick={() => {
                                    setOpen(false)
                                    view('orders')
                                }}
                            >
                                Pesanan saya
                            </button>
                        )}
                    </nav>
                    <button
                        className={seat ? 'btn bag seated' : 'btn bag'}
                        aria-label={`Keranjang, ${qty} produk`}
                        onClick={() => {
                            setOpen(false)
                            view('cart')
                        }}
                    >
                        <ShoppingBag size={18} />
                        <b>{seat ? 'Meja ' + seat : 'Keranjang'}</b>{' '}
                        <span aria-live="polite">{qty}</span>
                    </button>
                </div>
            </header>
            <main>
                <section className="feature" aria-label="KopiKita">
                    <div className="wrap featuregrid">
                        <div className="invitation">
                            <div className="origin">
                                <Burst />{' '}
                                {seat
                                    ? 'Selamat datang di meja ' + seat
                                    : 'Kedai kopi & roti'}
                            </div>
                            <h1>
                                <em>Satu meja,</em>
                                <br /> <em>banyak</em>{' '}
                                <span>
                                    cerita.
                                    <svg
                                        viewBox="0 0 300 26"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M4 22Q132 -6 294 12Q308 16 281 17Q144 9 16 26Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                </span>
                            </h1>
                            <p>
                                Kopi susu gula aren, roti hangat, dan waktu buat
                                ngobrol sedikit lebih lama.
                            </p>
                            <div className="calls">
                                <a
                                    className="roundcta"
                                    href="#menu"
                                    onClick={() => {
                                        setFilter('Semua')
                                        find('')
                                    }}
                                >
                                    Lihat menu{' '}
                                    <span>
                                        <ArrowUpRight size={20} />
                                    </span>
                                </a>
                                <a className="tour" href="#cerita">
                                    Cerita kami <MoveRight size={18} />
                                </a>
                            </div>
                        </div>
                        <CoffeeHero
                            onSelect={
                                featured ? () => customize(featured) : undefined
                            }
                        />
                    </div>
                </section>
                <div className="ribbon" aria-label="Pilih jenis menu">
                    {[
                        ['Kopi', 'Kopi'],
                        ['Nonkopi', 'Nonkopi'],
                        ['Roti', 'Roti hangat'],
                    ].map(([category, label]) => (
                        <span key={category}>
                            <Burst />
                            <a
                                href="#menu"
                                onClick={() => {
                                    find('')
                                    setFilter(category)
                                }}
                            >
                                {label}
                            </a>
                        </span>
                    ))}
                    <Burst />
                </div>
                <section className="wrap catalog" id="menu">
                    {seat > 0 && (
                        <div className="table-flag">
                            <strong>
                                <QrCode size={19} /> Meja {seat}
                            </strong>
                            <span>Pesananmu tercatat untuk meja ini.</span>
                        </div>
                    )}
                    <div className="menuhead">
                        <h2>Mau pesan apa?</h2>
                        <label className="catalogsearch">
                            <Search size={18} />
                            <input
                                type="search"
                                aria-label="Cari menu"
                                placeholder="Cari menu"
                                value={search}
                                onChange={(e) => find(e.target.value)}
                            />
                        </label>
                    </div>
                    <div className="catalogbar">
                        <div
                            className="filters"
                            role="group"
                            aria-label="Kategori menu"
                        >
                            {['Semua', 'Kopi', 'Nonkopi', 'Roti'].map((f) => (
                                <button
                                    key={f}
                                    aria-pressed={filter === f}
                                    onClick={() => setFilter(f)}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>
                    {shop.discount > 0 && (
                        <p className="promo">
                            Diskon {shop.discount}% untuk semua menu. Potongan
                            dihitung di keranjang.
                        </p>
                    )}
                    {!visible.length && (
                        <div className="emptylist">
                            <p>Menu tidak ditemukan.</p>
                            <button
                                className="link"
                                onClick={() => {
                                    find('')
                                    setFilter('Semua')
                                }}
                            >
                                Lihat semua menu
                            </button>
                        </div>
                    )}
                    <div className="choices">
                        <div className="products">
                            {visible.map((p) => (
                                <article key={p.id} className="product">
                                    <ProductPhoto p={p} />
                                    <div className="productinfo">
                                        <h3>
                                            <button
                                                aria-label={'Lihat ' + p.name}
                                                onClick={() => customize(p)}
                                            >
                                                {p.name}
                                            </button>
                                        </h3>
                                        <p>{p.description}</p>
                                        <div className="buy">
                                            <b>{rupiah(p.price)}</b>
                                            {p.available ? (
                                                <button
                                                    className="circle"
                                                    aria-label={
                                                        'Pilih ' + p.name
                                                    }
                                                    onClick={() => customize(p)}
                                                >
                                                    {count(p.id) > 0 && (
                                                        <span>
                                                            {count(p.id)}
                                                        </span>
                                                    )}
                                                    <Plus size={19} />
                                                </button>
                                            ) : (
                                                <span>Habis</span>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                        {(qty > 0 || history) && (
                            <div className="orderbar">
                                {history && (
                                    <button onClick={() => view('orders')}>
                                        Pesanan saya
                                    </button>
                                )}
                                {qty > 0 && (
                                    <button
                                        className="btn"
                                        onClick={() => view('cart')}
                                    >
                                        <ShoppingBag size={17} />
                                        Keranjang ({qty}) · {rupiah(total)}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </section>
                <section className="guide-order wrap" id="cara">
                    <div className="origin">
                        <Burst /> Cara pesan
                    </div>
                    <h2>Dari meja ke bar.</h2>
                    <ol>
                        {steps.map(([Icon, title, desc], i) => (
                            <li key={title}>
                                <div>
                                    <Icon size={27} />
                                    <span>0{i + 1}</span>
                                </div>
                                <h3>{title}</h3>
                                <p>{desc}</p>
                            </li>
                        ))}
                    </ol>
                </section>
                <section className="story" id="cerita">
                    <div className="wrap">
                        <button
                            className="portrait"
                            aria-label="Buka foto teras KopiKita"
                            onClick={() => {
                                setSlide(0)
                                gallery.current?.showModal()
                            }}
                        >
                            <Photo index={0} />
                            <span className="photo-credit">
                                Galeri KopiKita <ArrowUpRight size={16} />
                            </span>
                        </button>
                        <div className="prose">
                            <div className="origin">
                                <Burst />
                                Cerita kami
                            </div>
                            <h2>
                                Seduh pelan,
                                <br />
                                duduk lama.
                            </h2>
                            <p>
                                Dua huruf K di lambang kami berbagi satu garis.
                                Satu untuk kopi, satu untuk kita yang duduk
                                berhadapan di meja yang sama.
                            </p>
                            <div className="calls">
                                <button
                                    className="roundcta"
                                    onClick={() => {
                                        setSlide(0)
                                        gallery.current?.showModal()
                                    }}
                                >
                                    Lihat galeri{' '}
                                    <span>
                                        <ArrowUpRight size={19} />
                                    </span>
                                </button>
                                <a className="tour" href="/identitas">
                                    Identitas kedai
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
                <section id="ulasan" className="feedback">
                    <div className="wrap">
                        <div>
                            <div className="origin">
                                <Burst /> Ulasan pelanggan
                            </div>
                            <h2>Menurut kamu?</h2>
                            <p>
                                Setelah pesanan selesai, beri bintang lewat
                                Pesanan saya. Pilih satu hal yang paling kamu
                                sukai dari kunjunganmu.
                            </p>
                            {history ? (
                                <button
                                    className="roundcta"
                                    onClick={() => view('orders')}
                                >
                                    Pesanan saya{' '}
                                    <span>
                                        <ArrowUpRight />
                                    </span>
                                </button>
                            ) : (
                                <a className="roundcta" href="#menu">
                                    Pilih menu{' '}
                                    <span>
                                        <ArrowUpRight />
                                    </span>
                                </a>
                            )}
                        </div>
                        <div className="score" aria-live="polite">
                            {reviews.count ? (
                                <>
                                    <strong>
                                        <Star fill="currentColor" />{' '}
                                        {(
                                            reviews.points / reviews.count
                                        ).toLocaleString('id-ID', {
                                            minimumFractionDigits: 1,
                                            maximumFractionDigits: 1,
                                        })}{' '}
                                        / 5
                                    </strong>
                                    <p>Dari {reviews.count} pesanan selesai</p>
                                    {Object.entries(reviews.highlights).map(
                                        ([label, value]) => (
                                            <div key={label}>
                                                <span>{label}</span>
                                                <meter
                                                    min={0}
                                                    max={reviews.count}
                                                    value={value}
                                                    aria-label={label}
                                                />
                                                <b>{value}</b>
                                            </div>
                                        ),
                                    )}
                                </>
                            ) : (
                                <>
                                    <div className="stars" aria-hidden="true">
                                        {[1, 2, 3, 4, 5].map((n) => (
                                            <Star key={n} />
                                        ))}
                                    </div>
                                    <h3>Belum ada penilaian</h3>
                                    <p>
                                        Jadilah yang pertama memberi bintang
                                        untuk KopiKita.
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <footer className="wrap">
                <Wordmark />
                <div>
                    {[shop.hours, shop.address, shop.contact]
                        .filter(Boolean)
                        .join(' · ')}
                </div>
                <a href="#cara">Cara pesan</a>
                <a href="#beranda">
                    Ke atas <ArrowUp size={16} />
                </a>
            </footer>
            <dialog
                aria-label="Galeri kedai"
                onClose={() => {
                    if (
                        document.activeElement === document.body &&
                        navButton.current?.offsetWidth
                    )
                        navButton.current.focus()
                }}
                ref={gallery}
                className="gallery"
                onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') advance(-1)
                    if (e.key === 'ArrowRight') advance(1)
                }}
            >
                <Photo key={slide} index={slide} />
                <button
                    className="exit"
                    aria-label="Tutup galeri"
                    onClick={() => gallery.current?.close()}
                >
                    <X />
                </button>
                {controls}
            </dialog>
            <Cart basket={basket} store={store} onReview={updateReviews} />
        </div>
    )
}
