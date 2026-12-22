import { Language, STUDIO_CONFIG } from '../data/portfolio';

export interface ProjectInquiryPayload {
  name: string;
  location: string;
  typologyLabel: string;
  estimatedArea: string;
  details: string;
}

/**
 * Builds a clean wa.me link for direct studio WhatsApp inquiries,
 * automatically localized to ES-LATAM or EN.
 */
export function buildDirectWhatsAppUrl(lang: Language, projectReference?: string): string {
  const message = projectReference
    ? lang === 'es'
      ? `Hola ${STUDIO_CONFIG.architectName}, vi "${projectReference}" en tu portafolio de arquitectura y me gustaría conversar sobre un proyecto similar.`
      : `Hello ${STUDIO_CONFIG.architectName}, I saw "${projectReference}" in your architectural portfolio and would like to discuss a similar project.`
    : lang === 'es'
      ? `Hola ${STUDIO_CONFIG.architectName}, vi tu portafolio de arquitectura en Monterrey y me gustaría conversar sobre un nuevo proyecto.`
      : `Hello ${STUDIO_CONFIG.architectName}, I saw your Monterrey architectural portfolio and would like to discuss a new project.`;

  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats the structured project inquiry form into a clean WhatsApp message.
 */
export function formatInquiryWhatsAppMessage(
  lang: Language,
  payload: ProjectInquiryPayload
): string {
  const cleanName = payload.name.trim();
  const cleanLocation =
    payload.location.trim() || (lang === 'es' ? 'Por definir' : 'To be defined');
  const cleanArea =
    payload.estimatedArea.trim() || (lang === 'es' ? 'Por definir' : 'To be defined');
  const cleanDetails = payload.details.trim();

  if (lang === 'es') {
    return [
      `Hola ${STUDIO_CONFIG.architectName}, te contacto desde tu portafolio web para cotizar un proyecto.`,
      '',
      `*Nombre:* ${cleanName}`,
      `*Ubicación:* ${cleanLocation}`,
      `*Tipología:* ${payload.typologyLabel}`,
      `*Superficie estimada:* ${cleanArea}`,
      `*Detalles:* ${cleanDetails}`,
    ].join('\n');
  }

  return [
    `Hello ${STUDIO_CONFIG.architectName}, I am reaching out from your portfolio website regarding a new architectural commission.`,
    '',
    `*Name:* ${cleanName}`,
    `*Location:* ${cleanLocation}`,
    `*Project Typology:* ${payload.typologyLabel}`,
    `*Estimated Area:* ${cleanArea}`,
    `*Details:* ${cleanDetails}`,
  ].join('\n');
}

export function buildInquiryWhatsAppUrl(
  lang: Language,
  payload: ProjectInquiryPayload
): string {
  const text = formatInquiryWhatsAppMessage(lang, payload);
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
