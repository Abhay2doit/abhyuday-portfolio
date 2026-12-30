import { Check, Filter, FolderLock, LayoutDashboard, Snowflake, Webhook } from "lucide-react";

const lime = "#baff31";
const ink = "#17191b";

// Demo IDs are local to each dataset. Two different applications can use the same ID.
const inputs = [
  { name: "Zendesk", dataset: "Tickets", ids: [410, 411, 411, 412] },
  { name: "Salesforce", dataset: "Accounts", ids: [201, 202, 202, 203] },
  { name: "Snowflake", dataset: "Events", ids: [410, 572, 573, 573] },
];
const raw = inputs.reduce((total, source) => total + source.ids.length, 0);
const clean = inputs.reduce((total, source) => total + new Set(source.ids).size, 0);
const destinations = [
  { name: "SFTP", icon: FolderLock },
  { name: "S3", icon: Bucket },
  { name: "Webhook", icon: Webhook },
];

function Bucket({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke={color} strokeWidth="1.9" fill="none">
      <ellipse cx="12" cy="5" rx="9" ry="3.1" />
      <path d="M3 5L5.2 19Q12 24 18.8 19L21 5M4.6 15.5Q12 20 19.4 15.5" />
    </svg>
  );
}

function SourceMark({ name }: { name: string }) {
  if (name === "Snowflake") return <Snowflake size={31} color="#00a8e1" />;
  if (name === "Salesforce")
    return (
      <path
        fill="#0799dc"
        d="M6 25a6 6 0 0 1-2-11A7.5 7.5 0 0 1 17 7a6.5 6.5 0 0 1 10 5 7 7 0 0 1-2 13 8 8 0 0 1-10 1 7 7 0 0 1-9-1"
      />
    );
  return <path fill="#062e33" d="M14 9V27H0ZM14 4a7 7 0 0 1-14 0ZM17 22V4h14ZM17 27a7 7 0 0 1 14 0Z" />;
}

function Route({ d, stage, step }: { d: string; stage: number; step: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={step >= stage ? "#a2d948" : "#75787b"} strokeWidth="2.25" />
      {step === stage && <path d={d} className="demo-signal" pathLength="100" stroke={lime} strokeWidth="6" />}
    </g>
  );
}

export default function ConnectorDemo({ step }: { step: number }) {
  const cleaned = step >= 2,
    loaded = step >= 3,
    delivered = step === 4;
  return (
    <svg className="demo-art" viewBox="0 0 560 290" aria-hidden>
      <defs>
        <linearGradient id="source-tile" x2=".15" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#e5e8e8" />
        </linearGradient>
        <linearGradient id="workspace-tile" x2=".6" y2="1">
          <stop stopColor="#474a4d" />
          <stop offset="1" stopColor="#191b1d" />
        </linearGradient>
      </defs>
      {[
        "M178 55H194Q205 55 205 68V79H239",
        "M178 145H192Q205 145 205 132V79H239",
        "M178 235H192Q205 235 205 222V79H239",
      ].map((d) => (
        <Route key={d} d={d} step={step} stage={1} />
      ))}
      <Route d="M295 111V181" step={step} stage={3} />
      {[
        "M340 211H384V68Q384 55 397 55H415",
        "M340 211H384V158Q384 145 397 145H415",
        "M340 211H384V222Q384 235 397 235H415",
      ].map((d) => (
        <Route key={d} d={d} step={step} stage={4} />
      ))}
      <g stroke="#eaf2e2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M210 73L216 79L210 85M289 143L295 149L301 143M387 139L393 145L387 151" />
      </g>
      {inputs.map(({ name, dataset }, i) => (
        <g key={name} transform={`translate(16 ${22 + 90 * i})`}>
          <g
            className={step === 1 ? "demo-depth demo-lift" : "demo-depth"}
            style={{ animationDelay: i * 45 + "ms" }}
          >
            <rect width="167" height="66" y="3" rx="17" fill="#969b9e" />
            <rect
              width="167"
              height="66"
              rx="17"
              fill="url(#source-tile)"
              stroke={step === 1 ? lime : "#fff"}
              strokeWidth="1.5"
            />
            <g transform="translate(11 17)">
              <SourceMark name={name} />
            </g>
            <text x="50" y="29" fill={ink} fontSize="20" fontWeight="580">
              {name}
            </text>
            <text x="50" y="50" fill="#52575b" fontSize="17" fontWeight="470">
              {dataset}
            </text>
          </g>
        </g>
      ))}
      <g transform="translate(295 79)" textAnchor="middle">
        <g className={step === 2 ? "demo-depth demo-lift" : "demo-depth"}>
          <rect x="-73" y="-46" width="146" height="96" rx="21" fill={cleaned ? "#72a720" : "#151619"} />
          <rect
            x="-73"
            y="-46"
            width="146"
            height="92"
            rx="21"
            fill={cleaned ? lime : "url(#workspace-tile)"}
            stroke={cleaned ? "#d5ff85" : "#707477"}
          />
          <Filter size={23} x="-11.5" y="-36" color={cleaned ? ink : lime} />
          <text y="10" fill={cleaned ? ink : "white"} fontSize="20" fontWeight="590">
            Clean data
          </text>
          <text
            key={step >= 2 ? "clean" : "raw"}
            className="demo-appear"
            y="31"
            fontSize="17"
            fontWeight="500"
            fill={cleaned ? "#34440f" : "#c9cecb"}
          >
            {cleaned ? `${raw} → ${clean} rows` : `${raw} rows`}
          </text>
        </g>
      </g>
      <g transform="translate(295 211)" textAnchor="middle">
        <g className={step === 3 ? "demo-depth demo-lift" : "demo-depth"}>
          <rect x="-73" y="-46" width="146" height="96" rx="21" fill="#08090a" />
          <rect
            x="-73"
            y="-46"
            width="146"
            height="92"
            rx="21"
            fill="url(#workspace-tile)"
            stroke={loaded ? lime : "#707477"}
            strokeWidth="1.6"
          />
          <LayoutDashboard size={23} x="-11.5" y="-36" color={loaded ? lime : "white"} />
          <text y="10" fontSize="20" fontWeight="580" fill="white">
            Workspace
          </text>
          <text y="31" fontSize="17" fontWeight="500" fill={loaded ? lime : "#c9cecb"}>
            {loaded ? "3 datasets" : "0 datasets"}
          </text>
        </g>
      </g>
      {destinations.map(({ name, icon: Icon }, i) => (
        <g key={name} transform={`translate(401 ${28 + 90 * i})`}>
          <g
            className={delivered ? "demo-depth demo-lift" : "demo-depth"}
            style={{ animationDelay: i * 45 + "ms" }}
          >
            <rect width="143" height="54" rx="16" y="3" fill="#090b0b" />
            <rect
              width="143"
              height="54"
              rx="16"
              fill="url(#workspace-tile)"
              stroke={delivered ? lime : "#707477"}
              strokeWidth="1.4"
            />
            <g transform="translate(11 15)">
              <Icon size={24} color={delivered ? lime : "#fff"} />
            </g>
            <text x="43" y="34" fontSize="20" fontWeight="540" fill="white">
              {name}
            </text>
            {delivered && (
              <g transform="translate(135 1)">
                <g className="demo-appear">
                  <circle r="11" fill={lime} stroke={ink} strokeWidth="2" />
                  <Check size={14} x="-7" y="-7" strokeWidth="3" color={ink} />
                </g>
              </g>
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}
