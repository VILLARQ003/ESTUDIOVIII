import { Language, UI_COPY } from '../data/portfolio';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppButtonProps {
  lang: Language;
}

export function FloatingWhatsAppButton({ lang }: FloatingWhatsAppButtonProps) {
  const href = buildDirectWhatsAppUrl(lang);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={UI_COPY.floatingWhatsapp.label[lang]}
      className="fixed bottom-[calc(1.25rem+1cm)] right-5 z-30 min-h-[42px] inline-flex items-center gap-2.5 bg-[#1A1A18] text-[#F4F3EE] px-4 py-2.5 opacity-70 hover:opacity-100 hover:bg-[#1B4332] transition-all duration-150 whitespace-nowrap"
    >
      <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
      <span className="text-xs font-normal tracking-wide">
        {UI_COPY.floatingWhatsapp.label[lang]}
      </span>
    </a>
  );
}
