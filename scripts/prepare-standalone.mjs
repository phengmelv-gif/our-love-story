import { access, cp } from 'node:fs/promises';

await access('.next/standalone/server.js').catch(() => {
  throw new Error('Production build is missing. Run `npm run build` before `npm start`.');
});

await cp('public', '.next/standalone/public', { recursive: true, force: true });
await cp('.next/static', '.next/standalone/.next/static', { recursive: true, force: true });
