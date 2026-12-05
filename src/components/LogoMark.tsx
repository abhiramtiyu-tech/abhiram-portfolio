/** Butterfly mark: outlined left wings (sketch), solid right wings (photo), orange cursor body (code). */
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M46 44C40 22 22 10 10 16C2 21 6 38 16 44C25 49 38 49 46 48Z M46 53C38 54 24 58 20 70C17 80 26 88 34 82C41 76 45 64 46 56Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M54 44C60 22 78 10 90 16C98 21 94 38 84 44C75 49 62 49 54 48Z M54 53C62 54 76 58 80 70C83 80 74 88 66 82C59 76 55 64 54 56Z"
        fill="currentColor"
      />
      <rect x="46" y="33" width="8" height="42" fill="#F05A28" />
    </svg>
  );
}
