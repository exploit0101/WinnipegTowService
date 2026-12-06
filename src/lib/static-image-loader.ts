'use client';
import type { ImageLoaderProps } from 'next/image';

const nativeWidths: Record<string, number> = {
  'winnipeg-tow-truck': 600, 'winnipeg-flatbed': 1024,
  'winnipeg-vehicle-transport': 1006, 'winnipeg-winter-recovery': 267,
  'winnipeg-loading-deck': 536,
};
export default function staticImageLoader({ src, width }: ImageLoaderProps): string {
  const match = src.match(/\/images\/([a-z-]+)\.webp$/);
  const native = match && nativeWidths[match[1]];
  if (!native) return src;
  const selected = Math.min(native, [240, 320, 480, 640, 768, 1024, 1280].find(size => size >= width) || 1280);
  return src.replace(/\.webp$/, `-${selected}w.webp`);
}
