/**
 * Illustrations.
 *
 * Drawn rather than photographed, for three reasons: they are a few
 * kilobytes each, they are built from the brand palette so nothing ever
 * clashes, and they show the product honestly — a stock photograph of a
 * restaurant would imply a customer we do not yet have.
 *
 * Colours are read from the design tokens, so a palette change moves the
 * artwork with it. All of them are decorative and hidden from screen
 * readers; the surrounding copy carries the meaning.
 */

const forest = "rgb(var(--brand-forest))";
const olive = "rgb(var(--brand-olive))";
const ivory = "rgb(var(--brand-ivory))";
const limestone = "rgb(var(--brand-limestone))";
const sand = "rgb(var(--brand-sand))";
const sage = "rgb(var(--brand-sage))";
const saffron = "rgb(var(--brand-saffron))";

type Props = React.SVGProps<SVGSVGElement>;

function decorative(props: Props) {
  return {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    "aria-hidden": true as const,
    focusable: "false" as const,
    ...props,
  };
}

/**
 * A QR-like grid.
 *
 * Deliberately not a scannable code — three finder squares and a scatter of
 * modules, enough for the eye to recognise. A real code printed on a
 * marketing page would be scanned by someone, and it would lead nowhere.
 */
export function QrGlyph({ size = 72, x = 0, y = 0, colour = forest }) {
  const unit = size / 21;
  const modules = [
    [8, 2], [10, 2], [12, 2], [9, 3], [13, 3], [8, 4], [11, 4], [14, 4],
    [10, 5], [12, 5], [9, 6], [13, 6], [2, 8], [4, 8], [6, 8], [9, 8],
    [11, 8], [14, 8], [16, 8], [18, 8], [3, 9], [5, 9], [8, 9], [12, 9],
    [15, 9], [17, 9], [2, 10], [6, 10], [10, 10], [13, 10], [16, 10], [18, 10],
    [4, 11], [9, 11], [11, 11], [14, 11], [17, 11], [3, 12], [5, 12], [8, 12],
    [12, 12], [15, 12], [18, 12], [8, 14], [10, 14], [13, 14], [16, 14],
    [9, 15], [12, 15], [15, 15], [18, 15], [8, 16], [11, 16], [14, 16],
    [17, 16], [10, 17], [13, 17], [16, 17], [9, 18], [12, 18], [15, 18], [18, 18],
  ] as const;

  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Finder patterns: top-left, top-right, bottom-left. */}
      {[
        [0, 0],
        [14, 0],
        [0, 14],
      ].map(([fx, fy]) => (
        <g key={`${fx}-${fy}`} transform={`translate(${fx! * unit} ${fy! * unit})`}>
          <rect
            width={unit * 7}
            height={unit * 7}
            rx={unit * 1.6}
            stroke={colour}
            strokeWidth={unit}
            fill="none"
          />
          <rect
            x={unit * 2}
            y={unit * 2}
            width={unit * 3}
            height={unit * 3}
            rx={unit * 0.8}
            fill={colour}
          />
        </g>
      ))}

      {modules.map(([mx, my]) => (
        <rect
          key={`${mx}-${my}`}
          x={mx * unit}
          y={my * unit}
          width={unit}
          height={unit}
          rx={unit * 0.25}
          fill={colour}
        />
      ))}
    </g>
  );
}

/**
 * The hero image: a table seen from above, mid-meal, with a code card
 * standing among the plates. A mezze spread, because that is what a Jordanian
 * table actually looks like — and because "sofra" is exactly this.
 */
