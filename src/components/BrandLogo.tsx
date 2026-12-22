interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Bespoke geometric SP monogram mark tailored to the Obsidian Editorial palette
 * (#141416 badge, #ebe9e1 warm bone strokes, #ff4d1c signal vermilion node).
 */
export function BrandLogo({ size = 34, className = '' }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#141416" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#ebe9e1"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        className="transition-colors duration-300 group-hover:stroke-[#ff4d1c]"
      />
      {/* Stylized S */}
      <path
        d="M27.5 22.5C27.5 19.7386 25.2614 17.5 22.5 17.5H17C14.2386 17.5 12 19.7386 12 22.5V25C12 27.7614 14.2386 30 17 30H22.5C25.2614 30 27.5 32.2386 27.5 35V41.5C27.5 44.2614 25.2614 46.5 22.5 46.5H17C14.2386 46.5 12 44.2614 12 41.5"
        stroke="#ebe9e1"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Stylized P */}
      <path
        d="M36 46.5V17.5H45C48.866 17.5 52 20.634 52 24.5C52 28.366 48.866 31.5 45 31.5H36"
        stroke="#ebe9e1"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Vermilion focal accent */}
      <circle cx="49" cy="44" r="4.5" fill="#ff4d1c" />
    </svg>
  );
}
