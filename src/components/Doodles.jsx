export function PageDoodleBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden opacity-50"
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="kiddo-staggered-doodles"
            width="720"
            height="540"
            patternUnits="userSpaceOnUse"
          >
            {/* Row 1: Large Cloud (left) + Small Star (mid-right) */}
            <g transform="translate(36, 48) scale(1.15)">
              <path
                d="M20 40H60C67.7 40 74 33.7 74 26C74 18.8 68.5 12.9 61.5 12.1C59 5.1 52.3 0 44.3 0C35.2 0 27.6 6.7 26.2 15.5C18.3 16.5 12 23.3 12 31.5C12 36.2 15.6 40 20 40Z"
                fill="#FFFFFF"
                stroke="#EBDEC7"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            <g transform="translate(470, 72) rotate(14) scale(0.75)">
              <path
                d="M22 4L26.2 15.8L38 17.2L29 25.4L31.6 37.5L22 31.2L12.4 37.5L15 25.4L6 17.2L17.8 15.8L22 4Z"
                fill="#FFFFFF"
                stroke="#EBDEC7"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>

            {/* Row 2 (Offset right): Paper Plane & Dashed Loop + Small Sparkle */}
            <g transform="translate(240, 210) rotate(-6) scale(1.05)">
              <path
                d="M4 54C18 58 32 48 26 38C21 30 12 38 18 46C25 54 44 46 54 34"
                fill="none"
                stroke="#EBDEC7"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="4 6"
              />
              <path
                d="M56 26L90 10L74 42L66 31L56 26Z"
                fill="#FFFFFF"
                stroke="#EBDEC7"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
            </g>

            <g transform="translate(620, 240) scale(0.8)">
              <path
                d="M18 3V33M3 18H33M8 8L28 28M28 8L8 28"
                stroke="#EBDEC7"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>

            {/* Row 3 (Offset left): Little Kite + Small Cloud + Large Star */}
            <g transform="translate(115, 370) rotate(-10) scale(0.95)">
              <path
                d="M28 4L46 24L28 46L10 24L28 4Z"
                fill="#FFFFFF"
                stroke="#EBDEC7"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <path
                d="M28 46C24 54 34 60 26 72"
                fill="none"
                stroke="#EBDEC7"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>

            <g transform="translate(390, 420) scale(0.7)">
              <path
                d="M20 40H60C67.7 40 74 33.7 74 26C74 18.8 68.5 12.9 61.5 12.1C59 5.1 52.3 0 44.3 0C35.2 0 27.6 6.7 26.2 15.5C18.3 16.5 12 23.3 12 31.5C12 36.2 15.6 40 20 40Z"
                fill="#FFFFFF"
                stroke="#EBDEC7"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            <g transform="translate(585, 390) rotate(-12) scale(1.1)">
              <path
                d="M22 4L26.2 15.8L38 17.2L29 25.4L31.6 37.5L22 31.2L12.4 37.5L15 25.4L6 17.2L17.8 15.8L22 4Z"
                fill="#FFFFFF"
                stroke="#EBDEC7"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kiddo-staggered-doodles)" />
      </svg>
    </div>
  );
}