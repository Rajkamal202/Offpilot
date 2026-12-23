import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

import { offpilotLogo, offpilotShareImage } from '@/lib/brand';

export const alt = offpilotShareImage.alt;
export const size = { width: offpilotShareImage.width, height: offpilotShareImage.height };
export const contentType = 'image/png';

export default async function OffpilotShareCard() {
  const [backdrop, logo] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/brand-previews/share-card-backdrop.png'), 'base64'),
    readFile(join(process.cwd(), 'public', offpilotLogo.url.slice(1)), 'base64'),
  ]);

  return new ImageResponse(
    <div style={{ display: 'flex', position: 'relative', width: size.width, height: size.height }}>
      <img src={`data:image/png;base64,${backdrop}`} width={size.width} height={size.height} alt="" />
      <img
        src={`data:image/png;base64,${logo}`}
        width={64}
        height={64}
        alt=""
        style={{ position: 'absolute', left: 80, top: 69 }}
      />
    </div>,
    size,
  );
}
