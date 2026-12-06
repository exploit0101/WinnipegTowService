/* eslint-disable @next/next/no-img-element -- A native vector logo is used at every size. */
import { publicAssetPath } from '@/lib/asset-path';

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><img src={publicAssetPath('/images/winnipeg-brand-mark.svg')} width={48} height={48} alt="" decoding="async" /></span>;
}
export function BrandLogo() {
  return <><BrandMark/><span className="brand-name">WINNIPEG<span>CAR TOWING SERVICE</span></span></>;
}
