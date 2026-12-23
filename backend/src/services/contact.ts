import { CONFIG } from '../config/index.ts';
import {
  buildConfirmationHtml,
  CONFIRMATION_SUBJECT,
} from '../emails/confirmation.ts';

export type ContactResult =
  { success: true } | { success: false; error: string };

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  destination: string;
  dates?: string;
  message?: string;
  privacy?: string;
}

const GENERIC_ERROR =
  'No hemos podido enviar tu mensaje. Inténtalo de nuevo en unos minutos.';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

// Plain text, so nothing the traveller types can inject markup into the email.
const buildText = (payload: ContactPayload) =>
  [
    `Nombre: ${payload.name}`,
    `Email: ${payload.email}`,
    `Teléfono: ${payload.phone || '-'}`,
    `Destino: ${payload.destination}`,
    `Fechas: ${payload.dates || '-'}`,
    `Privacidad aceptada: ${payload.privacy ? 'sí' : 'no'}`,
    '',
    payload.message || '(sin mensaje)',
  ].join('\n');

type Email = {
  to: string;
  subject: string;
  text?: string;
  html?: string;
  replyTo?: string;
};

// Send one email through Resend; resolves to whether it was accepted.
const sendEmail = async ({ to, subject, text, html, replyTo }: Email) => {
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${CONFIG.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONFIG.CONTACT_EMAIL_FROM,
        to,
        reply_to: replyTo,
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      console.error(
        'Error de Resend:',
        response.status,
        await response.text().catch(() => '')
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error(
      'Error en servicio de contacto:',
      error instanceof Error ? error.message : error
    );
    return false;
  }
};

// Email the enquiry to our inbox, with Reply-To set to the traveller so
// answering it goes straight to them, then send the traveller a confirmation.
export const sendContact = async (
  payload: ContactPayload
): Promise<ContactResult> => {
  const { RESEND_API_KEY, CONTACT_EMAIL_FROM, CONTACT_EMAIL_TO } = CONFIG;
  if (!RESEND_API_KEY || !CONTACT_EMAIL_FROM || !CONTACT_EMAIL_TO) {
    console.error(
      'RESEND_API_KEY, CONTACT_EMAIL_FROM o CONTACT_EMAIL_TO no está configurado'
    );
    return { success: false, error: GENERIC_ERROR };
  }

  const notified = await sendEmail({
    to: CONTACT_EMAIL_TO,
    replyTo: payload.email,
    subject: `Nueva consulta: ${payload.destination} — ${payload.name}`,
    text: buildText(payload),
  });
  if (!notified) return { success: false, error: GENERIC_ERROR };

  // The enquiry already reached us, so a failed confirmation is only logged:
  // reporting an error would make the traveller submit it again.
  await sendEmail({
    to: payload.email,
    subject: CONFIRMATION_SUBJECT,
    html: buildConfirmationHtml(payload.name),
  });

  return { success: true };
};
