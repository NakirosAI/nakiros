import { Scene } from './Scene';

interface PaperProps {
  x: number;
  y: number;
  w: number;
  h: number;
  turn?: number;
  fill?: string;
}

/** A till receipt: torn edge, a few lines, a total. */
function Receipt({ x, y, w, h, turn = 0, fill = '#fffaf3' }: PaperProps) {
  const teeth = Math.round(w / 12);
  const step = w / teeth;
  const edge = Array.from({ length: teeth }, () => `l${-step / 2} 7l${-step / 2} -7`).join('');
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={`M0 0H${w}V${h}${edge}Z`} fill="#31082a" opacity=".22" transform="translate(7 8)" />
      <path d={`M0 0H${w}V${h}${edge}Z`} fill={fill} />
      <g stroke="#5b1a4a" strokeLinecap="round">
        <path d={`M${w * 0.28} 18H${w * 0.72}`} strokeWidth="6" />
        <path d={`M14 40H${w * 0.6}M14 54H${w * 0.5}M14 68H${w * 0.64}`} strokeWidth="3.5" opacity=".5" />
        <path d={`M${w - 30} 40h14M${w - 30} 54h14M${w - 30} 68h14`} strokeWidth="3.5" opacity=".5" />
        {h > 120 && <path d={`M14 ${h - 24}h30M${w - 44} ${h - 24}h28`} strokeWidth="7" />}
      </g>
    </g>
  );
}

/** The bag. Everyone has it. */
export const TheBag = () => (
  <Scene bg="#5b1a4a">
    <path d="M30 470H376Q388 486 352 492H56Q16 488 30 470Z" fill="#31082a" />
    <Receipt x={104} y={238} w={78} h={150} turn={-14} />
    <Receipt x={242} y={216} w={84} h={150} turn={13} fill="#ffe3ec" />
    <Receipt x={170} y={222} w={80} h={150} turn={-2} />
    <path d="M138 318C132 226 270 226 264 318" fill="none" stroke="#e8a020" strokeWidth="15" strokeLinecap="round" />
    <path d="M78 306H324L346 462Q348 484 324 484H76Q52 484 56 462Z" fill="#ffc93f" />
    <path d="M282 306H324L346 462Q348 484 324 484H286Q300 400 282 306Z" fill="#d98d12" opacity=".55" />
    <path d="M78 306H324L326 322H75Z" fill="#e8a020" />
    <path d="M150 350Q200 372 246 348M128 420Q190 440 262 418" fill="none" stroke="#d98d12" strokeWidth="5" strokeLinecap="round" opacity=".6" />
  </Scene>
);

/** Since January. */
export const SinceJanuary = () => (
  <Scene bg="#ffc93f">
    <Receipt x={26} y={292} w={112} h={190} turn={-9} fill="#ffe3ec" />
    <Receipt x={236} y={252} w={120} h={210} turn={11} />
    <Receipt x={118} y={270} w={126} h={210} turn={-3} />
    <Receipt x={300} y={396} w={110} h={170} turn={-16} fill="#ffe3ec" />
    <Receipt x={-30} y={434} w={120} h={150} turn={12} />
  </Scene>
);

/** Sorted. */
export const Sorted = () => (
  <Scene bg="#f2f0ff">
    <path d="M-10 452H410V510H-10Z" fill="#5b1a4a" />
    {[5, 4, 3, 2, 1, 0].map((i) => (
      <path key={i} d="M40 420L210 420L236 444L64 444Z" transform={`translate(${i % 2 ? 4 : 0} ${-i * 12})`} fill={i % 2 ? '#ffe3ec' : '#fffaf3'} stroke="#5b1a4a" strokeWidth="3" strokeLinejoin="round" />
    ))}
    <path d="M122 352q-4-34 16-34t16 34v18" fill="none" stroke="#d9432a" strokeWidth="7" strokeLinecap="round" />
    <path d="M262 262H358Q372 262 372 276V438Q372 452 358 452H262Q248 452 248 438V276Q248 262 262 262Z" fill="#f2638f" />
    <path d="M344 262H358Q372 262 372 276V438Q372 452 358 452H336Q350 360 344 262Z" fill="#b3325f" opacity=".5" />
    <rect x="262" y="278" width="96" height="40" rx="7" fill="#31082a" />
    <path d="M320 300h26" stroke="#ffc93f" strokeWidth="7" strokeLinecap="round" />
    {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={264 + c * 33} y={332 + r * 36} width="25" height="25" rx="7" fill={r === 2 && c === 2 ? '#ffc93f' : '#fff'} />))}
  </Scene>
);
