// The Michael Mail geometric mark. Single-path, inherits color via currentColor so
// it works on light or dark surfaces. Mirrors the wordmark used on the
// marketing site and dashboard so the admin app shares one brand.

export function Logo({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 746 764"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M96 192H650V572H96Z M150 236L373 410L596 236Z"
                fill="currentColor"
            />
        </svg>
    );
}
