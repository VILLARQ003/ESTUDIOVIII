import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, Language } from '../data/portfolio';
import { ProjectChapter, ProjectFocusTarget } from './ProjectChapter';

export type { ProjectFocusTarget };

interface ProjectsSectionProps {
  lang: Language;
  focusTarget?: ProjectFocusTarget | null;
}

export function ProjectsSection({ lang, focusTarget }: ProjectsSectionProps) {
  return (
    <section id="projects" className="bg-[#F4F3EE] border-b border-[#1A1A18]/10">
      <div className="py-12 md:py-16 lg:py-20">
        {/* Full-Width Inline Project Chapters — Full-Bleed Stages */}
        <div className="space-y-20 md:space-y-28 lg:space-y-32">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectChapter
              key={project.id}
              index={index}
              project={project}
              lang={lang}
              focusTarget={focusTarget}
            />
          ))}
        </div>

        {/* Quiet Bottom Cue */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-20 pt-10 border-t border-[#1A1A18]/10 flex justify-end">
          <a
            href="#works"
            className="group min-h-[40px] min-w-[208px] inline-flex items-center justify-between gap-6 border-b border-[#1A1A18]/25 hover:border-[#1A1A18] pb-2 text-xs font-medium text-[#1A1A18] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>
              {lang === 'es'
                ? 'Explorar apartado de obras'
                : 'Explore works section'}
            </span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
