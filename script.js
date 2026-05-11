/* =============================================
   CARTA DE DESPEDIDA — SCRIPT.JS
   ============================================= */

// ── TEXTO DE LA CARTA ──────────────────────────
// Para reemplazar el texto, edita el array PARAGRAPHS.
// Cada entrada es un objeto { text, emphasis }
// emphasis: true = estilo cursivo con borde izquierdo
const PARAGRAPHS = [
  { text: "Creo que después de todo este tiempo entendí algo que me costó muchísimo aceptar: no puedo salvarte de algo que tú misma todavía tienes que aprender a enfrentar sola.", emphasis: false },
  { text: "Desde que llegaste a mi vida, nunca te vi solamente como alguien que me gustaba. También vi a una persona confundida, herida, cansada emocionalmente y atrapada entre emociones que ni tú misma lograbas entender completamente. Y sin darme cuenta, empecé a querer ayudarte, acompañarte y darte la tranquilidad que muchas veces sentías que te faltaba.", emphasis: false },
  { text: "Y quiero que sepas algo: nunca sentí que fueras una carga para mí.", emphasis: true },
  { text: "Todo lo que hice contigo nació porque te quise de verdad. Porque me importabas de verdad. Porque llegaste a ocupar un lugar demasiado importante dentro de mí.", emphasis: true },
  { text: "Cada momento contigo se quedó marcado en mí más de lo que imaginas. Cocinar juntos, caminar, hablar de cualquier tontería, quedarnos tranquilos sin hacer nada… contigo sentía una comodidad emocional muy difícil de encontrar. Sentía paz. Sentía conexión. Sentía algo parecido a hogar.", emphasis: false },
  { text: "Y justamente por eso esto me duele tanto.", emphasis: true },
  { text: "Porque aunque contigo viví cosas muy bonitas, también aprendí a convivir con emociones que nunca pensé sentir todas al mismo tiempo. Sentí amor, cariño, afecto, apego, tranquilidad y felicidad contigo… pero también sentí tristeza, impotencia, frustración, rabia, rencor y hasta celos de una historia que ni siquiera estaba completamente viva pero tampoco completamente muerta.", emphasis: false },
  { text: "Y aun así, incluso en mis peores momentos, seguí intentando entenderte antes que odiarte.", emphasis: false },
  { text: "Entendí tus contradicciones. Entendí tus dudas. Entendí ese apego que todavía tienes hacia alguien que muchas veces te deja sola. Entendí que mentalmente sabes muchas cosas, pero emocionalmente todavía sigues peleando contigo misma.", emphasis: false },
  { text: "Y creo que ahí fue donde me perdí un poco también.", emphasis: true },
  { text: "Porque sin darme cuenta, empecé a convertir tu tranquilidad en mi responsabilidad. Quería sacarte de todo eso. Quería ser la persona que te hiciera sentir segura, querida y en paz. Y aunque parte de mí sí logró hacerlo, también entendí que hay heridas que yo no puedo curar por ti.", emphasis: false },
  { text: "Por eso creo que necesito hacer esto.", emphasis: false },
  { text: "No porque haya dejado de quererte. La verdad es que todavía te quiero muchísimo.", emphasis: true },
  { text: "Y sinceramente, no sé cuándo voy a dejar de hacerlo… o si realmente voy a dejar de hacerlo algún día. Tal vez el tiempo cambie las cosas. Tal vez no. Eso solamente lo veremos más adelante.", emphasis: false },
  { text: "Pero sí sé que seguir así nos está desgastando poco a poco.", emphasis: false },
  { text: "Porque mientras yo siga estando siempre ahí para llenar tus vacíos emocionales, nunca vas a poder escuchar completamente lo que realmente sientes estando sola contigo misma. Y yo tampoco voy a poder descubrir quién soy cuando dejo de vivir intentando sostener emocionalmente a alguien que amo.", emphasis: false },
  { text: "No quiero irme odiándote. Porque incluso con todo el dolor, nunca pude verte como alguien malo.", emphasis: false },
  { text: "Solo veo a una persona rota emocionalmente, confundida, buscando tranquilidad en medio de muchas emociones que todavía no logra acomodar dentro de sí misma.", emphasis: false },
  { text: "Y créeme… te entendí más de lo que imaginas.", emphasis: true },
  { text: "Tal vez por eso me costó tanto soltarte.", emphasis: true },
  { text: "Porque no solamente me enamoré de ti. También me encariñé con tu forma de ser, con tu presencia, con tu voz, con la paz que me dabas en los momentos buenos y hasta con la manera en la que me hacías sentir necesario para alguien.", emphasis: false },
  { text: "Y aunque esta sea una despedida momentánea, quiero que recuerdes algo: nunca fuiste insignificante para mí.", emphasis: true },
  { text: "Fuiste una de las personas que más movió mis emociones en muchísimo tiempo. Me hiciste sentir amado, necesario, tranquilo y feliz… pero también vulnerable, confundido y emocionalmente cansado.", emphasis: false },
  { text: "Y aun así, incluso después de todo, sigo sintiendo muchísimo cariño por ti.", emphasis: false },
  { text: "No sé qué vaya a pasar después de esto. No sé si el tiempo nos volverá a encontrar distintos. No sé si algún día tú sanarás completamente ciertas heridas. No sé si yo aprenderé a quererte de otra manera.", emphasis: false },
  { text: "Pero sí sé que lo que sentí por ti fue completamente real.", emphasis: true },
  { text: "Cuídate mucho, Ana. Y ojalá algún día encuentres dentro de ti misma la tranquilidad que tanto tiempo buscaste afuera.", emphasis: false },
];

