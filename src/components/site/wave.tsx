/** Small decorative source shapes, never replacements for original photography. */
export function Wave({ className = "", variant = "hero" }: { className?: string; variant?: "hero" | "soft" }) {
  return (
    <svg className={`wave-divider ${className}`} viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true">
      <path d={variant === "hero" ? "M0 96C280 157 595 189 910 131C1152 87 1290 107 1440 0V180H0Z" : "M0 90C215 12 346 160 570 107C835 44 998 162 1194 100C1305 67 1360 43 1440 75V180H0Z"} fill="currentColor" />
    </svg>
  );
}

export function SignatureMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M9 30c7-17 24-17 31-17-7 2-10 8-10 14M7 32c8-7 12-1 16-1 6 0 9-5 16-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="m13 22 9 3m2-9 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}