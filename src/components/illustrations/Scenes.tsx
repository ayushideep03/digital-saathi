/**
 * Scene illustrations. One consistent flat style: palette colours only,
 * a sand backdrop shape, no outlines, rounded geometric figures.
 * All are decorative (aria-hidden) — meaning is always given in text.
 */
import type { SVGProps } from 'react';

const C = {
  navy: '#17324D', navy2: '#234766', teal: '#2C8179', teal2: '#5BA79F', ivory: '#FAF8F3', sand: '#EFE9DF', sand2: '#DDD4C4',
  skin: '#C98E6B', skin2: '#A9725A', hair: '#E8E4DC', hairDark: '#2B2622', amber: '#B7791F', red: '#B54747', green: '#287A58', blue: '#EAF1F6',
};

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({ xmlns: 'http://www.w3.org/2000/svg', role: 'presentation', 'aria-hidden': true as const, focusable: 'false' as const, ...p });

/** Older woman holding a phone and speaking to it. */
export function SeniorWithPhone(p: P) {
  return (
    <svg viewBox="0 0 280 220" {...base(p)}>
      <path d="M30 170c0-62 48-128 120-128s110 50 110 104c0 40-28 58-70 58H70c-26 0-40-12-40-34Z" fill={C.sand} />
      {/* speech bubble with voice waves */}
      <rect x="168" y="38" width="86" height="56" rx="14" fill={C.teal} />
      <path d="m184 92-4 16 18-14" fill={C.teal} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={186 + i * 12} y={66 - [8, 16, 22, 14, 6][i]} width="6" height={[16, 32, 44, 28, 12][i]} rx="3" fill={C.ivory} />
      ))}
      {/* body: saree drape */}
      <path d="M78 214c0-46 18-76 52-76s52 30 52 76Z" fill={C.teal} />
      <path d="M104 146c10 30 34 50 70 62l6 6H130c-10-20-22-40-26-68Z" fill={C.teal2} />
      <path d="M118 138h24v12c0 6-5 10-12 10s-12-4-12-10Z" fill={C.skin2} />
      {/* head */}
      <circle cx="130" cy="112" r="28" fill={C.skin} />
      <path d="M101 110c0-20 13-32 29-32s29 12 29 30c-6-12-16-16-29-16s-23 6-29 18Z" fill={C.hair} />
      <circle cx="132" cy="80" r="11" fill={C.hair} />
      <circle cx="120" cy="114" r="2.6" fill={C.hairDark} />
      <circle cx="140" cy="114" r="2.6" fill={C.hairDark} />
      <circle cx="130" cy="104" r="2.4" fill={C.red} />
      <path d="M123 126c4 4 10 4 14 0" stroke={C.hairDark} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* arm + phone */}
      <path d="M160 168c14-4 22-14 24-28" stroke={C.skin} strokeWidth="13" strokeLinecap="round" fill="none" />
      <rect x="174" y="112" width="24" height="40" rx="5" fill={C.navy} />
      <rect x="177" y="117" width="18" height="28" rx="2" fill={C.blue} />
      <circle cx="186" cy="131" r="5" fill={C.teal} />
    </svg>
  );
}

