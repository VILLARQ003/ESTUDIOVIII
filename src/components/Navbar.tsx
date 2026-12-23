import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  Language,
  UI_COPY,
  WORKS_PROJECTS,
} from '../data/portfolio';
import { DEFAULT_LOGO_THEME, LogoTheme } from '../utils/logoColors';
import { LogoCustomizerPopover } from './LogoCustomizerPopover';
import { StudioLogoMark } from './StudioLogoMark';

const LOGO_STORAGE_KEY = 'estudio-vii-i-logo-theme';

function loadSavedLogoTheme(): LogoTheme {
  try {
    const raw = window.localStorage.getItem(LOGO_STORAGE_KEY);
    if (!raw) return DEFAULT_LOGO_THEME;
    const parsed = JSON.parse(raw) as Partial<LogoTheme>;
    if (
      typeof parsed.topBg === 'string' &&
      typeof parsed.bottomBg === 'string' &&
      (parsed.exposureMode === 'overexpose' || parsed.exposureMode === 'invert')
    ) {
      return {
        topBg: parsed.topBg,
        bottomBg: parsed.bottomBg,
        exposureMode: parsed.exposureMode,
      };
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return DEFAULT_LOGO_THEME;
}

interface NavbarProps {
  lang: Language;
  onToggleLanguage: () => void;
}

interface NavItemConfig {
  href: string;
  label: string;
  previewItems?: FeaturedProject[];
}

export function Navbar({ lang, onToggleLanguage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoEditorOpen, setLogoEditorOpen] = useState(false);
  const [logoTheme, setLogoTheme] = useState<LogoTheme>(loadSavedLogoTheme);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOGO_STORAGE_KEY, JSON.stringify(logoTheme));
    } catch {
      // Ignore storage write errors
    }
  }, [logoTheme]);

  const navItems: NavItemConfig[] = [
    { href: '#intro', label: UI_COPY.nav.about[lang] },
    {
      href: '#projects',
      label: UI_COPY.nav.projects[lang],
      previewItems: FEATURED_PROJECTS,
    },
    {
      href: '#works',
      label: UI_COPY.nav.works[lang],
      previewItems: WORKS_PROJECTS,
    },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F4F3EE]/92 backdrop-blur-md border-b border-[#1A1A18]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Editable monogram beside ESTUDIO - VIII wordmark */}
        <div className="relative flex items-center gap-3.5 shrink-0">
          <button
            type="button"
            onMouseDown={(e) => e.stopPropagation()}
            onClick={() => setLogoEditorOpen((prev) => !prev)}
            aria-expanded={logoEditorOpen}
            aria-label={
              lang === 'es'
                ? 'Editar colores del logotipo'
                : 'Edit logo background and letter colors'
            }
            title={lang === 'es' ? 'Editar colores del logotipo' : 'Edit logo colors'}
            className="p-0.5 border border-[#1A1A18]/12 hover:border-[#1A1A18] transition-colors duration-150 cursor-pointer shrink-0"
          >
            <StudioLogoMark theme={logoTheme} className="h-9 md:h-10 w-[18px] md:w-5" />
          </button>

          <a
            href="#top"
            aria-label="ESTUDIO - VIII"
            className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] inline-flex items-center text-base md:text-lg font-medium text-[#1A1A18] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-150"
          >
            <span className="tracking-[0.16em]">ESTUDIO</span>
            <span className="mx-3 text-[#1A1A18]/70" aria-hidden="true">
              -
            </span>
            <span className="tracking-[0.16em]" aria-hidden="true">
              VIII
            </span>
          </a>

          {logoEditorOpen && (
            <LogoCustomizerPopover
              lang={lang}
              theme={logoTheme}
              onChangeTheme={setLogoTheme}
              onClose={() => setLogoEditorOpen(false)}
            />
          )}
        </div>

        {/* Zone 2: Concise single-line navigation links with hover previews for Projects & Works */}
        <nav
          aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
          className="hidden md:flex items-center gap-9 text-[13px] font-normal text-[#76746E]"
        >
          {navItems.map((item) =>
            item.previewItems && item.previewItems.length > 0 ? (
              <div key={item.href} className="relative group">
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 hover:text-[#1A1A18] transition-colors duration-150"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className="w-3 h-3 opacity-60 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                    aria-hidden="true"
                  />
                </a>

                {/* Hover Preview Dropdown */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[310px] opacity-0 translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto transition-all duration-200 ease-out z-50">
                  <div className="bg-[#F7F6F3] border border-[#1A1A18]/12 shadow-lg py-2">
                    <p className="px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#76746E] border-b border-[#1A1A18]/8">
                      {item.label} ({String(item.previewItems.length).padStart(2, '0')})
                    </p>
                    <ul className="divide-y divide-[#1A1A18]/6">
                      {item.previewItems.map((entry, idx) => (
                        <li key={entry.id}>
                          <a
                            href={`#project-${entry.id}`}
                            className="flex items-start gap-3 px-4 py-2.5 hover:bg-[#ECEAE3] transition-colors duration-150 group/item"
                          >
                            <span className="font-mono text-[10px] text-[#1B4332] tabular-nums pt-0.5 shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-xs font-medium text-[#1A1A18] group-hover/item:text-[#1B4332] transition-colors leading-snug">
                                {entry.title}
                              </span>
                              <span className="block text-[11px] text-[#76746E] truncate mt-0.5">
                                {entry.location}
                              </span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 py-2 hover:text-[#1A1A18] transition-colors duration-150"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Zone 3: Minimal hairline language switcher + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={
              lang === 'es'
                ? 'Cambiar idioma a Inglés'
                : 'Switch language to Latin American Spanish'
            }
            className="min-h-[40px] px-1 py-2 border-b border-[#1A1A18]/25 hover:border-[#1A1A18] text-xs font-mono tracking-wider text-[#1A1A18] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className={lang === 'es' ? 'font-medium text-[#1A1A18]' : 'text-[#76746E]'}>
              ES
            </span>
            <span className="mx-1.5 text-[#1A1A18]/30" aria-hidden="true">
              /
            </span>
            <span className={lang === 'en' ? 'font-medium text-[#1A1A18]' : 'text-[#76746E]'}>
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={lang === 'es' ? 'Abrir menú' : 'Toggle navigation menu'}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#1A1A18] hover:opacity-70 transition-opacity duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'es' ? 'Navegación móvil' : 'Mobile navigation'}
          className="md:hidden border-t border-[#1A1A18]/10 bg-[#F4F3EE] px-6 py-4 flex flex-col divide-y divide-[#1A1A18]/10 max-h-[80vh] overflow-y-auto"
        >
          {navItems.map((item) => (
            <div key={item.href} className="py-3">
              <a
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-[#1A1A18] hover:text-[#76746E] transition-colors duration-150"
              >
                {item.label}
              </a>
              {item.previewItems && item.previewItems.length > 0 && (
                <ul className="mt-2 pl-3 border-l border-[#1A1A18]/12 space-y-1.5">
                  {item.previewItems.map((entry, idx) => (
                    <li key={entry.id}>
                      <a
                        href={`#project-${entry.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-baseline gap-2 py-1 text-xs text-[#57554F] hover:text-[#1B4332] transition-colors"
                      >
                        <span className="font-mono text-[10px] text-[#76746E] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate">{entry.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
