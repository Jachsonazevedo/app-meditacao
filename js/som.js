/* SOMA - sons gerados pelo próprio aparelho (Web Audio). Usado na tela Sintonias (mistura de ambientes)
   e no tambor da respiração guiada. Mecanismo preservado da versão 1, com quatro ambientes novos
   (água corrente, vento, fogueira e paisagem espacial). Nenhuma gravação de terceiros. */
(function () {
  var AC = null, bufs = {};
  function contexto() {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  function ruido(tipo) {
    var c = contexto(); if (bufs[tipo]) return bufs[tipo];
    var n = c.sampleRate * 4, b = c.createBuffer(2, n, c.sampleRate);
    for (var ch = 0; ch < 2; ch++) {
      var d = b.getChannelData(ch), l = 0, b0 = 0, b1 = 0, b2 = 0;
      for (var i = 0; i < n; i++) {
        var w = Math.random() * 2 - 1;
        if (tipo === 'branco') d[i] = w * .5;
        else if (tipo === 'marrom') { l = (l + .02 * w) / 1.02; d[i] = l * 3.5; }
        else { b0 = .99765 * b0 + w * .099046; b1 = .963 * b1 + w * .2965164; b2 = .57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * .1848) * .12; }
      }
    }
    return bufs[tipo] = b;
  }
  function batida(dest, forca) {
    var c = contexto(), t = c.currentTime, o = c.createOscillator(), e = c.createGain();
    o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(48, t + .18);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(forca, t + .012); e.gain.exponentialRampToValueAtTime(.001, t + .6);
    o.connect(e); e.connect(dest || c.destination); o.start(t); o.stop(t + .65);
  }
  /* Prelúdio em dó maior de J. S. Bach (BWV 846), domínio público, tocado bem devagar */
  var BACH = [[60, 64, 67, 72, 76], [60, 62, 69, 74, 77], [59, 62, 67, 74, 77], [60, 64, 67, 72, 76], [60, 64, 69, 76, 81], [60, 62, 66, 69, 74], [59, 62, 67, 74, 79], [59, 60, 64, 67, 72]];

  function criar(tipo) {
    var c = contexto(), out = c.createGain(), vivos = [], morto = false; out.gain.value = 0;
    var src = function (t) { var s = c.createBufferSource(); s.buffer = ruido(t); s.loop = true; s.start(); vivos.push(s); return s; };
    var filt = function (ty, f, q) { var x = c.createBiquadFilter(); x.type = ty; x.frequency.value = f; if (q) x.Q.value = q; return x; };
    var g = function (v) { var x = c.createGain(); x.gain.value = v; return x; };
    var osc = function (f) { var o = c.createOscillator(); o.frequency.value = f; o.start(); vivos.push(o); return o; };
    var liga = function () { for (var i = 0; i < arguments.length - 1; i++) arguments[i].connect(arguments[i + 1]); };
    var lfo = function (hz, prof, alvo) { var l = g(prof); liga(osc(hz), l); l.connect(alvo); };
    var pad = function (fs, vol) {
      var lp = filt('lowpass', 900);
      fs.forEach(function (f, i) { var gg = g(vol); lfo(.05 + .03 * i, vol * .6, gg.gain); osc(f).connect(gg); osc(f * 1.003).connect(gg); gg.connect(lp); });
      lp.connect(out);
    };
    var passaros = function () {
      var pio = function () {
        if (morto) return;
        var t = c.currentTime, o = c.createOscillator(), e = g(0), f = 2200 + Math.random() * 1800;
        o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.35, t + .09); o.frequency.exponentialRampToValueAtTime(f * .9, t + .2);
        e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.1, t + .03); e.gain.linearRampToValueAtTime(0, t + .22); liga(o, e, out); o.start(t); o.stop(t + .25);
      };
      var laco = function () { if (morto) return; var n = 1 + Math.floor(Math.random() * 3); for (var i = 0; i < n; i++) setTimeout(pio, i * 260); setTimeout(laco, 1200 + Math.random() * 3500); };
      laco();
    };
    var tambor = function () { var bate = function () { if (morto) return; batida(out, .55); setTimeout(bate, 1000); }; bate(); };
    var bach = function () {
      var k = 0, lp = filt('lowpass', 1800); lp.connect(out);
      var toca = function () {
        if (morto) return;
        var comp = BACH[Math.floor(k / 16) % BACH.length], m = comp[[0, 1, 2, 3, 4, 2, 3, 4][k % 8]], t = c.currentTime, o = c.createOscillator(), e = g(0);
        o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12);
        e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(k % 8 === 0 ? .2 : .13, t + .015); e.gain.exponentialRampToValueAtTime(.001, t + 1.8);
        liga(o, e, lp); o.start(t); o.stop(t + 1.9); k++; setTimeout(toca, 420);
      };
      toca();
    };
    var estalos = function () {   /* fogueira: estalos curtos e irregulares */
      var estala = function () {
        if (morto) return;
        var t = c.currentTime, s = c.createBufferSource(), e = g(0), hp = filt('highpass', 1500 + Math.random() * 2500);
        s.buffer = ruido('branco'); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.25 + Math.random() * .35, t + .002); e.gain.exponentialRampToValueAtTime(.001, t + .02 + Math.random() * .04);
        liga(s, hp, e, out); s.start(t, Math.random() * 3); s.stop(t + .08);
        setTimeout(estala, 60 + Math.random() * (Math.random() < .2 ? 1200 : 300));
      };
      estala();
    };
    var brilhos = function () {    /* paisagem espacial: brilhos agudos e raros */
      var brilho = function () {
        if (morto) return;
        var t = c.currentTime, o = c.createOscillator(), e = g(0), f = [1760, 1975.5, 2217.5, 2349.3][Math.floor(Math.random() * 4)];
        o.frequency.value = f; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.025, t + .05); e.gain.exponentialRampToValueAtTime(.0005, t + 6);
        liga(o, e, out); o.start(t); o.stop(t + 6.2); setTimeout(brilho, 4000 + Math.random() * 7000);
      };
      setTimeout(brilho, 1500);
    };
    switch (tipo) {
      case 'chuva': liga(src('rosa'), filt('highpass', 500), g(.7), out); break;
      case 'cachoeira': liga(src('branco'), filt('lowpass', 1800), g(.3), out); break;
      case 'agua': { var ga = g(.35); liga(src('rosa'), filt('bandpass', 1300, .45), ga, out); lfo(.23, .12, ga.gain); break; }
      case 'mar': { var gg = g(.5); liga(src('marrom'), filt('lowpass', 700), gg, out); lfo(.11, .4, gg.gain); pad([146.83, 220], .03); break; }
      case 'vento': { var bp = filt('bandpass', 520, .9), gv = g(.45); liga(src('rosa'), bp, gv, out); lfo(.07, 260, bp.frequency); lfo(.05, .25, gv.gain); break; }
      case 'fogueira': liga(src('marrom'), filt('lowpass', 400), g(.25), out); estalos(); break;
      case 'floresta': liga(src('rosa'), filt('bandpass', 2400, .5), g(.12), out); passaros(); break;
      case 'passaros': passaros(); break;
      case 'tambor': tambor(); pad([110, 164.81], .04); break;
      case 'bach': bach(); pad([130.81], .03); break;
      case 'espaco': pad([73.42, 110, 146.83, 220, 277.18], .045); brilhos(); break;
      case 'padA': pad([220, 277.18, 329.63, 440], .05); break;
      case 'padB': pad([110, 164.81, 220, 261.63], .06); break;
      case 'padC': pad([146.83, 220, 293.66, 369.99], .05); break;
    }
    out.connect(c.destination);
    return {
      vol: function (v) { out.gain.setTargetAtTime(v, c.currentTime, .2); },
      parar: function () {
        morto = true; out.gain.setTargetAtTime(0, c.currentTime, .2);
        setTimeout(function () { vivos.forEach(function (s) { try { s.stop(); } catch (e) {} }); try { out.disconnect(); } catch (e) {} }, 1200);
      }
    };
  }

  SOMA.som = {
    disponivel: !!(window.AudioContext || window.webkitAudioContext),
    contexto: contexto, criar: criar, batida: batida,
    /* ambientes da tela Sintonias: tipo, nome, ícone */
    AMBIENTES: [
      ['agua', 'Água corrente', 'droplets'], ['cachoeira', 'Cachoeira', 'mountain'], ['mar', 'Oceano', 'waves'],
      ['floresta', 'Floresta', 'trees'], ['chuva', 'Chuva', 'cloud-rain'], ['vento', 'Vento', 'wind'],
      ['fogueira', 'Fogueira', 'flame'], ['passaros', 'Pássaros', 'feather'], ['padA', 'Sons instrumentais', 'music'],
      ['bach', 'Prelúdio de Bach', 'music'], ['espaco', 'Paisagem espacial', 'orbit'], ['tambor', 'Percussão suave', 'drum']
    ]
  };
})();