export function TableSceneIllustration(props: Props) {
  return (
    <svg viewBox="0 0 520 420" {...decorative(props)}>
      <defs>
        <radialGradient id="table-light" cx="50%" cy="38%" r="62%">
          <stop offset="0%" stopColor={ivory} />
          <stop offset="100%" stopColor={sand} />
        </radialGradient>
      </defs>

      {/* Floor and table. */}
      <circle cx="260" cy="205" r="196" fill={limestone} opacity="0.55" />
      <circle cx="260" cy="200" r="172" fill="url(#table-light)" />
      <circle
        cx="260"
        cy="200"
        r="172"
        stroke={sand}
        strokeWidth="2"
        opacity="0.9"
      />

      {/* Mezze bowls around the edge. */}
      {[
        { cx: 150, cy: 118, r: 30, fill: sage },
        { cx: 372, cy: 124, r: 26, fill: saffron },
        { cx: 128, cy: 262, r: 24, fill: saffron },
        { cx: 392, cy: 258, r: 30, fill: sage },
        { cx: 262, cy: 336, r: 27, fill: sage },
      ].map((bowl) => (
        <g key={`${bowl.cx}-${bowl.cy}`}>
          <circle cx={bowl.cx} cy={bowl.cy} r={bowl.r} fill={ivory} />
          <circle
            cx={bowl.cx}
            cy={bowl.cy}
            r={bowl.r}
            stroke={sand}
            strokeWidth="2"
          />
          <circle
            cx={bowl.cx}
            cy={bowl.cy}
            r={bowl.r - 9}
            fill={bowl.fill}
            opacity="0.62"
          />
        </g>
      ))}

      {/* Two place settings: plate, fork, knife. */}
      {[
        { x: 96, y: 186 },
        { x: 352, y: 186 },
      ].map((seat) => (
        <g key={seat.x}>
          <circle cx={seat.x + 36} cy={seat.y} r="34" fill={ivory} />
          <circle
            cx={seat.x + 36}
            cy={seat.y}
            r="34"
            stroke={sand}
            strokeWidth="2"
          />
          <circle
            cx={seat.x + 36}
            cy={seat.y}
            r="22"
            stroke={sand}
            strokeWidth="1.5"
            opacity="0.7"
          />
          <rect
            x={seat.x - 8}
            y={seat.y - 20}
            width="4"
            height="40"
            rx="2"
            fill={sage}
          />
          <rect
            x={seat.x + 80}
            y={seat.y - 20}
            width="4"
            height="40"
            rx="2"
            fill={sage}
          />
        </g>
      ))}

      {/* Glasses. */}
      {[
        { cx: 190, cy: 300 },
        { cx: 334, cy: 300 },
      ].map((glass) => (
        <g key={glass.cx}>
          <circle cx={glass.cx} cy={glass.cy} r="15" fill={ivory} />
          <circle
            cx={glass.cx}
            cy={glass.cy}
            r="15"
            stroke={sand}
            strokeWidth="2"
          />
          <circle cx={glass.cx} cy={glass.cy} r="9" fill={saffron} opacity="0.35" />
        </g>
      ))}

      {/* The table card, standing upright in the middle. */}
      <g>
        <ellipse cx="260" cy="268" rx="62" ry="12" fill={olive} opacity="0.12" />
        <rect
          x="206"
          y="118"
          width="108"
          height="146"
          rx="12"
          fill={forest}
        />
        <rect
          x="216"
          y="128"
          width="88"
          height="92"
          rx="8"
          fill={ivory}
        />
        <QrGlyph size={72} x={224} y={136} colour={forest} />
        <rect x="232" y="232" width="56" height="6" rx="3" fill={sage} />
        <rect x="244" y="244" width="32" height="6" rx="3" fill={sage} opacity="0.6" />
      </g>
    </svg>
  );
}

/** A phone showing the bill, mid-split. */
export function PhoneBillIllustration(props: Props) {
  const rows = [
    { w: 74, price: 26 },
    { w: 96, price: 30 },
    { w: 60, price: 22 },
    { w: 86, price: 28 },
  ];

  return (
    <svg viewBox="0 0 280 460" {...decorative(props)}>
      {/* Device. */}
      <rect x="12" y="8" width="256" height="444" rx="36" fill={forest} />
      <rect x="22" y="18" width="236" height="424" rx="28" fill={ivory} />

      {/* Status strip and header. */}
      <rect x="112" y="30" width="56" height="7" rx="3.5" fill={forest} opacity="0.2" />
      <rect x="44" y="58" width="104" height="12" rx="6" fill={forest} />
      <rect x="44" y="78" width="64" height="8" rx="4" fill={sage} />

      {/* Line items. */}
      {rows.map((row, index) => (
        <g key={row.w} transform={`translate(0 ${index * 38})`}>
          <rect x="44" y="110" width={row.w} height="9" rx="4.5" fill={olive} opacity="0.75" />
          <rect x="44" y="125" width="38" height="7" rx="3.5" fill={sage} opacity="0.7" />
          <rect x={236 - row.price} y="112" width={row.price} height="9" rx="4.5" fill={forest} />
        </g>
      ))}

      {/* Total. */}
      <rect x="44" y="268" width="192" height="1.5" fill={sand} />
      <rect x="44" y="284" width="46" height="11" rx="5.5" fill={forest} />
      <rect x="176" y="282" width="60" height="14" rx="7" fill={forest} />

      {/* Split chips. The middle one is chosen. */}
      <rect x="44" y="322" width="58" height="30" rx="15" fill={limestone} />
      <rect x="110" y="322" width="60" height="30" rx="15" fill={saffron} opacity="0.9" />
      <rect x="178" y="322" width="58" height="30" rx="15" fill={limestone} />
      <rect x="58" y="334" width="30" height="6" rx="3" fill={olive} opacity="0.6" />
      <rect x="124" y="334" width="32" height="6" rx="3" fill={forest} />
      <rect x="192" y="334" width="30" height="6" rx="3" fill={olive} opacity="0.6" />

      {/* Pay button. */}
      <rect x="44" y="374" width="192" height="46" rx="23" fill={forest} />
      <rect x="108" y="393" width="64" height="8" rx="4" fill={ivory} />
    </svg>
  );
}

