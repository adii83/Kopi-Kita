import { ArrowLeft, Download, ArrowDown } from 'lucide-react'
import '../../css/guide.css'

const palette = [
    ['Pinus', '#123F32', 'Logo dan tombol'],
    ['Kertas', '#FAF7F0', 'Latar sampul'],
    ['Jeruk', '#FF7846', 'Aksen grafis'],
    ['Tinta', '#20241F', 'Teks di atas putih'],
]
const marks = [
    ['kopikita-emas', 'Logo utama'],
    ['simbol', 'Monogram'],
    ['huruf-krem', 'Nama kedai'],
]

export default function Identitas() {
    return (
        <main className="guide">
            <div className="wrap bar">
                <a href="/">
                    <ArrowLeft size={16} />
                    Kembali ke kedai
                </a>
                <img
                    src="/brand/kopikita.svg"
                    width="164"
                    height="44"
                    alt="KopiKita"
                />
            </div>
            <div className="cover">
                <img src="/brand/aren.webp" width="1774" height="887" alt="" />
                <div>
                    <img
                        src="/brand/simbol-emas.svg"
                        width="92"
                        height="110"
                        alt="Monogram dua K"
                    />
                    <h1>
                        Identitas <em>KopiKita</em>
                    </h1>
                </div>
            </div>
            <div className="wrap">
                <section>
                    <h2>01 / Lambang dan nama</h2>
                    <p>
                        Dua K yang saling bercermin berbagi satu garis tegak.
                        Bingkainya mengikuti lengkung jendela kedai. Di web,
                        monogram berdampingan dengan nama dalam huruf Outfit
                        tebal. Paket unduhan memuat versi klasik untuk cetak.
                        Unduh logo lengkap, monogram, atau tulisan KopiKita
                        dengan memilih gambar di bawah.
                    </p>
                    <div className="marks">
                        {marks.map(([name, label]) => (
                            <a
                                key={name}
                                href={'/brand/' + name + '.svg'}
                                download
                            >
                                <img
                                    src={'/brand/' + name + '.svg'}
                                    width={name === 'simbol' ? 100 : 447}
                                    height="120"
                                    alt={label}
                                />
                                <span>
                                    SVG <Download size={14} />
                                </span>
                            </a>
                        ))}
                    </div>
                    <div className="download">
                        <p>
                            Lebar minimal logo 144 px. Gunakan monogram mulai 40
                            px dan ikon ringkas di bawahnya. Sisakan setengah
                            lebar monogram di setiap sisi.
                        </p>
                        <a href="/brand/kopikita.zip" className="btn" download>
                            Unduh logo klasik <Download size={17} />
                        </a>
                    </div>
                </section>
                <section>
                    <h2>02 / Palet warna</h2>
                    <div className="palette">
                        {palette.map(([label, hex, usage], i) => (
                            <div
                                key={hex}
                                style={{
                                    backgroundColor: hex,
                                    color:
                                        i === 0 || i === 3
                                            ? 'var(--cream)'
                                            : 'var(--ink)',
                                }}
                            >
                                <strong>{label}</strong>
                                {hex}
                                <small>{usage}</small>
                            </div>
                        ))}
                    </div>
                </section>
                <section>
                    <h2>03 / Tipografi</h2>
                    <div className="type">
                        <span>Anton</span>
                        <h3>
                            Satu meja, <em>banyak cerita.</em>
                        </h3>
                    </div>
                    <div className="type">
                        <span>Outfit</span>
                        <b>Kopi Susu Aren · Rp24.000</b>
                    </div>
                </section>
                <section>
                    <h2>04 / Interaksi</h2>
                    <div className="samples">
                        <a className="btn" href="/#menu">
                            Lihat menu <ArrowDown size={16} />
                        </a>
                        <a className="btn gold" href="/#cerita">
                            Cerita kami <ArrowDown size={16} />
                        </a>
                        <button className="btn" disabled>
                            Habis
                        </button>
                    </div>
                    <p>
                        Utamakan satu tindakan per bagian. Pertahankan area
                        sentuh minimal 44 × 44 px dan garis fokus keyboard.
                    </p>
                </section>
            </div>
        </main>
    )
}
