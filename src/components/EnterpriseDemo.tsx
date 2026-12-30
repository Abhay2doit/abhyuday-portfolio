const lime = "#bcff32";

function Transfer({ x, step, index }: { x: number; step: number; index: number }) {
  const active = step === index;
  const color = step >= index ? lime : "#abb1b9";
  return (
    <g transform={`translate(${x} 144)`}>
      <path d="M-31 0H31" stroke={color} strokeWidth="2" strokeDasharray={step >= index ? undefined : "3 4"} />
      <path d="M-4 -6L3 0L-4 6" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
      {active &&
        [0, 1, 2].map((i) => (
          <g key={i} className="export-packet" style={{ animationDelay: `${i * 300}ms` }} opacity="0">
            <path
              d="M-10 -13H3L10 -6V13H-10Z"
              stroke="#15171a"
              strokeWidth="2"
              strokeLinejoin="round"
              fill={lime}
            />
            <path d="M3 -13V-6H10M-5 0H5M-5 5H2" stroke="#1d2617" strokeWidth="2" fill="none" />
          </g>
        ))}
    </g>
  );
}

function Storage({ x, full }: { x: number; full: boolean }) {
  return (
    <g transform={`translate(${x} 115)`}>
      <ellipse cy="79" rx="54" ry="16" fill="url(#export-shadow)" />
      <path d="M-37 0L-28 66A28 10 0 0 0 28 66L37 0Z" fill="url(#export-titanium)" />
      <path d="M-30 53A30 10 0 0 0 30 53L29 60A29 10 0 0 1 -29 60Z" fill={full ? lime : "#35383c"} />
      <path d="M-38 0V6A38 13 0 0 0 38 6V0Z" fill="url(#export-titanium)" />
      <ellipse rx="38" ry="13" fill="#d9dbdc" stroke="#fff" />
      <ellipse rx="34" ry="10" fill="#151619" />
      <ellipse cy="2" rx="31" ry="7" fill={full ? lime : "#43474b"} />
      <text y="48" fill="#1c1f22" fontSize="22" fontWeight="690" textAnchor="middle">
        S3
      </text>
    </g>
  );
}

export default function EnterpriseDemo({ step }: { step: number }) {
  return (
    <svg viewBox="0 0 560 290" className="demo-art" aria-hidden="true">
      <defs>
        <linearGradient id="export-titanium">
          <stop stopColor="#848991" />
          <stop offset=".22" stopColor="white" />
          <stop offset=".6" stopColor="#c6cacf" />
          <stop offset=".9" stopColor="#777e87" />
          <stop offset="1" stopColor="#a0a5ae" />
        </linearGradient>
        <linearGradient id="export-top" x2=".75" y2="1">
          <stop stopColor="#a6adb7" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <radialGradient id="export-shadow">
          <stop stopOpacity=".85" />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
        <pattern id="export-floor" width="22" height="11" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".9" fill="#a8adb5" />
          <circle cx="12" cy="6.5" r=".9" fill="#a8adb5" />
        </pattern>
        <g id="export-rack">
          <path
            d="M0 0L-36 -18L-15 -28.5L21 -10.5Z"
            fill="url(#export-top)"
            stroke="#fff"
            strokeLinejoin="round"
          />
          <path d="M0 0L-36 -18V76L0 94Z" fill="url(#export-titanium)" />
          <path d="M-31 -10L-13 -1M-31 -6L-13 3M-31 -2L-13 7" stroke="#565d66" strokeWidth="1.5" />
          <g transform="skewY(-26.565)">
            <rect width="21" height="94" fill="#646973" />
            <rect x="1" y="1" width="19" height="92" fill="#101215" />
            {Array.from({ length: 10 }, (_, i) => (
              <g key={i} transform={`translate(3 ${5 + i * 8.5})`}>
                <rect width="15" height="6" rx="1" fill="#34373a" />
                <path d="M2 3H8" stroke="#121416" strokeWidth="2" />
                <circle cx="12" cy="3" r="1.2" fill={i % 3 ? lime : "#909399"} />
              </g>
            ))}
          </g>
        </g>
        <g id="export-layer">
          <path d="M-52 0V21L0 47L52 21V0Z" fill="#15171b" stroke="#474b50" strokeLinejoin="round" />
          <path d="M0 26V47L52 21V0Z" fill="#070809" />
          <path d="M-52 0L0 -26L52 0L0 26Z" fill="url(#export-top)" stroke="white" strokeLinejoin="round" />
          <path d="M-52 0L0 26L52 0" fill="none" stroke="#888e95" strokeWidth="3" />
          <path d="M-46 13L-36 18" stroke={step === 3 ? lime : "white"} strokeWidth="3" strokeLinecap="round" />
          <path d="M-30 21L-6 33" stroke="#656b72" strokeWidth="7" strokeDasharray="1 2" />
        </g>
      </defs>

      <ellipse cx="280" cy="179" rx="292" ry="52" fill="url(#export-floor)" opacity=".3" />
      <Transfer step={step} x={145} index={1} />
      <Transfer step={step} x={280} index={2} />
      <Transfer step={step} x={415} index={3} />

      <ellipse cx="73" cy="183" rx="78" ry="33" fill="url(#export-shadow)" />
      <use href="#export-rack" x="101" y="83" />
      <use href="#export-rack" x="78" y="94.5" />
      <use href="#export-rack" x="55" y="106" />

      <Storage x={211} full={step >= 1} />
      <Storage x={349} full={step >= 2} />
      <path d="M280 86V124" stroke="#a0a4ac" strokeWidth="1.5" strokeDasharray="3 4" />
      <g className={step === 2 ? "export-lock" : undefined} fill={lime}>
        <path d="M240 59V53A8 8 0 0 1 256 53V59" stroke={lime} strokeWidth="4" fill="none" />
        <rect x="234" y="57" width="28" height="22" rx="5" />
        <circle cx="248" cy="66" r="3" fill="#191c21" />
        <path d="M248 66V72" stroke="#191c21" strokeWidth="3" />
        <text x="272" y="74" fontSize="23" fontWeight="600">
          KMS
        </text>
      </g>

      <ellipse cx="489" cy="184" rx="76" ry="30" fill="url(#export-shadow)" />
      <use href="#export-layer" x="489" y="155" />
      <use href="#export-layer" x="489" y="126" />
      <use href="#export-layer" x="489" y="97" />
      <g transform="translate(489 97) scale(1 .5)">
        <circle r="25" fill={step === 3 ? lime : "#24272c"} />
        {step === 3 ? (
          <path d="M-11 0L-3 8L12 -8" fill="none" stroke="#15171a" strokeWidth="6" strokeLinecap="round" />
        ) : (
          <path d="M-11 10V-2M0 10V-13M11 10V-7" stroke={lime} strokeWidth="6" />
        )}
      </g>
      <g textAnchor="middle" fontSize="21" fontWeight="520" letterSpacing="-.5" fill="#f8fafc">
        <text x="71" y="251">
          Customer
        </text>
        <text x="280" y="251">
          S3 replication
        </text>
        <text x="489" y="251">
          Platform
        </text>
      </g>
    </svg>
  );
}
