import fs from 'node:fs';

if (fs.existsSync('.env')) process.loadEnvFile();

export const CONFIG = {
  PORT: Number(process.env.PORT) || 3000,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CONTACT_EMAIL_FROM: process.env.CONTACT_EMAIL_FROM,
  CONTACT_EMAIL_TO: process.env.CONTACT_EMAIL_TO,
};
