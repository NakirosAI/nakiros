/* Apollon · Nakiros Studio. Composant autonome, généré par studio/build.mjs. */
(() => {
  'use strict';
  const config = {
    "component": "nakiros-apollon",
    "defaultColor": "orchid",
    "labels": {
      "awake": "Apollon est en veille",
      "inspire": "Apollon trouve l’inspiration",
      "sketch": "Apollon dessine une esquisse",
      "compose": "Apollon compose l’image",
      "ready": "La création d’Apollon est prête !",
      "sleeping": "Apollon se repose"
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
    const {c, path, fill, line, glow, glass, neon, linear, pivot, clipped} = b;
    const {t, w, p, small, happy} = a;
    const [awake, inspire, sketch, compose, ready, sleep] = w;
    const [dark, blue, cyan, violet, light] = p;
    // La longue queue décale le centre de la silhouette vers la gauche.
    c.translate(small ? 39 : 43 * awake, small ? 3 : 3 * awake);
    if (small) pivot(835, 390, 0, .9);
    const warm = a.mono ? '#ffffff' : '#ffae96';
    const cream = a.mono ? '#ffffff' : '#fff3bb';
    const rose = a.mono ? '#f4f4f9' : '#ff8cb4';
    const rim = linear(683,403,924,445,'#ceffff',cyan,light,'#fff6db');
    const flow = sin(t * 2.45) * 11;
    const painting = sketch + compose;
    const brushAngle = .98 + sin(t*1.94)*.16 - a.orbit;
    const tilt = -.27 - .14 * sketch - .32 * compose;
    const foreground = sin(brushAngle) > 0;
    const radius = 210;
    const height = 62 + 24 * (sketch + compose);

    // Couper les courbes aux extrémités de l'ellipse évite que la traînée
    // entière passe devant le visage quand le pinceau quitte l'arrière-plan.
    function brush(front) {
      c.save();
      c.globalAlpha *= painting;
      c.translate(824, 453 - 50 * (sketch + compose));
      c.rotate(tilt);
      const x = radius * cos(brushAngle), y = height * sin(brushAngle);
      const ink = linear(-radius, 0, radius, 0, violet+'00', blue, cyan, violet, rose, cream, warm);
      function strand(rx, ry, length) {
        const curve = new Path2D();
        const cut = (Math.floor(brushAngle / PI) + 1) * PI;
        const start = front === foreground ? brushAngle : cut;
        const end = Math.min(brushAngle + length, front === foreground ? cut : cut + PI);
        if (start < end) curve.ellipse(0, 0, rx, ry, 0, start, end);
        return curve;
      }
      neon(strand(radius, height, 2.94), ink, small ? 13 : 4, .82);
      for (let i=0; i<5; i++) {
        line(strand(radius + i*2, height + i*2-4, 2.26 - i*.14), ink, 1.8, .66);
      }
      if (front !== foreground) {
        c.restore();
        return;
      }
      c.translate(x, y);
      c.rotate(Math.atan2(-height*cos(brushAngle), radius*sin(brushAngle)));
      const size = small ? 1.32 : 1;
      c.scale(size, size);
      glow(26, -1, 84, 55, warm, .44);
      glass('M52 -12Q93 -7 107 -42Q99 -1 52 12Z',
        linear(59,12,98,-42,violet,light,blue+'00'), violet, 1);
      glass('M0 0C18 -12 32 -26 59 -12Q68 -3 59 12C38 21 15 7 0 0Z',
        linear(17,-9,58,18,cream,warm,rose), cream, 1.3);
      neon('M0 0Q31 -9 55 -7M9 0Q29 5 51 3', '#fff2ca', 1.6);
      glass('M56 -14Q63 -16 74 -8Q79 0 74 9L55 15Q64 2 56 -14Z',
        linear(61,-16,68,15,light,violet,blue), light);
      c.restore();
    }

    glow(769, 398, 238, 185, cyan, .17);
    glow(893, 410, 189, 168, violet, .31);
    glow(793, 307, 168, 130, rose, .27);
    if (painting > .01) {
      c.save();
      c.globalAlpha *= painting;
      const back = linear(541,333,1029,397,cyan,blue+'22',violet+'11',violet);
      neon('M662 271C493 275 498 353 676 429M896 344Q1056 360 1025 423', back, 2.2, .78);
      line('M686 269C461 275 531 389 676 433M912 349Q1043 365 1028 417', back, 1.2, .71);
      if (compose > .01) {
        const d = new Path2D();
        d.ellipse(809, 390, 239, 79, .29, 0, turn);
        neon(d, linear(568,375,1038,408,blue,light,violet), small ? 12 : 5, compose);
      }
      c.restore();
      brush(false);
    }

    c.save();
    pivot(816, 400, -.083*inspire + .05*sin(t * 3)*compose, 1 + .038*inspire);
    // Chaque plume pivote à sa racine. Les nervures suivent la courbe centrale.
    function feather(x, y, d, vein, tx, ty, phase, heat) {
      c.save();
      const sway = .04 * sin(t*2.35 - phase) + .09 * inspire * sin(t*4 - phase);
      pivot(x, y, sway - .12 * happy - .08 * sleep, 1 + .09*inspire - .1*sleep);
      const colors = heat ? [violet+'b8',rose,warm,cream] : [blue,violet,rose,light];
      glow((x+tx)/2, (y+ty)/2, Math.abs(x-tx)*.72+25, 66, heat ? rose : violet, .23);
      glass(d, linear(tx,ty,x,y,...colors), linear(tx,ty,x,y,violet,light,cream), 1.1);
      clipped(d, () => {
        glow(x-6, y-14, 67, 55, heat ? cream : light, .54);
        neon(vein, linear(tx,ty,x,y,violet+'00',light,cream), 1.5, .82);
        c.translate(-3, 8);
        line(vein, light, 1.1, .41);
      });
      c.restore();
    }
    feather(741,371,'M741 371C685 386 688 409 633 392C663 386 658 345 741 371Z',
      'M741 371Q694 363 639 392',633,392,1,false);
    feather(760,343,'M760 343C697 324 691 372 597 313C643 311 690 251 760 343Z',
      'M760 343Q694 304 597 313',597,313,2,true);
    feather(790,319,'M790 319C748 273 670 308 667 204C690 226 787 208 790 319Z',
      'M790 319Q762 260 667 204',667,204,3,true);
    feather(823,306,'M823 306C814 267 782 273 802 221C807 246 851 245 823 306Z',
      'M823 306Q824 269 802 221',802,221,4,true);
    feather(855,312,'M855 312C851 285 870 283 869 268C887 293 861 300 855 312Z',
      'M855 312Q869 292 869 268',869,268,5,false);

    const body = path('M679 431C745 406 700 383 766 329C827 282 907 302 933 360C962 429 909 497 833 487C786 480 764 521 733 511C754 492 752 452 679 431Z');
    fill(body, linear(727,347,922,465,cyan,blue,dark,blue,violet));
    clipped(body, () => {
      glow(838,401,133,107,dark);
      glow(742,334,114,129,cyan,.91);
      glow(817,296,145,73,cream,.81);
      glow(910,335,117,127,rose,.91);
      glow(924,427,101,132,violet,.83);
      glow(855,517,144,82,violet,.84);
      glow(724,516,92,91,cyan,.93);
      glow(854,384,100,81,dark,.55);
      fill('M747 376Q778 301 850 311Q793 334 777 381Z',
        linear(785,310,801,367,'#ffffff5a','#ffffff00'));
      for (const [width, alpha] of [[37,.068],[21,.084],[11,.14],[5,.21]]) line(body, rim, width, alpha);
    });
    neon(body, rim, 1.8);
    eyes(b, a, 879,380,62,-.23,.9,inspire+ready);

    // Rubans souples de la queue, avec des déphasages entre la pointe et la base.
    const tip = 426 + flow;
    c.save();
    pivot(794,440,.045*sin(t*2.45-.85),1 - .38*sleep);
    const tailEdge = linear(485,383,798,451,cyan,light,cream,cyan);
    glass(`M665 428C607 ${405+flow} 609 ${364+flow} 545 ${373+flow}C477 ${367+flow} 470 ${417+flow} 511 ${tip}C471 ${402+flow} 514 ${362+flow} 575 ${400+flow}L654 457Z`,
      linear(498,367,610,456,cyan,blue,light), tailEdge, 1.1);
    glass(`M705 455Q613 ${444+flow} 566 ${434+flow}Q589 ${479+flow} 705 473Z`,
      linear(576,436,666,468,violet,rose,warm), light, 1.2);
    const ribbon = path(`M803 440C742 436 717 ${516-flow} 634 ${471-flow}C603 454 583 ${397+flow} 527 ${372+flow}C586 ${370+flow} 685 ${451-flow} 765 425Q784 423 803 440Z`);
    fill(ribbon, linear(676,401,662,490,cyan,blue,violet,rose,cream));
    clipped(ribbon, () => {
      glow(546,367,110,127,cyan);
      glow(730,435,96,60,cyan,.72);
      glow(810,427,83,71,dark);
      fill(`M558 ${380+flow}Q677 518 770 433Q659 507 638 491Z`, '#ffffff', .24);
      line(`M556 ${380+flow}Q675 501 783 435M590 418Q648 493 736 465`, light, 1.1, .54);
    });
    neon(ribbon, linear(540,370,795,443,cyan,light,cream,cyan+'00'), 1.6);
    c.restore();
    c.restore();

    if (painting > .01) brush(true);
    if (inspire > .01) {
      c.save();
      c.globalAlpha *= inspire;
      rays(b,948,312,warm,t,small ? 2.87 : 2);
      c.restore();
    }
    if (ready > .01) {
      c.save();
      c.globalAlpha *= ready;
      success(b,a,988,437);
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
