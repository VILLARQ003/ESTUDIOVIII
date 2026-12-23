import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  X,
} from 'lucide-react';
import { FeaturedProject, Language, UI_COPY } from '../data/portfolio';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { ArchitecturalImage } from './ArchitecturalImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface ProjectFocusTarget {
  projectId: string;
  areaIndex: number;
  nonce: number;
}

interface ProjectChapterProps {
  index: number;
  project: FeaturedProject;
  lang: Language;
  focusTarget?: ProjectFocusTarget | null;
}

function getThumbUrl(url: string): string {
  if (!url.startsWith('/assets/') || !url.endsWith('.webp')) return url;
  const lastSlash = url.lastIndexOf('/');
  return `${url.slice(0, lastSlash)}/thumbs${url.slice(lastSlash)}`;
}

export function ProjectChapter({
  index,
  project,
  lang,
  focusTarget,
}: ProjectChapterProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [isFullViewOpen, setIsFullViewOpen] = useState(false);
  const [portraitById, setPortraitById] = useState<Record<string, boolean>>({});
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const stageTouchRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeStageRef = useRef(false);

  const areas = project.areas ?? [];
  const hasMultipleAreas = areas.length > 1;
  const executivePlansList = project.executivePlans
    ? Array.isArray(project.executivePlans)
      ? project.executivePlans
      : [project.executivePlans]
    : [];
  const safeIndex =
    hasMultipleAreas && activeIndex >= 0 && activeIndex < areas.length
      ? activeIndex
      : 0;
  const activeArea = hasMultipleAreas ? areas[safeIndex] : null;
  const num = `(${String(index + 1).padStart(2, '0')})`;
  const whatsappUrl = buildDirectWhatsAppUrl(lang, project.title);
  const fullViewSrc = activeArea ? activeArea.image : project.image;
  const fullViewAlt = activeArea
    ? activeArea.imageAlt[lang]
    : project.imageAlt[lang];
  const fullViewTitle = activeArea
    ? `${project.title} — ${activeArea.title[lang]}`
    : project.title;

  useEffect(() => {
    if (!focusTarget || focusTarget.projectId !== project.id) return;
    if (hasMultipleAreas) {
      const bounded =
        focusTarget.areaIndex >= 0 && focusTarget.areaIndex < areas.length
          ? focusTarget.areaIndex
          : 0;
      setActiveIndex(bounded);
    }
    setIsDossierOpen(true);
  }, [focusTarget, project.id, hasMultipleAreas, areas.length]);

  useEffect(() => {
    if (!isFullViewOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullViewOpen(false);
      } else if (hasMultipleAreas && e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % areas.length);
      } else if (hasMultipleAreas && e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + areas.length) % areas.length);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isFullViewOpen, hasMultipleAreas, areas.length]);

  const handleStep = (delta: number) => {
    if (!hasMultipleAreas) return;
    setActiveIndex((prev) => (prev + delta + areas.length) % areas.length);
  };

  const filmstripGridClass =
    areas.length === 5
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
      : areas.length <= 6
        ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
        : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5';

  return (
    <article
      id={`project-${project.id}`}
      className="scroll-mt-24 border-t border-[#1A1A18]/12 pt-12 md:pt-16 lg:pt-20"
    >
      {/* Editorial Chapter Header */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8 md:mb-10">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="font-mono text-[#76746E] tabular-nums">{num}</span>
            <span className="text-[#1A1A18]/25" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#1B4332]">
              {project.typology[lang]}
            </span>
            <span className="text-[#1A1A18]/25" aria-hidden="true">
              ·
            </span>
            <span className="text-[#76746E]">{project.status[lang]}</span>
          </div>

          <div>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.06] tracking-[-0.02em] text-[#1A1A18]">
              {project.title}
            </h3>
            {project.monograph?.subtitle && (
              <p className="mt-1.5 text-xs md:text-[13px] uppercase tracking-[0.11em] text-[#1B4332] font-medium">
                {project.monograph.subtitle[lang]}
              </p>
            )}
          </div>

          <p className="text-sm md:text-[15px] text-[#4C4A45] leading-relaxed max-w-[66ch]">
            {project.summary[lang]}
          </p>
        </div>

        {/* Right Metadata & Inline Dossier Trigger */}
        <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-4 text-xs text-[#76746E]">
          <div className="flex flex-wrap lg:justify-end gap-x-5 gap-y-1.5">
            <span>{project.location}</span>
            <span className="font-mono tabular-nums text-[#1A1A18]">
              {project.areaSqm}
            </span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsDossierOpen((open) => !open)}
            aria-expanded={isDossierOpen}
            className="group min-h-[40px] inline-flex items-center gap-3 border-b border-[#1A1A18]/30 hover:border-[#1B4332] pb-1.5 text-xs font-medium text-[#1A1A18] hover:text-[#1B4332] transition-colors duration-200 cursor-pointer self-start lg:self-end whitespace-nowrap"
          >
            <span>
              {isDossierOpen
                ? lang === 'es'
                  ? 'Ocultar ficha técnica'
                  : 'Hide technical dossier'
                : lang === 'es'
                  ? 'Explorar ficha técnica y concepto'
                  : 'Explore concept & technical dossier'}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                isDossierOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Full-Bleed Borderless Cross-Fade Architectural Stage (Click to View Full) */}
      <div className="relative w-full overflow-hidden bg-[#ECEAE3]">
        <div
          role="button"
          tabIndex={0}
          aria-label={
            lang === 'es'
              ? `Ver imagen completa de ${fullViewTitle}`
              : `View full image of ${fullViewTitle}`
          }
          onClick={() => {
            if (didSwipeStageRef.current) {
              didSwipeStageRef.current = false;
              return;
            }
            setIsFullViewOpen(true);
          }}
          onTouchStart={(e) => {
            if (e.touches.length === 1 && hasMultipleAreas) {
              didSwipeStageRef.current = false;
              stageTouchRef.current = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
              };
            }
          }}
          onTouchEnd={(e) => {
            if (!stageTouchRef.current || !hasMultipleAreas) return;
            const dx = e.changedTouches[0].clientX - stageTouchRef.current.x;
            const dy = e.changedTouches[0].clientY - stageTouchRef.current.y;
            stageTouchRef.current = null;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
              didSwipeStageRef.current = true;
              handleStep(dx < 0 ? 1 : -1);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsFullViewOpen(true);
            } else if (hasMultipleAreas && e.key === 'ArrowRight') {
              e.preventDefault();
              handleStep(1);
            } else if (hasMultipleAreas && e.key === 'ArrowLeft') {
              e.preventDefault();
              handleStep(-1);
            }
          }}
          className="relative aspect-[4/3] w-full overflow-hidden bg-[#161615] cursor-zoom-in touch-pan-y select-none"
        >
          {hasMultipleAreas ? (
            areas.map((area, idx) => {
              const isActive = idx === safeIndex;
              const prevIdx = (safeIndex - 1 + areas.length) % areas.length;
              const nextIdx = (safeIndex + 1) % areas.length;
              const shouldMount =
                isActive || idx === prevIdx || idx === nextIdx;
              if (!shouldMount) return null;
              const isPortrait =
                area.stageFit === 'contain' || portraitById[area.id] === true;
              return (
                <div
                  key={area.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isPortrait ? 'bg-[#E9E7E0]' : 'bg-[#161615]'
                  } ${
                    isActive
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-[1.018] pointer-events-none z-0'
                  }`}
                >
                  <img
                    src={area.image}
                    alt={area.imageAlt[lang]}
                    loading={index === 0 && idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    onLoad={(e) => {
                      const img = e.currentTarget;
                      if (img.naturalHeight > img.naturalWidth && !portraitById[area.id]) {
                        setPortraitById((prev) => ({ ...prev, [area.id]: true }));
                      }
                    }}
                    className={`w-full h-full object-center ${
                      isPortrait ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
              );
            })
          ) : (
            <ArchitecturalImage
              src={project.image}
              alt={project.imageAlt[lang]}
              fallbackTitle={project.title}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.015]"
            />
          )}

          {/* Subtle Prev / Next Controls & Plate Index */}
          {hasMultipleAreas && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStep(-1);
                }}
                aria-label={lang === 'es' ? 'Vista anterior' : 'Previous view'}
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#161615]/55 hover:bg-[#161615]/85 backdrop-blur-xs text-[#F7F6F3] border border-[#F7F6F3]/20 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStep(1);
                }}
                aria-label={lang === 'es' ? 'Vista siguiente' : 'Next view'}
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#161615]/55 hover:bg-[#161615]/85 backdrop-blur-xs text-[#F7F6F3] border border-[#F7F6F3]/20 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="pointer-events-none absolute bottom-3.5 right-3.5 md:bottom-5 md:right-6 z-20 bg-[#161615]/70 backdrop-blur-xs text-[#F7F6F3] px-3 py-1.5 font-mono text-[11px] tabular-nums border border-[#F7F6F3]/15">
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(areas.length).padStart(2, '0')}
              </div>
            </>
          )}
        </div>

        {/* Attached Active Plate Caption Bar */}
        {activeArea && (
          <div className="bg-[#ECEAE3] border-b border-[#1A1A18]/10">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-8">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 shrink-0">
                <span className="font-mono text-[11px] text-[#1B4332] tabular-nums">
                  ({String(safeIndex + 1).padStart(2, '0')})
                </span>
                <span className="text-sm font-medium text-[#1A1A18]">
                  {activeArea.title[lang]}
                </span>
                <span className="text-xs text-[#76746E]">
                  · {activeArea.category[lang]}
                </span>
              </div>
              <p
                key={activeArea.id}
                className="text-xs md:text-[13px] text-[#4C4A45] leading-relaxed md:text-right max-w-[62ch] transition-opacity duration-300"
              >
                {activeArea.description[lang]}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Seamless Inline Filmstrip: Cover + Complementary Images */}
      {hasMultipleAreas && (
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-5">
          <div className="flex items-center justify-between gap-4 mb-2.5">
            <p className="font-mono text-[11px] text-[#76746E] uppercase tracking-wider">
              {lang === 'es'
                ? `Portada e imágenes complementarias (${String(areas.length).padStart(2, '0')})`
                : `Cover & complementary views (${String(areas.length).padStart(2, '0')})`}
            </p>
            {safeIndex !== 0 && (
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className="font-mono text-[11px] text-[#1B4332] hover:underline cursor-pointer"
              >
                {lang === 'es' ? '← Volver a portada' : '← Return to cover'}
              </button>
            )}
          </div>

          <div className={`grid ${filmstripGridClass} gap-2.5 md:gap-3`}>
            {areas.map((area, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group text-left cursor-pointer transition-all duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden bg-[#ECEAE3] border transition-colors duration-300 ${
                      isActive
                        ? 'border-[#1B4332] ring-1 ring-[#1B4332]'
                        : 'border-[#1A1A18]/12 group-hover:border-[#1A1A18]/40'
                    }`}
                  >
                    <ArchitecturalImage
                      src={getThumbUrl(area.image)}
                      alt={area.imageAlt[lang]}
                      fallbackTitle={area.title[lang]}
                      className={`w-full h-full object-cover object-center transition-transform duration-500 ease-out ${
                        isActive ? 'scale-[1.02]' : 'group-hover:scale-[1.04]'
                      }`}
                    />
                    <span
                      className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 font-mono text-[10px] tabular-nums transition-colors duration-200 ${
                        isActive
                          ? 'bg-[#1B4332] text-[#F7F6F3]'
                          : 'bg-[#161615]/65 text-[#F7F6F3]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 text-[11px] leading-tight truncate transition-colors duration-200 ${
                      isActive
                        ? 'text-[#1B4332] font-medium'
                        : 'text-[#57554F] group-hover:text-[#1A1A18]'
                    }`}
                  >
                    {idx === 0
                      ? lang === 'es'
                        ? `Portada · ${area.title[lang]}`
                        : `Cover · ${area.title[lang]}`
                      : area.title[lang]}
                  </p>
                </button>
              );
            })}

            {/* Executive Plans Tiles at the End of Complementary Images */}
            {executivePlansList.map((plan) => (
              <a
                key={plan.url}
                href={plan.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group text-left cursor-pointer transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEAE3] group-hover:bg-[#1B4332] border border-[#1B4332]/35 group-hover:border-[#1B4332] transition-colors duration-300 flex flex-col items-center justify-center p-3 text-center">
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 font-mono text-[10px] bg-[#1B4332] group-hover:bg-[#F7F6F3] text-[#F7F6F3] group-hover:text-[#1B4332] transition-colors duration-200">
                    PDF
                  </span>
                  <ArrowUpRight
                    className="absolute top-2 right-2 w-3.5 h-3.5 text-[#1B4332] group-hover:text-[#F7F6F3] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <FileText
                    className="w-6 h-6 text-[#1B4332] group-hover:text-[#F7F6F3] transition-colors duration-200 mb-1.5"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-medium text-[#1A1A18] group-hover:text-[#F7F6F3] transition-colors duration-200 leading-tight">
                    {plan.label[lang]}
                  </span>
                  {plan.note && (
                    <span className="font-mono text-[10px] text-[#76746E] group-hover:text-[#F7F6F3]/80 transition-colors duration-200 mt-0.5">
                      {plan.note[lang]}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[11px] leading-tight truncate text-[#1B4332] font-medium group-hover:underline">
                  {plan.label[lang]} ↗
                </p>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Smooth Inline Expandable Technical Dossier (No Floating Modal) */}
      <div
        className={`max-w-[1440px] mx-auto px-6 md:px-12 grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDossierOpen
            ? 'grid-rows-[1fr] opacity-100 mt-8'
            : 'grid-rows-[0fr] opacity-0 mt-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-[#F7F6F3] border border-[#DFDDD6] p-6 md:p-10 space-y-8">
            {/* Narrative & Metadata */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5A5852]">
                  {lang === 'es'
                    ? 'Memoria arquitectónica'
                    : 'Architectural narrative'}
                </p>
                {project.monograph?.coordinates && (
                  <p className="font-mono text-[11px] text-[#76746E] tabular-nums">
                    {project.monograph.coordinates}
                  </p>
                )}
                <p className="text-[15px] text-[#353430] leading-[1.78]">
                  {project.narrative[lang]}
                </p>
              </div>

              <dl className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t lg:border-t-0 lg:border-l border-[#DFDDD6] pt-5 lg:pt-0 lg:pl-8 text-sm">
                <div>
                  <dt className="text-xs font-mono text-[#5A5852] mb-1">
                    {UI_COPY.modal.location[lang]}
                  </dt>
                  <dd className="font-medium text-[#161615]">
                    {project.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-[#5A5852] mb-1">
                    {UI_COPY.modal.year[lang]}
                  </dt>
                  <dd className="font-mono tabular-nums text-[#161615]">
                    {project.year}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-[#5A5852] mb-1">
                    {UI_COPY.modal.surface[lang]}
                  </dt>
                  <dd className="font-mono tabular-nums text-[#161615]">
                    {project.areaSqm}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-[#5A5852] mb-1">
                    {UI_COPY.modal.status[lang]}
                  </dt>
                  <dd className="font-medium text-[#1B4332]">
                    {project.status[lang]}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Concept & Research Highlights */}
            {(project.monograph?.concept ||
              project.monograph?.researchInsight) && (
              <div className="pt-7 border-t border-[#DFDDD6] grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.monograph.concept && (
                  <div className="bg-[#F4F3EE] border border-[#DFDDD6] p-6 space-y-2.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#1B4332]">
                      {project.monograph.concept.tag[lang]}
                    </p>
                    <h4 className="font-serif text-xl md:text-2xl font-normal leading-snug text-[#161615]">
                      {project.monograph.concept.headline[lang]}
                    </h4>
                    <p className="text-sm text-[#353430] leading-relaxed">
                      {project.monograph.concept.description[lang]}
                    </p>
                  </div>
                )}

                {project.monograph.researchInsight && (
                  <div className="bg-[#ECEAE3] border border-[#DFDDD6] p-6 space-y-2.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#1B4332]">
                      {project.monograph.researchInsight.tag[lang]}
                    </p>
                    <h4 className="font-serif text-xl md:text-2xl font-normal leading-snug text-[#161615]">
                      {project.monograph.researchInsight.headline[lang]}
                    </h4>
                    <p className="text-sm text-[#353430] leading-relaxed">
                      {project.monograph.researchInsight.description[lang]}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Programmatic Zoning Strip */}
            {project.monograph?.programZones &&
              project.monograph.programZones.length > 0 && (
                <div className="pt-7 border-t border-[#DFDDD6] space-y-4">
                  <h4 className="text-xs font-mono text-[#5A5852] uppercase tracking-wider">
                    {lang === 'es'
                      ? 'Zonificación programática'
                      : 'Programmatic zoning'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {project.monograph.programZones.map((zone) => (
                      <div
                        key={zone.code}
                        className="border border-[#DFDDD6] bg-[#F4F3EE] p-4 space-y-1.5"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h5 className="text-sm font-medium text-[#161615]">
                            {zone.name[lang]}
                          </h5>
                          <span className="font-mono text-[11px] text-[#1B4332] tabular-nums">
                            {zone.code}
                          </span>
                        </div>
                        <p className="text-xs text-[#57554F] leading-relaxed">
                          {zone.detail[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Site & Urban Parameters Strip */}
            {project.monograph?.siteMetrics &&
              project.monograph.siteMetrics.length > 0 && (
                <div className="pt-7 border-t border-[#DFDDD6] space-y-4">
                  <h4 className="text-xs font-mono text-[#5A5852] uppercase tracking-wider">
                    {lang === 'es'
                      ? 'Parámetros y alcance'
                      : 'Parameters & scope'}
                  </h4>
                  <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {project.monograph.siteMetrics.map((metric) => (
                      <div
                        key={metric.value}
                        className="border-l-2 border-[#1B4332]/40 pl-3.5 py-1"
                      >
                        <dt className="text-[11px] font-mono text-[#5A5852]">
                          {metric.label[lang]}
                        </dt>
                        <dd className="text-lg font-medium font-mono tabular-nums text-[#161615] mt-0.5">
                          {metric.value}
                        </dd>
                        {metric.note && (
                          <p className="text-[11px] text-[#76746E] mt-0.5">
                            {metric.note[lang]}
                          </p>
                        )}
                      </div>
                    ))}
                  </dl>
                </div>
              )}

            {/* Technical Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-7 border-t border-[#DFDDD6]">
              <div>
                <h4 className="text-xs font-mono text-[#5A5852] mb-2">
                  {UI_COPY.modal.climateTitle[lang]}
                </h4>
                <p className="text-sm text-[#353430] leading-relaxed">
                  {project.climateStrategy[lang]}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-mono text-[#5A5852] mb-2">
                  {UI_COPY.modal.materialsTitle[lang]}
                </h4>
                <p className="text-sm text-[#353430] leading-relaxed">
                  {project.materials[lang]}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-mono text-[#5A5852] mb-2">
                  {UI_COPY.modal.structureTitle[lang]}
                </h4>
                <p className="text-sm text-[#353430] leading-relaxed">
                  {project.structuralSystem[lang]}
                </p>
              </div>
            </div>

            {/* Direct Actions: Executive Plans Tab + WhatsApp Inquiry CTA */}
            <div className="pt-6 border-t border-[#DFDDD6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#5A5852]">
                {lang === 'es'
                  ? '¿Planeas un proyecto con características similares en Monterrey o México?'
                  : 'Planning a project with similar scope in Monterrey or across Mexico?'}
              </p>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {executivePlansList.map((plan) => (
                  <a
                    key={plan.url}
                    href={plan.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-[#F7F6F3] px-5 py-3 text-xs font-medium tracking-wide transition-colors duration-150 whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>{plan.label[lang]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2.5 bg-[#1B4332] text-[#F7F6F3] px-6 py-3 text-xs font-medium tracking-wide hover:bg-[#143326] transition-colors duration-150 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{UI_COPY.modal.inquireProject[lang]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Uncropped Image Viewer (Ordered Gallery + Click Image to Close) */}
      {isFullViewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullViewTitle}
          onClick={() => setIsFullViewOpen(false)}
          onTouchStart={(e) => {
            if (e.touches.length === 1) setTouchStartX(e.touches[0].clientX);
          }}
          onTouchEnd={(e) => {
            if (touchStartX === null || !hasMultipleAreas) return;
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            setTouchStartX(null);
            if (Math.abs(deltaX) > 45) {
              handleStep(deltaX < 0 ? 1 : -1);
            }
          }}
          className="fixed inset-0 z-50 bg-[#0E0E0D]/95 backdrop-blur-sm flex flex-col justify-between p-4 md:p-6 cursor-zoom-out"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 text-[#F7F6F3] shrink-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs min-w-0">
              {hasMultipleAreas && (
                <span className="font-mono text-[#A3B8AE] tabular-nums">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(areas.length).padStart(2, '0')}
                </span>
              )}
              <span className="font-medium truncate">{fullViewTitle}</span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsFullViewOpen(false);
              }}
              aria-label={
                lang === 'es' ? 'Cerrar vista completa' : 'Close full view'
              }
              className="min-h-[38px] inline-flex items-center gap-1.5 border border-[#F7F6F3]/25 px-3 text-xs text-[#F7F6F3] hover:bg-[#F7F6F3] hover:text-[#161615] transition-colors duration-150 cursor-pointer shrink-0"
            >
              <span>{lang === 'es' ? 'Cerrar' : 'Close'}</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Main Zoomed Image Stage */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center my-3">
            <img
              key={fullViewSrc}
              src={fullViewSrc}
              alt={fullViewAlt}
              className="max-w-full max-h-[70vh] w-auto h-auto object-contain select-none"
            />

            {hasMultipleAreas && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStep(-1);
                  }}
                  aria-label={
                    lang === 'es' ? 'Imagen anterior' : 'Previous image'
                  }
                  className="absolute left-0 md:left-2 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#161615]/80 hover:bg-[#161615] text-[#F7F6F3] border border-[#F7F6F3]/30 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStep(1);
                  }}
                  aria-label={
                    lang === 'es' ? 'Imagen siguiente' : 'Next image'
                  }
                  className="absolute right-0 md:right-2 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#161615]/80 hover:bg-[#161615] text-[#F7F6F3] border border-[#F7F6F3]/30 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Caption + Ordered Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="shrink-0 space-y-3 cursor-default"
          >
            {activeArea && (
              <p className="text-center text-xs text-[#F7F6F3]/80 max-w-3xl mx-auto line-clamp-2">
                {activeArea.description[lang]}
              </p>
            )}

            {hasMultipleAreas && (
              <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-1">
                {areas.map((area, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`${String(idx + 1).padStart(2, '0')} — ${area.title[lang]}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative shrink-0 w-16 sm:w-20 aspect-[4/3] overflow-hidden border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#F7F6F3] ring-1 ring-[#F7F6F3] opacity-100 scale-[1.03]'
                          : 'border-[#F7F6F3]/20 opacity-50 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={getThumbUrl(area.image)}
                        alt={area.imageAlt[lang]}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                      <span
                        className={`absolute top-1 left-1 px-1 py-0.2 font-mono text-[9px] tabular-nums ${
                          isActive
                            ? 'bg-[#1B4332] text-[#F7F6F3]'
                            : 'bg-[#0E0E0D]/75 text-[#F7F6F3]/90'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
