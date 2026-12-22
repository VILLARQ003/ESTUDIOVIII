import { ArrowUpRight } from 'lucide-react';
import {
  FeaturedProject,
  HERO_SHOWCASE,
  Language,
  PRACTICE_METRICS,
  STUDIO_CONFIG,
  UI_COPY,
} from '../data/portfolio';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { ArchitecturalImage } from './ArchitecturalImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  lang: Language;
  onSelectProject: (project: FeaturedProject) => void;
}

export function HeroSection({ lang, onSelectProject }: HeroSectionProps) {
  const directWhatsAppUrl = buildDirectWhatsAppUrl(lang);

  const headlineLineOne =
    lang === 'es' ? 'Espacios que dialogan' : 'Spaces that dialogue';
  const headlineLineTwo =
    lang === 'es' ? 'con la luz y los sentidos.' : 'with light and the senses.';

  const servicesList =
    lang === 'es'
      ? [
          'Diseño Arquitectónico',
          'Interiorismo',
          'Detalle Ejecutivo',
          'Arch-Viz',
        ]
      : [
          'Architectural Design',
          'Interior Design',
          'Executive Detailing',
          'Arch-Viz',
        ];

  return (
    <section id="top" className="bg-[#F4F3EE]">
      {/* Full-Bleed Atmospheric Editorial Hero Matching the Reference Layout */}
      <div className="relative w-full min-h-[calc(100vh-72px)] bg-[#1B1D22] overflow-hidden flex flex-col justify-between">
        {/* Background Architectural Render */}
        <ArchitecturalImage
          src={HERO_SHOWCASE.image}
          alt={HERO_SHOWCASE.imageAlt[lang]}
          fallbackTitle={HERO_SHOWCASE.title}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-[50%_62%] brightness-[0.62]"
        />

        {/* Measured top & bottom dusk gradient scrims for high-contrast white editorial type */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#121418]/80 via-[#121418]/48 via-[54%] to-[#121418]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
        />

        {/* Foreground Starter Info (Left) + Display Headline & Lead (Right) */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-12 md:pt-16 lg:pt-20 pb-8 flex-1 flex flex-col justify-between gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Starter Metadata Column (Mirrors Reference Image Left Column) */}
            <div className="lg:col-span-4 space-y-6 md:space-y-7 text-white text-[13px] md:text-[14px] leading-[1.45]">
              <div>
                <p className="text-[11px] tracking-[0.06em] text-white/75 mb-1">
                  {lang === 'es' ? 'ESTUDIO' : 'STUDIO'}
                </p>
                <p className="font-normal">ESTUDIO - V I I.I.</p>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.06em] text-white/75 mb-1">
                  {lang === 'es' ? 'UBICACIÓN' : 'LOCATION'}
                </p>
                <p>Monterrey, N.L.</p>
                <p>{lang === 'es' ? 'México' : 'Mexico'}</p>
                <p className="font-mono text-[12px] text-white/85 tabular-nums mt-0.5">
                  2026
                </p>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.06em] text-white/75 mb-1">
                  {lang === 'es' ? 'SERVICIOS' : 'SERVICES'}
                </p>
                <ul className="space-y-0.5">
                  {servicesList.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Open Center Sky Column */}
            <div className="hidden lg:block lg:col-span-2" aria-hidden="true" />

            {/* Right Display Title, Studio Description & Hairline Actions */}
            <div className="lg:col-span-6 lg:pl-4 max-w-xl">
              <h1 className="text-[clamp(2.35rem,4.4vw,4.1rem)] leading-[1.06] font-normal tracking-[-0.03em] text-white mb-6">
                <span className="block">{headlineLineOne}</span>
                <span className="block text-white/85">{headlineLineTwo}</span>
              </h1>

              <p className="text-[14px] md:text-[15.5px] text-white/90 font-normal leading-[1.65] max-w-[46ch] mb-8">
                {UI_COPY.hero.lead[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-x-9 gap-y-4">
                <a
                  href="#projects"
                  className="group min-h-[40px] min-w-[156px] inline-flex items-center justify-between gap-5 border-b border-white/55 hover:border-white pb-1.5 text-[13px] font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[40px] min-w-[168px] inline-flex items-center justify-between gap-4 border-b border-white/35 hover:border-white pb-1.5 text-[13px] text-white/90 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Caption & Monograph Trigger */}
          <div className="flex flex-wrap items-end justify-between gap-4 pt-12 text-xs text-white/85">
            <span className="font-mono text-[11px] text-white/75 tabular-nums">
              {STUDIO_CONFIG.locationShort} · {STUDIO_CONFIG.coordinates}
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(HERO_SHOWCASE)}
              className="group min-h-[38px] inline-flex items-center gap-2 border-b border-white/40 hover:border-white pb-1 text-xs text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {HERO_SHOWCASE.title} · {UI_COPY.hero.inspectProject[lang]}
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Quiet Airy Practice Metrics Strip */}
      <div className="border-b border-[#1A1A18]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8 grid grid-cols-2 gap-y-6 gap-x-8">
          {PRACTICE_METRICS.map((metric) => (
            <div key={metric.value}>
              <div className="text-2xl md:text-[28px] font-normal tracking-[-0.03em] text-[#1A1A18] tabular-nums leading-none">
                {metric.value}
              </div>
              <p className="text-xs text-[#76746E] mt-2 leading-snug">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
