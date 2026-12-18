/* Iris · Nakiros Studio. Composant autonome, généré par studio/build.mjs. */
(() => {
  'use strict';
  const config = {
    "component": "nakiros-iris",
    "defaultColor": "nakiros",
    "labels": {
      "awake": "Iris se réveille",
      "waiting": "Iris attend ta demande",
      "thinking": "Iris réfléchit",
      "flying": "Iris apporte son message",
      "ready": "Le message d’Iris est prêt",
      "sleeping": "Iris se repose"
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

    // La lumière turquoise du visage se prolonge dans les voiles bleus et violets.
  themes.nakiros = ['#054265', '#0679b2', '#26e4f6', '#54efd1', '#ecfff6'];
  themes.muted = ['#253e53', '#48657e', '#769ab6', '#adc5dd', '#e3f5ff'];

  function paint(b, a) {
    const {c, path, fill, line, glow, glass, neon, linear, pivot, clipped, star} = b;
    const {t, w, p, small, happy, gaze} = a;
    const [awake, waiting, thinking, flying, ready, sleep] = w;
    const [dark, blue, cyan, mint, light] = p;
    const quiet = waiting + sleep;
    const white = '#faffff';
    const violet = '#997aff';
    const lilac = '#ebc6ff';
    const pink = '#ff98de';
    const sky = '#63bfff';
    const breeze = sin(t * 2.4) * 9;
    const wave = sin(t * 2.4 - .4) * 9;
    const pulse = sin(t * 3);
    const speed = sin(t * 5.3) * flying;
    const shine = linear(680,455,971,316,sky,light,white);
    const round = 1 - awake;
    // À petite échelle, le visage reste dégagé même sous la bulle.
    const inset = small ? 19*awake + 42*waiting + 9*sleep - 10*(ready+thinking) : 0;
    if (!small) c.translate(0,7);

    // En grand, le visage masque le départ de l'arc rose. Sur la vignette,
    // l'arc reste au premier plan pour conserver le trait à petite échelle.
    function orbit(front) {
      if (awake < .005) return;
      c.save();
      c.globalAlpha *= awake;
      pivot(802, 386, .033 * sin(t * 1.8) - .07 * happy, .87);
      if (!front) {
        const spectrum = linear(529,425,755,244,
          '#225ccc', [.105,cyan], [.32,'#fff3aa'], [.5,pink], [.66,violet], [.85,sky], '#308aff44');
        const arc = 'M565 437C459 390 563 311 654 284C723 261 791 260 843 269';
        glow(522,383,28,47,cyan,.54);
        glow(591,311,66,34,'#ffb485',.26);
        glow(659,289,88,31,violet,.33);
        neon(arc, spectrum, small ? 10 : 5.3);
        neon('M542 420C510 400 511 369 544 340',
          linear(514,421,537,339,blue+'00','#57ffff',cyan+'00'),3.1);
        // Une impulsion parcourt l'arc plutôt que de faire clignoter l'ensemble.
        c.save();
        c.setLineDash([26,550]);
        c.lineDashOffset = -((t*105 + 253) % 576);
        neon(arc,white,2.1,.77);
        c.restore();
        fill('M562 437C448 389 563 303 657 281Q736 255 831 264Q728 259 650 289C562 315 473 391 562 437Z',
          spectrum, .72);
        neon('M544 339Q627 268 740 268', linear(540,335,744,269,cyan+'00','#fffdc3',pink,white,sky+'00'), 1.9);
        line('M588 319Q660 283 711 281', linear(588,317,711,284,pink+'00',pink,violet+'00'), 1.8);
        fill('M623 272Q734 220 851 236Q715 234 623 272Z',
          linear(628,257,844,235,blue+'00','#295edbaa',blue+'00'));
        neon('M951 340Q1057 353 1064 426', linear(966,350,1061,417,blue+'00',sky+'44',pink+'00'), 2.2, .5);
      } else {
        const spectrum = linear(887,455,1068,420,
          sky+'00', [.23,'#94ecff'], [.5,violet], [.79,pink], '#ffefbc');
        const arc = 'M990 378C1126 418 1056 494 894 453';
        glow(1061,431,39,39,'#ffc794',.46);
        glow(1007,464,84,38,violet,.43);
        neon(arc,spectrum,small ? 10 : 4.8);
        fill('M990 378C1132 416 1069 497 893 453C1031 486 1130 431 990 378Z',spectrum,.97);
        neon('M1013 388C1138 447 1009 492 916 458',spectrum,2.4);
        line('M1053 449Q1018 481 945 475',linear(946,474,1054,447,blue+'00',violet,pink+'00'),1.8);
        glow(1061,428,12,17,'#ffffe4',.83);
      }
      c.restore();
    }

    // Des impulsions lumineuses se propagent vers l'arrière en vol.
    if (flying > .005) {
      c.save();
      c.globalAlpha *= flying;
      for (let i=0; i<6; i++) {
        const phase = (t*1.41 + i*.37) % 1;
        const x = 626 - phase*136 + 24*sin(i*3.2);
        const y = 312 + i*39 + phase*14;
        const col = [violet,sky,pink,cyan,blue,sky][i];
        const shade = linear(x,y,x+305,y-53,col+'00',col,col+'00');
        c.save();
        c.globalAlpha *= small ? .9 : .23 + .77*sin(phase*PI);
        fill(`M${x} ${y}l163 -40l141 -12l-166 34Z`,shade,.55);
        neon(`M${x} ${y}l290 -58`,shade,small ? 7 : 3);
        glow(x+145,y-30,39,7,col,.66);
        c.restore();
      }
      c.restore();
    }

    c.save();
    c.translate(71*flying + 13*speed - 16*thinking - 11*ready - 28*sleep + inset,
      7*speed + 5*thinking*pulse + (small ? 24 : 0) + 10*round);
    pivot(834,390,.07*waiting + .05*thinking - .075*flying, 1 - .075*flying - .031*waiting);
    if (round > .005) {
      c.translate(834,390);
      c.scale(1 + .11*flying, 1 - .17*flying - .066*(thinking+ready) - .035*quiet);
      c.translate(-834,-390);
    }
    orbit(false);
    if (!small) orbit(true);
    glow(833,370,275,187,blue,.29);
    glow(894,322,156,132, mint,.21);
    glow(693,461,144,90,violet,.19*(1-quiet));
    const aileron = 378 + breeze - 46*quiet;
    const tailX = 527 - 38*flying + 20*thinking + 15*ready;
    const tailY = 482 + breeze - 38*waiting - 5*sleep - 27*happy;
    const tip = 523 + wave*.68 - 44*quiet - 32*(thinking+ready);
    const join = 483 + wave*.42 - 12*quiet;
    const back = 418 + wave - 15*quiet;
    const fold = 418 - wave*.52 + 15*quiet + 7*(thinking+ready);

    // Un voile court derrière le corps, un second en dessous et une boucle
    // violette qui se retourne avant de rejoindre la pointe du voile avant.
    if (round > .005) {
      // En attente et en réflexion, les voiles s'ouvrent en éventail.
      c.save();
      c.globalAlpha *= round;
      const veil = path(`M${tailX+10} ${tailY-12}Q623 ${280+wave} 761 321Q819 345 854 320Q782 420 689 371Q612 335 ${tailX+10} ${tailY-12}Z`);
      glass(veil,linear(576,387,740,310,cyan+'33',blue+'6f','#4665e5ad'),
        linear(562,420,776,315,sky+'30',sky+'9f',light+'55'),1.5);
      c.restore();
    }
    c.save();
    c.globalAlpha *= 1 - quiet*.87;
    const fin = path(`M611 ${aileron}C659 ${aileron-67} 704 ${362+wave} 749 339C721 384 713 ${412+wave} 666 ${aileron-6}Q637 ${aileron-33} 611 ${aileron}Z`);
    glass(fin,linear(631,334,702,397,cyan+'af',blue+'bc','#4867edce'),
      linear(616,378,728,348,sky+'00',sky,light),1.2);
    fill(`M613 ${aileron-1}Q649 ${aileron-37} 712 361Q648 ${aileron-54} 613 ${aileron-1}Z`,sky,.27);
    c.restore();
    const train = path(`M${tailX} ${tailY}Q565 ${tailY-72} 646 ${back}Q702 ${back+8} 738 337L763 438L710 ${join}Q642 ${join+9} 595 ${tailY-16}Q552 ${tailY-39} ${tailX} ${tailY}Z`);
    fill(train,linear(561,448,709,425,blue+'a6',cyan+'79',violet+'c1'));
    neon(`M${tailX} ${tailY}Q553 ${tailY-40} 595 ${tailY-16}M631 ${back}Q704 ${back+8} 737 337`,sky,1.3,.7);
    c.save();
    c.globalAlpha *= 1 - .82*quiet;
    const lower = path(`M649 ${join}Q697 423 727 388L918 455C859 478 846 461 787 ${tip-29}Q740 ${tip+2} 694 ${tip-2}Q670 ${tip-3} 649 ${join}Z`);
    glass(lower,linear(722,434,766,525,'#443baa98',blue+'94',violet+'cb'),
      linear(739,436,765,521,blue+'00',sky,light),1.4);
    clipped(lower, () => {
      glow(760,470,116,72,dark,.54);
      glow(862,469,119,51,cyan,.59);
      fill(`M694 ${tip}Q742 ${tip-13} 767 420L799 428Q770 ${tip-6} 733 ${tip}Z`,blue,.24);
    });
    const loop = path(`M598 ${tailY-24}C631 ${join+7} 661 ${tip+4} 692 ${tip}C725 ${tip-2} 727 459 773 430L708 439Q641 ${join} 598 ${tailY-24}Z`);
    fill(loop,linear(664,461,691,tip,blue+'8c','#364ab4c6',violet));
    clipped(loop, () => {
      glow(699,tip,59,25,violet,.95);
      line(loop,lilac,14,.12);
    });
    neon(`M609 ${tailY-14}Q657 ${tip+6} 692 ${tip}C725 ${tip-2} 727 459 773 430`,
      linear(613,tailY,752,499,blue+'00',violet, lilac,sky),1.45);

    c.restore();

    // Le bas s'arrondit quand le voile se replie sous le visage.
    const contour = `M649 ${join}C710 416 747 252 869 241C941 234 995 284 994 353C994 406 956 ${444+10*round} 913 ${458+14*round}`;
    const body = path(contour + `C846 ${478+25*round} 786 ${465+8*round} 747 ${467+round*4}Q685 472 649 ${join}Z`);
    fill(body,linear(693,454,967,288,blue,dark,blue,mint));
    clipped(body, () => {
      glow(794,369,184,128,blue,.8);
      glow(853,375,158,138,dark,.96);
      glow(879,253,165,142,mint,.69);
      glow(952,286,104,121,mint,.59);
      glow(940,240,111,85,light,.98);
      glow(982,393,72,131,cyan,.84);
      glow(912,372,81,73,dark,.24);
      glow(947,418,126,87,mint,.27);
      glow(876,468,159,68,cyan,.66);
      glow(943,432,45,94,light,.19);
      glow(738,408,79,159,sky,.67);
      glow(707,420,48,98,violet,.58);
      fill(`M646 ${join+2}Q764 263 838 249Q774 290 719 411Z`,
        linear(716,376,780,412,'#b5ebff58',white+'00'));
      if (quiet > .002) {
        fill(body,linear(798,421,930,250,dark,blue,'#669cff',light),quiet*.84);
        glow(873,363,131,105,dark,.63*quiet);
      }
      for (const [width,alpha] of [[48,.032],[25,.05],[14,.074],[7,.13],[3.5,.22]]) line(body,shine,width,alpha);
      glow(902,240,92,33,light,.8);
    });
    neon(body,shine,1.5,round);
    neon(contour,shine,1.8,awake);
    glow(890,245,87,27,light,.22);
    glow(991,349,12,42,light,.53);

    // L'onde parcourt le grand voile avec un décalage entre ses deux bords.
    const edge = `M${tailX} ${tailY}C557 ${tailY-73} 602 ${back-9} 648 ${back}Q675 ${back+4} 701 394`;
    const ribbon = path(edge + `Q670 456 649 ${join}C591 ${join-1} 579 ${tailY-87} ${tailX} ${tailY}Z`);
    fill(ribbon,linear(606,397,592,482,blue+'b9',cyan,blue+'d9'));
    clipped(ribbon, () => {
      glow(658,443,77,64,blue,.87);
      glow(603,461,99,53,cyan,.8);
      line(ribbon,white,11,.09);
    });
    neon(ribbon,linear(tailX,tailY,698,427,sky,white,cyan,sky+'40'),1.4);
    c.save();
    c.globalAlpha *= .59 + .41*awake;
    const end = 913 - 92*round;
    const crest = 767 - 42*round;
    const x1 = 819 - 58*round, x2 = 847 - 54*round;
    const y2 = 440 + 14*round;
    const veil = path(`M649 ${join}
      C684 ${join-9} ${706-19*round} ${fold+5} ${crest} ${fold}
      C${x1} ${fold-5} ${x2} ${y2} ${end} ${458+17*round}
      C${x2} ${y2+3} ${x1} ${fold+6} ${crest} ${fold+20}
      Q697 ${join+5} 649 ${join}Z`);
    fill(veil,linear(687,460,857,435,sky,cyan,blue+'85'));
    clipped(veil, () => {
      glow(731,472,116,90,sky,.87);
      glow(799,422,104,57,cyan,.72);
      line(veil,white,13,.104);
      line(veil,white,6,.22);
    });
    neon(veil,linear(649,join,end,457,light,sky,'#caffff',white),1.6);
    c.restore();
    glow(650,join,39,12,sky,.43);
    if (small) orbit(true);
    eyes(b,{...a,sleep:quiet+thinking, gaze:{x:gaze.x*.76,y:gaze.y}}, 930-15*round,344+20*round,
      small ? 64 : 56,-.17,small ? 1.14 : 1.03,ready);
    c.restore();

    if (awake > .005) {
      c.save();
      c.globalAlpha *= awake;
      rays(b,1010,282,'#adddff',t,small ? 2.13 : 1.4);
      c.restore();
    }
    if (thinking+ready > .005) {
      c.save();
      c.globalAlpha *= thinking+ready;
      const x = small ? 955 : 1005;
      const y = small ? 202 : 225;
      const size = small ? 1.6 : 1.09;
      if (thinking > .005) message(b,a,'dots',x,y,size,thinking/(thinking+ready));
      if (ready > .005) message(b,a,'check',x,y,size,ready/(thinking+ready));
      c.restore();
    }
    if (ready > .005) {
      c.save();
      c.globalAlpha *= ready;
      star(648,287, (small ? 29:20) + 4*pulse,'#ffd7fd');
      star(600,343, (small ? 18:12) - 2*pulse,light);
      star(1053,427,(small ? 22:16) - pulse*3,'#ffd7fd');
      c.restore();
    }
  }

  function message(b,a,kind,x,y,size,opacity = 1) {
    const {c,path,glass,linear,disc,glow,neon} = b;
    const {t,small} = a;
    const width = 114, height = 65;
    c.save();
    c.globalAlpha *= opacity;
    c.translate(x+sin(t*1.6)*3,y+sin(t*2.35+1.7)*5);
    c.scale(size,size);
    c.transform(1,small ? -.03 : -.09,-.09,1,0,0);
    const d = path(`M14 0H${width-14}Q${width} 0 ${width} 14V${height-16}Q${width} ${height} ${width-16} ${height}H31L16 ${height+12}L18 ${height}H14Q0 ${height} 0 ${height-14}V14Q0 0 14 0Z`);
    const rim = linear(0,0,width,height,'#41fafa','#fffacc','#9099ff','#ff9dfb','#eee7ff');
    glow(13,10,45,38,'#1cf0ff',.24);
    glow(width-7,1,39,36,'#d558ff',.26);
    glass(d,linear(0,0,width,51,'#12cbeecc','#1857adbc','#151f53eb','#6335a6bf'),rim,small ? 2.9 : 1.5);
    if (kind === 'dots') {
      for (let i=0;i<3;i++) {
        const step = sin(t*5-i*1.15);
        const cx = 30+i*26, cy = 32-step*4;
        glow(cx,cy,16,16,'#7beeff',.59);
        disc(cx,cy,(small ? 7.6:6.5)+step*.7,'#ffffff');
      }
    } else {
      neon('M25 35L40 48L67 21','#aafff8',6.5);
      neon('M60 48L87 21','#d6ffff',5);
      disc(91,16,2.5,'#ffffff');
    }
    c.restore();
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
