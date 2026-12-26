import photos from './stock.json'

export const photoNames = photos.map(([name]) => name)

export function Stock({ index }: { index: number }) {
    return (
        <img
            className="stock"
            alt=""
            decoding="async"
            loading="lazy"
            src={'/kedai/' + photos[index][1] + '.webp'}
        />
    )
}