// ── ELEMENTOS DOM ─────────────────────────────
const introScreen   = document.getElementById('intro-screen');
const letterScreen  = document.getElementById('letter-screen');
const envelope      = document.getElementById('envelope');
const letterBody    = document.getElementById('letter-body');
const signature     = document.getElementById('letter-signature');
const musicBtn      = document.getElementById('music-btn');
const musicIconOn   = document.getElementById('music-icon-on');
const musicIconOff  = document.getElementById('music-icon-off');
const rainCanvas    = document.getElementById('rain-canvas');
const ctx           = rainCanvas.getContext('2d');

// ── LLUVIA ────────────────────────────────────
let drops = [];
const DROP_COUNT = 120;

function resizeCanvas() {
  rainCanvas.width  = window.innerWidth;
  rainCanvas.height = window.innerHeight;
}

function initDrops() {
  drops = [];
  for (let i = 0; i < DROP_COUNT; i++) {
    drops.push({
      x: Math.random() * rainCanvas.width,
      y: Math.random() * rainCanvas.height,
      len: Math.random() * 18 + 8,
      speed: Math.random() * 2.5 + 1.2,
      opacity: Math.random() * 0.4 + 0.08,
      width: Math.random() * 0.6 + 0.2,
    });
  }
}

function drawRain() {
  ctx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
  drops.forEach(d => {
    ctx.beginPath();
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(d.x - 1, d.y + d.len);
    ctx.strokeStyle = `rgba(180,155,120,${d.opacity})`;
    ctx.lineWidth = d.width;
    ctx.stroke();

    d.y += d.speed;
    if (d.y > rainCanvas.height + d.len) {
      d.y = -d.len;
      d.x = Math.random() * rainCanvas.width;
    }
  });
  requestAnimationFrame(drawRain);
}

resizeCanvas();
initDrops();
drawRain();
window.addEventListener('resize', () => { resizeCanvas(); initDrops(); });

// ── APERTURA DEL SOBRE ────────────────────────
envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openEnvelope(); });
envelope.setAttribute('tabindex', '0');
envelope.setAttribute('role', 'button');

function openEnvelope() {
  envelope.classList.add('opening');

  // Pequeña vibración háptica si disponible
  if (navigator.vibrate) navigator.vibrate([30, 20, 30]);

  setTimeout(() => {
    introScreen.classList.add('fade-out');
  }, 700);

  setTimeout(() => {
    letterScreen.classList.remove('hidden');
    buildLetter();
  }, 1600);
}

// ── CONSTRUCCIÓN GRADUAL DE LA CARTA ──────────
function buildLetter() {
  letterBody.innerHTML = '';

  // Crear todos los párrafos ocultos
  PARAGRAPHS.forEach((p, i) => {
    const el = document.createElement('p');
    el.className = 'letter-paragraph' + (p.emphasis ? ' emphasis' : '');
    el.textContent = p.text;
    el.style.transitionDelay = `${i * 0.12}s`;
    letterBody.appendChild(el);
  });

  // Revelar con IntersectionObserver para que fluya conforme se hace scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Los primeros 5 párrafos se revelan de inmediato con retraso escalonado
  const all = letterBody.querySelectorAll('.letter-paragraph');
  all.forEach((el, i) => {
    if (i < 5) {
      setTimeout(() => el.classList.add('visible'), 400 + i * 260);
    } else {
      observer.observe(el);
    }
  });

  // Firma al final
  const totalDelay = 400 + Math.min(5, PARAGRAPHS.length) * 260 + 600;
  setTimeout(() => {
    signature.classList.remove('hidden-anim');
    // La firma se revelará con IntersectionObserver también
    const sigObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          signature.classList.add('visible');
          sigObserver.disconnect();
        }
      });
    }, { threshold: 0.5 });
    sigObserver.observe(signature);
  }, totalDelay);
}

// ── MÚSICA GENERATIVA (Web Audio API) ─────────
let audioCtx = null;
let musicPlaying = false;
let musicNodes = [];
let musicTimeout = null;

