export function PageDoodleBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="kiddo-offwhite-doodles"
            width="360"
            height="360"
            patternUnits="userSpaceOnUse"
          >
            {/* 1. Fluffy Cloud (top-left) */}
            <path
              d="M42 74H82C89.7 74 96 67.7 96 60C96 52.8 90.5 46.9 83.5 46.1C81 39.1 74.3 34 66.3 34C57.2 34 49.6 40.7 48.2 49.5C40.3 50.5 34 57.3 34 65.5C34 70.2 37.6 74 42 74Z"
              fill="#FFFFFF"
              fillOpacity="0.85"
              stroke="#EFE3CC"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 2. Five-Point Star (top-right) */}
            <path
              d="M272 42L276.2 53.8L288 55.2L279 63.4L281.6 75.5L272 69.2L262.4 75.5L265 63.4L256 55.2L267.8 53.8L272 42Z"
              fill="#FFFFFF"
              fillOpacity="0.85"
              stroke="#EFE3CC"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* 3. Paper Airplane & Dashed Loop (center) */}
            <path
              d="M145 184C158 188 170 179 165 170C160 163 152 170 157 177C163 184 179 177 188 166"
              fill="none"
              stroke="#EFE3CC"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="4 5"
            />
            <path
              d="M190 158L220 144L206 172L199 162L190 158Z"
              fill="#FFFFFF"
              fillOpacity="0.85"
              stroke="#EFE3CC"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* 4. Little Kite (bottom-left) */}
            <path
              d="M68 242L84 260L68 280L52 260L68 242Z"
              fill="#FFFFFF"
              fillOpacity="0.85"
              stroke="#EFE3CC"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M68 280C64 288 73 294 66 304"
              fill="none"
              stroke="#EFE3CC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* 5. Four-Point Sparkle (bottom-right) */}
            <path
              d="M294 252V278M281 265H307M285 256L303 274M303 256L285 274"
              stroke="#EFE3CC"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kiddo-offwhite-doodles)" />
      </svg>
    </div>
  );
}