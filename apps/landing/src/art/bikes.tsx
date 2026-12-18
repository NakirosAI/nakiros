import { ring, Scene } from './Scene';

const Wheel = ({ x, y, r, color, tire = 13, spokes = 14 }: { x: number; y: number; r: number; color: string; tire?: number; spokes?: number }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={color}>
    <circle r={r} strokeWidth={tire} />
    <circle r={r - tire * 1.15} strokeWidth="3" />
    <path d={ring(spokes, r - tire).map(([a, b]) => `M0 0L${a} ${b}`).join('')} strokeWidth="2.6" />
    <circle r={tire * 0.9} fill={color} />
  </g>
);

/** Out of the canal. */
export const Canal = () => (
  <Scene bg="#0c1f63">
    <circle cx="318" cy="268" r="34" fill="#e9ff57" />
    <Wheel x={176} y={352} r={122} color="#e9ff57" tire={15} />
    <path d="M72 300q-12 34 4 62 10-22 4-58ZM92 262q-22 26-18 62 16-18 24-54Z" fill="#3fd0a8" />
    <path d="M-10 366Q40 346 90 366T190 366T290 366T410 366V510H-10Z" fill="#2c55ef" opacity=".86" />
    <path d="M-10 404Q50 384 110 404T230 404T350 404T470 404V510H-10Z" fill="#1c3ccc" />
    <path d="M-10 448Q40 430 90 448T190 448T290 448T410 448V510H-10Z" fill="#12299a" />
    <g stroke="#e9ff57" strokeWidth="5" strokeLinecap="round" opacity=".8">
      <path d="M292 392h52M308 410h28M302 428h38" />
    </g>
  </Scene>
);

/** Two new wheels. */
export const NewWheels = () => (
  <Scene bg="#e9ff57">
    <Wheel x={126} y={382} r={132} color="#12206e" tire={18} spokes={18} />
    <Wheel x={330} y={340} r={96} color="#ff6040" tire={15} spokes={16} />
  </Scene>
);

/** Back on the road. */
export const RidingAgain = () => (
  <Scene bg="#ff6040">
    <circle cx="306" cy="248" r="62" fill="#ffd23e" />
    <path d="M-10 462H410V510H-10Z" fill="#12206e" />
    <Wheel x={96} y={392} r={64} color="#12206e" tire={10} />
    <Wheel x={300} y={392} r={64} color="#12206e" tire={10} />
    <g fill="none" stroke="#fff8ea" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
      <path d="M96 392L148 306H264L190 392ZM148 306L190 392M300 392L258 286" />
    </g>
    <path d="M142 306L134 284" stroke="#12206e" strokeWidth="9" strokeLinecap="round" />
    <path d="M104 278Q136 268 168 278Q160 292 136 290Q112 290 104 278Z" fill="#12206e" />
    <path d="M258 286Q250 262 278 258T312 274" fill="none" stroke="#12206e" strokeWidth="9" strokeLinecap="round" />
    <path d="M292 288H352L342 336H302Z" fill="#ffd23e" />
    <path d="M296 304H348M299 320H345M312 288l4 48M332 288l-2 48" stroke="#b96a12" strokeWidth="3" />
    <g fill="#e9ff57">
      <circle cx="306" cy="278" r="12" />
      <circle cx="324" cy="270" r="13" fill="#fff8ea" />
      <circle cx="342" cy="280" r="11" />
    </g>
    <circle cx="190" cy="392" r="13" fill="#12206e" />
  </Scene>
);
