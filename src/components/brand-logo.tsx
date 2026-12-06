/* eslint-disable @next/next/no-img-element -- Brand assets are pre-sized for direct delivery on static hosting. */
import { publicAssetPath } from '@/lib/asset-path';

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><img src={publicAssetPath('/images/winnipeg-brand-mark.svg')} width={48} height={48} alt="" decoding="async" /></span>;
}

/** Decorative brand artwork; independent of the actual business photo gallery. */
export function HeroBrandArt() {
  return <img src={publicAssetPath('/images/winnipeg-premium-emblem-960w.webp')}
    srcSet={[480, 640, 960, 1280].map(width => `${publicAssetPath(`/images/winnipeg-premium-emblem-${width}w.webp`)} ${width}w`).join(', ')}
    sizes="(max-width: 760px) 115vw, (max-width: 1100px) 70vw, 760px"
    width={1536} height={1024} alt="" decoding="async" fetchPriority="high" />;
}
export function BrandLogo() {
  return <><BrandMark/><span className="brand-name">WINNIPEG<span>CAR TOWING SERVICE</span></span></>;
}
