/** A compact AB monogram used throughout the site. */
const BrandMark = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <path d="m3 31 9-22 9 22M6.5 23h11" stroke="currentColor" strokeWidth="3" strokeLinejoin="bevel" />
    <path d="M25 9v22h6c9 0 9-11 0-11h-6m0-11h5c9 0 9 11 0 11" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export default BrandMark;
