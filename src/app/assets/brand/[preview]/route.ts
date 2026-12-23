import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { offpilotLogo } from '@/lib/brand';

const previews = [
  'offpilot-ios-dark.svg',
  'offpilot-ios-light.svg',
  'offpilot-android-dark.svg',
  'offpilot-android-light.svg',
  'offpilot-browser-dark.svg',
  'offpilot-browser-light.svg',
];

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return previews.map((preview) => ({ preview }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ preview: string }> }) {
  const { preview } = await params;
  if (!previews.includes(preview)) return new Response(null, { status: 404 });

  const [template, logo] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/brand-previews', preview), 'utf8'),
    readFile(join(process.cwd(), 'public', offpilotLogo.url.slice(1))),
  ]);

  // SVGs loaded as images cannot fetch external assets, including when used as WebGL textures.
  const logoData = `data:image/png;base64,${logo.toString('base64')}`;
  return new Response(template.replaceAll('__OFFPILOT_LOGO__', logoData), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
}
