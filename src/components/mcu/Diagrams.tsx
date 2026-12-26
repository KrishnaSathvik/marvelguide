import { C } from "@/content";

/** The Sacred Timeline → Loki → multiverse diagram (legacy `#tsvg`). Branches animate in via `.tsvg.in`. */
export function SacredTimeline() {
  const pruned: [number, number][] = [
    [130, -1],
    [250, 1],
    [370, -1],
  ];
  const branchColors = [C.orange, C.purple, C.green, C.red, C.teal, C.pink, C.blue];
  const label = { style: { fontFamily: "var(--label)", fontWeight: 700 } } as const;
  const body = { style: { fontFamily: "var(--body)" } } as const;
  return (
    <div className="tsvg rv" id="tsvg">
      <TallTimeline />
      <svg className="tl-wide" viewBox="0 0 1000 360" role="img" aria-label="Diagram: the Sacred Timeline, Loki's choice, and the branching multiverse">
        <rect x="0" y="0" width="470" height="360" fill="#f6f1e3" />
        <rect x="470" y="0" width="110" height="360" fill="#efe9fb" />
        <rect x="580" y="0" width="420" height="360" fill="#e8eefb" />
        <line x1="470" y1="0" x2="470" y2="360" stroke="#111" strokeWidth="2" strokeDasharray="5 5" />
        <line x1="580" y1="0" x2="580" y2="360" stroke="#111" strokeWidth="2" strokeDasharray="5 5" />
        <g {...label} letterSpacing="2" fill="#111">
          <text x="24" y="38" fontSize="12" fill={C.red}>1 · BEFORE</text>
          <text x="24" y="60" fontSize="18">THE SACRED TIMELINE</text>
          <text x="525" y="38" fontSize="12" textAnchor="middle" fill={C.purple}>2 · BREAK</text>
          <text x="525" y="60" fontSize="18" textAnchor="middle">LOKI</text>
          <text x="604" y="38" fontSize="12" fill={C.blue}>3 · AFTER</text>
          <text x="604" y="60" fontSize="18">THE MULTIVERSE</text>
        </g>
        <line x1="24" y1="200" x2="499" y2="200" stroke={C.red} strokeWidth="10" strokeLinecap="round" />
        {pruned.map(([x, d]) => (
          <g key={x}>
            <path
              d={`M${x} 200 C ${x + 20} 200, ${x + 30} ${200 + d * 55}, ${x + 55} ${200 + d * 62}`}
              fill="none"
              stroke="#9a9384"
              strokeWidth="5"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
            <g transform={`translate(${x + 62},${200 + d * 64})`}>
              <circle r="13" fill="#fffdf7" stroke={C.red} strokeWidth="3" />
              <path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke={C.red} strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        ))}
        <text x="24" y="318" {...label} fontSize="13" letterSpacing="1.5" fill="#111">✕ = A BRANCH THE TVA PRUNED</text>
        <text x="24" y="338" {...body} fontSize="13" fill="#6b6658">
          One &quot;correct&quot; timeline. Anything that strayed was cut.
        </text>
        {branchColors.map((col, k) => {
          const y = 200 + (k - 3) * 36;
          return (
            <g key={k}>
              <path
                className="br"
                d={`M551 200 C 640 200, 680 ${y}, 760 ${y} L 950 ${y}`}
                fill="none"
                stroke={col}
                strokeWidth={k === 3 ? 8 : 5}
                strokeLinecap="round"
                style={{ animationDelay: `${0.2 + k * 0.08}s` }}
              />
              <circle cx="954" cy={y} r="7" fill={col} stroke="#111" strokeWidth="2" />
            </g>
          );
        })}
        <g {...label} fontSize="13" letterSpacing="1.2" fill="#111" textAnchor="end">
          <text x="940" y="83">EARTH-828 · FANTASTIC FOUR</text>
          <text x="940" y="191">EARTH-616 · MAIN MCU</text>
          <text x="940" y="299">EARTH-10005 · FOX X-MEN</text>
        </g>
        <circle cx="525" cy="200" r="28" fill={C.purple} stroke="#111" strokeWidth="5" />
        <text x="525" y="208" textAnchor="middle" style={{ fontFamily: "var(--head)" }} fontSize="22" fill="#fff">L</text>
        <text x="525" y="258" textAnchor="middle" {...label} fontSize="13" letterSpacing="1.2" fill="#111">HOLDS THE</text>
        <text x="525" y="275" textAnchor="middle" {...label} fontSize="13" letterSpacing="1.2" fill="#111">BRANCHES</text>
        <text x="604" y="338" {...body} fontSize="13" fill="#6b6658">Branches are allowed to keep growing.</text>
      </svg>
    </div>
  );
}

