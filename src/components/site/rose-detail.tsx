/** A restrained, decorative line drawing; never replaces portfolio artwork. */
export function RoseDetail({ className = "" }: { className?: string }) {
  return (
    <svg className={`rose-detail ${className}`} viewBox="0 0 120 180" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M60 166c-9-28-2-56 8-81M63 129c-19 0-32-10-36-25 21 1 34 9 36 25ZM63 112c20-1 31-13 34-29-19 4-30 14-34 29Z" />
      <path d="M65 84c-22-4-39-19-36-37 2-10 11-18 21-19 6-12 22-17 33-10 15-2 26 10 23 24 7 11 2 29-9 36-10 7-22 8-32 6Z" />
      <path d="M66 76c-16-5-28-19-25-31 14-3 31 8 34 22M76 73c14-7 23-18 19-30-13-1-22 6-28 16M47 35c12-7 30-5 38 6M55 48c0-11 8-18 17-17 10 7 12 16 6 25M57 58c-6 0-12 5-13 10M68 85l-13 8 4-13M72 84l7 9 4-13" />
    </svg>
  );
}