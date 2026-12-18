import { Scene } from './Scene';

/** The first bowl: lopsided, cracked, and proud of it. */
export const FirstBowl = () => (
  <Scene bg="#ecdcc5">
    <defs>
      <linearGradient id="bowl" x1="0" x2="1" y2=".5">
        <stop stopColor="#d98d63" />
        <stop offset="1" stopColor="#8d4426" />
      </linearGradient>
    </defs>
    <path d="M0 412Q190 396 400 408V500H0Z" fill="#c79b78" />
    <path d="M96 446Q220 424 372 448Q330 474 210 472Q120 468 96 446Z" fill="#9b6b4b" opacity=".55" />
    <path d="M62 276C70 360 108 452 196 456C300 458 334 372 346 250Q210 300 62 276Z" fill="url(#bowl)" />
    <path d="M262 448C320 420 338 340 346 250Q330 262 304 268C306 350 290 410 262 448Z" fill="#6f3018" opacity=".4" />
    <path d="M62 276C70 246 330 214 346 250C350 284 84 312 62 276Z" fill="#f4e7d3" />
    <path d="M84 277C96 258 312 232 326 253C322 276 108 298 84 277Z" fill="#6f3018" />
    <path d="M62 276Q74 350 92 330Q104 300 116 322Q132 386 150 340Q160 300 182 318Q204 350 216 308Q236 290 262 312Q284 330 290 290Q330 276 346 250C350 284 84 312 62 276Z" fill="#f4e7d3" />
    <path d="M236 296l-10 34 18 20-14 36 12 26" fill="none" stroke="#4d1f0e" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M92 356Q100 400 130 428" fill="none" stroke="#f0b48f" strokeWidth="7" strokeLinecap="round" opacity=".7" />
  </Scene>
);

/** Saturday class: a lump of clay on the wheel. */
export const FirstClass = () => (
  <Scene bg="#33515e">
    <defs>
      <linearGradient id="clay" x1="0" x2="1">
        <stop stopColor="#e7c9ac" />
        <stop offset="1" stopColor="#a07457" />
      </linearGradient>
    </defs>
    <ellipse cx="200" cy="452" rx="250" ry="62" fill="#1f353f" />
    <ellipse cx="200" cy="432" rx="172" ry="42" fill="#15262e" />
    <ellipse cx="200" cy="422" rx="172" ry="42" fill="#9eb4bb" />
    <ellipse cx="200" cy="420" rx="140" ry="32" fill="#7b959e" />
    <path d="M96 412Q112 360 150 334Q152 278 176 264Q200 252 226 264Q250 280 250 334Q290 362 304 412Q200 446 96 412Z" fill="url(#clay)" />
    <path d="M176 264Q200 276 226 264Q214 286 190 282Z" fill="#8a5f45" />
    <g fill="none" stroke="#8a5f45" strokeWidth="4" strokeLinecap="round" opacity=".55">
      <path d="M152 318Q202 340 250 314" />
      <path d="M146 342Q204 368 258 340" />
      <path d="M118 376Q204 410 284 372" />
    </g>
    <g fill="none" stroke="#f3eadc" strokeWidth="5" strokeLinecap="round">
      <path d="M20 398Q10 440 66 468" />
      <path d="M380 398Q392 440 334 470" />
      <path d="M46 392Q40 420 70 440" opacity=".5" />
      <path d="M354 392Q362 420 330 440" opacity=".5" />
    </g>
  </Scene>
);

/** Two years later: plates that stack. */
export const TheShelf = () => (
  <Scene bg="#e0a43a">
    <path d="M0 430H400V500H0Z" fill="#6b3a1e" />
    <path d="M0 430H400V442H0Z" fill="#8f5330" />
    <path d="M60 442H336Q352 466 320 466H84Q50 462 60 442Z" fill="#4a2512" opacity=".6" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${[0, 5, -3, 3, -1][i]} ${-i * 23})`}>
        <path d="M48 410Q60 432 130 432H232Q304 432 314 410Z" fill={['#8fa6b0', '#f4e7d3', '#b5532f', '#f4e7d3', '#8fa6b0'][i]} />
        <path d="M232 432Q304 432 314 410H262Q258 424 210 432Z" fill="#2b1409" opacity=".22" />
        <ellipse cx="181" cy="410" rx="133" ry="13" fill={['#a9bec7', '#fffaf0', '#cf6c44', '#fffaf0', '#a9bec7'][i]} />
      </g>
    ))}
    <path d="M112 262Q116 308 150 314H208Q242 308 248 262Z" fill="#33515e" />
    <path d="M208 314Q242 308 248 262H218Q216 298 190 314Z" fill="#15262e" opacity=".5" />
    <ellipse cx="180" cy="262" rx="68" ry="11" fill="#f4e7d3" />
    <ellipse cx="180" cy="263" rx="56" ry="7" fill="#15262e" />
  </Scene>
);
