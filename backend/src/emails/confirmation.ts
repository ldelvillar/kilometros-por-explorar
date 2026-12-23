const SITE_URL = 'https://www.kilometrosporexplorar.es';
const CONTACT_EMAIL = 'contacto@kilometrosporexplorar.es';

const SOCIAL_LINKS = [
  { alt: 'Web', href: SITE_URL, icon: 'web' },
  {
    alt: 'Instagram',
    href: 'https://www.instagram.com/kilometrosporexplorar',
    icon: 'instagram',
  },
  {
    alt: 'Facebook',
    href: 'https://www.facebook.com/kilometrosporexplorar',
    icon: 'facebook',
  },
  {
    alt: 'TikTok',
    href: 'https://www.tiktok.com/@kilometrosporexplorar',
    icon: 'tiktok',
  },
];

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export const CONFIRMATION_SUBJECT = 'Confirmación de contacto';

// Acknowledgement sent to the traveller, ported from the old Make.com scenario.
export const buildConfirmationHtml = ({
  name,
  destination,
  dates,
}: {
  name: string;
  destination: string;
  dates?: string;
}) => {
  const datesRow = dates
    ? `<br /><strong>Fechas:</strong> ${escapeHtml(dates)}`
    : '';

  const socialCells = SOCIAL_LINKS.map(
    ({ alt, href, icon }) => `
                <td style="padding: 0 8px">
                  <a href="${href}" style="display: inline-block; text-decoration: none">
                    <img src="${SITE_URL}/images/email/${icon}.png" width="40" height="40" alt="${alt}" style="display: block; border: 0" />
                  </a>
                </td>`
  ).join('');

  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1.0" />
    <title>${CONFIRMATION_SUBJECT}</title>
  </head>
  <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4">
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
      <tr>
        <td align="center" style="padding: 20px 0">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1)">
            <tr>
              <td align="center" bgcolor="#12a3ed" style="padding: 20px; color: #ffffff; font-size: 24px; font-weight: bold">
                ${CONFIRMATION_SUBJECT}
              </td>
            </tr>
            <tr>
              <td style="padding: 30px; color: #333333; font-size: 16px; line-height: 1.5">
                <p>Hola <strong>${escapeHtml(name)}</strong>,</p>
                <p>
                  Gracias por ponerte en contacto con nosotros a través de
                  nuestro sitio web. Hemos recibido correctamente tu mensaje y
                  nuestro equipo te responderá lo antes posible.
                </p>
                <p>Estos son los datos de tu consulta:</p>
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 0 0 20px 0; background: #f8fafc; border-radius: 6px">
                  <tr>
                    <td style="padding: 15px 20px; font-size: 15px; line-height: 1.6">
                      <strong>Destino:</strong> ${escapeHtml(destination)}${datesRow}
                    </td>
                  </tr>
                </table>
                <p>
                  Mientras tanto, puedes visitar nuestra web para conocer más
                  sobre tu destino ideal:
                </p>
                <p style="text-align: center; margin: 30px 0">
                  <a href="${SITE_URL}" target="_blank" style="background: #12a3ed; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; display: inline-block; font-weight: bold">Ir a la web</a>
                </p>
                <p>¡Gracias por confiar en nosotros!</p>
                <p>Atentamente,<br />El equipo de Kilómetros por Explorar</p>
              </td>
            </tr>
            <tr>
              <td style="padding: 0">
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: #f8fafc; text-align: center; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px 10px">
                  <tr>
                    <td>
                      <p style="color: #334155; font-size: 24px; font-weight: bold; margin: 0 0 25px 0">
                        Kilómetros por Explorar
                      </p>
                      <table cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto 30px auto">
                        <tr>${socialCells}
                        </tr>
                      </table>
                      <p style="color: #475569; font-size: 13px; line-height: 1.6; margin: 0">
                        © ${new Date().getFullYear()} Kilómetros por Explorar.
                      </p>
                      <p style="color: #475569; font-size: 13px; line-height: 1.6; margin: 5px 0 0 0">
                        Madrid, España |
                        <a href="mailto:${CONTACT_EMAIL}" style="color: #12a3ed; font-weight: 600; text-decoration: none">${CONTACT_EMAIL}</a>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
};
