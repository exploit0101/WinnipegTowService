'use client';
import type { ImageLoaderProps } from 'next/image';

const nativeWidths: Record<string, number> = {
  'winnipeg-branded-flatbed-day': 1600, 'winnipeg-branded-flatbed-dusk': 1600,
  'winnipeg-branded-wheel-lift': 1600, 'winnipeg-branded-winter': 1600,
  'winnipeg-branded-loading': 1600, 'winnipeg-branded-roadside': 1600,
};
export default function staticImageLoader({ src, width }: ImageLoaderProps): string {
  const match = src.match(/\/images\/([a-z-]+)\.webp$/);
  const native = match && nativeWidths[match[1]];
  if (!native) return src;
  const selected = Math.min(native, [240, 320, 480, 640, 768, 1024, 1280].find(size => size >= width) || 1280);
  return src.replace(/\.webp$/, `-${selected}w.webp`);
}
