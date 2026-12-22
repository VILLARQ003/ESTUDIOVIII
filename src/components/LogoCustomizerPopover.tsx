import { useEffect, useRef } from 'react';
import { ArrowUpDown, Download, RotateCcw, X } from 'lucide-react';
import { Language } from '../data/portfolio';
import {
  DEFAULT_LOGO_THEME,
  generateStandaloneLogoSvg,
  LOGO_PRESETS,
  LogoExposureMode,
  LogoTheme,
  resolveLogoColors,
} from '../utils/logoColors';
import { StudioLogoMark } from './StudioLogoMark';

interface LogoCustomizerPopoverProps {
  lang: Language;
  theme: LogoTheme;
  onChangeTheme: (next: LogoTheme) => void;
  onClose: () => void;
}

export function LogoCustomizerPopover({
  lang,
  theme,
  onChangeTheme,
  onClose,
}: LogoCustomizerPopoverProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const resolved = resolveLogoColors(theme);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  const handleSwapBackgrounds = () => {
    onChangeTheme({
      ...theme,
      topBg: theme.bottomBg,
      bottomBg: theme.topBg,
    });
  };

  const handleSetExposureMode = (exposureMode: LogoExposureMode) => {
    onChangeTheme({ ...theme, exposureMode });
  };

  const handleDownloadSvg = () => {
    const svgContent = generateStandaloneLogoSvg(theme);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'estudio-vii-i-logo.svg';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label={lang === 'es' ? 'Editor de logotipo' : 'Logo color editor'}
      className="absolute left-0 top-full mt-3 z-50 w-[320px] sm:w-[360px] bg-[#F7F6F3] border border-[#DFDDD6] shadow-xl p-5 text-[#161615]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 pb-3.5 border-b border-[#DFDDD6]">
        <div>
          <p className="text-xs font-mono text-[#5A5852]">
            {lang === 'es' ? 'Identidad editable' : 'Editable monogram'}
          </p>
          <p className="text-sm font-medium text-[#161615]">ESTUDIO - V I I.I.</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'es' ? 'Cerrar editor' : 'Close editor'}
          className="min-h-[36px] min-w-[36px] flex items-center justify-center border border-[#DFDDD6] text-[#5A5852] hover:text-[#161615] hover:border-[#161615] transition-colors duration-150 cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Live Preview + Swap Action */}
      <div className="py-5 flex items-center gap-5 border-b border-[#DFDDD6]">
        <div className="border border-[#DFDDD6] shadow-xs shrink-0">
          <StudioLogoMark theme={theme} className="h-28 w-14" />
        </div>

        <div className="flex-1 space-y-3 min-w-0">
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2 text-[#5A5852]">
              <span>{lang === 'es' ? 'Superior (III)' : 'Top (III)'}</span>
              <span className="font-mono tabular-nums text-[#161615]">
                {resolved.topBg} → {resolved.topLetters}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 text-[#5A5852]">
              <span>{lang === 'es' ? 'Inferior (V)' : 'Bottom (V)'}</span>
              <span className="font-mono tabular-nums text-[#161615]">
                {resolved.bottomBg} → {resolved.bottomLetters}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSwapBackgrounds}
            className="w-full min-h-[38px] inline-flex items-center justify-center gap-2 bg-[#161615] text-[#F7F6F3] px-3.5 py-2 text-xs font-medium hover:bg-[#1B4332] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'es' ? 'Intercambiar fondos' : 'Swap backgrounds'}</span>
          </button>
        </div>
      </div>

      {/* Custom Color Pickers */}
      <div className="py-4 grid grid-cols-2 gap-3 border-b border-[#DFDDD6]">
        <label className="block space-y-1.5 cursor-pointer">
          <span className="block text-[11px] font-mono text-[#5A5852]">
            {lang === 'es' ? 'Fondo superior' : 'Top background'}
          </span>
          <div className="flex items-center gap-2 border border-[#DFDDD6] bg-[#EFEDE8] px-2.5 py-1.5">
            <input
              type="color"
              value={theme.topBg}
              onChange={(e) =>
                onChangeTheme({ ...theme, topBg: e.target.value.toUpperCase() })
              }
              className="w-6 h-6 border-0 bg-transparent p-0 cursor-pointer shrink-0"
            />
            <span className="font-mono text-xs text-[#161615] tabular-nums">
              {theme.topBg}
            </span>
          </div>
        </label>

        <label className="block space-y-1.5 cursor-pointer">
          <span className="block text-[11px] font-mono text-[#5A5852]">
            {lang === 'es' ? 'Fondo inferior' : 'Bottom background'}
          </span>
          <div className="flex items-center gap-2 border border-[#DFDDD6] bg-[#EFEDE8] px-2.5 py-1.5">
            <input
              type="color"
              value={theme.bottomBg}
              onChange={(e) =>
                onChangeTheme({ ...theme, bottomBg: e.target.value.toUpperCase() })
              }
              className="w-6 h-6 border-0 bg-transparent p-0 cursor-pointer shrink-0"
            />
            <span className="font-mono text-xs text-[#161615] tabular-nums">
              {theme.bottomBg}
            </span>
          </div>
        </label>
      </div>

      {/* Letter Overexposure Mode */}
      <div className="py-4 space-y-2 border-b border-[#DFDDD6]">
        <p className="text-[11px] font-mono text-[#5A5852]">
          {lang === 'es' ? 'Tono de letras' : 'Letter tone response'}
        </p>
        <div className="grid grid-cols-2 gap-1 bg-[#EFEDE8] border border-[#DFDDD6] p-1">
          <button
            type="button"
            onClick={() => handleSetExposureMode('overexpose')}
            className={`min-h-[34px] px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              theme.exposureMode === 'overexpose'
                ? 'bg-[#161615] text-[#F7F6F3]'
                : 'text-[#5A5852] hover:text-[#161615]'
            }`}
          >
            {lang === 'es' ? 'Sobreexpuesto' : 'Overexposed'}
          </button>
          <button
            type="button"
            onClick={() => handleSetExposureMode('invert')}
            className={`min-h-[34px] px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              theme.exposureMode === 'invert'
                ? 'bg-[#161615] text-[#F7F6F3]'
                : 'text-[#5A5852] hover:text-[#161615]'
            }`}
          >
            {lang === 'es' ? 'Inverso dual' : 'Dual invert'}
          </button>
        </div>
      </div>

      {/* Curated Architectural Presets */}
      <div className="py-4 space-y-2 border-b border-[#DFDDD6]">
        <p className="text-[11px] font-mono text-[#5A5852]">
          {lang === 'es' ? 'Paletas arquitectónicas' : 'Architectural presets'}
        </p>
        <div className="flex flex-wrap gap-2">
          {LOGO_PRESETS.map((preset) => {
            const isSelected =
              theme.topBg.toUpperCase() === preset.topBg.toUpperCase() &&
              theme.bottomBg.toUpperCase() === preset.bottomBg.toUpperCase();

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  onChangeTheme({
                    ...theme,
                    topBg: preset.topBg,
                    bottomBg: preset.bottomBg,
                  })
                }
                title={preset.label[lang]}
                className={`min-h-[34px] inline-flex items-center gap-2 px-2.5 py-1.5 border text-xs transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'border-[#161615] bg-[#EFEDE8] text-[#161615] font-medium'
                    : 'border-[#DFDDD6] text-[#5A5852] hover:border-[#161615] hover:text-[#161615]'
                }`}
              >
                <svg
                  viewBox="0 0 12 20"
                  className="w-3 h-5 border border-black/15 shrink-0 block"
                  aria-hidden="true"
                >
                  <rect x="0" y="0" width="12" height="10" fill={preset.topBg} />
                  <rect x="0" y="10" width="12" height="10" fill={preset.bottomBg} />
                </svg>
                <span>{preset.label[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Actions: Export SVG & Reset */}
      <div className="pt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleDownloadSvg}
          className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 border border-[#161615] px-3 py-2 text-xs font-medium text-[#161615] hover:bg-[#161615] hover:text-[#F7F6F3] transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'es' ? 'Descargar SVG' : 'Export SVG'}</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTheme(DEFAULT_LOGO_THEME)}
          aria-label={lang === 'es' ? 'Restablecer colores' : 'Reset colors'}
          className="min-h-[38px] inline-flex items-center justify-center gap-1.5 border border-[#DFDDD6] px-3 py-2 text-xs text-[#5A5852] hover:border-[#161615] hover:text-[#161615] transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'es' ? 'Original' : 'Reset'}</span>
        </button>
      </div>
    </div>
  );
}
