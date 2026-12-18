/* Hestia · Nakiros Studio. Composant autonome, généré par studio/build.mjs. */
(() => {
  'use strict';
  const config = {
    "component": "nakiros-hestia",
    "defaultColor": "orchid",
    "labels": {
      "awake": "Hestia est disponible",
      "listen": "Hestia t’écoute",
      "analyze": "Hestia analyse ta demande",
      "reply": "Hestia rédige une réponse",
      "resolved": "Hestia a trouvé la solution",
      "sleeping": "Hestia se repose"
    }
  };
  const states = Object.keys(config.labels);
  const irisStates = ['awake', 'waiting', 'thinking', 'flying', 'ready', 'sleeping'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const {sin, cos, PI} = Math;
  const turn = PI * 2;
  const themes = {
    // De l'ombre du visage aux reflets sur les bords du verre.
    nakiros: ['#05223a', '#1266bd', '#2be9fa', '#70fffa', '#d2ffff'],
    orchid:  ['#072b55', '#216bd5', '#2be8fa', '#a379fc', '#ffdcff'],
    lagoon:  ['#0c1846', '#2347ee', '#379efa', '#54faff', '#c4faff'],
    mint:    ['#022f40', '#008896', '#2ef5bc', '#90f989', '#e4ffc0'],
    sunset:  ['#4b1347', '#d72f68', '#ff866e', '#ffbc6b', '#fff0bd'],
    iris:    ['#2d195c', '#6744ff', '#bf72f1', '#ff897e', '#ffce80'],
    mono:    ['#bec3d1', '#ebecf4', '#fafbff', '#ffffff', '#ffffff'],
    ink:     ['#070810', '#20212c', '#454652', '#626376', '#ababba']
  };
  function tint(a, b, factor) {
    const rgb = [1,3,5].map(i => mix(parseInt(a.slice(i, i+2), 16), parseInt(b.slice(i, i+2), 16), factor));
    return '#' + rgb.map(n => Math.round(n).toString(16).padStart(2, '0')).join('');
  }
  function palette(key) {
    if (Object.hasOwn(themes, key)) return themes[key];
    if (!/^#[a-f\d]{6}$/i.test(key)) return themes[config.defaultColor];
    return [tint(key, '#07132c', .78), tint(key, '#151c6a', .32), key,
      tint(key, '#ffeaf4', .48), tint(key, '#edffff', .89)];
  }

  // Les chemins se superposent dans le repère des maquettes, centré en (836, 390).
  function brushes(c) {
    const path = d => typeof d === 'string' ? new Path2D(d) : d;
    function gradient(g, colors) {
      colors.forEach((v, i) => Array.isArray(v)
        ? g.addColorStop(v[0], v[1])
        : g.addColorStop(i / (colors.length - 1), v));
      return g;
    }
    const linear = (x, y, x2, y2, ...colors) =>
      gradient(c.createLinearGradient(x, y, x2, y2), colors);
    const radial = (x, y, r, ...colors) =>
      gradient(c.createRadialGradient(x, y, 0, x, y, r), colors);
    function fill(d, color, alpha = 1) {
      const old = c.globalAlpha;
      c.globalAlpha *= alpha;
      c.fillStyle = color;
      c.fill(path(d));
      c.globalAlpha = old;
    }
    function line(d, color, width = 1.5, alpha = 1) {
      const old = c.globalAlpha;
      c.globalAlpha *= alpha;
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke(path(d));
      c.globalAlpha = old;
    }
    function disc(x, y, r, color, alpha = 1) {
      const d = new Path2D();
      d.arc(x, y, r, 0, turn);
      fill(d, color, alpha);
    }
    function glow(x, y, w, h, color, opacity = 1) {
      c.save();
      c.translate(x, y);
      c.scale(w, h);
      c.globalAlpha *= opacity;
      c.fillStyle = radial(0, 0, 1, color, [.48, color + '64'], color + '00');
      c.fillRect(-1, -1, 2, 2);
      c.restore();
    }
    function neon(d, paint, width = 2, alpha = 1) {
      const curve = path(d);
      line(curve, paint, width * 5, alpha * .027);
      line(curve, paint, width * 2.6, alpha * .075);
      line(curve, paint, width, alpha);
    }
    function glass(d, paint, light, width = 1.5) {
      const shape = path(d);
      fill(shape, paint);
      c.save();
      c.clip(shape);
      for (const [w, alpha] of [[44,.045],[24,.08],[12,.11],[5,.17]]) line(shape, light, w, alpha);
      c.restore();
      neon(shape, light, width);
    }
    function clipped(d, draw) {
      c.save();
      c.clip(path(d));
      draw();
      c.restore();
    }
    function pivot(x, y, angle, scale = 1) {
      c.translate(x, y);
      c.rotate(angle);
      c.scale(scale, scale);
      c.translate(-x, -y);
    }
    function star(x, y, r, color, alpha = 1) {
      c.save();
      c.globalAlpha *= alpha;
      glow(x, y, r * 2, r * 2, color, .36);
      c.translate(x, y);
      c.scale(r, r * 1.1);
      fill('M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.1 -.1 0 -1', color);
      c.restore();
    }
    function panel(x, y, w, h, skew, slope, p, radius = 10) {
      c.translate(x, y);
      c.transform(1, slope, skew, 1, 0, 0);
      const rect = new Path2D();
      rect.roundRect(0, 0, w, h, radius);
      const [dark, blue, aqua, end, lit] = p;
      glass(rect, linear(0, h, w, 0, aqua+'86', blue+'85', dark+'ed', end+'84'),
        linear(0, h, w, 0, aqua, lit, end), 1.4);
      return rect;
    }
    return {c, path, linear, radial, fill, line, disc, glow, neon, glass, clipped, pivot, star, panel};
  }

  function eyes(b, a, x, y, distance, angle, scale = 1, expression = 0, frown = 0) {
    const {c, line, glow} = b;
    const {t, gaze, sleep, happy, mono, p, small} = a;
    const blink = clamp((Math.abs((t + .7) % 4.8 - 3.4) - .025) / .084);
    const joy = Math.max(expression, happy);
    const open = blink * (1 - joy) * (1 - sleep);
    const curve = (sleep * (1 - joy) * .68 - joy) * 11;
    c.save();
    c.translate(x + gaze.x * 17, y + gaze.y * 13);
    c.rotate(angle + gaze.x * .025);
    c.scale(scale, scale);
    for (const side of [-1, 1]) {
      c.save();
      c.translate(side * distance / 2, 0);
      if (side > 0) c.scale(.93, .93);
      const w = (1 - open) * 19;
      const h = open * (12 - 5 * frown);
      const d = new Path2D();
      d.moveTo(-w, h - curve);
      d.bezierCurveTo(-w * .68, h * .53 + curve, -w * .45, curve, 0, curve);
      d.bezierCurveTo(w * .5, curve, w * .68, -h * .53 + curve, w, -h - curve);
      const paint = mono ? '#12162b' : '#ffffff';
      if (!mono) {
        glow(0, 0, 36, 44, p[2], .63);
        glow(0, 0, 23, 35, '#ffffff', .53);
      }
      line(d, paint, (small ? 13 : 10) + 13 * open);
      if (frown > .01) line('M' + (-side * 14) + ' -14L' + side * 16 + ' -26', paint, 7, frown);
      c.restore();
    }
    c.restore();
  }

  function rays(b, x, y, col, t, size = 1) {
    const {c, neon} = b;
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    for (let i = 0; i < 3; i++) {
      c.rotate(.52);
      neon('M0 -10V-' + (29 + sin(t * 4 - i) * 4), col, 5);
    }
    c.restore();
  }

  function success(b, a, x, y) {
    const {c, glow, star, disc, linear, neon} = b;
    const {t, p, small} = a;
    c.save();
    c.translate(x, y + 5 * sin(t * 3));
    const s = small ? 1.52 : 1;
    c.scale(s, s);
    glow(0, 0, 82, 82, '#27fff4', .32);
    disc(0, 0, 43, '#acfffc');
    disc(0, 0, 41, linear(-20, 33, 15, -45, '#046e90', '#0babb5', '#76fff1'));
    neon('M-18 0L-4 14L19 -13', '#ffffff', 8);
    star(0, -104, 22 + sin(t * 4) * 4, p[4]);
    star(36, -77, 12, p[2]);
    c.restore();
  }

    function paint(b, a) {
    const {c, path, fill, line, glow, glass, neon, linear, radial, pivot, panel, clipped, disc} = b;
    const {t, w, p, small, happy} = a;
    const [, listen, analyze, reply, resolved, sleep] = w;
    const [dark, blue, cyan, violet, light] = p;
    const rim = linear(710, 350, 955, 448, '#bcffff', '#ffffff', light, '#ffffff');
    const air = linear(635, 300, 922, 230, cyan, violet, light);
    const gear = small ? listen : listen + analyze + reply + resolved;
    const wing = sin(t * 2.2 - .7) * .075;
    const arm = -.08 * sin(t * 2.2) - happy * .23 - reply * .18;
    c.save();
    pivot(834, 396, -.1 * listen + .075 * analyze + .033 * sin(t * 5) * reply);
    glow(805, 388, 232, 179, cyan, .27);
    glow(927, 394, 173, 180, violet, .34);

    // L'auréole passe derrière le bandeau du casque.
    c.save();
    c.globalAlpha *= 1 - sleep;
    pivot(782, 299, sin(t * 1.8) * .045, 1 + sin(t * 2.5) * .028);
    const halo = path('M713 352C632 359 608 332 688 288C765 245 875 225 912 244C947 262 904 297 847 316');
    neon(halo, air, small ? 7 : 4);
    glow(647, 330, 48, 36, cyan, .56);
    glow(916, 253, 43, 40, violet, .45);
    line(halo, '#ffffff', 1.2, .76);
    c.restore();

    if (sleep < .999) {
      c.save();
      c.globalAlpha *= 1 - sleep;
      pivot(705, 443, wing + happy * .5 + resolved * .28);
      glass('M712 416C657 433 638 399 626 410C613 422 646 486 715 471Z',
        linear(660,404,636,478,cyan,blue,cyan), '#acffff');
      c.restore();

      c.save();
      c.globalAlpha *= 1 - sleep;
      pivot(948, 401, arm + .47 * listen, 1 - .35 * listen);
      glass('M938 389C1000 340 1037 368 1036 382C1036 395 1025 380 1006 400Q978 432 949 430Z',
        linear(988,361,1009,416,light,blue,violet), light);
      c.restore();
    }

    if (gear > .01) {
      c.save();
      c.globalAlpha *= gear;
      glass('M688 383C696 277 805 248 875 288C810 267 735 290 719 378Z',
        linear(703,311,763,352,cyan,blue,dark,light), '#ccfaff');
      c.restore();
    }

    const tail = sin(t * 2.25 - .4) * 8;
    const body = path(`M${688+tail} 514C712 434 675 415 731 334C777 266 863 260 919 301C977 341 995 442 917 496C871 528 826 519 785 508C737 496 713 527 696 528Q684 529 ${688+tail} 514Z`);
    fill(body, linear(700,338,946,480,cyan,blue,dark,blue,violet));
    clipped(body, () => {
      glow(819, 396, 164, 119, dark, .98);
      glow(772, 300, 197, 149, cyan, .87);
      glow(835, 256, 150, 117, '#ddffff', .92);
      glow(944, 330, 119, 195, violet, .9);
      glow(948, 291, 75, 135, light, .93);
      glow(956, 469, 144, 153, violet, .97);
      glow(700, 530, 156, 140, cyan, .8);
      glow(810, 547, 170, 101, violet, .85);
      glow(862, 405, 109, 81, dark, .65);
      fill('M749 349Q774 284 836 290Q797 328 749 349Z',
        linear(782,288,802,341,'#ffffff50','#ffffff00'));
      fill('M879 288Q929 294 955 348Q930 314 897 314Z',
        linear(916,290,913,347,'#ffffff5a','#ffffff00'));
      for (const [width, alpha] of [[43,.064],[24,.085],[13,.13],[6,.21]]) line(body, rim, width, alpha);
    });
    neon(body, rim, 1.7);
    glow(962, 422, 22, 75, light, .34);
    glow(774, 304, 60, 33, cyan, .39);
    eyes(b, a, 883, 378, 68, -.17, 1, listen + reply + resolved, analyze);

    if (gear > .01) {
      c.save();
      c.globalAlpha *= gear;
      // Micro et écouteur suivent le même pivot.
      pivot(724, 394, -.07 * listen, 1 + listen * (.06 + .032 * sin(t * 6)));
      neon('M737 407Q772 452 833 456', '#c4faff', 4);
      line('M737 407Q772 452 833 456', '#ffffff', 2);
      glow(834, 456, 30, 30, light, .72);
      disc(834, 456, 9.5, '#ffffff');
      glass('M716 343C776 337 775 438 714 438Z',
        linear(718,350,742,425,blue,light,cyan), '#ffffff');
      glow(702, 393, 67, 68, cyan, .57);
      glass('M708 344C759 342 769 433 714 437C659 440 654 352 708 344Z',
        radial(718,397,59,dark,blue,cyan), '#ffffff', 3.2);
      neon('M692 394V386A14 14 0 0 1 720 386V396Q720 409 707 409', '#ffffff', 3.6);
      line('M692 391V398M721 390V397', '#ffffff', 9);
      disc(706, 409, 3.6, '#ffffff');
      c.restore();
    }
    c.restore();

    if (reply > .01) {
      c.save();
      c.globalAlpha *= reply;
      pivot(984, 288, 0, 1 + .21 * reply + (small ? .22 : 0));
      c.translate(0, sin(t * 2.4) * 6);
      c.save();
      panel(973, 275, 65, 43, -.04, -.073, p);
      fill('M10 42V52L23 43Z', blue);
      line('M10 42V52L23 43', cyan);
      line('M15 17H50M15 28H48', '#bdffff', 3);
      c.restore();
      panel(995, 234 + sin(t*3) * 3, 82, 55, -.03, -.09, p);
      for (let i = 0; i < 3; i++) {
        const wave = sin(t * 5 - i * .92);
        disc(22+i*18, 28-wave*4, 5+wave, '#eaffff');
      }
      c.restore();
    }
    if (listen > .01) {
      c.save();
      c.globalAlpha *= listen;
      for (let i = 0; i < 3; i++) {
        const r = 43 + i * 36;
        const d = new Path2D();
        d.arc(983, 338, r, -.81, .81);
        neon(d, p[2+i], small ? 13 : 7, .75 + .25 * sin(t * 5 - i * 1.22));
      }
      c.restore();
    }
    if (analyze > .01) {
      c.save();
      c.globalAlpha *= analyze;
      pivot(978, 279, 0, small ? 1.4 : 1);
      panel(952, 239 + 5*sin(t*3), 140, 99, -.03, -.05, p);
      for (let i = 0; i < 3; i++) {
        const y = 24 + 24*i;
        disc(19, y, 4, cyan);
        line(`M34 ${y}h${86-i*16}`, light, 5, .76 + .24 * sin(t*4-i));
      }
      c.restore();
    }
    if (reply > .01) {
      c.save();
      c.globalAlpha *= reply;
      pivot(655, 291, -1.86, small ? 1.65 : 1.18);
      rays(b, 655, 291, cyan, t);
      c.restore();
    }
    if (resolved > .01) {
      c.save();
      c.globalAlpha *= resolved;
      success(b, a, 1010, 429);
      c.restore();
    }
  }


  class Assistant extends HTMLElement {
    static observedAttributes = ['state', 'color', 'still', 'bare', 'preview'];
    static palette = palette;
    static states = states.slice();
    static defaultColor = config.defaultColor;
    static labels = config.labels;

    constructor() {
      super();
      this.attachShadow({mode:'open'}).innerHTML = `
        <style>
          :host {display:block;position:relative;aspect-ratio:5 / 4}
          canvas {display:block;pointer-events:none;position:absolute;inset:-50% -80%;width:260%;height:200%}
          :host([state="sleeping"]) canvas {filter:saturate(.6)}
          :host([color="mono"]) canvas, :host([color="ink"]) canvas {filter:grayscale(1)}
          @media (prefers-reduced-motion:no-preference) {:host(:not([still])) canvas {transition:filter .45s}}
        </style>
        <canvas aria-hidden="true"></canvas>`;
      this.canvas = this.shadowRoot.querySelector('canvas');
      this.brush = brushes(this.canvas.getContext('2d'));
      this.resize = new ResizeObserver(() => this.fit());
      this.time = 0;
      this.orbit = 0;
      this.since = 1;
      this.reaction = 5;
      this.gaze = {x: 0, y: 0};
      this.aim = {x: 0, y: 0};
      this.tick = this.tick.bind(this);
      this.updateMotion = this.updateMotion.bind(this);
    }

    connectedCallback() {
      this.from = null;
      this.reaction = 5;
      this.weights = this.target();
      this.colors = palette(this.color);
      this.resize.observe(this);
      document.addEventListener('visibilitychange', this.updateMotion);
      reduced.addEventListener('change', this.updateMotion);
      this.fit();
      this.updateMotion();
    }

    disconnectedCallback() {
      this.resize.disconnect();
      document.removeEventListener('visibilitychange', this.updateMotion);
      reduced.removeEventListener('change', this.updateMotion);
      cancelAnimationFrame(this.frame);
      clearTimeout(this.resetTimer);
    }

    get state() {
      const key = this.getAttribute('state');
      return states.includes(key) ? key : states[irisStates.indexOf(key)] || 'awake';
    }
    set state(value) { this.setAttribute('state', value) }
    get color() { return this.getAttribute('color') || config.defaultColor }
    set color(value) { this.setAttribute('color', value) }
    get still() { return this.hasAttribute('still') }
    get motion() { return !this.still && !reduced.matches }

    target() {
      return states.map(key => Number(key === this.state));
    }
    attributeChangedCallback(name, prev, value) {
      if (!this.isConnected || !this.weights || prev === value) return;
      if (name === 'state') {
        this.from = this.weights;
        this.since = 0;
        this.reaction = 5;
      }
      if (name === 'color') this.colors = palette(this.color);
      if (name === 'still') this.fit();
      this.updateMotion();
    }

    fit() {
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      const density = this.still ? 3 : Math.max(dpr, this.clientWidth < 400 ? 2 : 1);
      const w = Math.max(1, Math.round(this.clientWidth * density * 2.6));
      const h = Math.max(1, Math.round(w * 8 / 13));
      if (w !== this.canvas.width) {
        this.canvas.width = w;
        this.canvas.height = h;
      }
      this.draw();
    }

    updateMotion() {
      cancelAnimationFrame(this.frame);
      if (document.hidden) return;
      if (!this.motion) {
        this.reaction = 5;
        this.weights = this.target();
        this.since = 1;
        this.gaze = {x:0, y:0};
      }
      this.draw();
      this.last = performance.now();
      if (this.motion) this.frame = requestAnimationFrame(this.tick);
    }

    lookAt(x, y) {
      this.aim = {x:clamp(x, -1, 1), y:clamp(y, -1, 1)};
    }

    react() {
      if (this.still) return;
      this.reaction = 0;
      if (!this.motion) {
        this.draw();
        clearTimeout(this.resetTimer);
        this.resetTimer = setTimeout(() => {
          this.reaction = 5;
          this.draw();
        }, 850);
      }
    }

    tick(now) {
      const dt = clamp((now - this.last) / 1000, 0, .06);
      this.last = now;
      this.time += dt;
      // En exploration ou en création, l'orbite accélère. Au repos, elle rejoint
      // l'angle de départ par le chemin le plus court, même après plusieurs tours.
      const speed = this.weights[2] + this.weights[3];
      const phase = this.orbit + dt * 1.48 * speed;
      this.orbit = Math.atan2(sin(phase), cos(phase)) * Math.exp(-dt * (1 - speed) * 7);
      this.since += dt;
      this.reaction += dt;
      if (this.from) {
        const f = clamp(this.since / .46);
        const k = f * f * (3 - 2 * f);
        this.weights = this.target().map((v, i) => mix(this.from[i], v, k));
        if (f === 1) this.from = null;
      }
      for (const axis of ['x','y']) {
        this.gaze[axis] = mix(this.gaze[axis], this.aim[axis], 1 - Math.exp(-dt * 6));
      }
      this.draw();
      this.frame = requestAnimationFrame(this.tick);
    }

    draw() {
      const b = this.brush;
      const {c, glow, star, line} = b;
      const {width, height} = this.canvas;
      c.resetTransform();
      c.clearRect(0, 0, width, height);
      c.setTransform(width / 832, 0, 0, height / 512, width / 2, height / 2);
      c.translate(-836, -390);
      c.lineJoin = c.lineCap = 'round';
      const {reaction, motion, weights: w} = this;
      const t = motion ? this.time : 0;
      const small = this.hasAttribute('preview');
      const sleep = w[5];
      const breathe = mix(sin(t * 2.18), sin(t * 1.43), sleep);
      const happy = motion ? clamp(reaction * 8) * clamp((1.1 - reaction) * 5) : +(reaction < 1);
      const jump = motion ? sin(PI * clamp((reaction - .09) / .55)) : 0;
      const squash = motion ? sin(PI * clamp(reaction / .18)) * .07
        + sin(PI * clamp((reaction - .58) / .2)) * .04 - jump * .04 : 0;
      const gaze = {x: this.gaze.x * (1 - sleep), y: this.gaze.y * (1 - sleep)};
      const dy = sleep * 23 + breathe * (7 - sleep * 4) - jump * 24 + squash * 82 + gaze.y * 4;
      const size = 1 - sleep * .13 - (small ? .05 : 0);
      const p = this.colors;
      if (!this.hasAttribute('bare') && !this.still) {
        c.save();
        c.globalAlpha *= clamp(.84 + dy / 125 - sleep * .5);
        glow(830, 565, 168, 22, p[1], .59);
        glow(805, 565, 126, 16, p[2]);
        glow(869, 565, 110, 15, p[3]);
        glow(825, 565, 70, 8, p[2]);
        glow(829, 565, 44, 5, p[4], .58);
        c.restore();
      }
      c.save();
      c.translate(836 + gaze.x * 7, 390 + dy);
      c.rotate(sin(t * 1.7) * .028 + gaze.x * .038 + sleep * .13 + jump * .09);
      c.scale(size * (1 + squash), size * (1 - squash + breathe * (.009 + sleep * .02)));
      c.translate(-836, -390);
      c.globalAlpha = 1 - sleep * .23;
      paint(b, {t, orbit:motion ? this.orbit : 0, w, small, p, sleep, happy, gaze, mono:this.color === 'mono'});
      c.restore();
      if (sleep > .01) {
        c.save();
        c.globalAlpha = sleep * (1 - happy);
        for (let i = 0; i < 2; i++) {
          const s = (small ? 32 : 20) + i * 7;
          const x = 935 + i * 40, y = 312 - i * 45 + 6 * sin(t * 2 - i);
          line(`M${x} ${y}h${s}l-${s} ${s}h${s}`, p[3], small ? 12 : 6);
        }
        c.restore();
      }
      if (happy > 0) {
        const radius = motion ? 236 - 62 * (1 - reaction) ** 3 : 200;
        for (let i = 0; i < 8; i++) {
          const angle = (i + .5) * PI / 4;
          star(836 + sin(angle) * radius, 390 + cos(angle) * radius * .84,
            (8 + i % 3 * 5) * happy, p[2 + i % 3], happy);
        }
      }
    }
  }
  customElements.define(config.component, Assistant);
})();
