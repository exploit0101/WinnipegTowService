export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><svg width="44" height="44" viewBox="0 0 44 44" fill="none"><path d="M5 8h27l7 7v21H5V8Z" fill="currentColor"/><path d="m11 15 4 13 6-10 6 10 5-13M11 33h21" stroke="var(--brand-mark-line, #fff)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
}
export function BrandLogo() {
  return <><BrandMark/><span className="brand-name">WINNIPEG<span>CAR TOWING SERVICE</span></span></>;
}
