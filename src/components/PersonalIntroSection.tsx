import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES, Language } from '../data/portfolio';

interface PersonalIntroSectionProps {
  lang: Language;
}

export function PersonalIntroSection({ lang }: PersonalIntroSectionProps) {
  const sectionLineOne = lang === 'es' ? 'Desde el sitio' : 'From place';
  const sectionLineTwo = lang === 'es' ? 'hacia la forma.' : 'to possibility.';

  return (
    <section id="intro" className="bg-[#F4F3EE] border-b border-[#1A1A18]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 4 Columns: Compact Section Title & Approach Link */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-serif text-[13px] text-[#3D3C38]">
              {lang === 'es' ? '(01 — Perfil y proceso)' : '(01 — The way we work)'}
            </p>

            <h2 className="text-[clamp(1.85rem,2.8vw,2.5rem)] leading-[1.06] font-normal tracking-[-0.03em]">
              <span className="block text-[#1A1A18]">{sectionLineOne}</span>
              <span className="block text-[#76746E]">{sectionLineTwo}</span>
            </h2>

            <a
              href="#contact"
              className="group min-h-[36px] inline-flex items-center gap-4 border-b border-[#1A1A18]/25 hover:border-[#1A1A18] pb-1.5 text-xs font-medium text-[#1A1A18] transition-colors duration-150 whitespace-nowrap"
            >
              <span>{lang === 'es' ? 'Nuestro enfoque' : 'Our approach'}</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Right 8 Columns: Compact 3-Column Core Disciplines */}
          <div className="lg:col-span-8 lg:border-l lg:border-[#1A1A18]/10 lg:pl-10 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {DISCIPLINES.map((discipline) => (
              <div key={discipline.number} className="space-y-1.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[11px] text-[#76746E] tabular-nums">
                    ({discipline.number})
                  </span>
                  <h3 className="text-[13.5px] font-medium text-[#1A1A18] leading-snug">
                    {discipline.title[lang]}
                  </h3>
                </div>
                <p className="text-xs text-[#76746E] leading-[1.6]">
                  {discipline.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
