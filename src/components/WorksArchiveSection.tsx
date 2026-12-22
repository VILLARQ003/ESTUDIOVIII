import { ArrowUpRight } from 'lucide-react';
import { Language, WORKS_PROJECTS } from '../data/portfolio';
import { ProjectChapter, ProjectFocusTarget } from './ProjectChapter';

interface WorksArchiveSectionProps {
  lang: Language;
  focusTarget?: ProjectFocusTarget | null;
}

export function WorksArchiveSection({
  lang,
  focusTarget,
}: WorksArchiveSectionProps) {
  const headingLineOne =
    lang === 'es' ? 'Obra e interiorismo.' : 'Built & interior works.';
  const headingLineTwo =
    lang === 'es' ? 'Colaboración y detalle.' : 'Collaboration & craft.';

  return (
    <section id="works" className="bg-[#F4F3EE] border-b border-[#1A1A18]/10">
      <div className="py-24 md:py-32 lg:py-36">
        {/* Signature 12-Column Editorial Section Header */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-20">
          <div className="lg:col-span-3 self-start">
            <p className="font-serif text-[13px] text-[#3D3C38]">
              {lang === 'es'
                ? `(03 — Obras / ${String(WORKS_PROJECTS.length).padStart(2, '0')})`
                : `(03 — Works / ${String(WORKS_PROJECTS.length).padStart(2, '0')})`}
            </p>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-[clamp(2.35rem,4.3vw,3.9rem)] leading-[1.03] font-normal tracking-[-0.035em]">
              <span className="block text-[#1A1A18]">{headingLineOne}</span>
              <span className="block text-[#76746E]">{headingLineTwo}</span>
            </h2>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            <a
              href="#contact"
              className="group min-h-[40px] min-w-[168px] inline-flex items-center justify-between gap-6 border-b border-[#1A1A18]/25 hover:border-[#1A1A18] pb-2 text-xs font-medium text-[#1A1A18] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>{lang === 'es' ? 'Iniciar consulta' : 'Start inquiry'}</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Full-Width Inline Work Chapters (Matching Projects Format) */}
        <div className="space-y-20 md:space-y-28 lg:space-y-32">
          {WORKS_PROJECTS.map((work, index) => (
            <ProjectChapter
              key={work.id}
              index={index}
              project={work}
              lang={lang}
              focusTarget={focusTarget}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
