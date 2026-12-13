export default function Logo({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 42 42" className={className} aria-hidden="true">
      <rect width="42" height="42" rx="11" fill="#141518" />
      <g fill="none" stroke="#FAF9F6" strokeWidth="2.4" strokeLinecap="round">
        <path d="M21 22l-7-9M21 22l7-9M21 22v9" />
        <circle cx="14" cy="12" r="3.2" fill="#D99B16" stroke="#D99B16" />
        <circle cx="28" cy="12" r="3.2" fill="#FAF9F6" />
        <circle cx="21" cy="31" r="3.2" fill="#FAF9F6" />
      </g>
    </svg>
  );
}
