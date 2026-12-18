/** The Nakiros mark: a drop of glass with two eyes. Same drawing as the favicon. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 300 240" aria-hidden="true">
      <defs>
        <linearGradient id="logo-glass" x1="20%" y1="100%" x2="85%" y2="0%">
          <stop stopColor="#006b99" />
          <stop offset=".58" stopColor="#4fcbcf" />
          <stop offset="1" stopColor="#bbfff1" />
        </linearGradient>
        <radialGradient id="logo-shade">
          <stop stopColor="#063452" stopOpacity=".85" />
          <stop offset="1" stopColor="#005970" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M10 213Q-2 213 4 201C29 156 35 101 72 58 103 21 142 2 182 2 248 2 298 51 298 115 298 183 242 238 170 238 115 238 72 213 10 213" fill="url(#logo-glass)" />
      <ellipse cx="145" cy="147" rx="136" ry="92" fill="url(#logo-shade)" />
      <path d="M174 116l4 24m62-35 4 24" stroke="#fff" strokeWidth="24" strokeLinecap="round" />
    </svg>
  );
}
