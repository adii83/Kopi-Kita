import koleksi from '../../images/koleksi.webp'
import { Stock } from '../Stock'
import { type FormEvent } from 'react'
import { type Order, type Product, type Shop, statuses } from '../Cafe'
import { Inbox, type LucideIcon } from 'lucide-react'
export type Person = {
    id: number
    name: string
    email: string
    role: 'admin' | 'barista' | 'kasir'
    active: boolean
}

export type Panel = {
    week: { day: string; amount: number }[]
    services: Record<string, string>
    qrOrigin?: string | null
    user: Person
    orders: Order[]
    shift: { id: number; opened: string } | null
    date: string
    products: Product[]
    shop: Shop
    staff: Person[]
    logs: { name: string; event: string; at: string }[]
    monthly: number
}

export type Run = (path: string, data: unknown) => Promise<boolean>

export const values = (e: FormEvent<HTMLFormElement>) =>
    Object.fromEntries(new FormData(e.currentTarget))

export const prettyDate = (date: string, short = false) =>
    new Date(date + 'T12:00:00').toLocaleDateString(
        'id-ID',
        short
            ? { weekday: 'short' }
            : {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
              },
    )

export const tag = (id: number) => '#' + String(id).padStart(3, '0')

export const totalItems = (o: Order) =>
    o.items.reduce((sum, item) => sum + item.qty, 0)

export const labels = {
    ...statuses,
    pending: 'Belum bayar',
    paid: 'Sudah bayar',
}

export function Thumb({ photo }: { photo: number }) {
    return (
        <span className="thumb">
            {photo >= 3 ? (
                <Stock index={photo - 3} />
            ) : (
                <img
                    src={koleksi}
                    alt=""
                    style={{
                        transform: 'translateX(-' + (photo * 100) / 3 + '%)',
                    }}
                />
            )}
        </span>
    )
}

export function Blank({
    title,
    note,
    icon: Icon = Inbox,
}: {
    title: string
    note?: string
    icon?: LucideIcon
}) {
    return (
        <div className="blank">
            <Icon size={32} strokeWidth={1.35} />
            <b>{title}</b>
            {note && <span>{note}</span>}
        </div>
    )
}

export function Stage({ o }: { o: Order }) {
    return <span className={'stagepill ' + o.status}>{labels[o.status]}</span>
}
