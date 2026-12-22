import { Language, UI_COPY } from '../data/portfolio';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="border-t border-[#1A1A18]/10 bg-[#F4F3EE] pb-20 md:pb-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#76746E]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-['Helvetica_Neue',Helvetica,Arial,sans-serif] tracking-[0.12em] text-[#1A1A18] font-medium">
            ESTUDIO - V I I.I.
          </span>
          <span aria-hidden="true">·</span>
          <span>© 2026 {UI_COPY.footer.rights[lang]}</span>
        </div>

        <div className="flex flex-wrap items-center gap-7">
          <a
            href="#intro"
            className="hover:text-[#1A1A18] transition-colors duration-150 whitespace-nowrap"
          >
            {UI_COPY.nav.about[lang]}
          </a>
          <a
            href="#projects"
            className="hover:text-[#1A1A18] transition-colors duration-150 whitespace-nowrap"
          >
            {UI_COPY.nav.projects[lang]}
          </a>
          <a
            href="#works"
            className="hover:text-[#1A1A18] transition-colors duration-150 whitespace-nowrap"
          >
            {UI_COPY.nav.works[lang]}
          </a>
          <a
            href={buildDirectWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1B4332] font-medium hover:underline underline-offset-4 whitespace-nowrap"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
