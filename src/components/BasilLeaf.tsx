interface BasilLeafProps {
  className?: string;
}

export function BasilLeaf({ className = 'w-11 h-9 sm:w-14 sm:h-11' }: BasilLeafProps) {
  return (
    <svg
      viewBox="0 0 88 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="basilMain" x1="8" y1="8" x2="78" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6DB340" />
          <stop offset="52%" stopColor="#468C2A" />
          <stop offset="100%" stopColor="#285E19" />
        </linearGradient>
        <linearGradient id="basilHighlight" x1="18" y1="10" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9DE6F" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#468C2A" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Subtle stem */}
      <path
        d="M8 9C12 13 17 17 22 20"
        stroke="#3D7A24"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Main cupped leaf silhouette */}
      <path
        d="M17 14C34 4 62 11 76 34C81 42 82 52 79 56C73 59 54 61 36 53C17 45 11 26 17 14Z"
        fill="url(#basilMain)"
      />
      {/* Sunlit upper lobe highlight */}
      <path
        d="M19 16C34 8 56 13 69 32C55 34 36 28 19 16Z"
        fill="url(#basilHighlight)"
      />
      {/* Central midrib vein */}
      <path
        d="M18 16C34 26 53 38 77 54"
        stroke="#92CA5E"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      {/* Secondary botanical veins */}
      <path
        d="M32 24C37 18 44 15 51 15M44 32C50 26 57 24 64 24M56 40C62 36 68 35 73 36M29 24C27 31 27 38 30 44M41 31C39 39 41 46 46 51M54 39C53 46 56 51 62 54"
        stroke="#A4D870"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.58"
      />
    </svg>
  );
}