/** The same drawing turned on its side for phones, so the words stay readable and nothing is cut off. */
function TallTimeline() {
  const label = { style: { fontFamily: "var(--label)", fontWeight: 700 } } as const;
  const body = { style: { fontFamily: "var(--body)" } } as const;
  const pruned: [number, number][] = [
    [92, -1],
    [128, 1],
    [164, -1],
  ];
  const branches = [C.orange, C.purple, C.green, C.red, C.teal, C.pink, C.blue];
  const worlds: [number, "start" | "middle" | "end", string, string][] = [
    [16, "start", "EARTH-828", "Fantastic Four"],
    [180, "middle", "EARTH-616", "Main MCU"],
    [344, "end", "EARTH-10005", "Fox X-Men"],
  ];
  return (
    <svg className="tl-tall" viewBox="0 0 360 660" role="img" aria-label="Diagram: the Sacred Timeline, Loki's choice, and the branching multiverse">
      <rect x="0" y="0" width="360" height="256" fill="#f6f1e3" />
      <rect x="0" y="256" width="360" height="104" fill="#efe9fb" />
      <rect x="0" y="360" width="360" height="300" fill="#e8eefb" />
      <line x1="0" y1="256" x2="360" y2="256" stroke="#111" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="0" y1="360" x2="360" y2="360" stroke="#111" strokeWidth="2" strokeDasharray="5 5" />
      <g {...label} fill="#111">
        <text x="16" y="28" fontSize="14" fill={C.red}>1 · Before</text>
        <text x="16" y="51" fontSize="19">The Sacred Timeline</text>
        <text x="16" y="284" fontSize="14" fill={C.purple}>2 · The break</text>
        <text x="16" y="307" fontSize="19">Loki</text>
        <text x="16" y="388" fontSize="14" fill={C.blue}>3 · After</text>
        <text x="16" y="411" fontSize="19">The multiverse</text>
      </g>
      <line x1="180" y1="74" x2="180" y2="290" stroke={C.red} strokeWidth="10" strokeLinecap="round" />
      {pruned.map(([y, d]) => (
        <g key={y}>
          <path
            d={`M180 ${y} C 180 ${y + 16}, ${180 + d * 40} ${y + 18}, ${180 + d * 62} ${y + 26}`}
            fill="none"
            stroke="#9a9384"
            strokeWidth="5"
            strokeDasharray="2 7"
            strokeLinecap="round"
          />
          <g transform={`translate(${180 + d * 74},${y + 30})`}>
            <circle r="13" fill="#fffdf7" stroke={C.red} strokeWidth="3" />
            <path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke={C.red} strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      ))}
      <text x="16" y="238" {...body} fontSize="14" fill="#4d493f">✕ = cut by the TVA</text>
      {branches.map((col, k) => {
        const x = 30 + k * 50;
        return (
          <g key={k}>
            <path
              d={`M180 330 C 180 440, ${x} 430, ${x} 520 L ${x} 576`}
              fill="none"
              stroke={col}
              strokeWidth={k === 3 ? 8 : 5}
              strokeLinecap="round"
            />
            <circle cx={x} cy="578" r="7" fill={col} stroke="#111" strokeWidth="2" />
          </g>
        );
      })}
      <circle cx="180" cy="308" r="28" fill={C.purple} stroke="#111" strokeWidth="5" />
      <text x="180" y="316" textAnchor="middle" style={{ fontFamily: "var(--head)" }} fontSize="22" fill="#fff">L</text>
      <text x="222" y="303" {...body} fontSize="14" fill="#4d493f">holds the</text>
      <text x="222" y="321" {...body} fontSize="14" fill="#4d493f">branches</text>
      {worlds.map(([x, anchor, code, name]) => (
        <g key={code} textAnchor={anchor}>
          <text x={x} y="612" {...label} fontSize="14" fill="#111">{code}</text>
          <text x={x} y="631" {...body} fontSize="14" fill="#4d493f">{name}</text>
        </g>
      ))}
    </svg>
  );
}
