import { Scene } from './Scene';

const Ear = ({ x, y, turn, size = 1, tone }: { x: number; y: number; turn: number; size?: number; tone: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
    <path d="M0 0Q6 120 0 330" fill="none" stroke="#8a5a1c" strokeWidth="6" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i} transform={`translate(0 ${i * 25})`}>
        <path d="M0 24C-34 18 -36 -12 -24 -26C-6 -16 2 2 0 24Z" fill={tone} />
        <path d="M0 24C34 18 36 -12 24 -26C6 -16 -2 2 0 24Z" fill="#b9741f" />
        <path d="M-24 -26l-22 -44M24 -26l22 -44" stroke="#b9741f" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ))}
    <path d="M0 10C-16 -6 -12 -34 0 -48C12 -34 16 -6 0 10Z" fill={tone} />
  </g>
);

/** The loaf, two days in the making. */
export const Loaf = () => (
  <Scene bg="#3a1a0a">
    <defs>
      <radialGradient id="crust" cx=".36" cy=".2" r=".95">
        <stop stopColor="#eaa552" />
        <stop offset=".55" stopColor="#b5651f" />
        <stop offset="1" stopColor="#5e2a0c" />
      </radialGradient>
    </defs>
    <path d="M-10 470Q200 438 410 470V510H-10Z" fill="#241005" />
    <path d="M14 426C8 300 96 224 206 226C318 228 396 306 388 428C382 486 300 492 200 492S20 488 14 426Z" fill="url(#crust)" />
    <g fill="#f6dcae">
      <path d="M96 344Q150 258 222 250Q184 296 132 366Q108 372 96 344Z" />
      <path d="M168 384Q214 290 288 268Q262 324 208 406Q180 412 168 384Z" />
      <path d="M248 414Q288 330 346 316Q336 366 290 432Q262 438 248 414Z" />
    </g>
    <g fill="#8a4312" opacity=".55">
      <path d="M132 366Q184 296 222 250Q206 252 196 258Q146 310 118 366Z" />
      <path d="M208 406Q262 324 288 268Q274 272 264 278Q222 340 194 406Z" />
      <path d="M290 432Q336 366 346 316Q334 318 326 324Q296 376 276 432Z" />
    </g>
    <g fill="#fff4dc" opacity=".75">
      {[[60, 396, 3], [78, 420, 5], [110, 440, 3], [146, 452, 4], [330, 448, 4], [356, 420, 3], [70, 366, 2.5], [232, 462, 3], [182, 468, 2.5], [306, 460, 2.5]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
      ))}
    </g>
  </Scene>
);

/** Rye. */
export const Rye = () => (
  <Scene bg="#f7e3bb">
    <path d="M-10 452Q120 404 250 430T410 420V510H-10Z" fill="#fffaf0" />
    <path d="M-10 478Q140 440 270 462T410 452V510H-10Z" fill="#ead0a0" />
    <Ear x={108} y={292} turn={-17} tone="#dd9a33" />
    <Ear x={208} y={262} turn={4} size={1.08} tone="#e8ab44" />
    <Ear x={308} y={304} turn={21} size={0.94} tone="#dd9a33" />
  </Scene>
);

/** Half past eight, and an empty board. */
export const SoldOut = () => (
  <Scene bg="#d9432a">
    <circle cx="206" cy="304" r="100" fill="#7d1d0f" opacity=".5" />
    <circle cx="198" cy="294" r="100" fill="#fff4dc" />
    <circle cx="198" cy="294" r="84" fill="none" stroke="#3a1a0a" strokeWidth="3" opacity=".25" />
    <g stroke="#3a1a0a" strokeLinecap="round">
      <path d="M198 218v12M198 358v12M122 294h12M262 294h12" strokeWidth="7" />
      <path d="M198 294L156 320" strokeWidth="13" />
      <path d="M198 294V358" strokeWidth="8" />
    </g>
    <circle cx="198" cy="294" r="10" fill="#d9432a" />
    <path d="M24 436H360Q382 436 382 452T360 468H24Q6 468 6 452T24 436Z" fill="#a8622a" />
    <path d="M14 462H376Q370 474 350 474H36Q20 474 14 462Z" fill="#5e2a0c" />
    <g fill="#f6dcae">
      <path d="M92 436q6-16 22-12t12 12ZM148 436q4-8 12-6t6 6ZM268 436q8-20 26-12t10 12ZM232 436q2-6 8-5t5 5ZM320 436q3-7 9-5t5 5Z" />
    </g>
  </Scene>
);
