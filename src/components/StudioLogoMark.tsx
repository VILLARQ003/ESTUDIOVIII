import { LogoTheme, resolveLogoColors } from '../utils/logoColors';

interface StudioLogoMarkProps {
  theme: LogoTheme;
  className?: string;
}

/**
 * Editable architectural monogram (1:2 vertical split: III over V)
 * with dynamic background swapping and luminance-driven overexposed letter tones.
 */
export function StudioLogoMark({
  theme,
  className = 'h-9 w-[18px]',
}: StudioLogoMarkProps) {
  const { topBg, bottomBg, topLetters, bottomLetters } = resolveLogoColors(theme);

  return (
    <svg
      viewBox="0 0 100 200"
      xmlns="http://www.w3.org/2000/svg"
      className={`block shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Top half background */}
      <rect
        x="0"
        y="0"
        width="100"
        height="100"
        fill={topBg}
        className="transition-[fill] duration-200"
      />
      {/* Bottom half background */}
      <rect
        x="0"
        y="100"
        width="100"
        height="100"
        fill={bottomBg}
        className="transition-[fill] duration-200"
      />

      {/* Top half: III vertical architectural bars */}
      <g fill={topLetters} className="transition-[fill] duration-200">
        <rect x="25.5" y="21" width="8.2" height="72" />
        <rect x="45.9" y="21" width="8.2" height="72" />
        <rect x="66.3" y="21" width="8.2" height="72" />
      </g>

      {/* Bottom half: sharp architectural V */}
      <polygon
        points="27.5,107 36.2,107 50,152.5 63.8,107 72.5,107 50,182"
        fill={bottomLetters}
        className="transition-[fill] duration-200"
      />
    </svg>
  );
}