/** Three people settling one bill at the same time. */
export function SplitIllustration(props: Props) {
  const shares = [
    { label: 44, tone: forest, done: true },
    { label: 62, tone: saffron, done: true },
    { label: 38, tone: sage, done: false },
  ];

  return (
    <svg viewBox="0 0 420 260" {...decorative(props)}>
      <rect width="420" height="260" rx="20" fill={limestone} opacity="0.5" />

      {shares.map((share, index) => (
        <g key={share.label} transform={`translate(28 ${26 + index * 72})`}>
          <rect width="364" height="56" rx="16" fill={ivory} />
          <rect
            width="364"
            height="56"
            rx="16"
            stroke={sand}
            strokeWidth="1.5"
          />

          <circle cx="36" cy="28" r="17" fill={share.tone} opacity="0.85" />
          <circle cx="36" cy="23" r="6" fill={ivory} opacity="0.9" />
          <path
            d="M25 38a11 11 0 0 1 22 0Z"
            fill={ivory}
            opacity="0.9"
          />

          <rect x="68" y="19" width={share.label} height="9" rx="4.5" fill={olive} opacity="0.7" />
          <rect x="68" y="34" width={share.label - 18} height="7" rx="3.5" fill={sage} opacity="0.7" />

          <rect x="262" y="20" width="44" height="12" rx="6" fill={forest} />

          {share.done ? (
            <g transform="translate(322 16)">
              <circle cx="12" cy="12" r="12" fill={forest} />
              <path
                d="m6.5 12.5 3.6 3.6L17.5 8.7"
                stroke={ivory}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : (
            <circle
              cx="334"
              cy="28"
              r="11"
              stroke={sage}
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * The staff screen: a plan of the dining room, each table showing what it
 * owes. This is the picture restaurant owners draw when they describe what
 * they want, so it is worth showing rather than describing.
 */
export function FloorPlanIllustration(props: Props) {
  const tables = [
    { n: "01", state: "paid" },
    { n: "02", state: "open" },
    { n: "03", state: "open" },
    { n: "04", state: "paying" },
    { n: "05", state: "open" },
    { n: "06", state: "paid" },
    { n: "07", state: "open" },
    { n: "08", state: "paying" },
    { n: "09", state: "open" },
  ] as const;

  const tone = {
    paid: { bg: forest, ink: ivory, bar: sage },
    paying: { bg: saffron, ink: forest, bar: forest },
    open: { bg: ivory, ink: forest, bar: sand },
  } as const;

  return (
    <svg viewBox="0 0 440 320" {...decorative(props)}>
      <rect width="440" height="320" rx="22" fill={limestone} />
      <rect x="20" y="20" width="400" height="38" rx="12" fill={ivory} />
      <rect x="36" y="34" width="78" height="10" rx="5" fill={forest} />
      <rect x="348" y="32" width="56" height="14" rx="7" fill={forest} opacity="0.12" />

      {tables.map((table, index) => {
        const column = index % 3;
        const row = Math.floor(index / 3);
        const palette = tone[table.state];

        return (
          <g
            key={table.n}
            transform={`translate(${24 + column * 132} ${74 + row * 78})`}
          >
            <rect width="120" height="64" rx="14" fill={palette.bg} />
            {table.state === "open" ? (
              <rect
                width="120"
                height="64"
                rx="14"
                stroke={sand}
                strokeWidth="1.5"
              />
            ) : null}
            <text
              x="14"
              y="26"
              fontSize="13"
              fontFamily="system-ui, sans-serif"
              fontWeight="600"
              fill={palette.ink}
              opacity="0.75"
            >
              {table.n}
            </text>
            <rect x="14" y="36" width="56" height="10" rx="5" fill={palette.bar} />
            <circle cx="100" cy="22" r="5" fill={palette.bar} />
          </g>
        );
      })}
    </svg>
  );
}

/** A printed table card, the only hardware a restaurant needs. */
export function TableCardIllustration(props: Props) {
  return (
    <svg viewBox="0 0 240 300" {...decorative(props)}>
      <ellipse cx="120" cy="282" rx="86" ry="12" fill={olive} opacity="0.12" />
      <rect x="28" y="16" width="184" height="258" rx="18" fill={forest} />
      <rect x="44" y="32" width="152" height="162" rx="12" fill={ivory} />
      <QrGlyph size={124} x={58} y={51} colour={forest} />
      <rect x="70" y="214" width="100" height="10" rx="5" fill={sage} />
      <rect x="92" y="234" width="56" height="8" rx="4" fill={sage} opacity="0.55" />
      <rect x="84" y="254" width="72" height="4" rx="2" fill={saffron} opacity="0.8" />
    </svg>
  );
}

/** A soft background shape, for sections that would otherwise be flat. */
export function GrainField(props: Props) {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="none" {...decorative(props)}>
      <path
        d="M0 420C180 420 240 250 420 250s240 230 420 230 180-170 360-170v290H0Z"
        fill="currentColor"
        opacity="0.05"
      />
      <path
        d="M0 470C180 470 240 320 420 320s240 210 420 210 180-150 360-150v240H0Z"
        fill="currentColor"
        opacity="0.07"
      />
    </svg>
  );
}
