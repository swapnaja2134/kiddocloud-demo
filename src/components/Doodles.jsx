export function CloudDoodle({ className = "" }) {
  return (
    <svg
      viewBox="0 0 80 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M20 40H60C67.7 40 74 33.7 74 26C74 18.8 68.5 12.9 61.5 12.1C59 5.1 52.3 0 44.3 0C35.2 0 27.6 6.7 26.2 15.5C18.3 16.5 12 23.3 12 31.5C12 36.2 15.6 40 20 40Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PaperPlaneDoodle({ className = "" }) {
  return (
    <svg
      viewBox="0 0 96 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Dashed flight trail */}
      <path
        d="M4 54C18 58 32 48 26 38C21 30 12 38 18 46C25 54 44 46 54 34"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="4 5"
      />
      {/* Paper plane */}
      <path
        d="M56 26L90 10L74 42L66 31L56 26Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M90 10L66 31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function StarDoodle({ className = "" }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M22 4L26.2 15.8L38 17.2L29 25.4L31.6 37.5L22 31.2L12.4 37.5L15 25.4L6 17.2L17.8 15.8L22 4Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleDoodle({ className = "" }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M18 3V33M3 18H33M8 8L28 28M28 8L8 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KiteDoodle({ className = "" }) {
  return (
    <svg
      viewBox="0 0 56 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M28 4L46 24L28 46L10 24L28 4Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M28 4V46M10 24H46" stroke="currentColor" strokeWidth="2" />
      <path
        d="M28 46C24 54 34 60 26 72"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}