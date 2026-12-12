// Fails the deploy while the contact block in src/data/site.ts still holds placeholder values.
// Wired into vercel.json as part of the build command, so a placeholder can never reach production.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = await readFile(path.join(root, 'src/data/site.ts'), 'utf8');
const block = source.match(/export const contact = \{([\s\S]*?)\n\};/)?.[1];

if (block === undefined) {
  console.error('predeploy: could not find `export const contact = {...}` in src/data/site.ts');
  process.exit(1);
}

const placeholders = [
  ['WhatsApp number is a dummy', /whatsapp: '\d*0{6,}\d*'/],
  ['phone is a dummy', /phone: '[^']*90000 00000/],
  ['email uses the reserved .example domain', /email: '[^']*\.example'/],
  ['Instagram link is still "#"', /instagram: '#'/],
  ['address is still the example address', /Example Avenue/],
];

const problems = placeholders.flatMap(([label, pattern]) => {
  const line = block.split('\n').find((l) => pattern.test(l));
  return line ? [`  - ${label}: ${line.trim()}`] : [];
});

// The canonical URL must match in site.ts, astro.config.mjs and robots.txt (sitemap line).
const siteUrl = source.match(/export const siteUrl = '([^']+)'/)?.[1];
const config = await readFile(path.join(root, 'astro.config.mjs'), 'utf8');
const robots = await readFile(path.join(root, 'public/robots.txt'), 'utf8');
if (!siteUrl) problems.push('  - siteUrl is missing from src/data/site.ts');
else {
  if (!config.includes(`site: '${siteUrl}'`)) problems.push(`  - astro.config.mjs site is not ${siteUrl}`);
  if (!robots.includes(`Sitemap: ${siteUrl}/sitemap-index.xml`)) problems.push(`  - robots.txt sitemap line is not ${siteUrl}`);
}

if (problems.length) {
  if (process.env.ALLOW_PLACEHOLDERS === 'true') {
    console.warn('predeploy: placeholder contact details are still in src/data/site.ts:');
    console.warn(problems.join('\n'));
    console.warn('predeploy: ALLOW_PLACEHOLDERS=true, continuing as a PREVIEW build. Do not use for launch.');
    process.exit(0);
  }
  console.error('predeploy FAILED: placeholder contact details are still in src/data/site.ts:');
  console.error(problems.join('\n'));
  console.error('Replace them with the real values, then deploy again.');
  process.exit(1);
}
console.log('predeploy: contact details look real. OK.');
