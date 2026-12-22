import { ZoomIn } from 'lucide-react';
import { Language } from '../data/portfolio';

interface ArchitecturalPlanPlateProps {
  lang: Language;
  onInspect: () => void;
}

/**
 * Crisp Swiss architectural floor plan plate (Residencia Valle Poniente courtyard diagram)
 * rendered on a pure white sheet floating over the warm off-white page canvas.
 */
export function ArchitecturalPlanPlate({
  lang,
  onInspect,
}: ArchitecturalPlanPlateProps) {
  return (
    <div className="relative bg-white p-8 sm:p-12 md:p-14">
      <svg
        viewBox="0 0 640 420"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={
          lang === 'es'
            ? 'Planta arquitectónica esquemática de UMBRA'
            : 'Schematic architectural floor plan of UMBRA'
        }
        className="w-full h-auto block"
      >
        {/* Subtle architectural structural grid */}
        <g stroke="#E6E5E0" strokeWidth="0.75" strokeDasharray="3 4">
          <line x1="60" y1="30" x2="60" y2="390" />
          <line x1="190" y1="30" x2="190" y2="390" />
          <line x1="320" y1="30" x2="320" y2="390" />
          <line x1="450" y1="30" x2="450" y2="390" />
          <line x1="580" y1="30" x2="580" y2="390" />
          <line x1="30" y1="56" x2="610" y2="56" />
          <line x1="30" y1="176" x2="610" y2="176" />
          <line x1="30" y1="300" x2="610" y2="300" />
          <line x1="30" y1="364" x2="610" y2="364" />
        </g>

        {/* Central reflecting pool water hatching */}
        <rect
          x="196"
          y="182"
          width="248"
          height="112"
          fill="#F5F5F2"
          stroke="#C8C6BF"
          strokeWidth="1"
        />
        <g stroke="#D9D7D0" strokeWidth="0.7">
          <line x1="208" y1="204" x2="432" y2="204" />
          <line x1="208" y1="226" x2="432" y2="226" />
          <line x1="208" y1="248" x2="432" y2="248" />
          <line x1="208" y1="270" x2="432" y2="270" />
        </g>

        {/* Subtle interior partitions & stair treads */}
        <g fill="none" stroke="#B8B6AE" strokeWidth="1">
          {/* North living / dining furniture outlines */}
          <rect x="92" y="84" width="76" height="30" />
          <rect x="92" y="130" width="44" height="22" />
          <rect x="220" y="88" width="96" height="36" />
          <rect x="352" y="88" width="74" height="20" />
          <rect x="478" y="88" width="70" height="54" />
          {/* Stair core */}
          <rect x="190" y="56" width="16" height="62" />
          <line x1="190" y1="68" x2="206" y2="68" />
          <line x1="190" y1="78" x2="206" y2="78" />
          <line x1="190" y1="88" x2="206" y2="88" />
          <line x1="190" y1="98" x2="206" y2="98" />
          <line x1="190" y1="108" x2="206" y2="108" />
          {/* West & East courtyard glazing mullions */}
          <line x1="190" y1="176" x2="190" y2="300" stroke="#7A7872" strokeWidth="1.2" />
          <line x1="450" y1="176" x2="450" y2="300" stroke="#7A7872" strokeWidth="1.2" />
          <line x1="190" y1="176" x2="450" y2="176" stroke="#7A7872" strokeWidth="1.2" />
          {/* West & East wing interior partitions */}
          <line x1="60" y1="238" x2="162" y2="238" />
          <line x1="478" y1="238" x2="580" y2="238" />
          {/* Cantilevered beam projection dashed lines */}
          <line
            x1="190"
            y1="210"
            x2="450"
            y2="210"
            stroke="#8F8D86"
            strokeDasharray="6 4"
          />
          <line
            x1="190"
            y1="264"
            x2="450"
            y2="264"
            stroke="#8F8D86"
            strokeDasharray="6 4"
          />
          {/* Door swing arcs */}
          <path d="M 162 176 A 26 26 0 0 1 188 150" />
          <path d="M 452 150 A 26 26 0 0 1 478 176" />
          <path d="M 320 364 A 28 28 0 0 0 348 336" />
        </g>

        {/* Primary Poche Structural Walls (Exposed Concrete & Limestone) */}
        <g fill="#1A1A18">
          {/* North perimeter structural wall with rhythmic deep piers */}
          <rect x="54" y="50" width="94" height="10" />
          <rect x="176" y="50" width="84" height="10" />
          <rect x="288" y="50" width="84" height="10" />
          <rect x="400" y="50" width="84" height="10" />
          <rect x="512" y="50" width="74" height="10" />

          {/* West wing solid limestone mass */}
          <rect x="54" y="50" width="10" height="320" />
          <rect x="54" y="360" width="142" height="10" />
          <rect x="186" y="300" width="10" height="70" />

          {/* East wing solid limestone mass */}
          <rect x="576" y="50" width="10" height="320" />
          <rect x="444" y="360" width="142" height="10" />
          <rect x="444" y="300" width="10" height="70" />

          {/* South gallery threshold piers */}
          <rect x="234" y="360" width="60" height="10" />
          <rect x="352" y="360" width="54" height="10" />

          {/* Internal structural shear walls */}
          <rect x="186" y="56" width="7" height="94" />
          <rect x="447" y="56" width="7" height="94" />
          <rect x="64" y="172" width="98" height="7" />
          <rect x="478" y="172" width="98" height="7" />

          {/* Freestanding circular concrete columns */}
          <circle cx="255" cy="176" r="4.5" />
          <circle cx="385" cy="176" r="4.5" />
          <circle cx="255" cy="300" r="4.5" />
          <circle cx="385" cy="300" r="4.5" />
        </g>

        {/* Minimalist North arrow & scale bar */}
        <g fill="#76746E" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          <line x1="60" y1="396" x2="120" y2="396" stroke="#1A1A18" strokeWidth="1" />
          <line x1="60" y1="392" x2="60" y2="400" stroke="#1A1A18" strokeWidth="1" />
          <line x1="120" y1="392" x2="120" y2="400" stroke="#1A1A18" strokeWidth="1" />
          <text x="128" y="399">0 — 5 m</text>
          <text x="568" y="399">N ↑</text>
        </g>
      </svg>

      {/* Subtle bottom-right zoom affordance matching the editorial reference */}
      <button
        type="button"
        onClick={onInspect}
        aria-label={
          lang === 'es'
            ? 'Abrir ficha completa de UMBRA'
            : 'Open full monograph for UMBRA'
        }
        className="absolute bottom-4 right-4 min-h-[38px] min-w-[38px] flex items-center justify-center bg-[#F4F3EE] text-[#1A1A18] hover:bg-[#1A1A18] hover:text-[#F4F3EE] transition-colors duration-150 cursor-pointer"
      >
        <ZoomIn className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