// Notas de una melodía melancólica en Do menor
// Frecuencias calculadas a partir de C3
const SCALE = [
  130.81, // C3
  146.83, // D3
  155.56, // Eb3
  174.61, // F3
  196.00, // G3
  207.65, // Ab3
  233.08, // Bb3
  261.63, // C4
  293.66, // D4
  311.13, // Eb4
  349.23, // F4
  392.00, // G4
];

// Melodía base (índices de SCALE)
const MELODY = [7,5,4,2,0,2,4,5,7,8,10,8,7,5,4,2,0,4,7,5];
let melodyIdx = 0;

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playNote(freq, time, duration, gain = 0.06, type = 'sine') {
  const ac = getAudioCtx();
  const osc = ac.createOscillator();
  const gainNode = ac.createGain();
  const reverb = createReverb(ac);

  osc.type = type;
  osc.frequency.setValueAtTime(freq, time);
  // Leve vibrato
  const lfo = ac.createOscillator();
  const lfoGain = ac.createGain();
  lfo.frequency.value = 5;
  lfoGain.gain.value = 0.5;
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);
  lfo.start(time);
  lfo.stop(time + duration + 0.1);

  gainNode.gain.setValueAtTime(0, time);
  gainNode.gain.linearRampToValueAtTime(gain, time + 0.06);
  gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);

  osc.connect(gainNode);
  gainNode.connect(reverb);
  reverb.connect(ac.destination);

  osc.start(time);
  osc.stop(time + duration + 0.05);

  musicNodes.push(osc, gainNode, reverb, lfo, lfoGain);
}

function createReverb(ac) {
  const convolver = ac.createConvolver();
  const length = ac.sampleRate * 2.5;
  const impulse = ac.createBuffer(2, length, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
    }
  }
  convolver.buffer = impulse;
  return convolver;
}

function scheduleMelody() {
  if (!musicPlaying) return;
  const ac = getAudioCtx();
  const now = ac.currentTime;
  const noteDuration = 1.8;
  const noteGap = 1.9;

  for (let i = 0; i < 4; i++) {
    const idx = (melodyIdx + i) % MELODY.length;
    const freq = SCALE[MELODY[idx]];
    const time = now + i * noteGap;
    playNote(freq, time, noteDuration, 0.055, 'sine');
    // Añadir armónico suave una octava arriba
    playNote(freq * 2, time, noteDuration * 0.6, 0.018, 'sine');
    // Bajo suave
    if (i % 2 === 0) playNote(freq * 0.5, time, noteDuration * 1.2, 0.03, 'triangle');
  }

  melodyIdx = (melodyIdx + 4) % MELODY.length;
  musicTimeout = setTimeout(scheduleMelody, 4 * noteGap * 1000 - 200);
}

function startMusic() {
  const ac = getAudioCtx();
  if (ac.state === 'suspended') ac.resume();
  musicPlaying = true;
  scheduleMelody();
}

function stopMusic() {
  musicPlaying = false;
  clearTimeout(musicTimeout);
  musicNodes.forEach(n => { try { n.disconnect(); } catch(e){} });
  musicNodes = [];
}

musicBtn.addEventListener('click', () => {
  if (!musicPlaying) {
    startMusic();
    musicIconOn.classList.add('hidden');
    musicIconOff.classList.remove('hidden');
    musicBtn.title = 'Silenciar música';
  } else {
    stopMusic();
    musicIconOn.classList.remove('hidden');
    musicIconOff.classList.add('hidden');
    musicBtn.title = 'Música de fondo';
  }
});

// ── PARTÍCULAS DE POLVO FLOTANTE ──────────────
// Se superponen encima del fondo cuando la carta está visible
function initDustParticles() {
  const container = document.createElement('div');
  container.style.cssText = `
    position: fixed; inset: 0; pointer-events: none; z-index: 1; overflow: hidden;
  `;
  document.body.appendChild(container);

  for (let i = 0; i < 28; i++) {
    const dot = document.createElement('span');
    const size = Math.random() * 2.5 + 0.8;
    const x = Math.random() * 100;
    const duration = Math.random() * 20 + 18;
    const delay = Math.random() * 15;
    const opacity = Math.random() * 0.25 + 0.05;

    dot.style.cssText = `
      position: absolute;
      left: ${x}%;
      bottom: -10px;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(200,170,130,${opacity});
      animation: dustFloat ${duration}s ${delay}s ease-in-out infinite;
    `;
    container.appendChild(dot);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes dustFloat {
      0%   { transform: translateY(0) translateX(0); opacity: 0; }
      10%  { opacity: 1; }
      50%  { transform: translateY(-50vh) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random()*60+20)}px); }
      90%  { opacity: 0.4; }
      100% { transform: translateY(-105vh) translateX(0); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

initDustParticles();
