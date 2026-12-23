import type { Metadata } from 'next';
import { offpilotShareImage } from './brand';

const configuredUrl = process.env.OFFPILOT_SITE_URL ?? 'https://offlift.vercel.app';
const publicUrl = new URL(configuredUrl);
if (publicUrl.protocol !== 'https:') throw new Error('OFFPILOT_SITE_URL must use HTTPS.');
export const websiteOrigin = publicUrl.origin;
export const companyName = 'Off-pilot';

const email = process.env.OFFPILOT_SUPPORT_EMAIL?.trim();
export const supportEmail = email && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
  ? email
  : 'official@lightnoteai.com';

export function publicPageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, websiteOrigin).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title, description, url, type: 'website', siteName: 'OffPilot', images: [offpilotShareImage] },
    twitter: { title, description, card: 'summary_large_image', images: [offpilotShareImage] },
  };
}
