import '../css/app.css'
import '../css/operasi.css'
import '../css/dashboard.css'
import '../css/orders.css'
import '../css/kedai.css'
import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'

const pages = {
    Kedai: () => import('./Pages/Kedai'),
    Staf: () => import('./Pages/Staf'),
    Identitas: () => import('./Pages/Identitas'),
}
createInertiaApp({
    resolve: async (name) =>
        (await pages[name as keyof typeof pages]()).default,
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />)
    },
})
