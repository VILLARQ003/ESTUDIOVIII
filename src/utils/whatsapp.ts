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
      ? `Buen día, vi su página y el proyecto "${projectReference}" y me gustaría conversar sobre un nuevo proyecto.`
      : `Good day, I saw your website and the "${projectReference}" project and would like to discuss a new project.`
    : lang === 'es'
      ? `Buen día, vi su página y sus proyectos y me gustaría conversar sobre un nuevo proyecto.`
      : `Good day, I saw your website and projects and would like to discuss a new project.`;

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
      `Buen día, vi su página y sus proyectos y me gustaría conversar sobre un nuevo proyecto.`,
      '',
      `*Nombre:* ${cleanName}`,
      `*Ubicación:* ${cleanLocation}`,
      `*Tipología:* ${payload.typologyLabel}`,
      `*Superficie estimada:* ${cleanArea}`,
      `*Detalles:* ${cleanDetails}`,
    ].join('\n');
  }

  return [
    `Good day, I saw your website and projects and would like to discuss a new project.`,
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
