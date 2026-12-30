import { CalendarDays, Check, CodeXml, Plug } from "lucide-react";
import { sitePath } from "@/data/profile";

const lime = "#baff31";
const ink = "#161819";
type Props = { step: number };

function Surface() {
  return (
    <defs>
      <linearGradient id="tile-top" x1="0" y1="0" x2=".3" y2="1">
        <stop stopColor="#52565a" />
        <stop offset=".45" stopColor="#292b2e" />
        <stop offset="1" stopColor="#121315" />
      </linearGradient>
      <linearGradient id="tile-edge">
        <stop stopColor="#121414" />
        <stop offset=".1" stopColor="#6b6e71" />
        <stop offset=".24" stopColor="#303234" />
        <stop offset=".88" stopColor="#141517" />
        <stop offset="1" stopColor="#505256" />
      </linearGradient>
      <linearGradient id="tile-paper" x1=".3" x2=".6" y2="1">
        <stop stopColor="#fff" />
        <stop offset="1" stopColor="#ecefee" />
      </linearGradient>
    </defs>
  );
}

function Signal({ d, active, done }: { d: string; active: boolean; done: boolean }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={done ? "#455046" : "#a5aba9"} strokeWidth="2.25" />
      {active && <path className="demo-signal" pathLength="100" d={d} stroke="#89cf16" strokeWidth="6" />}
    </g>
  );
}

export function IngestionDemo({ step }: Props) {
  return (
    <svg className="demo-art" viewBox="0 0 560 290" aria-hidden>
      <Surface />
      {[
        "M244 85V99 Q244 115 228 115H117Q101 115 101 133V158",
        "M280 85V158",
        "M316 85V99 Q316 115 332 115H443Q459 115 459 133V158",
      ].map((d, i) => (
        <Signal key={d} d={d} done={step > i} active={step === i + 1} />
      ))}
      <g className="demo-depth">
        <rect x="152" y="30" width="256" height="60" rx="18" fill="#babebc" />
        <rect x="152" y="26" width="256" height="60" rx="18" fill="url(#tile-paper)" stroke="#fff" />
        <image href={sitePath("/icons/aws.svg")} x="173" y="32" width="51" height="47" />
        <text x="238" y="63" fontSize="22" fontWeight="570" fill={ink}>
          Step Functions
        </text>
      </g>
      {[101, 280].map((x, i) => (
        <g key={x} transform={`translate(${x + 90} 191)`}>
          <path
            d="M-47 0H39M30 -8L39 0L30 8"
            stroke={step > i + 1 ? ink : "#949b99"}
            strokeWidth="2.5"
            fill="none"
          />
          {step === i + 2 && (
            <path d="M-47 0H39" className="demo-signal" pathLength="100" stroke="#89cf16" strokeWidth="6" />
          )}
        </g>
      ))}
      {["Delivery", "Transform", "Ingestion"].map((label, i) => (
        <g key={label} transform={`translate(${101 + i * 179} 190)`}>
          <g className={step === i + 1 ? "demo-depth demo-lift" : "demo-depth"}>
            <rect x="-43" y="-36" width="86" height="86" rx="23" fill="url(#tile-edge)" />
            <rect x="-43" y="-42" width="86" height="86" rx="23" fill="url(#tile-top)" stroke="#646868" />
            <path
              d="M-18 -25H-3L17 17H24V25H11L-8 -17H-18ZM-25 25L-9 -7L-4 3L-15 25Z"
              fill={step === i + 1 ? lime : "#fff"}
            />
            {step >= i + 1 && (
              <g transform="translate(34 -34)">
                <circle r="13" fill={lime} stroke={ink} strokeWidth="2" />
                <Check size={16} x="-8" y="-8" strokeWidth={3} color={ink} />
              </g>
            )}
          </g>
          <text textAnchor="middle" y="80" fill={ink} fontSize="22" fontWeight="530">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function McpDemo({ step }: Props) {
  const sources = ["monday.com", "Outlook Calendar", "Custom MCP"];
  return (
    <svg className="demo-art" viewBox="0 0 560 290" aria-hidden>
      <defs>
        <linearGradient id="mcp-surface" x1=".1" x2=".9" y2="1">
          <stop stopColor="#43464a" />
          <stop offset="1" stopColor="#141516" />
        </linearGradient>
      </defs>
      <Signal d="M215 61H245Q266 61 266 83V101" active={step === 1} done={step >= 1} />
      <Signal d="M215 144H245Q266 144 266 121V101" active={step === 2} done={step >= 2} />
      <Signal key={step} d="M315 101H392" active={step === 1 || step === 2} done={step >= 1} />
      <Signal d="M215 227H330Q350 227 350 207V192Q350 174 368 174H392" active={step === 3} done={step === 3} />
      {sources.map((name, i) => (
        <g key={name} transform={`translate(20 ${33 + i * 83})`}>
          <g className={step === i + 1 ? "demo-depth demo-lift" : "demo-depth"}>
            <rect x="0" y="3" width="198" height="56" rx="16" fill="#c3c7c6" />
            <rect
              width="198"
              height="56"
              rx="16"
              fill="white"
              stroke={step === i + 1 ? "#9acf37" : "#e4e6e3"}
              strokeWidth="2"
            />
            {i === 0 ? (
              <g strokeLinecap="round" strokeWidth="6">
                <path d="M15 34L23 21" stroke="#f75065" />
                <path d="M25 34L33 21" stroke="#f8b713" />
                <circle cx="37" cy="33" r="3.4" fill="#17ba87" />
              </g>
            ) : i === 1 ? (
              <CalendarDays x={14} y={15} size={25} color="#116cd8" />
            ) : (
              <CodeXml x={12} y={14} size={28} />
            )}
            <text x="48" y="34" fill={ink} fontSize={i === 1 ? "17.5" : "20"} fontWeight="530">
              {name}
            </text>
          </g>
        </g>
      ))}
      <g className="demo-depth">
        <rect x="229" y="79" width="95" height="44" rx="15" fill={lime} stroke="#a5db44" />
        <text x="276" y="108" textAnchor="middle" fontSize="20" fontWeight="550">
          Nango
        </text>
      </g>
      <g className="demo-depth" transform="translate(375 52)">
        <rect width="163" height="170" y="5" rx="21" fill={ink} />
        <rect width="163" height="170" rx="21" fill="url(#mcp-surface)" stroke="#565a5b" />
        <g fill="#979e9f">
          <circle cx="20" cy="19" r="3.5" />
          <circle cx="32" cy="19" r="3.5" />
          <circle cx="44" cy="19" r="3.5" />
        </g>
        <text x="15" y="54" fontWeight="550" fill="white" fontSize="20">
          Workflow
        </text>
        <Plug x="123" y="35" color={lime} size="20" />
        {["Get tasks", "Find time", "Call tool"].map((action, i) => (
          <g key={action} transform={`translate(24 ${80 + i * 30})`}>
            <circle r="9.5" fill={step > i ? lime : "#656869"} />
            {step > i && <Check className="demo-appear" size={14} x="-7" y="-7" strokeWidth="3" color={ink} />}
            <text x="20" y="6" fontSize="18" fontWeight="490" fill={step > i ? "#fff" : "#a8acb0"}>
              {action}
            </text>
          </g>
        ))}
      </g>
      <text x="456" y="259" fontSize="21" fontWeight="530" textAnchor="middle">
        Dashboard
      </text>
    </svg>
  );
}
