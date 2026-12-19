export function JhMonogram({ className }: { className?: string }) {
  return (
    <svg
      width="32"
      height="24"
      viewBox="0 0 32 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* J */}
      <path
        d="M9 3V16.5C9 19 7.1 20.5 4.8 20.5C3.5 20.5 2.4 20 1.7 19.2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      {/* H */}
      <path
        d="M15 3V20.5M24.5 3V20.5M15 11.75H24.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
      {/* Restrained BU scarlet precision dot */}
      <rect x="28" y="18.2" width="2.4" height="2.4" className="fill-bu" />
    </svg>
  );
}
