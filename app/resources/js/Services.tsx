import {
    ArrowUpRight,
    Cloud,
    Activity,
    Wifi,
    ChartNoAxesCombined,
} from 'lucide-react'
const tools = [
    { name: 'Nextcloud', hint: 'Berkas bersama untuk tim kedai', icon: Cloud },
    {
        name: 'Status layanan',
        hint: 'Ketersediaan aplikasi di Uptime Kuma',
        icon: Activity,
    },
    {
        name: 'WiFi tamu',
        hint: 'Kelola akun hotspot di daloRADIUS',
        icon: Wifi,
        restricted: true,
    },
    {
        name: 'Zabbix',
        hint: 'Pantau router dan server',
        icon: ChartNoAxesCombined,
        restricted: true,
    },
]
export function Services({
    urls,
    admin,
}: {
    urls: Record<string, string>
    admin: boolean
}) {
    return (
        <section className="servicebook" aria-label="Portal layanan kedai">
            {tools
                .filter((t) => !t.restricted || admin)
                .map(({ name, hint, icon: Icon }) => (
                    <div key={name}>
                        <Icon size={25} />
                        <div>
                            <h2>{name}</h2>
                            <p>{hint}</p>
                        </div>
                        {urls[name] ? (
                            <a
                                href={urls[name]}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={'Buka ' + name}
                            >
                                Buka <ArrowUpRight size={17} />
                            </a>
                        ) : (
                            <small>Belum dikonfigurasi</small>
                        )}
                    </div>
                ))}
        </section>
    )
}
