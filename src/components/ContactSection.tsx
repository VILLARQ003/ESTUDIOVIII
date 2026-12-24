import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, PencilLine } from 'lucide-react';
import { Language, STUDIO_CONFIG, UI_COPY } from '../data/portfolio';
import {
  buildDirectWhatsAppUrl,
  buildInquiryWhatsAppUrl,
  formatInquiryWhatsAppMessage,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [typologyValue, setTypologyValue] = useState<string>(
    UI_COPY.contact.typologyOptions[0].value
  );
  const [estimatedArea, setEstimatedArea] = useState('');
  const [details, setDetails] = useState('');
  const [isPrepared, setIsPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const [emailMenuOpen, setEmailMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const emailSubject =
    lang === 'es'
      ? 'Consulta de proyecto — ESTUDIO - VIII'
      : 'Project inquiry — ESTUDIO - VIII';
  const emailBody =
    lang === 'es'
      ? 'Hola ESTUDIO - VIII,\n\nMe gustaría solicitar información sobre un proyecto:\n- Ubicación:\n- Tipología:\n- Detalles:'
      : 'Hello ESTUDIO - VIII,\n\nI would like to inquire about a project:\n- Location:\n- Typology:\n- Details:';

  const encodedSubject = encodeURIComponent(emailSubject);
  const encodedBody = encodeURIComponent(emailBody);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STUDIO_CONFIG.email)}&su=${encodedSubject}&body=${encodedBody}`;
  const outlookComposeUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(STUDIO_CONFIG.email)}&subject=${encodedSubject}&body=${encodedBody}`;
  const mailtoUrl = `mailto:${STUDIO_CONFIG.email}?subject=${encodedSubject}&body=${encodedBody}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONFIG.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const selectedTypologyOption =
    UI_COPY.contact.typologyOptions.find((opt) => opt.value === typologyValue) ??
    UI_COPY.contact.typologyOptions[0];

  const inquiryPayload = {
    name,
    location,
    typologyLabel: selectedTypologyOption[lang],
    estimatedArea,
    details,
  };

  const formattedMessage = formatInquiryWhatsAppMessage(lang, inquiryPayload);
  const inquiryWhatsAppUrl = buildInquiryWhatsAppUrl(lang, inquiryPayload);
  const directWhatsAppUrl = buildDirectWhatsAppUrl(lang);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !details.trim()) return;
    setIsPrepared(true);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const headingLineOne = lang === 'es' ? 'Iniciemos.' : 'Let’s begin.';
  const headingLineTwo =
    lang === 'es' ? 'Un nuevo proyecto.' : 'A new commission.';

  return (
    <section id="contact" className="bg-[#F4F3EE]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-32 lg:py-36">
        {/* Signature 12-Column Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-20">
          <div className="lg:col-span-3 self-start">
            <p className="font-serif text-[13px] text-[#3D3C38]">
              {lang === 'es' ? '(04 — Contacto)' : '(04 — Contact)'}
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
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[40px] min-w-[180px] inline-flex items-center justify-between gap-5 border-b border-[#1B4332]/35 hover:border-[#1B4332] pb-2 text-xs font-medium text-[#1B4332] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span className="inline-flex items-center gap-2">
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>{UI_COPY.contact.startChat[lang]}</span>
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left 4 Columns: Quiet Studio Details */}
          <div className="lg:col-span-4 space-y-10">
            <p className="text-[13.5px] md:text-[14px] text-[#57554F] leading-[1.7] max-w-[38ch]">
              {UI_COPY.contact.subtitle[lang]}
            </p>

            <div className="divide-y divide-[#1A1A18]/10 border-t border-b border-[#1A1A18]/10 text-[13.5px]">
              <div className="py-5">
                <p className="font-serif text-[13px] text-[#76746E] mb-1">
                  {UI_COPY.contact.locationLabel[lang]}
                </p>
                <p className="text-[#1A1A18]">{STUDIO_CONFIG.locationShort}</p>
              </div>

              <div className="py-5">
                <p className="font-serif text-[13px] text-[#76746E] mb-1">
                  {UI_COPY.contact.emailLabel[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => setEmailMenuOpen((prev) => !prev)}
                  aria-expanded={emailMenuOpen}
                  className="group inline-flex items-center gap-2 text-[#1A1A18] border-b border-[#1A1A18]/25 hover:border-[#1A1A18] pb-0.5 transition-colors duration-150 cursor-pointer"
                >
                  <span>{STUDIO_CONFIG.email}</span>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 text-[#76746E] group-hover:text-[#1A1A18] transition-transform duration-150 ${
                      emailMenuOpen ? 'rotate-90' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {emailMenuOpen && (
                  <div className="mt-3.5 bg-white border border-[#1A1A18]/12 p-3.5 space-y-2.5 text-xs">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#76746E]">
                      {lang === 'es' ? 'Enviar correo con:' : 'Compose email via:'}
                    </p>
                    <div className="flex flex-col divide-y divide-[#1A1A18]/8">
                      <a
                        href={gmailComposeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group py-2 inline-flex items-center justify-between text-[#1A1A18] hover:text-[#1B4332] transition-colors duration-150"
                      >
                        <span className="inline-flex items-center gap-2 font-medium">
                          <Mail className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                          <span>Gmail</span>
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[#76746E] group-hover:text-[#1B4332] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      <a
                        href={outlookComposeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group py-2 inline-flex items-center justify-between text-[#1A1A18] hover:text-[#1B4332] transition-colors duration-150"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-[#76746E]" aria-hidden="true" />
                          <span>Outlook Web</span>
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[#76746E] group-hover:text-[#1B4332] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      <a
                        href={mailtoUrl}
                        className="group py-2 inline-flex items-center justify-between text-[#1A1A18] hover:text-[#1B4332] transition-colors duration-150"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-[#76746E]" aria-hidden="true" />
                          <span>
                            {lang === 'es'
                              ? 'Otra app de correo'
                              : 'Default mail app'}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[#76746E] group-hover:text-[#1B4332] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="pt-2.5 pb-0.5 inline-flex items-center justify-between text-[#57554F] hover:text-[#1A1A18] transition-colors duration-150 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          {emailCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                              <span className="text-[#1B4332] font-medium">
                                {lang === 'es' ? 'Correo copiado' : 'Email copied'}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#76746E]" aria-hidden="true" />
                              <span>
                                {lang === 'es' ? 'Copiar dirección' : 'Copy address'}
                              </span>
                            </>
                          )}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="py-5">
                <p className="font-serif text-[13px] text-[#76746E] mb-1">
                  {UI_COPY.contact.hoursLabel[lang]}
                </p>
                <p className="text-[#1A1A18]">{STUDIO_CONFIG.hours[lang]}</p>
              </div>

              <div className="py-5">
                <p className="font-serif text-[13px] text-[#76746E] mb-1">
                  {UI_COPY.contact.whatsappLabel[lang]}
                </p>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#1A1A18] tabular-nums hover:text-[#1B4332] transition-colors duration-150"
                >
                  {STUDIO_CONFIG.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right 8 Columns: Crisp White Architectural Sheet Inquiry Form */}
          <div className="lg:col-span-8 bg-white p-8 md:p-12 lg:p-14">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1A1A18]/10 pb-5 mb-8">
              <div>
                <h3 className="text-sm font-medium text-[#1A1A18]">
                  {UI_COPY.contact.formHeader[lang]}
                </h3>
                <p className="text-xs text-[#76746E] mt-1">
                  {UI_COPY.contact.formSubheader[lang]}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#1B4332]">
                WhatsApp · MTY
              </span>
            </div>

            {!isPrepared ? (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-[11px] font-mono text-[#76746E] mb-2"
                  >
                    {UI_COPY.contact.nameLabel[lang]} *
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={UI_COPY.contact.namePlaceholder[lang]}
                    className="w-full bg-transparent border-b border-[#1A1A18]/18 py-3 text-sm text-[#1A1A18] placeholder:text-[#76746E]/60 focus:outline-none focus:border-[#1A1A18] transition-colors duration-150"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="inquiry-location"
                      className="block text-[11px] font-mono text-[#76746E] mb-2"
                    >
                      {UI_COPY.contact.siteLabel[lang]}
                    </label>
                    <input
                      id="inquiry-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={UI_COPY.contact.sitePlaceholder[lang]}
                      className="w-full bg-transparent border-b border-[#1A1A18]/18 py-3 text-sm text-[#1A1A18] placeholder:text-[#76746E]/60 focus:outline-none focus:border-[#1A1A18] transition-colors duration-150"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-area"
                      className="block text-[11px] font-mono text-[#76746E] mb-2"
                    >
                      {UI_COPY.contact.areaLabel[lang]}
                    </label>
                    <input
                      id="inquiry-area"
                      type="text"
                      value={estimatedArea}
                      onChange={(e) => setEstimatedArea(e.target.value)}
                      placeholder={UI_COPY.contact.areaPlaceholder[lang]}
                      className="w-full bg-transparent border-b border-[#1A1A18]/18 py-3 text-sm text-[#1A1A18] placeholder:text-[#76746E]/60 focus:outline-none focus:border-[#1A1A18] transition-colors duration-150"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-type"
                    className="block text-[11px] font-mono text-[#76746E] mb-2"
                  >
                    {UI_COPY.contact.typeLabel[lang]}
                  </label>
                  <select
                    id="inquiry-type"
                    value={typologyValue}
                    onChange={(e) => setTypologyValue(e.target.value)}
                    className="w-full bg-transparent border-b border-[#1A1A18]/18 py-3 text-sm text-[#1A1A18] focus:outline-none focus:border-[#1A1A18] transition-colors duration-150 cursor-pointer"
                  >
                    {UI_COPY.contact.typologyOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="bg-white text-[#1A1A18]"
                      >
                        {option[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-details"
                    className="block text-[11px] font-mono text-[#76746E] mb-2"
                  >
                    {UI_COPY.contact.detailsLabel[lang]} *
                  </label>
                  <textarea
                    id="inquiry-details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={UI_COPY.contact.detailsPlaceholder[lang]}
                    className="w-full bg-transparent border-b border-[#1A1A18]/18 py-3 text-sm text-[#1A1A18] placeholder:text-[#76746E]/60 focus:outline-none focus:border-[#1A1A18] transition-colors duration-150 resize-y"
                  />
                </div>

                <div className="pt-3 flex justify-end">
                  <button
                    type="submit"
                    className="group min-h-[44px] min-w-[230px] inline-flex items-center justify-between gap-5 border-b border-[#1A1A18] pb-2 text-xs font-medium text-[#1A1A18] hover:text-[#1B4332] hover:border-[#1B4332] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#1B4332]" />
                      <span>{UI_COPY.contact.prepareCta[lang]}</span>
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-mono text-[#1B4332]">
                    {UI_COPY.contact.previewTitle[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsPrepared(false)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#76746E] hover:text-[#1A1A18] transition-colors duration-150 cursor-pointer"
                  >
                    <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{UI_COPY.contact.editForm[lang]}</span>
                  </button>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1A1A18] bg-[#F4F3EE] p-6">
                  {formattedMessage}
                </pre>

                <div className="flex flex-wrap items-center justify-between gap-5 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="min-h-[42px] inline-flex items-center gap-2 border-b border-[#1A1A18]/25 hover:border-[#1A1A18] pb-1.5 text-xs text-[#57554F] hover:text-[#1A1A18] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5 text-[#1B4332]"
                          aria-hidden="true"
                        />
                        <span>{UI_COPY.contact.copied[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{UI_COPY.contact.copyMessage[lang]}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={inquiryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-h-[44px] inline-flex items-center gap-3 bg-[#1B4332] text-[#F4F3EE] px-6 py-3 text-xs font-medium hover:bg-[#143326] transition-colors duration-150 whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>{UI_COPY.contact.sendDirectCta[lang]}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