/** A student volunteer helping an older man with his phone. */
export function VolunteerHelping(p: P) {
  return (
    <svg viewBox="0 0 280 200" {...base(p)}>
      <rect x="18" y="40" width="244" height="150" rx="75" fill={C.sand} />
      {/* elder (left) */}
      <path d="M40 200c0-40 16-64 46-64s46 24 46 64Z" fill={C.ivory} />
      <path d="M78 136h16v10c0 4-3 7-8 7s-8-3-8-7Z" fill={C.skin2} />
      <circle cx="86" cy="110" r="25" fill={C.skin} />
      <path d="M61 106c2-16 12-24 25-24s23 8 25 22c-8-6-14-8-25-8s-18 3-25 10Z" fill={C.hair} />
      <circle cx="77" cy="112" r="7" fill="none" stroke={C.navy} strokeWidth="2.4" />
      <circle cx="96" cy="112" r="7" fill="none" stroke={C.navy} strokeWidth="2.4" />
      <path d="M84 112h5" stroke={C.navy} strokeWidth="2.4" />
      <path d="M79 125c5 3 10 3 15 0" stroke={C.hairDark} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M76 130c4 6 16 6 20 0" fill={C.hair} />
      {/* student (right) */}
      <path d="M150 200c0-40 16-62 46-62s46 22 46 62Z" fill={C.navy} />
      <path d="M182 140c4 12 24 12 28 0" fill={C.navy2} />
      <path d="M188 136h16v10c0 4-3 7-8 7s-8-3-8-7Z" fill={C.skin2} />
      <circle cx="196" cy="112" r="24" fill={C.skin} />
      <path d="M172 110c-2-18 10-28 24-28s26 8 24 26c-6-10-14-12-24-12s-18 4-24 14Z" fill={C.hairDark} />
      <circle cx="188" cy="114" r="2.4" fill={C.hairDark} />
      <circle cx="204" cy="114" r="2.4" fill={C.hairDark} />
      <path d="M190 124c4 3 8 3 12 0" stroke={C.hairDark} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* shared phone */}
      <path d="M112 176c14-2 24-6 30-14M170 176c-8 0-16-4-22-12" stroke={C.skin} strokeWidth="11" strokeLinecap="round" fill="none" />
      <rect x="128" y="138" width="26" height="42" rx="5" fill={C.navy} transform="rotate(-8 141 159)" />
      <rect x="131" y="143" width="20" height="30" rx="2" fill={C.blue} transform="rotate(-8 141 159)" />
      {/* check bubble */}
      <circle cx="141" cy="74" r="20" fill={C.teal} />
      <path d="m132 74 6 6 12-12" stroke={C.ivory} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/** Phone with QR code, shield and rupee coin — safe digital payments. */
export function SafePayment(p: P) {
  return (
    <svg viewBox="0 0 240 200" {...base(p)}>
      <circle cx="120" cy="104" r="88" fill={C.sand} />
      <rect x="78" y="30" width="84" height="150" rx="14" fill={C.navy} />
      <rect x="85" y="42" width="70" height="126" rx="6" fill={C.ivory} />
      <rect x="96" y="58" width="48" height="48" rx="4" fill={C.ivory} stroke={C.navy} strokeWidth="3" />
      {[[100, 62], [126, 62], [100, 88]].map(([x, y]) => (
        <g key={`${x}${y}`}><rect x={x} y={y} width="14" height="14" fill={C.navy} /><rect x={x + 4} y={y + 4} width="6" height="6" fill={C.ivory} /></g>
      ))}
      <rect x="128" y="90" width="5" height="5" fill={C.navy} /><rect x="135" y="84" width="5" height="5" fill={C.navy} /><rect x="130" y="80" width="4" height="4" fill={C.navy} />
      <rect x="96" y="116" width="48" height="7" rx="3.5" fill={C.sand2} />
      <rect x="96" y="130" width="48" height="16" rx="8" fill={C.teal} />
      {/* shield */}
      <path d="M180 92l26 10v18c0 16-11 29-26 34-15-5-26-18-26-34v-18Z" fill={C.green} />
      <path d="m170 122 8 8 14-15" stroke={C.ivory} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* coin */}
      <circle cx="58" cy="138" r="24" fill={C.amber} />
      <circle cx="58" cy="138" r="18" fill="none" stroke="#D59A3E" strokeWidth="3" />
      <path d="M50 128h16M50 135h16M54 128c10 0 10 14 0 14l12 12" stroke={C.ivory} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/** Shield over a message with a warning — online safety. */
export function OnlineSafety(p: P) {
  return (
    <svg viewBox="0 0 240 200" {...base(p)}>
      <path d="M24 120c0-56 40-96 96-96s96 34 96 86-40 78-96 78-96-14-96-68Z" fill={C.sand} />
      <rect x="40" y="52" width="110" height="64" rx="12" fill={C.ivory} />
      <path d="m58 114-6 18 22-16" fill={C.ivory} />
      <rect x="54" y="66" width="70" height="7" rx="3.5" fill={C.sand2} />
      <rect x="54" y="80" width="82" height="7" rx="3.5" fill={C.sand2} />
      <rect x="54" y="94" width="46" height="7" rx="3.5" fill={C.red} opacity="0.75" />
      <circle cx="146" cy="56" r="16" fill={C.amber} />
      <rect x="143.5" y="46" width="5" height="12" rx="2.5" fill={C.ivory} />
      <circle cx="146" cy="64" r="3" fill={C.ivory} />
      <path d="M164 76l36 14v26c0 24-15 42-36 50-21-8-36-26-36-50V90Z" fill={C.navy} />
      <rect x="150" y="112" width="28" height="24" rx="4" fill={C.teal} />
      <path d="M155 112v-7a9 9 0 0 1 18 0v7" stroke={C.teal} strokeWidth="5" fill="none" />
      <circle cx="164" cy="123" r="3.5" fill={C.ivory} />
    </svg>
  );
}

/** Microphone with sound waves — voice interaction. */
export function VoiceInteraction(p: P) {
  return (
    <svg viewBox="0 0 240 180" {...base(p)}>
      <circle cx="120" cy="92" r="80" fill={C.sand} />
      <path d="M52 92c0-14 6-26 14-34M188 92c0-14-6-26-14-34M38 92c0-22 9-40 22-52M202 92c0-22-9-40-22-52" stroke={C.teal2} strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="98" y="34" width="44" height="78" rx="22" fill={C.teal} />
      <rect x="108" y="48" width="24" height="5" rx="2.5" fill={C.ivory} opacity=".6" />
      <rect x="108" y="60" width="24" height="5" rx="2.5" fill={C.ivory} opacity=".6" />
      <path d="M84 92c0 20 16 36 36 36s36-16 36-36" stroke={C.navy} strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M120 128v20M100 150h40" stroke={C.navy} strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
