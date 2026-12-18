/* Héphaïstos · Nakiros Studio. Composant autonome, généré par studio/build.mjs. */
(() => {
  'use strict';
  const config = {
    "component": "nakiros-hephaistos",
    "defaultColor": "nakiros",
    "labels": {
      "awake": "Héphaïstos est à l’écoute",
      "plan": "Héphaïstos prépare le plan",
      "code": "Héphaïstos écrit le code",
      "debug": "Héphaïstos traque les erreurs",
      "deploy": "Héphaïstos déploie le projet",
      "sleeping": "Héphaïstos se repose"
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
    const {c, path, fill, line, glow, glass, neon, linear, pivot, panel, clipped} = b;
    const {t, w, p, small} = a;
    const [awake, plan, code, debug, deploy] = w;
    const [dark, blue, cyan, mint, light] = p;
    const ice = linear(632, 507, 914, 300, light, cyan, light);
    const orbit = awake + plan;
    c.translate(small ? 13 - 38 * plan : 13 * awake, 0);
    const flight = sin(5 * t) * deploy;
    c.save();
    c.translate(38 * deploy + 10 * flight - plan * 17, flight * 7 + code * sin(t * 3) * 4);
    pivot(816, 390, -.09 * deploy + .035 * plan, 1 - .08 * deploy);
    glow(810, 390, 285, 172, cyan, .18);

    // Trois filets de propulsion, décalés les uns par rapport aux autres.
    for (let i = 0; i < 3; i++) {
      const x = 515 + sin(t * 7 - i) * 24;
      const y = 439 + i * 36;
      fill(`M${x} ${y}L750 ${y-76}V${y-48}Z`, linear(x, y, 701, y-50, blue+'00', cyan), deploy * .87);
    }
    const arc = 'M724 311C568 358 480 449 656 452C685 453 719 449 751 442';
    const trail = linear(636, 321, 681, 451, blue+'00', blue+'96', cyan, light);
    if (orbit > .01) {
      c.save();
      c.globalAlpha *= orbit;
      c.translate(0, sin(t * 2.4) * 7);
      neon('M714 310C536 355 470 453 651 455', trail, 1.4, .45);
      neon(arc, trail, 4);
      fill('M703 324C547 376 531 447 662 450C554 442 541 397 703 324', trail);
      c.restore();
    }

    // Coque prismatique, quille et bord d’attaque.
    const tip = 632 - deploy * 17;
    const hull = path(`M${tip} 505L705 317Q768 286 831 267Q908 281 965 323C1008 361 1001 431 957 457Q897 491 836 514Q730 499  ${tip} 505Z`);
    fill(hull, linear(719, 331, 804, 508, blue, dark, blue));
    fill(`M${tip} 505L705 317L756 349Z`, linear(661, 409, 719, 440, cyan, blue, dark));
    fill('M705 317Q767 286 831 267L756 349Z', linear(747, 294, 769, 347, light, blue));
    fill('M705 317L756 349L695 397Z', dark, .13);
    fill(`M${tip} 505L756 349L745 444Z`, linear(657, 481, 763, 375, light, cyan, blue));
    fill('M756 349L831 267Q910 282 965 323L838 367Z', linear(838, 267, 815, 351, light, cyan, blue));
    fill('M831 267L837 337L879 323Z', dark, .21);
    fill(`M${tip} 505L745 444L874 475L836 514Q727 500 ${tip} 505Z`, linear(659, 506, 843, 456, cyan, dark, blue));
    fill('M874 475L956 457Q888 496 836 514Z', linear(886, 466, 906, 492, blue, cyan));
    fill('M689 490Q754 474 858 493L836 514L713 504Z', dark, .63);
    for (let i = 0; i < 3; i++) {
      const x = 725 + i * 24;
      fill(`M${x} ${504+i*2}l22 -15l13 1l-22 15Z`,
        linear(x, 505, x+30, 489, cyan, blue), .78 + .2 * sin(t * 6 - i));
    }
    const visor = path('M756 349Q896 304 957 320C1004 332 1007 430 957 457Q925 477 874 475L745 444Z');
    fill(visor, linear(795, 326, 858, 486, blue, dark, dark, blue));
    clipped(visor, () => {
      glow(984, 357, 162, 140, mint, .64);
      glow(990, 455, 116, 87, cyan, .78);
      glow(887, 396, 103, 78, dark, .86);
      fill('M738 452L847 329L750 343Z', light, .12);
      line(visor, light, 12, .09);
    });
    neon(visor, linear(761, 339, 927, 484, light, cyan+'55', blue, light), 1.4);
    neon(`M${tip} 505L705 317Q766 286 831 267Q911 282 965 323C1007 360 1000 432 957 457Q897 491 836 514`, ice, 1.7);
    neon(`M${tip} 505L745 444M${tip} 505L831 267L879 323M756 349L745 444`, ice, 1.3);
    glow(756, 349, 47, 42, cyan, .67);
    glow(756, 349, 14, 14, '#ffffff');
    glow(tip+14, 490, 38, 35, mint, .55);
    if (orbit > .01) {
      c.save();
      c.translate(0, sin(t * 2.4) * 7);
      neon('M611 448Q670 461 746 444', linear(611,449,746,444,cyan+'11',light,cyan+'44'), 4, orbit);
      c.restore();
    }
    eyes(b, a, 927, 388, 66, -.12, .89, 0, debug * .56);
    c.restore();

    const symbol = 'M23 15L14 22L23 29M37 11L30 33M44 15L53 22L44 29';
    if (plan > .01) {
      c.save();
      c.globalAlpha *= plan;
      pivot(991, 303, 0, small ? 1.15 : 1);
      panel(956, 224 + 5*sin(t*3), 166, 112, -.18, -.07, p);
      for (let i = 0; i < 3; i++) {
        const y = 24 + 31*i;
        const alpha = small ? 1 : .65 + .35 * sin(t*3-i);
        neon(`M16 ${y}l6 6l12 -13`, mint, 4.5, alpha);
        line(`M48 ${y}h${[84,63,93][i]}`, light, 5, alpha);
      }
      c.restore();
    }
    if (code > .01) {
      c.save();
      c.globalAlpha *= code;
      c.translate(945, 218 + sin(t * 3) * 5);
      c.scale(2.84, 2.84);
      neon(symbol, mint, 4);
      c.restore();
    }
    if (debug > .01) {
      c.save();
      c.globalAlpha *= debug;
      neon('M683 272H631V325M632 464V512H684M964 272H1017V320M1017 462V511H967', mint, small ? 9 : 4);
      if (!small) line(`M630 ${391 + sin(t*3)*111}H1017`, cyan, 3, .46);
      for (const [x, y] of [[1032,286],[1022,484]]) {
        c.save();
        c.translate(x, y);
        c.scale(small ? 1.4 : 1, small ? 1.4 : 1);
        glow(0, 0, 50, 50, '#ff546e', .32);
        fill('M0 -29L29 21H-29Z', '#ff647c', .87 + .13 * cos(t * 6));
        line('M0 -11V3M0 13v.1', '#43132c', 5);
        c.restore();
      }
      c.restore();
    }
    if (deploy > .01) {
      c.save();
      c.globalAlpha *= deploy;
      c.translate(997, 271);
      pivot(0, 0, 0, small ? 1.4 : 1);
      glass('M-34 32C-73 32 -74 -20 -38 -18C-27 -64 29 -62 38 -21C78 -20 77 32 41 32Z',
        linear(0,32,0,-38,blue,cyan,light), light);
      c.translate(0, -6 * sin(t * 6));
      line('M0 25V-13M-15 1L0 -14L15 1', dark, 9);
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
