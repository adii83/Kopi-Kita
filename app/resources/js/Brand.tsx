export function Burst() {
    return (
        <svg
            viewBox="0 0 40 40"
            width="32"
            height="32"
            fill="currentColor"
            aria-hidden="true"
        >
            {Array.from({ length: 6 }, (_, i) => (
                <rect
                    key={i}
                    x="17"
                    y="0"
                    width="6"
                    height="40"
                    rx="1"
                    transform={'rotate(' + i * 30 + ' 20 20)'}
                />
            ))}
        </svg>
    )
}
export function Wordmark({ light = false }: { light?: boolean }) {
    return (
        <span className="kkmark">
            <img
                alt=""
                width="38"
                height="44"
                src={light ? '/brand/simbol-krem.svg' : '/brand/simbol.svg'}
            />
            KopiKita
        </span>
    )
}
