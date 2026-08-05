export function Logo({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient shadow-glow">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M6 3v18M6 12l9-9M6 12l9 9"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            variant === 'light' ? 'text-white' : 'text-navy'
          }`}
        >
          KUA
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
            variant === 'light' ? 'text-white/60' : 'text-brand-blue'
          }`}
        >
          Ventures
        </span>
      </span>
    </span>
  )
}
