import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { FeaturedProject, Language, UI_COPY } from '../data/portfolio';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { ArchitecturalImage } from './ArchitecturalImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProjectLightboxModalProps {
  project: FeaturedProject | null;
  initialAreaIndex?: number;
  lang: Language;
  onClose: () => void;
}

export function ProjectLightboxModal({
  project,
  initialAreaIndex = 0,
  lang,
  onClose,
}: ProjectLightboxModalProps) {
  const [activeAreaIndex, setActiveAreaIndex] = useState(initialAreaIndex);
  const modalScrollRef = useRef<HTMLDivElement>(null);

  const areas = project?.areas ?? [];
  const hasAreas = areas.length > 0;
  const safeIndex =
    hasAreas && activeAreaIndex >= 0 && activeAreaIndex < areas.length
      ? activeAreaIndex
      : 0;
  const activeArea = hasAreas ? areas[safeIndex] : null;

  useEffect(() => {
    if (!project) return;
    const bounded =
      project.areas && initialAreaIndex >= 0 && initialAreaIndex < project.areas.length
        ? initialAreaIndex
        : 0;
    setActiveAreaIndex(bounded);
  }, [project, initialAreaIndex]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (project.areas && project.areas.length > 1) {
        if (event.key === 'ArrowRight') {
          setActiveAreaIndex((prev) => (prev + 1) % project.areas!.length);
        } else if (event.key === 'ArrowLeft') {
          setActiveAreaIndex(
            (prev) => (prev - 1 + project.areas!.length) % project.areas!.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const whatsappUrl = buildDirectWhatsAppUrl(lang, project.title);
  const heroImage = activeArea ? activeArea.image : project.image;
  const heroAlt = activeArea ? activeArea.imageAlt[lang] : project.imageAlt[lang];

  const handleSelectArea = (index: number) => {
    setActiveAreaIndex(index);
    modalScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStepArea = (delta: number) => {
    if (!hasAreas) return;
    setActiveAreaIndex((prev) => (prev + delta + areas.length) % areas.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#161615]/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
    >
      <div
        ref={modalScrollRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#F7F6F3] text-[#161615] border border-[#DFDDD6]"
      >
        {/* Top Bar inside Modal */}
        <div className="sticky top-0 z-10 bg-[#F7F6F3]/95 backdrop-blur-sm border-b border-[#DFDDD6] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5A5852]">
            <span className="font-medium text-[#161615]">{project.typology[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.modal.close[lang]}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center gap-1.5 border border-[#DFDDD6] px-3 text-xs font-medium text-[#161615] hover:bg-[#161615] hover:text-[#F7F6F3] transition-colors duration-150 cursor-pointer"
          >
            <span>{UI_COPY.modal.close[lang]}</span>
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* High-Resolution Photograph */}
        <div className="relative aspect-[16/10] w-full bg-[#161615] overflow-hidden">
          <ArchitecturalImage
            src={heroImage}
            alt={heroAlt}
            fallbackTitle={activeArea ? `${project.title} — ${activeArea.title[lang]}` : project.title}
            className="w-full h-full object-cover object-center transition-opacity duration-300"
          />

          {hasAreas && areas.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => handleStepArea(-1)}
                aria-label={lang === 'es' ? 'Área anterior' : 'Previous area'}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#161615]/70 hover:bg-[#161615] text-[#F7F6F3] border border-[#F7F6F3]/20 flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStepArea(1)}
                aria-label={lang === 'es' ? 'Área siguiente' : 'Next area'}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#161615]/70 hover:bg-[#161615] text-[#F7F6F3] border border-[#F7F6F3]/20 flex items-center justify-center transition-colors duration-150 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="absolute bottom-4 right-4 bg-[#161615]/80 text-[#F7F6F3] px-3 py-1.5 font-mono text-[11px] tabular-nums border border-[#F7F6F3]/15">
                {String(safeIndex + 1).padStart(2, '0')} / {String(areas.length).padStart(2, '0')}
              </div>
            </>
          )}
        </div>

        {/* Active Area Caption Bar */}
        {activeArea && (
          <div className="bg-[#ECEAE3] border-b border-[#DFDDD6] px-6 md:px-10 py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-[#1B4332] tabular-nums shrink-0">
                ({String(safeIndex + 1).padStart(2, '0')})
              </span>
              <span className="text-sm font-medium text-[#161615]">
                {activeArea.title[lang]}
              </span>
              <span className="text-xs text-[#5A5852]">
                · {activeArea.category[lang]}
              </span>
            </div>
            <p className="text-xs text-[#353430] leading-relaxed sm:text-right max-w-[54ch]">
              {activeArea.description[lang]}
            </p>
          </div>
        )}

        {/* Architectural Monograph Body */}
        <div className="p-6 md:p-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-serif text-3xl md:text-5xl font-normal leading-[1.08] text-[#161615]"
                >
                  {project.title}
                </h2>
                {project.monograph?.subtitle && (
                  <p className="mt-2 text-xs md:text-sm uppercase tracking-[0.12em] text-[#1B4332] font-medium">
                    {project.monograph.subtitle[lang]}
                  </p>
                )}
                {project.monograph?.coordinates && (
                  <p className="mt-1 font-mono text-[11px] text-[#76746E] tabular-nums">
                    {project.monograph.coordinates}
                  </p>
                )}
              </div>
              <p className="text-[15px] md:text-base text-[#353430] leading-[1.75]">
                {project.narrative[lang]}
              </p>
            </div>

            {/* Technical Metadata Grid */}
            <dl className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-5 border-t lg:border-t-0 lg:border-l border-[#DFDDD6] pt-6 lg:pt-0 lg:pl-8 text-sm">
              <div>
                <dt className="text-xs font-mono text-[#5A5852] mb-1">
                  {UI_COPY.modal.location[lang]}
                </dt>
                <dd className="font-medium text-[#161615]">{project.location}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#5A5852] mb-1">
                  {UI_COPY.modal.year[lang]}
                </dt>
                <dd className="font-mono tabular-nums text-[#161615]">{project.year}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#5A5852] mb-1">
                  {UI_COPY.modal.surface[lang]}
                </dt>
                <dd className="font-mono tabular-nums text-[#161615]">{project.areaSqm}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#5A5852] mb-1">
                  {UI_COPY.modal.status[lang]}
                </dt>
                <dd className="font-medium text-[#1B4332]">{project.status[lang]}</dd>
              </div>
            </dl>
          </div>

          {/* Concept & Research Monograph Highlights */}
          {(project.monograph?.concept || project.monograph?.researchInsight) && (
            <div className="pt-8 border-t border-[#DFDDD6] grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.monograph.concept && (
                <div className="bg-[#F4F3EE] border border-[#DFDDD6] p-6 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#1B4332]">
                    {project.monograph.concept.tag[lang]}
                  </p>
                  <h3 className="font-serif text-xl md:text-2xl font-normal leading-snug text-[#161615]">
                    {project.monograph.concept.headline[lang]}
                  </h3>
                  <p className="text-sm text-[#353430] leading-relaxed">
                    {project.monograph.concept.description[lang]}
                  </p>
                </div>
              )}

              {project.monograph.researchInsight && (
                <div className="bg-[#ECEAE3] border border-[#DFDDD6] p-6 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#1B4332]">
                    {project.monograph.researchInsight.tag[lang]}
                  </p>
                  <h3 className="font-serif text-xl md:text-2xl font-normal leading-snug text-[#161615]">
                    {project.monograph.researchInsight.headline[lang]}
                  </h3>
                  <p className="text-sm text-[#353430] leading-relaxed">
                    {project.monograph.researchInsight.description[lang]}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Programmatic Zoning Strip */}
          {project.monograph?.programZones && project.monograph.programZones.length > 0 && (
            <div className="pt-8 border-t border-[#DFDDD6] space-y-4">
              <h3 className="text-xs font-mono text-[#5A5852] uppercase tracking-wider">
                {lang === 'es' ? 'Zonificación programática' : 'Programmatic zoning'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {project.monograph.programZones.map((zone) => (
                  <div
                    key={zone.code}
                    className="border border-[#DFDDD6] bg-[#F4F3EE] p-4 space-y-1.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-medium text-[#161615]">
                        {zone.name[lang]}
                      </h4>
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
          {project.monograph?.siteMetrics && project.monograph.siteMetrics.length > 0 && (
            <div className="pt-8 border-t border-[#DFDDD6] space-y-4">
              <h3 className="text-xs font-mono text-[#5A5852] uppercase tracking-wider">
                {lang === 'es'
                  ? 'Parámetros urbanos y del predio (CAS · COS · CUS)'
                  : 'Site & urban parameters (CAS · COS · CUS)'}
              </h3>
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

          {/* Project Areas Gallery */}
          {hasAreas && (
            <div className="pt-8 border-t border-[#DFDDD6] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h3 className="text-xs font-mono text-[#5A5852] uppercase tracking-wider">
                    {UI_COPY.modal.areasTitle[lang]} ({String(areas.length).padStart(2, '0')})
                  </h3>
                  <p className="text-xs text-[#5A5852] mt-1">
                    {UI_COPY.modal.areasSubtitle[lang]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {areas.map((area, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => handleSelectArea(idx)}
                      className={`group text-left border transition-colors duration-150 cursor-pointer flex flex-col bg-[#F4F3EE] ${
                        isActive
                          ? 'border-[#1B4332] ring-1 ring-[#1B4332]'
                          : 'border-[#DFDDD6] hover:border-[#1A1A18]/50'
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEAE3]">
                        <ArchitecturalImage
                          src={area.image}
                          alt={area.imageAlt[lang]}
                          fallbackTitle={area.title[lang]}
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <span
                          className={`absolute top-2.5 left-2.5 px-2 py-0.5 font-mono text-[10px] tabular-nums ${
                            isActive
                              ? 'bg-[#1B4332] text-[#F7F6F3]'
                              : 'bg-[#161615]/75 text-[#F7F6F3]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="p-3.5 space-y-1 flex-1">
                        <p className="text-[11px] font-mono text-[#76746E]">
                          {area.category[lang]}
                        </p>
                        <h4
                          className={`text-sm font-medium transition-colors duration-150 ${
                            isActive
                              ? 'text-[#1B4332]'
                              : 'text-[#161615] group-hover:text-[#1B4332]'
                          }`}
                        >
                          {area.title[lang]}
                        </h4>
                        <p className="text-xs text-[#57554F] leading-relaxed line-clamp-2">
                          {area.description[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Technical Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#DFDDD6]">
            <div>
              <h3 className="text-xs font-mono text-[#5A5852] mb-2">
                {UI_COPY.modal.climateTitle[lang]}
              </h3>
              <p className="text-sm text-[#353430] leading-relaxed">
                {project.climateStrategy[lang]}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-mono text-[#5A5852] mb-2">
                {UI_COPY.modal.materialsTitle[lang]}
              </h3>
              <p className="text-sm text-[#353430] leading-relaxed">
                {project.materials[lang]}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-mono text-[#5A5852] mb-2">
                {UI_COPY.modal.structureTitle[lang]}
              </h3>
              <p className="text-sm text-[#353430] leading-relaxed">
                {project.structuralSystem[lang]}
              </p>
            </div>
          </div>

          {/* Direct WhatsApp Inquiry CTA */}
          <div className="pt-6 border-t border-[#DFDDD6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#5A5852]">
              {lang === 'es'
                ? '¿Planeas un proyecto con características similares en Monterrey o México?'
                : 'Planning a project with similar scope in Monterrey or across Mexico?'}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2.5 bg-[#1B4332] text-[#F7F6F3] px-6 py-3 text-xs font-medium tracking-wide hover:bg-[#143326] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{UI_COPY.modal.inquireProject[lang]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
