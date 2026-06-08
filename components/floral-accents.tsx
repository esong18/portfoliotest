export function FloralDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-sage/40" />
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="text-sage"
      >
        <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.4" />
        <path
          d="M12 2C12 2 9 6 9 9C9 11 10.5 12 12 12C13.5 12 15 11 15 9C15 6 12 2 12 2Z"
          fill="currentColor"
          opacity="0.6"
        />
        <path
          d="M12 22C12 22 9 18 9 15C9 13 10.5 12 12 12C13.5 12 15 13 15 15C15 18 12 22 12 22Z"
          fill="currentColor"
          opacity="0.6"
        />
        <path
          d="M2 12C2 12 6 9 9 9C11 9 12 10.5 12 12C12 13.5 11 15 9 15C6 15 2 12 2 12Z"
          fill="currentColor"
          opacity="0.6"
        />
        <path
          d="M22 12C22 12 18 9 15 9C13 9 12 10.5 12 12C12 13.5 13 15 15 15C18 15 22 12 22 12Z"
          fill="currentColor"
          opacity="0.6"
        />
      </svg>
      <span className="h-px w-16 bg-sage/40" />
    </div>
  )
}

export function LeafAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={`text-sage ${className}`}
      aria-hidden="true"
    >
      <path
        d="M16 4C10 8 8 14 10 22C12 20 14 18 16 18C18 18 20 20 22 22C24 14 22 8 16 4Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path
        d="M16 10V24"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
      <path
        d="M16 14L12 18"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.3"
      />
      <path
        d="M16 16L20 20"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.3"
      />
    </svg>
  )
}
