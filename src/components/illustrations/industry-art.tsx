import type { ReactNode } from "react";

/* Flat scenes on a 320×180 canvas, all drawn from the same small brand palette. */
const navy = "#0a1b3d";
const blue = "#006cf0";
const mid = "#7ea0ff";
const pale = "#c9dbff";
const white = "#fff";
const gold = "#f2b84b";
const green = "#2fae6e";

const ground = <path d="M24 156H296" stroke={navy} strokeWidth="3" strokeLinecap="round" />;
const pin = (x: number, y: number, fill = gold) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0C-12 -15 -17 -22 -17 -31A17 17 0 0 1 17 -31C17 -22 12 -15 0 0Z" fill={fill} />
    <circle cy="-31" r="6.5" fill={white} />
  </g>
);

const scenes: Record<string, ReactNode> = {
  Ecommerce: (
    <>
      <rect x="44" y="30" width="180" height="122" rx="10" fill={white} />
      <path d="M44 40a10 10 0 0 1 10-10h160a10 10 0 0 1 10 10v12H44Z" fill={navy} />
      <circle cx="58" cy="41" r="3" fill={gold} />
      <circle cx="69" cy="41" r="3" fill={mid} />
      {[58, 112, 166].map((x, i) => (
        <g key={x}>
          <rect x={x} y="66" width="44" height="42" rx="6" fill={[pale, mid, pale][i]} />
          <rect x={x} y="116" width="34" height="5" rx="2.5" fill={navy} />
          <rect x={x} y="127" width="22" height="5" rx="2.5" fill={pale} />
        </g>
      ))}
      <path d="M212 88h66l7 66h-80Z" fill={blue} />
      <path d="M230 100V82a15 15 0 0 1 30 0v18" fill="none" stroke={navy} strokeWidth="5" strokeLinecap="round" />
      <path d="m233 127 9 9 17-18" fill="none" stroke={white} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  Healthcare: (
    <>
      <rect x="112" y="16" width="92" height="150" rx="15" fill={navy} />
      <rect x="119" y="27" width="78" height="128" rx="8" fill={white} />
      <path d="M158 74c-5-10-22-9-22 5 0 12 22 24 22 24s22-12 22-24c0-14-17-15-22-5Z" fill={blue} />
      <rect x="131" y="116" width="54" height="6" rx="3" fill={pale} />
      <rect x="131" y="129" width="36" height="6" rx="3" fill={pale} />
      <path d="M22 94h44l9-22 15 44 10-22h12M204 94h14l9-22 15 44 10-22h44" fill="none" stroke={mid} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="212" cy="38" r="21" fill={green} />
      <path d="M212 28v20M202 38h20" stroke={white} strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  "Real Estate": (
    <>
      <rect x="40" y="62" width="52" height="94" rx="4" fill={mid} />
      <rect x="228" y="44" width="58" height="112" rx="4" fill={pale} />
      {[74, 94, 114].map((y) => (
        <path key={y} d={`M52 ${y}h10M71 ${y}h10`} stroke={white} strokeWidth="8" />
      ))}
      {[60, 82, 104, 126].map((y) => (
        <path key={y} d={`M241 ${y}h11M262 ${y}h11`} stroke={blue} strokeWidth="9" />
      ))}
      <rect x="112" y="92" width="96" height="64" fill={white} />
      <path d="M100 96 160 46l60 50" fill="none" stroke={blue} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M112 93 160 53l48 40Z" fill={white} />
      <rect x="149" y="116" width="23" height="40" rx="3" fill={navy} />
      <rect x="122" y="108" width="17" height="17" rx="2" fill={gold} />
      <rect x="182" y="108" width="17" height="17" rx="2" fill={gold} />
      {ground}
    </>
  ),
  Logistics: (
    <>
      <path d="M44 70C90 22 190 20 262 60" fill="none" stroke={mid} strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
      <circle cx="44" cy="71" r="8" fill={navy} />
      {pin(264, 64)}
      <rect x="58" y="76" width="124" height="66" rx="6" fill={blue} />
      <path d="M74 94h46M74 107h30" stroke={white} strokeWidth="6" strokeLinecap="round" />
      <path d="M186 94h36l26 25v23h-62Z" fill={navy} />
      <path d="M197 103h22l14 15h-36Z" fill={pale} />
      {[90, 158, 222].map((x) => (
        <g key={x}>
          <circle cx={x} cy="143" r="14" fill={navy} stroke="#e8f1fe" strokeWidth="4" />
          <circle cx={x} cy="143" r="4.5" fill={white} />
        </g>
      ))}
      <path d="M24 160H296" stroke={navy} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  Finance: (
    <>
      <rect x="40" y="26" width="168" height="120" rx="10" fill={white} />
      {[
        [60, 100, pale],
        [90, 84, mid],
        [120, 92, pale],
        [150, 66, mid],
        [180, 50, blue],
      ].map(([x, y, fill]) => (
        <rect key={x} x={x} y={y} width="17" height={132 - Number(y)} rx="3" fill={String(fill)} />
      ))}
      <path d="m62 78 33-18 30 9 34-26 28-8" fill="none" stroke={green} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="168" y="92" width="112" height="70" rx="9" fill={navy} />
      <path d="M168 110h112" stroke={mid} strokeWidth="11" />
      <path d="M182 143h34" stroke={white} strokeWidth="6" strokeLinecap="round" />
      <circle cx="254" cy="56" r="25" fill={gold} />
      <circle cx="254" cy="56" r="17" fill="none" stroke={white} strokeWidth="3" />
      <path d="M254 47v18" stroke={white} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  Education: (
    <>
      <rect x="76" y="58" width="168" height="94" rx="9" fill={navy} />
      <rect x="85" y="67" width="150" height="76" rx="4" fill={white} />
      <path d="M52 152h216l-9 12H61Z" fill={mid} />
      <rect x="98" y="104" width="54" height="6" rx="3" fill={pale} />
      <rect x="98" y="117" width="40" height="6" rx="3" fill={pale} />
      <circle cx="201" cy="112" r="19" fill={blue} />
      <path d="m195 102 16 10-16 10Z" fill={white} />
      <path d="M126 46v20c0 9 68 9 68 0V46Z" fill={blue} />
      <path d="m160 14 66 25-66 25-66-25Z" fill={navy} stroke="#e8f1fe" strokeWidth="3" strokeLinejoin="round" />
      <path d="M160 39 216 47v22" fill="none" stroke={gold} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="216" cy="75" r="6" fill={gold} />
    </>
  ),
  Manufacturing: (
    <>
      <g fill={pale}>
        <circle cx="92" cy="30" r="12" />
        <circle cx="110" cy="22" r="15" />
        <circle cx="130" cy="27" r="10" />
      </g>
      <path d="M72 156 78 48h22l6 108Z" fill={navy} />
      <path d="M77 64h24l1 12H76Z" fill={gold} />
      <path d="M98 156V96l46 24V96l46 24V96l46 24v36Z" fill={blue} />
      {[116, 154, 192].map((x) => (
        <rect key={x} x={x} y="130" width="20" height="13" rx="2" fill={white} />
      ))}
      <g transform="translate(250 72)">
        {[0, 45, 90, 135].map((a) => (
          <rect key={a} x="-6.5" y="-35" width="13" height="70" rx="3" fill={mid} transform={`rotate(${a})`} />
        ))}
        <circle r="26" fill={mid} />
        <circle r="11" fill="#e8f1fe" />
      </g>
      {ground}
    </>
  ),
  "Travel & Hospitality": (
    <>
      <circle cx="136" cy="98" r="62" fill={pale} />
      <path d="M136 36v124M74 98h124M136 36c-42 34-42 90 0 124M136 36c42 34 42 90 0 124" fill="none" stroke={white} strokeWidth="4" />
      <path d="M50 134C86 150 170 128 226 60" fill="none" stroke={blue} strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
      <g transform="translate(240 43) rotate(45)">
        <path d="M0-30c5 0 8 7 8 15v9l28 17v9L8 12v16l9 7v7L0 37l-17 5v-7l9-7V12l-28 8v-9L-8-6v-9c0-8 3-15 8-15Z" fill={navy} />
      </g>
      <rect x="206" y="104" width="72" height="56" rx="8" fill={blue} />
      <path d="M229 104V93h26v11" fill="none" stroke={navy} strokeWidth="6" strokeLinejoin="round" />
      <path d="M222 104v56M262 104v56" stroke={gold} strokeWidth="6" />
      {pin(84, 88)}
    </>
  ),
};

export function IndustryArt({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 320 180" aria-hidden="true" className={className}>
      {scenes[name]}
    </svg>
  );
}
