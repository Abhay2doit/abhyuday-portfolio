/** The same continuous 'ab' appears on the robot's chest. */
export const monogram = "M14 10a14 14 0 1 0 0 28c3 0 5.5-1 7.5-3v2.3H29V24c0-8-6.2-14-15-14Zm.5 7.4a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 1 1 0-13.2ZM32 1v23c0 8 6.2 14 14.5 14S61 32 61 24s-6.1-14-14-14a12 12 0 0 0-7 2.2V1Zm14.5 16.4a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 1 1 0-13.2Z";
const BrandMark = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 73 39" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d={monogram} />
    <circle cx="67.5" cy="33.2" r="4.8" fill="var(--lime)" />
  </svg>
);
export default BrandMark;
