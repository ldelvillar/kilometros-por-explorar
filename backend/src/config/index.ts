import fs from 'node:fs';

if (fs.existsSync('.env')) process.loadEnvFile();

export const CONFIG = {
  PORT: Number(process.env.PORT) || 3000,
  CONTACT_WEBHOOK_URL: process.env.CONTACT_WEBHOOK_URL,
};
