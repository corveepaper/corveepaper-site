// ════════════════════════════════════════════════════════════════════════════
// Direction A · Editorial — Corvee Paper landing
// ════════════════════════════════════════════════════════════════════════════
// shared.jsx already declared `useState`, `useEffect`, `useRef`. Babel
// standalone scripts share the global scope, so we can use them here too.

// All color tokens go through CSS vars so dark mode can swap them in.
const E_BG = 'var(--cp-bg)';
const E_BG_2 = 'var(--cp-bg-2)'; // section alt background
const E_INK = 'var(--cp-ink)';
const E_INK_SOFT = 'var(--cp-ink-soft)';
const E_INK_2 = 'var(--cp-ink-2)'; // softer, for placeholders
const E_LINE = 'var(--cp-line)';
const E_TERRA = 'var(--cp-terra)';
const E_TERRA_SOFT = 'var(--cp-terra-soft)';
const E_CARD = 'var(--cp-card)';
const E_CARD_BG = 'var(--cp-card-bg)';
const E_NAV_BG = 'var(--cp-nav-bg)';
// Inverted ("dark block") set
const E_INV_BG = 'var(--cp-inv-bg)';
const E_INV_INK = 'var(--cp-inv-ink)';
const E_INV_INK_SOFT = 'var(--cp-inv-ink-soft)';
const E_INV_LINE = 'var(--cp-inv-line)';
const E_INV_CARD = 'var(--cp-inv-card)';

// ─── Thème + animations (injectés une seule fois) ────────────────────────────
function ensureEditorialCSS() {
  if (document.getElementById('cp-editorial-css')) return;
  const s = document.createElement('style');
  s.id = 'cp-editorial-css';
  s.textContent = `
.cp-theme.light {
  --cp-bg:        #f5f6f8;
  --cp-bg-2:      #eceef2;
  --cp-ink:       #192230;
  --cp-ink-soft:  rgba(25,34,48,.66);
  --cp-ink-2:     rgba(25,34,48,.46);
  --cp-line:      rgba(25,34,48,.11);
  --cp-terra:     #365b86;
  --cp-terra-soft:#dfe8f2;
  --cp-card-bg:   #ffffff;
  --cp-card:      rgba(25,34,48,.05);
  --cp-nav-bg:    rgba(245,246,248,.82);
  --cp-inv-bg:        #192230;
  --cp-inv-ink:       #f5f6f8;
  --cp-inv-ink-soft:  rgba(245,246,248,.66);
  --cp-inv-line:      rgba(245,246,248,.16);
  --cp-inv-card:      rgba(245,246,248,.06);
  --cp-inv-accent:    #8fb3dc;
}
.cp-theme.dark {
  --cp-bg:        #11161f;
  --cp-bg-2:      #18202c;
  --cp-ink:       #eef0f3;
  --cp-ink-soft:  rgba(238,240,243,.64);
  --cp-ink-2:     rgba(238,240,243,.42);
  --cp-line:      rgba(238,240,243,.13);
  --cp-terra:     #6b9bd0;
  --cp-terra-soft:rgba(107,155,208,.18);
  --cp-card-bg:   #18202c;
  --cp-card:      rgba(238,240,243,.05);
  --cp-nav-bg:    rgba(17,22,31,.88);
  --cp-inv-bg:        #eef0f3;
  --cp-inv-ink:       #192230;
  --cp-inv-ink-soft:  rgba(25,34,48,.64);
  --cp-inv-line:      rgba(25,34,48,.14);
  --cp-inv-card:      rgba(25,34,48,.05);
  --cp-inv-accent:    #365b86;
}
.cp-theme { transition: background-color .4s, color .4s; }
.cp-theme :is(section, nav, footer, a, button, h1, h2, h3, p, span, div) { transition: background-color .35s, color .35s, border-color .35s; }

@keyframes cp-blob1 { 0%,100% { transform: translate3d(0,0,0) scale(1) } 50% { transform: translate3d(120px,-60px,0) scale(1.15) } }
@keyframes cp-blob2 { 0%,100% { transform: translate3d(0,0,0) scale(1) } 50% { transform: translate3d(-90px,80px,0) scale(.85) } }
@keyframes cp-blob3 { 0%,100% { transform: translate3d(0,0,0) scale(1) } 50% { transform: translate3d(80px,40px,0) scale(1.1) } }
@keyframes cp-pop { 0% { transform: scale(.4); opacity: 0 } 60% { transform: scale(1.06); opacity: 1 } 100% { transform: scale(1) } }
@keyframes cp-confetti { from { transform: translateY(0) rotate(0) } to { transform: translateY(700px) rotate(720deg) } }
@keyframes cp-success-in { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: translateY(0) } }

/* ─── Entry animations (un écouteur de défilement ajoute .cp-in) ────────── */
.cp-reveal {
  opacity: 0; transform: translateY(28px);
  transition: opacity .6s cubic-bezier(.2,.7,.3,1), transform .6s cubic-bezier(.2,.7,.3,1);
  transition-delay: var(--cp-d, 0ms);
  will-change: opacity, transform;
}
.cp-reveal.cp-in { opacity: 1; transform: translateY(0); }
/* Titres : montée + mise au point. (Plus de clip-path : un élément entièrement
   rogné n'était jamais détecté comme visible, donc le titre restait caché.) */
.cp-wipe {
  opacity: 0; transform: translateY(18px); filter: blur(4px);
  transition: opacity .5s ease, transform .55s cubic-bezier(.2,.7,.3,1), filter .45s ease;
  transition-delay: var(--cp-d, 0ms);
}
.cp-wipe.cp-in { opacity: 1; transform: translateY(0); filter: blur(0); }
.cp-pop {
  opacity: 0; transform: scale(.96) translateY(20px);
  transition: opacity .5s ease, transform .55s cubic-bezier(.2,.7,.3,1);
  transition-delay: var(--cp-d, 0ms);
}
.cp-pop.cp-in { opacity: 1; transform: scale(1) translateY(0); }
.cp-slide-l {
  opacity: 0; transform: translateX(-40px);
  transition: opacity .8s ease, transform .9s cubic-bezier(.2,.7,.3,1);
  transition-delay: var(--cp-d, 0ms);
}
.cp-slide-l.cp-in { opacity: 1; transform: translateX(0); }
.cp-slide-r {
  opacity: 0; transform: translateX(40px);
  transition: opacity .8s ease, transform .9s cubic-bezier(.2,.7,.3,1);
  transition-delay: var(--cp-d, 0ms);
}
.cp-slide-r.cp-in { opacity: 1; transform: translateX(0); }

/* ─── Motion ────────────────────────────────────────────────────────────── */
/* Titre du hero : chaque mot monte de derrière un cache. */
.cp-word { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: .14em; margin-bottom: -.14em; }
.cp-word > span {
  display: inline-block; transform: translateY(115%);
  animation: cp-word-up .9s cubic-bezier(.2,.7,.2,1) forwards;
  animation-delay: var(--cp-d, 0ms);
}
@keyframes cp-word-up { to { transform: translateY(0) } }
@keyframes cp-pulse { 0% { box-shadow: 0 0 0 0 rgba(54,91,134,.5) } 100% { box-shadow: 0 0 0 10px rgba(54,91,134,0) } }
[data-cp-parallax], [data-cp-tilt], [data-cp-scrollx] { will-change: transform; }
.cp-card { transition: transform .35s cubic-bezier(.2,.7,.3,1), box-shadow .35s, border-color .35s !important; }
.cp-card:hover { transform: translateY(-6px); }
.cp-spot { position: relative; overflow: hidden; }
.cp-spot::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(440px circle at var(--mx, 50%) var(--my, 0%), rgba(107,155,208,.24), transparent 60%);
  opacity: 0; transition: opacity .3s;
}
.cp-spot:hover::before { opacity: 1; }
.cp-navlink:hover { background: var(--cp-card-bg); box-shadow: 0 1px 2px rgba(16,24,40,.10); }
.cp-arrow { display: inline-flex; transition: transform .3s cubic-bezier(.2,.7,.3,1) !important; }
a:hover > .cp-arrow, a:hover .cp-arrow { transform: translateX(5px); }
/* Méthode : pastilles qui s'allument quand la ligne les atteint. */
.cp-step-dot { transition: background .4s, color .4s, border-color .4s, transform .4s cubic-bezier(.2,.7,.3,1) !important; }
.cp-step-on .cp-step-dot { background: var(--cp-terra) !important; border-color: var(--cp-terra) !important; color: #fff !important; transform: scale(1.08); }

/* Mur des exemples : une rue de façades qui avance avec le défilement. */
.cp-theme .cp-travaux { padding-bottom: 0 !important; }
.cp-mur { --pas: 62vh; height: calc(100vh + var(--n) * var(--pas)); height: calc(100svh + var(--n) * var(--pas)); }
.cp-mur-scene { position: sticky; top: 80px; height: calc(100vh - 80px); height: calc(100svh - 80px); overflow: hidden; overflow: clip; display: flex; flex-direction: column; }
.cp-mur-rue { position: relative; flex: 1; min-height: 0; perspective: max(1500px, 110vw); perspective-origin: 50% 100%; }
.cp-mur-bande { position: absolute; right: 5vw; top: 9%; bottom: 0; display: flex; flex-direction: row-reverse; align-items: flex-end; gap: 26px; transform-origin: 100% 100%; will-change: transform; }
.cp-mur-facade { position: relative; flex: none; display: block; height: calc(var(--h) * 1%); aspect-ratio: 16 / 10; overflow: hidden; border-radius: 10px 10px 0 0; box-shadow: 0 0 0 1px rgba(25,34,48,.12); }
.cp-mur-facade img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
.cp-mur-facade:focus-visible { outline: 4px solid #365b86; outline-offset: -4px; }
.cp-mur-pied { position: relative; z-index: 1; flex: none; border-top: 1px solid #192230; }
.cp-mur-trait { height: 3px; margin-top: -2px; background: #365b86; transform: scaleX(0); transform-origin: left; }
.cp-mur-legende { max-width: 1180px; margin: 0 auto; padding: 18px 56px 24px; display: flex; align-items: center; gap: 28px; }
.cp-mur-nom { font-size: 30px; line-height: 1.15; font-weight: 500; }
@media (max-width: 767px), (max-aspect-ratio: 1/1) {
  .cp-mur { --pas: 44vh; --pas: 44svh; }
  .cp-mur-rue { perspective: max(900px, 150vw); }
  .cp-mur-bande { right: 14px; gap: 14px; top: 5%; }
  .cp-mur-facade { aspect-ratio: 780 / 1688; border-radius: 8px 8px 0 0; }
  .cp-mur-legende { padding: 14px 18px 18px; gap: 14px; }
  .cp-mur-nom { font-size: 23px; }
}
/* Mouvement réduit : la même rue à plat, à faire glisser à la main. */
.cp-mur-plat { display: flex; gap: 20px; overflow-x: auto; margin: 0; padding: 36px 56px 18px; list-style: none; scroll-snap-type: x proximity; scroll-padding: 56px; }
.cp-mur-plat li { flex: none; width: min(74vw, 640px); scroll-snap-align: start; }
.cp-mur-plat .cp-mur-facade { height: auto; border-radius: 10px; }
@media (max-width: 767px), (max-aspect-ratio: 1/1) { .cp-mur-plat { padding: 28px 18px 14px; scroll-padding: 18px; } .cp-mur-plat li { width: min(62vw, 320px); } }
@media (prefers-reduced-motion: reduce) {
  .cp-reveal, .cp-wipe, .cp-pop, .cp-slide-l, .cp-slide-r {
    opacity: 1 !important; transform: none !important; filter: none !important;
  }
  .cp-word > span { transform: none !important; animation: none !important; }
  [data-cp-parallax], [data-cp-tilt], [data-cp-scrollx] { transform: none !important; }
  [data-cp-grow] { clip-path: none !important; }
}

.cp-faq summary { list-style: none; cursor: pointer; }
.cp-faq summary::-webkit-details-marker { display: none; }
.cp-faq details[open] .cp-faq-plus { transform: rotate(45deg); }
.cp-faq-plus { transition: transform .3s ease !important; }

/* ─── Accessibilité (audit déc. 2026) ───────────────────────────────────── */
/* Repère de focus : bleu clair sur les sections sombres (inversées). */
.cp-inv :focus-visible { outline-color: var(--cp-inv-accent) !important; }
.cp-theme form :is(input, select, textarea):focus-visible {
  outline: 2px solid var(--cp-inv-accent); outline-offset: 2px; border-color: var(--cp-inv-accent) !important;
}
/* Couleur d'erreur lisible dans les deux thèmes (le formulaire est sur fond inversé). */
.cp-theme.light { --cp-error: #ff8b6b; }
.cp-theme.dark  { --cp-error: #b3261e; }
/* Bouton thème : zone tactile de 44 px sans changer la pastille. */
.cp-hit { position: relative; }
.cp-hit::before { content: ''; position: absolute; inset: -10px -2px; }
/* Taches animées du haut de page : figées sur téléphone (économie de batterie). */
@media (hover: none) { .cp-blob { animation: none !important; } }
`;
  document.head.appendChild(s);
}

// ─── Réglages à compléter par Edgar (vide = l'élément n'est pas affiché) ─────
const E_PHONE = ''; // ex. '06 12 34 56 78' → affiche un bouton d'appel
const E_BOOKING_URL = ''; // ex. 'https://cal.com/…' → affiche « Réserver un créneau »
const E_PHOTO = ''; // ex. 'img/edgar.jpg' → remplace la carte monogramme

// Typo « display » (titres) — sans-serif nette, esprit fintech.
const E_DISPLAY = "'Geist', -apple-system, 'SF Pro Display', system-ui, sans-serif";
// Titres de section : Spectral (identité « Studio »), le reste en Geist.
const E_SERIF = "'Spectral', Georgia, serif";
const E_WRAP = {
  maxWidth: 1180,
  margin: '0 auto'
};
const E_SHADOW = '0 1px 2px rgba(16,24,40,.04), 0 16px 36px -20px rgba(16,24,40,.22)';
const E_TEL_HREF = E_PHONE ? 'tel:+33' + E_PHONE.replace(/\D/g, '').replace(/^0/, '') : '';

// Défilement doux vers une section ; peut présélectionner le format du formulaire.
const cpGoTo = (id, format) => e => {
  if (format) {
    const sel = document.querySelector('select[name="format"]');
    if (sel) sel.value = format;
  }
  const tg = document.querySelector(id);
  if (tg) {
    e.preventDefault();
    tg.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
};

// Halo qui suit la souris sur les cartes (.cp-spot).
const cpSpot = e => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

// Mots du bandeau qui glisse au défilement (uniquement des éléments de l'offre).

const cpCalm = () => window.matchMedia && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(hover: none)').matches);
// Carte qui s'incline en 3D vers la souris (en plus du halo).
const cpTilt = e => {
  cpSpot(e);
  if (cpCalm()) return;
  const el = e.currentTarget,
    r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5,
    y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(1000px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-6px)`;
};
const cpTiltOff = e => {
  e.currentTarget.style.transform = '';
};
function Eyebrow({
  children,
  inv
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: '.02em',
      color: inv ? 'var(--cp-inv-accent)' : E_TERRA,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 2,
      borderRadius: 2,
      background: 'currentColor'
    }
  }), children);
}
function Check({
  color
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    "aria-hidden": "true",
    style: {
      flexShrink: 0,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "9",
    r: "9",
    fill: color || E_TERRA,
    opacity: ".16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5.2 9.3l2.5 2.5 5-5.4",
    stroke: color || E_TERRA,
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}

// ─── Custom cursor — terracotta dot + ring, label on hot elements ───────────
function CustomCursor({
  wrapRef
}) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const raf = useRef(0);
  const state = useRef({
    x: -200,
    y: -200,
    tx: 0,
    ty: 0
  });
  const [labelText, setLabelText] = useState('');
  useEffect(() => {
    const tick = () => {
      const s = state.current;
      s.x += (s.tx - s.x) * 0.22;
      s.y += (s.ty - s.y) * 0.22;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${s.tx}px, ${s.ty}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      raf.current = requestAnimationFrame(tick);
    };
    const onMove = e => {
      const r = wrapRef.current?.getBoundingClientRect();
      if (!r) return;
      const sx = r.width / wrapRef.current.offsetWidth || 1;
      const sy = r.height / wrapRef.current.offsetHeight || 1;
      state.current.tx = (e.clientX - r.left) / sx;
      state.current.ty = (e.clientY - r.top) / sy;
    };
    document.addEventListener('mousemove', onMove);
    raf.current = requestAnimationFrame(tick);
    const onOver = e => {
      const hot = e.target.closest('[data-cp-hot]');
      if (hot) {
        setLabelText(hot.getAttribute('data-cp-label') || '');
        if (ringRef.current) {
          ringRef.current.style.width = '64px';
          ringRef.current.style.height = '64px';
          ringRef.current.style.opacity = '1';
        }
      }
    };
    const onOut = e => {
      const hot = e.target.closest('[data-cp-hot]');
      if (hot && !e.relatedTarget?.closest?.('[data-cp-hot]')) {
        setLabelText('');
        if (ringRef.current) {
          ringRef.current.style.width = '28px';
          ringRef.current.style.height = '28px';
          ringRef.current.style.opacity = '.5';
        }
      }
    };
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(raf.current);
    };
  }, [wrapRef]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    ref: ringRef,
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      width: 28,
      height: 28,
      borderRadius: 99,
      border: `1.5px solid ${E_TERRA}`,
      marginLeft: -14,
      marginTop: -14,
      pointerEvents: 'none',
      zIndex: 9998,
      opacity: .5,
      transition: 'width .3s cubic-bezier(.2,.7,.3,1), height .3s cubic-bezier(.2,.7,.3,1), opacity .25s',
      mixBlendMode: 'difference'
    }
  }), /*#__PURE__*/React.createElement("div", {
    ref: dotRef,
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      width: 8,
      height: 8,
      borderRadius: 99,
      background: E_TERRA,
      marginLeft: -4,
      marginTop: -4,
      pointerEvents: 'none',
      zIndex: 9999
    }
  }, labelText && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 18,
      top: -6,
      padding: '4px 10px',
      borderRadius: 99,
      background: E_TERRA,
      color: '#fff',
      fontFamily: 'Geist Mono, monospace',
      fontSize: 10,
      letterSpacing: '.1em',
      whiteSpace: 'nowrap',
      animation: 'cp-pop .25s cubic-bezier(.2,.7,.3,1)'
    }
  }, labelText)));
}

// ─── Logo (wordmark + paper-fold glyph) ─────────────────────────────────────
function Logo({
  onClick,
  color = E_INK,
  terra = E_TERRA
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    "aria-label": "Corvee Paper \u2014 accueil",
    "data-cp-hot": true,
    "data-cp-label": "\u21BB click me",
    style: {
      background: 'none',
      border: 0,
      padding: 0,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      color,
      font: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "34",
    height: "34",
    viewBox: "0 0 36 36",
    fill: "none",
    style: {
      flexShrink: 0
    },
    "aria-hidden": "true",
    focusable: "false"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "2.4",
    y: "2.4",
    width: "31.2",
    height: "31.2",
    rx: "10.5",
    fill: "none",
    stroke: color,
    strokeWidth: "1.7"
  }), /*#__PURE__*/React.createElement("text", {
    x: "14",
    y: "25",
    textAnchor: "middle",
    fontFamily: "Spectral, serif",
    fontSize: "23.5",
    fill: color,
    fontStyle: "italic"
  }, "c"), /*#__PURE__*/React.createElement("circle", {
    cx: "24.6",
    cy: "22.8",
    r: "3.1",
    fill: terra
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'Spectral, serif',
      fontSize: 26,
      letterSpacing: '-.01em'
    }
  }, "Corvee Paper", /*#__PURE__*/React.createElement("span", {
    style: {
      fontStyle: 'italic',
      color: terra
    }
  }, ".")));
}

// ─── Easter egg confetti overlay ─────────────────────────────────────────────
function EasterEgg({
  open,
  onClose
}) {
  if (!open) return null;
  const bits = Array.from({
    length: 24
  }, (_, i) => i);
  const colors = ['#365b86', '#F4D5C4', '#EDE7D6', '#9B9690'];
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 10001,
      background: 'rgba(15,11,5,.78)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, bits.map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      position: 'absolute',
      left: `${i * 137 % 100}%`,
      top: -30,
      width: 10,
      height: 14,
      background: colors[i % colors.length],
      animation: `cp-confetti ${2 + i % 5 * 0.3}s linear ${i % 10 * 0.08}s infinite`,
      transform: `rotate(${i * 23}deg)`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      color: '#e7e8ea',
      maxWidth: 560,
      padding: 32,
      animation: 'cp-pop .4s cubic-bezier(.2,.7,.3,1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Geist Mono, monospace',
      fontSize: 11,
      letterSpacing: '.2em',
      opacity: .6,
      marginBottom: 20
    }
  }, "\u21B3 FEUILLET CACH\xC9 \xB7 7 CLICS"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'Spectral, serif',
      fontWeight: 400,
      fontSize: 72,
      lineHeight: 1,
      margin: 0,
      letterSpacing: '-.015em'
    }
  }, "Bien vu.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontStyle: 'italic',
      color: '#ed6a3f'
    }
  }, "Curieux"), ", c\u2019est bon signe."), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 28,
      fontFamily: 'Spectral, serif',
      fontStyle: 'italic',
      fontSize: 22,
      opacity: .85
    }
  }, "Si vous lisez ce message, vous travaillez probablement aussi soigneusement que moi. On va bien s\u2019entendre."), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 24,
      fontFamily: 'Geist Mono, monospace',
      fontSize: 11,
      letterSpacing: '.1em',
      opacity: .5
    }
  }, "\u21B3 Cliquez n\u2019importe o\xF9 pour fermer")));
}

// ────────────────────────────────────────────────────────────────────────────
// TEXTES — tout le contenu de la page d'accueil est ici.
// ────────────────────────────────────────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════════════
// AVIS CLIENTS — le plus récent en premier. Liste vide : la section n'apparaît pas.
// Uniquement de vrais avis, reçus par avis.html avec l'accord de publication.
// { texte: '…', nom: '…', activite: 'Ostéopathe, Clamart', livre: 'décembre 2026', publie: 'janvier 2027' }
// ════════════════════════════════════════════════════════════════════════════
const E_AVIS = [];
const E_COPY = {
  nav: [{
    label: 'Exemples',
    href: '#travaux'
  }, {
    label: 'Qui je suis',
    href: '#apropos'
  }, {
    label: 'Services',
    href: '#services'
  }, {
    label: 'Méthode',
    href: '#methode'
  }, {
    label: 'Suivi',
    href: '#maintenance'
  }, {
    label: 'FAQ',
    href: '#faq'
  }],
  avail: 'Nouveaux projets ouverts',
  hero: {
    pill: 'Nouveaux projets ouverts · Clamart (92)',
    h1a: ['Votre', 'site', 'professionnel,', 'sur', 'mesure,'],
    h1b: ['à\u00a0prix\u00a0fixé', 'd’avance.'],
    sub: 'Je crée des sites clairs, rapides et bien lisibles sur téléphone pour les praticiens, artisans et restaurateurs indépendants. Je m’occupe aussi de votre référencement sur Google. Le prix est annoncé avant de commencer : à partir de 890 € pour un site.',
    cta: 'Parler de votre projet',
    cta2: 'Voir des exemples',
    reassure: ['30 minutes d’échange offertes', 'Devis gratuit', 'Réponse sous 24 h ouvrées'],
    clear: {
      title: 'Tout est clair avant de commencer.',
      tiles: [['Parfait sur téléphone', 'Vos clients vous cherchent depuis leur téléphone. Le site est pensé pour eux en premier.'], ['Un seul interlocuteur', 'Du premier échange à la mise en ligne, vous savez à qui vous parlez.'], ['Réponse sous 24 h ouvrées', 'Je réponds à chaque demande sous 24 heures ouvrées.']]
    }
  },
  about: {
    eyebrow: 'Qui je suis',
    titleA: 'Un seul interlocuteur,',
    titleB: 'du premier échange à la mise en ligne.',
    p1: 'Je m’appelle Edgar Jacquemart. Corvee Paper, c’est moi : je m’occupe de tout, du design à la mise en ligne. Vous savez toujours à qui vous parlez.',
    p2: 'Beaucoup d’indépendants font un travail impeccable, puis renvoient leurs clients vers un site lent, illisible sur téléphone ou introuvable. Mon travail : un site clair et rapide, qui rassure et donne envie de vous appeler.',
    points: [['Basé à Clamart', 'Je me déplace dans les Hauts-de-Seine et à Paris. Ailleurs, on se parle par téléphone ou en visio.'], ['Pas de mauvaise surprise', 'Le prix est fixé avant de commencer, et le délai est annoncé dès le devis.'], ['Le site est à vous', 'Le nom de domaine est à votre nom. Une fois le site livré et réglé, il vous appartient.']],
    cardName: 'Edgar Jacquemart',
    cardRole: 'Créateur de sites web',
    cardPlace: 'Clamart · Hauts-de-Seine'
  },
  services: {
    eyebrow: 'Services',
    title: 'Ce que je fais, et à quel prix.',
    cards: [{
      t: 'Refonte',
      s: 'Vous avez déjà un site',
      d: 'Il a vieilli, s’affiche mal sur téléphone ou ne vous amène personne. Je le reprends entièrement.',
      from: 'dès 890 €',
      format: 'Refonte · dès 890 €',
      cta: 'Demander un devis',
      feats: ['Textes, design et technique repris', 'Parfait sur téléphone', 'Le site reste à vous']
    }, {
      t: 'Création',
      s: 'Vous partez de zéro',
      d: 'Vous vous lancez ou vous n’avez jamais eu de site. Je m’occupe de tout.',
      from: 'dès 890 €',
      format: 'Création · dès 890 €',
      cta: 'Demander un devis',
      featured: true,
      badge: 'Clé en main',
      feats: ['Du nom de domaine à la mise en ligne', 'Maquette validée avant la construction', 'Parfait sur téléphone']
    }, {
      t: 'Référencement',
      s: 'On ne vous trouve pas sur Google',
      d: 'Je complète votre fiche Google, je corrige vos coordonnées dans les annuaires et je mets en place une façon simple de demander des avis à vos clients.',
      from: 'dès 290 €',
      format: 'Référencement · dès 290 €',
      cta: 'Demander un devis',
      feats: ['Fiche Google complétée', 'Coordonnées corrigées dans les annuaires', 'Aucune promesse de première place : personne ne peut la garantir']
    }, {
      t: 'Application',
      s: 'Un outil sur mesure',
      d: 'Prise de rendez-vous, espace client, outil interne : un outil pensé pour votre façon de travailler.',
      from: 'sur devis',
      format: 'Application · sur devis',
      cta: 'En parler',
      feats: ['On en parle d’abord, sans engagement', 'Prix annoncé avant de commencer', 'Un seul interlocuteur']
    }],
    payLine: 'Acompte de 40 % · Paiement en 3 fois sans frais possible',
    includedTitle: 'Compris dans chaque site, dès 890 €',
    included: ['Un design sur mesure, pas un modèle', 'Une version ordinateur et une version téléphone', 'Un formulaire de contact et un bouton d’appel', 'Un nom de domaine à votre nom', 'La mise en ligne', 'Une base propre pour être trouvé sur Google', '30 minutes de prise en main', 'Un aller-retour de corrections à chaque étape'],
    footnote: 'Acompte de 40 % à la signature, solde à la livraison. Paiement en 3 fois sans frais possible.'
  },
  process: {
    eyebrow: 'Méthode',
    title: 'Quatre étapes, du premier échange à la mise en ligne.',
    delay: 'Délai indicatif : 14 jours ouvrés, une fois vos textes, photos et accès reçus.',
    steps: [{
      n: '1',
      t: 'On en parle',
      d: '30 minutes, par téléphone, en visio ou autour d’un café à Clamart. Vous repartez avec un devis et un délai indicatif.'
    }, {
      n: '2',
      t: 'La maquette',
      d: 'Je vous montre à quoi ressemblera votre site avant de le construire. Vous validez, j’ajuste.'
    }, {
      n: '3',
      t: 'La construction',
      d: 'Je construis le site : rapide, sécurisé, facile à lire sur téléphone.'
    }, {
      n: '4',
      t: 'La mise en ligne',
      d: 'Je mets le site en ligne à votre nom et je vous montre comment il marche. Je reste joignable ensuite.'
    }]
  },
  travaux: {
    eyebrow: 'Exemples',
    title: 'Six exemples à parcourir.',
    demo: 'Concept de démonstration',
    open: 'Voir le site',
    note: 'Ce sont des concepts de démonstration, pas des commandes de clients : de vrais sites, navigables, pour voir concrètement ce que je peux faire pour vous.',
    all: 'Voir toute la galerie'
  },
  maintenance: {
    eyebrow: 'Suivi',
    title: 'Le site est en ligne. Et ensuite ?',
    sub: 'Trois forfaits pour rester tranquille. Sans engagement, résiliables à tout moment avec 30 jours de préavis.',
    without: 'Sans forfait, le nom de domaine et l’hébergement sont à votre nom : vous les réglez directement et je vous remets les accès.',
    tiers: [{
      tag: 'Sérénité',
      badge: 'L’essentiel',
      t: 'Le site reste en ligne et protégé.',
      d: 'Hébergement, sauvegardes, surveillance du site et 30 minutes de modifications par mois.',
      price: '19'
    }, {
      tag: 'Évolution',
      badge: 'Celui que je conseille',
      t: 'Pour faire vivre le site.',
      d: 'Tout Sérénité, plus 2 heures de modifications par mois et l’ajout de nouvelles sections à la demande.',
      price: '49',
      featured: true
    }, {
      tag: 'Croissance',
      badge: 'Suivi Google',
      t: 'Pour suivre votre présence sur Google.',
      d: 'Tout Évolution, plus une page ou un article par mois sur une question que vos clients se posent, et un point mensuel sur vos positions Google.',
      price: '99'
    }],
    cta: 'En parler'
  },
  avis: {
    eyebrow: 'Avis',
    title: 'Ce que mes clients en disent.',
    note: 'Des avis de clients dont j’ai réalisé le projet, favorables ou non.',
    rules: 'Comment ils sont publiés',
    leave: 'Laisser un avis'
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Les questions qu’on me pose.',
    items: [['C’est fait pour qui, exactement ?', 'Pour les indépendants dont le métier mérite mieux qu’une fiche Google : praticiens du bien-être (ostéos, sophrologues, coachs…), artisans, restaurateurs, professions libérales.'], ['En quoi c’est différent d’un Wix ou d’un Squarespace ?', 'Avec ces outils, vous construisez le site vous-même, en général avec un abonnement. Ici, je le fais pour vous, sur mesure, et il vous appartient.'], ['Je n’ai ni logo ni photos. C’est bloquant ?', 'Non. Je compose avec ce que vous avez et je vous oriente vers des solutions simples pour le reste (séance photo locale, logo simple). Je ne vous laisse pas seul.'], ['Pourrai-je modifier le site moi-même ?', 'Selon le projet, je peux prévoir un espace simple pour modifier vous-même textes, photos, horaires et tarifs. Sinon, je fais les modifications pour vous avec un forfait de suivi.'], ['Qui gère l’hébergement et le nom de domaine ?', 'Le nom de domaine est toujours à votre nom. Avec un forfait de suivi, je m’occupe de l’hébergement et vous n’avez rien de technique à gérer. Sans forfait, l’hébergement est aussi à votre nom : vous le réglez directement et je vous remets les accès.'], ['Le référencement Google est-il garanti ?', 'Personne ne peut le garantir honnêtement. Je livre une base saine : pages rapides, structure propre, textes bien organisés. Le reste se construit dans la durée.'], ['Et si je ne suis pas satisfait ?', 'Un aller-retour de corrections est compris à chaque étape (maquette, construction). Au-delà, j’ajuste sans facturer si la cause vient de moi. Mon objectif : que vous soyez fier de votre site.']]
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Parlons de votre projet.',
    titleAccent: '30 minutes, sans engagement.',
    sub: 'Je réponds à toutes les demandes sous 24 heures ouvrées. Si je ne suis pas le bon choix pour vous, je vous le dis franchement.',
    fields: {
      name: 'Prénom et nom',
      email: 'Email',
      activite: 'Votre activité',
      activitePlaceholder: 'ostéopathe, ébéniste, restaurateur…',
      format: 'Type de projet',
      message: 'Quelques mots sur le projet',
      optional: '(facultatif)'
    },
    formats: ['Je ne sais pas encore', 'Refonte · dès 890 €', 'Création · dès 890 €', 'Référencement · dès 290 €', 'Application · sur devis', 'Forfait de suivi'],
    rgpd: 'En envoyant ce formulaire vous acceptez que vos données soient utilisées uniquement pour répondre à votre demande. Aucun envoi commercial.',
    send: 'Envoyer ma demande',
    zone: 'Clamart · Hauts-de-Seine · Paris — et à distance partout en France',
    delay: 'Réponse sous 24 h ouvrées',
    call: 'Appeler',
    book: 'Réserver un créneau'
  },
  footer: {
    blurb: 'Sites web sur mesure et référencement Google pour praticiens, artisans et restaurateurs indépendants. Basé à Clamart (92), j’interviens en Île-de-France et à distance partout en France.',
    navCol: 'Navigation',
    legalCol: 'Légal',
    legalLinks: [['Mentions légales', 'mentions-legales.html'], ['Politique de confidentialité', 'confidentialite.html'], ['Conditions générales de vente', 'cgv.html']],
    note1: '© 2026 Corvee Paper · SIRET 105 561 716 00017',
    note2: 'Fait à Clamart · Aucun cookie'
  }
};

// ════════════════════════════════════════════════════════════════════════════
// FORMULAIRE DE CONTACT — envoi vers Formspree sans quitter la page.
// ════════════════════════════════════════════════════════════════════════════
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqejbpry';
const E_FIELD = {
  background: E_INV_CARD,
  border: `1px solid ${E_INV_LINE}`,
  borderRadius: 12,
  padding: '14px 16px',
  color: E_INV_INK,
  fontSize: 16,
  fontFamily: 'inherit',
  width: '100%',
  boxSizing: 'border-box'
};
const E_LABEL = {
  fontSize: 13,
  fontWeight: 500,
  color: E_INV_INK_SOFT
};
function ContactForm({
  t
}) {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const onSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      const data = new FormData(e.target);
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      if (res.ok) {
        setStatus('success');
        e.target.reset();
      } else {
        setStatus('error');
      }
    } catch (_err) {
      setStatus('error');
    }
  };
  if (status === 'success') {
    return /*#__PURE__*/React.createElement("div", {
      role: "status",
      tabIndex: -1,
      ref: el => el && el.focus({
        preventScroll: true
      }),
      style: {
        padding: 48,
        background: E_INV_CARD,
        border: `1px solid ${E_INV_LINE}`,
        borderRadius: 24,
        display: 'grid',
        gap: 16,
        alignContent: 'center',
        textAlign: 'center',
        minHeight: 380,
        animation: 'cp-success-in .5s cubic-bezier(.2,.7,.3,1) both'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: 'var(--cp-inv-accent)'
      }
    }, "Demande re\xE7ue"), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: 0,
        fontFamily: E_SERIF,
        fontWeight: 500,
        fontSize: 34,
        lineHeight: 1.1,
        color: E_INV_INK,
        letterSpacing: '-.015em'
      }
    }, "Merci. Je reviens vers vous sous 24 h ouvr\xE9es."), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: 15,
        lineHeight: 1.6,
        color: E_INV_INK_SOFT
      }
    }, "Si vous ne voyez pas ma r\xE9ponse, jetez un \u0153il aux ind\xE9sirables : j\u2019\xE9cris depuis contact@corveepaper.fr."));
  }
  return /*#__PURE__*/React.createElement("form", {
    "data-cp-anim": true,
    className: "cp-reveal",
    onSubmit: onSubmit,
    action: FORMSPREE_ENDPOINT,
    method: "POST",
    style: {
      padding: 32,
      background: E_INV_CARD,
      border: `1px solid ${E_INV_LINE}`,
      borderRadius: 24,
      display: 'grid',
      gap: 18,
      alignContent: 'start',
      '--cp-d': '150ms'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    name: "_gotcha",
    tabIndex: -1,
    autoComplete: "off",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: '-9999px',
      width: 1,
      height: 1,
      opacity: 0
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "hidden",
    name: "_subject",
    value: "[Corvee Paper] Nouveau lead"
  }), [{
    id: 'name',
    label: t.contact.fields.name,
    type: 'text',
    required: true,
    ac: 'name'
  }, {
    id: 'email',
    label: t.contact.fields.email,
    type: 'email',
    required: true,
    ac: 'email'
  }, {
    id: 'activite',
    label: t.contact.fields.activite,
    type: 'text',
    placeholder: t.contact.fields.activitePlaceholder
  }].map(f => /*#__PURE__*/React.createElement("label", {
    key: f.id,
    style: {
      display: 'grid',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: E_LABEL
  }, f.label, !f.required && ` ${t.contact.fields.optional}`), /*#__PURE__*/React.createElement("input", {
    type: f.type,
    name: f.id,
    placeholder: f.placeholder,
    required: f.required,
    autoComplete: f.ac,
    style: E_FIELD
  }))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'grid',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: E_LABEL
  }, t.contact.fields.format), /*#__PURE__*/React.createElement("select", {
    name: "format",
    style: {
      ...E_FIELD,
      appearance: 'none',
      WebkitAppearance: 'none',
      cursor: 'pointer',
      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%238a94a3' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 16px center',
      paddingRight: 40
    }
  }, t.contact.formats.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    style: {
      color: '#192230'
    }
  }, o)))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'grid',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: E_LABEL
  }, t.contact.fields.message, " ", t.contact.fields.optional), /*#__PURE__*/React.createElement("textarea", {
    name: "message",
    rows: 4,
    style: {
      ...E_FIELD,
      resize: 'vertical'
    }
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 12,
      lineHeight: 1.55,
      color: E_INV_INK_SOFT
    }
  }, t.contact.rgpd), status === 'error' && /*#__PURE__*/React.createElement("p", {
    role: "alert",
    style: {
      margin: 0,
      fontSize: 13,
      color: 'var(--cp-error, #ff8b6b)'
    }
  }, "Erreur d\u2019envoi. R\xE9essayez ou \xE9crivez directement \xE0 ", /*#__PURE__*/React.createElement("strong", null, "contact@corveepaper.fr"), "."), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: status === 'sending',
    style: {
      padding: '17px 24px',
      borderRadius: 99,
      background: 'var(--cp-inv-accent)',
      color: 'var(--cp-inv-bg)',
      border: 0,
      cursor: status === 'sending' ? 'wait' : 'pointer',
      opacity: status === 'sending' ? 0.6 : 1,
      fontFamily: 'inherit',
      fontSize: 15,
      fontWeight: 600,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      width: '100%'
    }
  }, status === 'sending' ? 'Envoi…' : t.contact.send, /*#__PURE__*/React.createElement("span", {
    className: "cp-arrow"
  }, "\u2192")));
}

// Chiffre qui compte jusqu'à sa valeur quand il apparaît à l'écran.
function CountUp({
  to,
  prefix = '',
  suffix = ''
}) {
  const ref = useRef(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce || !('IntersectionObserver' in window) || to < 5) return;
    let raf = 0,
      safety = 0,
      started = false;
    setV(0);
    const io = new IntersectionObserver(entries => {
      if (started || !entries.some(e => e.isIntersecting)) return;
      started = true;
      io.disconnect();
      const t0 = performance.now(),
        dur = 1300;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      // Filet de sécurité : la valeur finale s'affiche quoi qu'il arrive.
      safety = setTimeout(() => setV(to), dur + 600);
    }, {
      threshold: 0.2
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, [to]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      fontVariantNumeric: 'tabular-nums'
    }
  }, prefix, v, suffix);
}

// Fond du haut de page : deux halos + une grille de points, en parallaxe.
function HeroBG({
  dark
}) {
  const a = dark ? 'rgba(107,155,208,.30)' : 'rgba(54,91,134,.26)';
  const b = dark ? 'rgba(154,130,112,.20)' : 'rgba(154,130,112,.22)';
  const dot = dark ? 'rgba(231,232,234,.10)' : 'rgba(25,34,48,.10)';
  return /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      pointerEvents: 'none',
      zIndex: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `radial-gradient(${dot} 1px, transparent 1px)`,
      backgroundSize: '26px 26px',
      WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 20%, transparent 75%)',
      maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 20%, transparent 75%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    "data-cp-parallax": "0.22",
    style: {
      position: 'absolute',
      left: '-12%',
      top: '-24%',
      width: 700,
      height: 700
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-blob",
    style: {
      width: '100%',
      height: '100%',
      background: `radial-gradient(circle, ${a} 0%, transparent 62%)`,
      filter: 'blur(40px)',
      animation: 'cp-blob1 18s ease-in-out infinite'
    }
  })), /*#__PURE__*/React.createElement("div", {
    "data-cp-parallax": "-0.16",
    style: {
      position: 'absolute',
      right: '-8%',
      top: '18%',
      width: 620,
      height: 620
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-blob",
    style: {
      width: '100%',
      height: '100%',
      background: `radial-gradient(circle, ${b} 0%, transparent 64%)`,
      filter: 'blur(50px)',
      animation: 'cp-blob2 22s ease-in-out infinite'
    }
  })));
}

// ════════════════════════════════════════════════════════════════════════════
// MAIN
// Lightweight viewport check. Mobile gets a light SVG preview in the Travaux
// section instead of 3 heavy live iframes (saves data + stays readable).
function useIsMobile(bp = 768) {
  const mqStr = `(max-width:${bp}px)`;
  const [m, setM] = useState(typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(mqStr).matches : false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(mqStr);
    const on = () => setM(mq.matches);
    on();
    if (mq.addEventListener) mq.addEventListener('change', on);else mq.addListener(on);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', on);else mq.removeListener(on);
    };
  }, [mqStr]);
  return m;
}

// ─── Mur des exemples ────────────────────────────────────────────────────────
// Une rue de six façades en perspective. La scène reste fixe à l'écran pendant
// que la page défile, et la rue avance d'une façade par « pas » (--pas, en CSS).
const MUR = ['lacombe', 'brasa', 'lune', 'comptoir', 'marchand', 'petrin'].map(id => CP_PROJECTS.find(p => p.id === id)).filter(Boolean);
const MUR_HAUTEURS = [100, 91, 97, 88, 100, 93]; // % : des façades inégales, comme dans une rue

const MUR_LARGE = '(min-width: 768px) and (min-aspect-ratio: 1001/1000)'; // ailleurs : captures téléphone

function Facade({
  p,
  h,
  eager,
  onFocus
}) {
  const src = (f, w) => `img/concept-${p.id}-${f}-${w}.webp ${w}w`;
  return /*#__PURE__*/React.createElement("a", {
    className: "cp-mur-facade",
    href: p.href,
    onFocus: onFocus,
    style: {
      '--h': h,
      background: p.bg
    },
    "aria-label": `${p.name}, ${typeof p.metier === 'string' ? p.metier : 'Psychologue, Paris 11e'} : voir le site de démonstration`
  }, /*#__PURE__*/React.createElement("picture", null, /*#__PURE__*/React.createElement("source", {
    media: MUR_LARGE,
    sizes: "65vw",
    srcSet: `${src('ordinateur', 1280)}, ${src('ordinateur', 1920)}`
  }), /*#__PURE__*/React.createElement("img", {
    src: `img/concept-${p.id}-telephone-400.webp`,
    sizes: "72vw",
    srcSet: `${src('telephone', 400)}, ${src('telephone', 780)}`,
    alt: "",
    draggable: "false",
    decoding: "async",
    loading: eager ? 'eager' : 'lazy'
  })));
}
function MurExemples({
  t
}) {
  const piste = useRef(null),
    scene = useRef(null),
    bande = useRef(null),
    trait = useRef(null);
  const [actif, setActif] = useState(0);
  const [proche, setProche] = useState(false); // charge les images un peu avant l'arrivée
  const [calme] = useState(() => !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const n = MUR.length - 1;
  useEffect(() => {
    if (calme) return;
    let raf = 0;
    const dessine = () => {
      raf = 0;
      const el = piste.current;
      if (!el || !bande.current) return;
      const r = el.getBoundingClientRect(),
        vh = window.innerHeight;
      if (r.top < vh * 2) setProche(true);
      if (r.top > vh || r.bottom < 0) return;
      const haut = parseFloat(getComputedStyle(scene.current).top) || 0;
      const course = el.offsetHeight - scene.current.offsetHeight;
      const av = Math.min(1, Math.max(0, (haut - r.top) / course)) * n;
      const k = Math.min(n - 1, Math.floor(av)),
        f = av - k;
      const pos = k + f * f * (3 - 2 * f); // courte pause sur chaque façade
      const fac = bande.current.children,
        large = bande.current.offsetWidth;
      const bord = i => large - fac[i].offsetLeft - fac[i].offsetWidth;
      const x = bord(k) + (bord(k + 1) - bord(k)) * (pos - k);
      const tel = !window.matchMedia(MUR_LARGE).matches;
      // La rue avance ; en même temps le point de vue glisse vers le centre,
      // pour que la dernière façade ne laisse pas un grand vide à gauche.
      const recul = pos / n * window.innerWidth * (tel ? 0.2 : 0.26);
      bande.current.style.transform = `translateX(${-recul}px) rotateY(${tel ? -26 : -30}deg) translateX(${x}px)`;
      for (let i = 0; i < fac.length; i++) fac[i].style.opacity = i < pos - 1.25 ? 0 : 1; // hors écran, mais toujours atteignable au clavier
      trait.current.style.transform = `scaleX(${(pos + 1) / (n + 1)})`;
      setActif(Math.round(pos));
    };
    const demande = () => {
      if (!raf) raf = requestAnimationFrame(dessine);
    };
    dessine();
    window.addEventListener('scroll', demande, {
      passive: true
    });
    window.addEventListener('resize', demande);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', demande);
      window.removeEventListener('resize', demande);
    };
  }, [calme]);

  // Au clavier : la page se place sur la façade qui reçoit le focus.
  const auFocus = i => e => {
    if (!e.currentTarget.matches(':focus-visible')) return;
    const el = piste.current,
      course = el.offsetHeight - scene.current.offsetHeight;
    const haut = parseFloat(getComputedStyle(scene.current).top) || 0;
    scene.current.scrollLeft = 0;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - haut + course * i / n,
      behavior: 'instant'
    });
  };
  if (calme) {
    return /*#__PURE__*/React.createElement("ul", {
      className: "cp-mur-plat"
    }, MUR.map(p => /*#__PURE__*/React.createElement("li", {
      key: p.id
    }, /*#__PURE__*/React.createElement(Facade, {
      p: p,
      h: 100
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12,
        fontFamily: E_SERIF,
        fontWeight: 500,
        fontSize: 22
      }
    }, p.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: E_INK_SOFT
      }
    }, p.metier, " \xB7 ", t.demo))));
  }
  const p = MUR[actif];
  return /*#__PURE__*/React.createElement("div", {
    className: "cp-mur",
    ref: piste,
    style: {
      '--n': n
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-mur-scene",
    ref: scene
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-mur-rue"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-mur-bande",
    ref: bande
  }, MUR.map((q, i) => /*#__PURE__*/React.createElement(Facade, {
    key: q.id,
    p: q,
    h: MUR_HAUTEURS[i],
    eager: proche,
    onFocus: auFocus(i)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "cp-mur-pied",
    style: {
      background: E_BG_2
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-mur-trait",
    ref: trait
  }), /*#__PURE__*/React.createElement("div", {
    className: "cp-mur-legende",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      color: E_INK_SOFT,
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap'
    }
  }, actif + 1, " / ", n + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-mur-nom",
    style: {
      fontFamily: E_SERIF
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 3,
      fontSize: 14.5,
      lineHeight: 1.4,
      color: E_INK_SOFT
    }
  }, p.metier, " \xB7 ", t.demo)), /*#__PURE__*/React.createElement("a", {
    href: p.href,
    tabIndex: -1,
    style: {
      color: E_TERRA,
      fontSize: 15.5,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      padding: '12px 0',
      textUnderlineOffset: 5
    }
  }, t.open)))));
}

// ════════════════════════════════════════════════════════════════════════════
function DirectionEditorial() {
  const theme = 'light';
  const isMobile = useIsMobile();
  const [logoClicks, setLogoClicks] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [eggOpen, setEggOpen] = useState(false);
  const wrapRef = useRef(null);
  const menuBtnRef = useRef(null);
  const t = E_COPY;

  // Échap ferme le menu mobile et rend le focus au bouton.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = e => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        if (menuBtnRef.current) menuBtnRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);
  useEffect(() => {
    ensureEditorialCSS();
    if (!window.__cpGreeted) {
      window.__cpGreeted = true;
      console.log('%c\n  Corvee Paper  \n%c  Studio indépendant · Clamart\n  contact@corveepaper.fr\n  ↳ 7 clics sur le logo pour une surprise\n', 'background:#365b86;color:#e7e8ea;font:600 16px/2 "Spectral",serif;padding:6px 10px', 'color:#9B9690;font:12px/1.6 monospace');
    }
  }, []);

  // ─── Animations au défilement ──────────────────────────────────────────
  // Un seul écouteur de défilement fait trois choses :
  //  1. révèle les éléments [data-cp-anim] dès qu'ils entrent dans l'écran
  //     (simple mesure de position : fiable partout, contrairement à
  //     l'ancien IntersectionObserver qui ratait les titres) ;
  //  2. parallaxe : décale les éléments [data-cp-parallax] selon leur vitesse ;
  //  3. méthode : fait avancer la ligne et allume les étapes.
  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    // Le haut de page s'anime tout de suite.
    root.querySelectorAll('[data-cp-anim-hero]').forEach(el => el.classList.add('cp-in'));
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      root.querySelectorAll('[data-cp-anim]:not(.cp-in)').forEach(el => {
        if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add('cp-in');
      });
      if (!reduce) {
        root.querySelectorAll('[data-cp-parallax]').forEach(el => {
          const host = el.parentElement.getBoundingClientRect();
          if (host.bottom < -200 || host.top > vh + 200) return;
          const speed = parseFloat(el.getAttribute('data-cp-parallax')) || 0;
          const delta = host.top + host.height / 2 - vh / 2;
          el.style.transform = `translate3d(0, ${(delta * speed).toFixed(1)}px, 0)`;
        });
      }
      if (!reduce) {
        // Panneau qui se redresse en 3D à mesure qu'il monte dans l'écran.
        root.querySelectorAll('[data-cp-tilt]').forEach(el => {
          const host = el.parentElement.getBoundingClientRect();
          if (host.bottom < -200 || host.top > vh + 200) return;
          const max = parseFloat(el.getAttribute('data-cp-tilt')) || 16;
          const e = 1 - Math.max(0, Math.min(1, (vh - host.top) / (vh * 0.72)));
          el.style.transform = `perspective(1600px) rotateX(${(e * max).toFixed(2)}deg) scale(${(1 - e * 0.08).toFixed(4)})`;
        });
        // Bandeau de mots qui glisse à l'horizontale avec le défilement.
        root.querySelectorAll('[data-cp-scrollx]').forEach(el => {
          const host = el.parentElement.getBoundingClientRect();
          if (host.bottom < -200 || host.top > vh + 200) return;
          const speed = parseFloat(el.getAttribute('data-cp-scrollx')) || 0;
          const delta = host.top + host.height / 2 - vh / 2;
          el.style.transform = `translate3d(${(delta * speed).toFixed(1)}px, 0, 0)`;
        });
        // Section qui s'élargit jusqu'aux bords en arrivant.
        root.querySelectorAll('[data-cp-grow]').forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const e = 1 - Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.6)));
          el.style.clipPath = e > 0.001 ? `inset(0 ${(e * 5).toFixed(2)}% round ${(e * 48).toFixed(1)}px ${(e * 48).toFixed(1)}px 0 0)` : 'none';
        });
      }
      const method = root.querySelector('#cp-method-steps');
      if (method) {
        const r = method.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh * 0.78 - r.top) / (r.height + vh * 0.18)));
        const line = method.querySelector('[data-cp-line]');
        if (line) {
          line.style.transform = line.getAttribute('data-cp-line') === 'y' ? `scaleY(${p})` : `scaleX(${p})`;
        }
        const steps = method.querySelectorAll('[data-cp-step]');
        steps.forEach((s, i) => s.classList.toggle('cp-step-on', p > (i + 0.35) / steps.length));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    // Filet de sécurité : si requestAnimationFrame est ralenti (onglet en
    // arrière-plan), on refait une passe directe peu après le chargement.
    const t1 = setTimeout(update, 400);
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(t1);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isMobile]);
  const onLogo = () => {
    const next = logoClicks + 1;
    if (next >= 7) {
      setEggOpen(true);
      setLogoClicks(0);
    } else {
      setLogoClicks(next);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: wrapRef,
    className: `cp-theme ${theme} ab`,
    style: {
      width: '100%',
      height: '100%',
      background: E_BG,
      color: E_INK,
      fontFamily: 'Geist, -apple-system, system-ui, sans-serif',
      position: 'relative',
      overflowX: 'clip'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#contenu",
    className: "sr-only"
  }, "Aller au contenu"), /*#__PURE__*/React.createElement(EasterEgg, {
    open: eggOpen,
    onClose: () => setEggOpen(false)
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 5,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: isMobile ? '14px 20px' : '18px 56px',
      background: E_NAV_BG,
      backdropFilter: 'blur(14px)',
      borderBottom: `1px solid ${E_LINE}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    onClick: onLogo,
    color: E_INK,
    terra: E_TERRA
  }), !isMobile && logoClicks > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: E_TERRA
    }
  }, logoClicks, "/7")), isMobile ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    ref: menuBtnRef,
    "aria-label": menuOpen ? 'Fermer le menu' : 'Ouvrir le menu',
    "aria-expanded": menuOpen,
    onClick: () => setMenuOpen(o => !o),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 44,
      height: 44,
      borderRadius: 12,
      padding: 0,
      border: `1px solid ${E_LINE}`,
      background: E_BG,
      color: E_INK,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }, menuOpen ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "3",
    y1: "3",
    x2: "15",
    y2: "15"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "15",
    y1: "3",
    x2: "3",
    y2: "15"
  })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("line", {
    x1: "2",
    y1: "5",
    x2: "16",
    y2: "5"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "2",
    y1: "9",
    x2: "16",
    y2: "9"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "2",
    y1: "13",
    x2: "16",
    y2: "13"
  }))))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2,
      padding: 5,
      borderRadius: 99,
      background: E_CARD
    }
  }, t.nav.map(item => /*#__PURE__*/React.createElement(Magnetic, {
    key: item.label,
    strength: 0.12
  }, /*#__PURE__*/React.createElement("a", {
    href: item.href,
    "data-cp-hot": true,
    onClick: e => {
      // Smooth-scroll the host page (the design-canvas overlay
      // doesn't carry anchor scrolls itself, so we resolve and
      // scroll manually). Falls back to default if section is
      // missing.
      const target = document.querySelector(item.href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    },
    className: "cp-navlink",
    style: {
      color: E_INK,
      textDecoration: 'none',
      cursor: 'pointer',
      display: 'inline-block',
      padding: '8px 14px',
      borderRadius: 99,
      fontWeight: 500
    }
  }, item.label)))), /*#__PURE__*/React.createElement(Magnetic, {
    strength: 0.18
  }, /*#__PURE__*/React.createElement("a", {
    "data-cp-hot": true,
    "data-cp-label": "\u2192 on en parle",
    href: "#contact",
    onClick: e => {
      const target = document.querySelector('#contact');
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    },
    style: {
      padding: '10px 18px',
      background: E_INK,
      color: E_BG,
      borderRadius: 99,
      fontSize: 13,
      fontWeight: 500,
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, "Discutons", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13
    }
  }, "\u2192")))), isMobile && menuOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      background: E_BG,
      borderBottom: `1px solid ${E_LINE}`,
      boxShadow: '0 24px 40px -24px rgba(16, 22, 31, .5)',
      display: 'flex',
      flexDirection: 'column',
      padding: '4px 20px 20px'
    }
  }, t.nav.map(item => /*#__PURE__*/React.createElement("a", {
    key: item.label,
    href: item.href,
    "data-cp-hot": true,
    onClick: e => {
      const target = document.querySelector(item.href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
      setMenuOpen(false);
    },
    style: {
      color: E_INK,
      textDecoration: 'none',
      cursor: 'pointer',
      fontSize: 17,
      padding: '15px 0',
      borderBottom: `1px solid ${E_LINE}`
    }
  }, item.label)), /*#__PURE__*/React.createElement("a", {
    "data-cp-hot": true,
    href: "#contact",
    onClick: e => {
      const target = document.querySelector('#contact');
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
      setMenuOpen(false);
    },
    style: {
      marginTop: 18,
      padding: '16px 22px',
      background: E_INK,
      color: E_BG,
      borderRadius: 99,
      fontSize: 15,
      fontWeight: 500,
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, "Discutons ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13
    }
  }, "\u2192")))), /*#__PURE__*/React.createElement("main", {
    id: "contenu",
    tabIndex: -1,
    style: {
      outline: 'none'
    }
  }, /*#__PURE__*/React.createElement("section", {
    id: "top",
    style: {
      padding: isMobile ? '56px 18px' : '84px 56px 72px',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(HeroBG, {
    dark: theme === 'dark'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...E_WRAP,
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 900,
      margin: '0 auto',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-cp-anim-hero": true,
    className: "cp-reveal",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '7px 14px 7px 12px',
      borderRadius: 99,
      background: E_CARD_BG,
      border: `1px solid ${E_LINE}`,
      fontSize: 13,
      fontWeight: 500,
      color: E_INK,
      boxShadow: E_SHADOW
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 99,
      background: E_TERRA,
      animation: 'cp-pulse 1.8s ease-out infinite'
    }
  }), t.hero.pill), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: isMobile ? '22px 0 0' : '28px 0 0',
      fontFamily: E_SERIF,
      fontWeight: 400,
      fontSize: 76,
      lineHeight: 1.1,
      letterSpacing: '-.015em',
      color: E_INK,
      textWrap: 'balance'
    }
  }, t.hero.h1a.map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: 'a' + i
  }, /*#__PURE__*/React.createElement("span", {
    className: "cp-word"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      '--cp-d': `${80 + i * 70}ms`
    }
  }, w)), ' ')), /*#__PURE__*/React.createElement("span", {
    style: {
      color: E_TERRA,
      fontStyle: 'italic'
    }
  }, t.hero.h1b.map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: 'b' + i
  }, /*#__PURE__*/React.createElement("span", {
    className: "cp-word"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      '--cp-d': `${80 + (i + t.hero.h1a.length) * 70}ms`
    }
  }, w)), ' ')))), /*#__PURE__*/React.createElement("p", {
    "data-cp-anim-hero": true,
    className: "cp-reveal",
    style: {
      margin: '24px 0 0',
      fontSize: isMobile ? 17 : 19,
      lineHeight: 1.55,
      color: E_INK_SOFT,
      maxWidth: 620,
      '--cp-d': '500ms'
    }
  }, t.hero.sub), /*#__PURE__*/React.createElement("div", {
    "data-cp-anim-hero": true,
    className: "cp-reveal",
    style: {
      marginTop: 30,
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 12,
      '--cp-d': '650ms'
    }
  }, /*#__PURE__*/React.createElement(Magnetic, {
    strength: 0.16
  }, /*#__PURE__*/React.createElement("a", {
    href: "#contact",
    onClick: cpGoTo('#contact'),
    style: {
      padding: '17px 28px',
      borderRadius: 99,
      background: E_TERRA,
      color: E_BG,
      fontSize: 16,
      fontWeight: 600,
      textDecoration: 'none',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      boxShadow: '0 14px 30px -14px rgba(54,91,134,.7)'
    }
  }, t.hero.cta, " ", /*#__PURE__*/React.createElement("span", {
    className: "cp-arrow"
  }, "\u2192"))), /*#__PURE__*/React.createElement("a", {
    href: "#travaux",
    onClick: cpGoTo('#travaux'),
    style: {
      padding: '17px 26px',
      borderRadius: 99,
      background: E_CARD_BG,
      color: E_INK,
      border: `1px solid ${E_LINE}`,
      fontSize: 16,
      fontWeight: 600,
      textDecoration: 'none',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10
    }
  }, t.hero.cta2)), /*#__PURE__*/React.createElement("ul", {
    "data-cp-anim-hero": true,
    className: "cp-reveal",
    style: {
      listStyle: 'none',
      margin: '26px 0 0',
      padding: 0,
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: isMobile ? '8px 18px' : '10px 22px',
      fontSize: 14,
      color: E_INK_SOFT,
      '--cp-d': '800ms'
    }
  }, t.hero.reassure.map(r => /*#__PURE__*/React.createElement("li", {
    key: r,
    style: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Check, null), " ", r)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1px solid ${E_LINE}`,
      borderBottom: `1px solid ${E_LINE}`,
      background: E_BG_2
    }
  }, /*#__PURE__*/React.createElement("section", {
    id: "travaux",
    className: "cp-travaux",
    style: {
      padding: isMobile ? '44px 18px 0' : '56px 56px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: E_WRAP
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t.travaux.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "cp-wipe",
    "data-cp-anim": true,
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontWeight: 500,
      fontSize: 52,
      lineHeight: 1.1,
      letterSpacing: '-.015em'
    }
  }, t.travaux.title), /*#__PURE__*/React.createElement("p", {
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      margin: '18px 0 0',
      color: E_INK_SOFT,
      maxWidth: 620,
      fontSize: isMobile ? 15.5 : 17,
      lineHeight: 1.6
    }
  }, t.travaux.note))), /*#__PURE__*/React.createElement(MurExemples, {
    t: t.travaux
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: isMobile ? '28px 18px 64px' : '40px 56px 96px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "portfolio/",
    style: {
      padding: '14px 24px',
      borderRadius: 99,
      background: E_CARD_BG,
      color: E_INK,
      border: `1px solid ${E_LINE}`,
      fontSize: 15,
      fontWeight: 500,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10
    }
  }, t.travaux.all, " ", /*#__PURE__*/React.createElement("span", {
    className: "cp-arrow"
  }, "\u2192")))), /*#__PURE__*/React.createElement("section", {
    "aria-label": "Ma fa\xE7on de travailler",
    style: {
      padding: isMobile ? '56px 18px' : '88px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: E_WRAP
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr',
      gap: isMobile ? 12 : 20
    }
  }, t.hero.clear.tiles.map(([a, b], i) => /*#__PURE__*/React.createElement("div", {
    key: a,
    "data-cp-anim": true,
    className: "cp-pop",
    style: {
      display: 'flex',
      '--cp-d': `${i * 90}ms`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: E_CARD,
      borderRadius: 24,
      padding: isMobile ? 22 : 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: E_DISPLAY,
      fontSize: isMobile ? 19 : 21,
      fontWeight: 600,
      letterSpacing: '-.02em'
    }
  }, a), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontSize: 15,
      lineHeight: 1.5,
      color: E_INK_SOFT
    }
  }, b))))))), /*#__PURE__*/React.createElement("section", {
    id: "apropos",
    style: {
      padding: '110px 56px',
      background: E_BG_2,
      borderTop: `1px solid ${E_LINE}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...E_WRAP,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '.8fr 1.2fr',
      gap: isMobile ? 32 : 72,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-cp-anim": true,
    className: "cp-pop",
    style: {
      order: isMobile ? 2 : 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-cp-parallax": isMobile ? '0' : '0.05'
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-spot cp-inv",
    onMouseMove: cpSpot,
    style: {
      borderRadius: 28,
      background: E_INV_BG,
      color: E_INV_INK,
      padding: isMobile ? 24 : 32,
      boxShadow: '0 40px 80px -36px rgba(16,24,40,.55)',
      display: 'grid',
      gap: isMobile ? 20 : 28
    }
  }, E_PHOTO ? /*#__PURE__*/React.createElement("img", {
    src: E_PHOTO,
    alt: "Edgar Jacquemart",
    style: {
      width: '100%',
      aspectRatio: '4 / 3',
      objectFit: 'cover',
      borderRadius: 18,
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: isMobile ? '16 / 7' : '16 / 9',
      borderRadius: 18,
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, rgba(107,155,208,.34), rgba(154,130,112,.20))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'Spectral, serif',
      fontStyle: 'italic',
      fontSize: isMobile ? 64 : 96,
      lineHeight: 1,
      color: E_INV_INK
    }
  }, "c", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--cp-inv-accent)'
    }
  }, "."))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: E_DISPLAY,
      fontWeight: 600,
      fontSize: 22,
      letterSpacing: '-.02em'
    }
  }, t.about.cardName), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      fontSize: 14,
      color: E_INV_INK_SOFT
    }
  }, t.about.cardRole, " \xB7 ", t.about.cardPlace)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 10
    }
  }, E_PHONE && /*#__PURE__*/React.createElement("a", {
    href: E_TEL_HREF,
    style: {
      padding: '11px 18px',
      borderRadius: 99,
      background: 'var(--cp-inv-accent)',
      color: 'var(--cp-inv-bg)',
      fontSize: 14,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, E_PHONE), /*#__PURE__*/React.createElement("a", {
    href: "mailto:contact@corveepaper.fr",
    style: {
      padding: '11px 18px',
      borderRadius: 99,
      border: `1px solid ${E_INV_LINE}`,
      color: E_INV_INK,
      fontSize: 14,
      fontWeight: 500,
      textDecoration: 'none'
    }
  }, "contact@corveepaper.fr"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      order: isMobile ? 1 : 2
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t.about.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "cp-wipe",
    "data-cp-anim": true,
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontWeight: 500,
      fontSize: 48,
      lineHeight: 1.1,
      letterSpacing: '-.015em'
    }
  }, t.about.titleA, ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: E_TERRA,
      fontStyle: 'italic'
    }
  }, t.about.titleB)), /*#__PURE__*/React.createElement("p", {
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      margin: '24px 0 0',
      fontSize: isMobile ? 16 : 18,
      lineHeight: 1.6,
      color: E_INK
    }
  }, t.about.p1), /*#__PURE__*/React.createElement("p", {
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      margin: '14px 0 0',
      fontSize: isMobile ? 16 : 18,
      lineHeight: 1.6,
      color: E_INK_SOFT
    }
  }, t.about.p2), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: '28px 0 0',
      padding: 0,
      display: 'grid',
      gap: 14
    }
  }, t.about.points.map(([a, b], i) => /*#__PURE__*/React.createElement("li", {
    key: a,
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      '--cp-d': `${i * 90}ms`
    }
  }, /*#__PURE__*/React.createElement(Check, null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15.5,
      lineHeight: 1.5,
      color: E_INK_SOFT
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: E_INK,
      fontWeight: 600
    }
  }, a, "."), " ", b))))))), /*#__PURE__*/React.createElement("section", {
    id: "services",
    style: {
      padding: '110px 56px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...E_WRAP,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: isMobile ? 12 : 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, t.services.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "cp-wipe",
    "data-cp-anim": true,
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontWeight: 500,
      maxWidth: 720,
      fontSize: 52,
      lineHeight: 1.1,
      letterSpacing: '-.015em'
    }
  }, t.services.title)), /*#__PURE__*/React.createElement("div", {
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      fontSize: 15,
      color: E_INK_SOFT,
      paddingBottom: 6
    }
  }, t.services.payLine)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: isMobile ? 28 : 48,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: isMobile ? 14 : 20
    }
  }, t.services.cards.map((c, i) => {
    const on = !!c.featured;
    return /*#__PURE__*/React.createElement("div", {
      key: c.t,
      "data-cp-anim": true,
      className: "cp-pop",
      style: {
        display: 'flex',
        '--cp-d': `${i * 110}ms`
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#contact",
      onClick: cpGoTo('#contact', c.format),
      onMouseMove: cpTilt,
      onMouseLeave: cpTiltOff,
      className: "cp-card cp-spot",
      "aria-label": `${c.t} : ${c.cta}`,
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        padding: isMobile ? 24 : 32,
        borderRadius: 24,
        background: on ? E_INV_BG : E_CARD_BG,
        border: `1px solid ${on ? 'transparent' : E_LINE}`,
        color: on ? E_INV_INK : E_INK,
        boxShadow: on ? '0 30px 70px -28px rgba(16,24,40,.55)' : E_SHADOW,
        textDecoration: 'none',
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: 0,
        fontFamily: E_DISPLAY,
        fontWeight: 600,
        fontSize: 21,
        letterSpacing: '-.02em'
      }
    }, c.t), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 6,
        fontSize: 14.5,
        color: on ? E_INV_INK_SOFT : E_INK_SOFT
      }
    }, c.s)), c.badge && /*#__PURE__*/React.createElement("span", {
      style: {
        padding: '5px 10px',
        borderRadius: 8,
        whiteSpace: 'nowrap',
        background: 'var(--cp-inv-accent)',
        color: E_INV_BG,
        fontSize: 12.5,
        fontWeight: 600
      }
    }, c.badge)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: E_DISPLAY,
        fontWeight: 600,
        fontSize: isMobile ? 36 : 40,
        letterSpacing: '-.04em',
        lineHeight: 1
      }
    }, c.from), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: 15,
        lineHeight: 1.55,
        color: on ? E_INV_INK_SOFT : E_INK_SOFT
      }
    }, c.d), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 1,
        background: on ? E_INV_LINE : E_LINE
      }
    }), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        margin: 0,
        padding: 0,
        display: 'grid',
        gap: 12,
        flex: 1,
        alignContent: 'start'
      }
    }, c.feats.map(f => /*#__PURE__*/React.createElement("li", {
      key: f,
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'flex-start',
        fontSize: 15,
        lineHeight: 1.4
      }
    }, /*#__PURE__*/React.createElement(Check, {
      color: on ? 'var(--cp-inv-accent)' : undefined
    }), " ", f))), /*#__PURE__*/React.createElement("span", {
      style: {
        padding: '15px 18px',
        borderRadius: 14,
        textAlign: 'center',
        background: on ? E_INV_INK : E_CARD,
        color: on ? E_INV_BG : E_INK,
        fontSize: 15.5,
        fontWeight: 600,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8
      }
    }, c.cta, " ", /*#__PURE__*/React.createElement("span", {
      className: "cp-arrow"
    }, "\u2192"))));
  })), /*#__PURE__*/React.createElement("div", {
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      marginTop: isMobile ? 14 : 20,
      padding: isMobile ? 24 : 36,
      borderRadius: 24,
      background: E_CARD_BG,
      border: `1px solid ${E_LINE}`,
      boxShadow: E_SHADOW
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: E_DISPLAY,
      fontWeight: 600,
      fontSize: isMobile ? 20 : 24,
      letterSpacing: '-.02em'
    }
  }, t.services.includedTitle), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: '22px 0 0',
      padding: 0,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: isMobile ? 12 : '14px 40px'
    }
  }, t.services.included.map(it => /*#__PURE__*/React.createElement("li", {
    key: it,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      fontSize: 15.5,
      lineHeight: 1.45,
      color: E_INK
    }
  }, /*#__PURE__*/React.createElement(Check, null), " ", it))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '24px 0 0',
      fontSize: 14,
      lineHeight: 1.55,
      color: E_INK_SOFT
    }
  }, t.services.footnote)))), E_AVIS.length > 0 && /*#__PURE__*/React.createElement("section", {
    id: "avis",
    style: {
      padding: '110px 56px',
      background: E_BG_2,
      borderTop: `1px solid ${E_LINE}`,
      borderBottom: `1px solid ${E_LINE}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: E_WRAP
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t.avis.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "cp-wipe",
    "data-cp-anim": true,
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontWeight: 500,
      maxWidth: 720,
      fontSize: 52,
      lineHeight: 1.1,
      letterSpacing: '-.015em'
    }
  }, t.avis.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '18px 0 0',
      color: E_INK_SOFT,
      fontSize: isMobile ? 15.5 : 17,
      lineHeight: 1.6
    }
  }, t.avis.note, " ", /*#__PURE__*/React.createElement("a", {
    href: "avis.html#regles",
    style: {
      color: E_TERRA
    }
  }, t.avis.rules)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: isMobile ? 12 : 20,
      marginTop: isMobile ? 28 : 44,
      alignItems: 'start',
      gridTemplateColumns: isMobile || E_AVIS.length === 1 ? 'minmax(0, 820px)' : '1fr 1fr'
    }
  }, E_AVIS.map((a, i) => /*#__PURE__*/React.createElement("figure", {
    key: a.nom + a.publie,
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      margin: 0,
      padding: isMobile ? 22 : 32,
      background: E_CARD_BG,
      border: `1px solid ${E_LINE}`,
      borderRadius: 24,
      '--cp-d': `${Math.min(i, 3) * 80}ms`
    }
  }, /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontSize: isMobile ? 19 : 22,
      lineHeight: 1.5,
      whiteSpace: 'pre-line'
    }
  }, "\xAB ", a.texte, " \xBB"), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 22,
      fontSize: 15,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 600
    }
  }, a.nom), /*#__PURE__*/React.createElement("div", {
    style: {
      color: E_INK_SOFT
    }
  }, a.activite), /*#__PURE__*/React.createElement("div", {
    style: {
      color: E_INK_SOFT,
      fontSize: 13.5,
      marginTop: 6
    }
  }, "Projet livr\xE9 en ", a.livre, " \xB7 avis publi\xE9 en ", a.publie))))), /*#__PURE__*/React.createElement("a", {
    href: "avis.html",
    style: {
      color: E_TERRA,
      fontSize: 15,
      fontWeight: 500,
      display: 'inline-block',
      padding: '13px 0',
      marginTop: 16
    }
  }, t.avis.leave))), /*#__PURE__*/React.createElement("section", {
    id: "methode",
    style: {
      padding: '110px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: E_WRAP
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t.process.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "cp-wipe",
    "data-cp-anim": true,
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontWeight: 500,
      maxWidth: 720,
      fontSize: 52,
      lineHeight: 1.1,
      letterSpacing: '-.015em'
    }
  }, t.process.title), /*#__PURE__*/React.createElement("div", {
    id: "cp-method-steps",
    style: {
      position: 'relative',
      marginTop: isMobile ? 32 : 64,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr 1fr',
      gap: isMobile ? 26 : 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: isMobile ? {
      position: 'absolute',
      left: 19,
      top: 20,
      bottom: 20,
      width: 2,
      background: E_LINE,
      borderRadius: 2
    } : {
      position: 'absolute',
      left: 22,
      right: 22,
      top: 21,
      height: 2,
      background: E_LINE,
      borderRadius: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-cp-line": isMobile ? 'y' : 'x',
    style: {
      width: '100%',
      height: '100%',
      background: E_TERRA,
      borderRadius: 2,
      transformOrigin: isMobile ? 'top' : 'left',
      transform: isMobile ? 'scaleY(0)' : 'scaleX(0)'
    }
  })), t.process.steps.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    "data-cp-step": true,
    style: {
      position: 'relative',
      display: isMobile ? 'grid' : 'block',
      gridTemplateColumns: isMobile ? '40px 1fr' : undefined,
      gap: isMobile ? 16 : undefined
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-step-dot",
    style: {
      width: isMobile ? 40 : 44,
      height: isMobile ? 40 : 44,
      borderRadius: 99,
      background: E_BG,
      border: `2px solid ${E_LINE}`,
      color: E_INK_SOFT,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: E_DISPLAY,
      fontWeight: 600,
      fontSize: 16,
      boxSizing: 'border-box'
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: isMobile ? 0 : 24
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: isMobile ? '8px 0 0' : 0,
      fontFamily: E_DISPLAY,
      fontWeight: 600,
      fontSize: isMobile ? 20 : 22,
      letterSpacing: '-.02em'
    }
  }, s.t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 0 0',
      fontSize: 15.5,
      lineHeight: 1.55,
      color: E_INK_SOFT
    }
  }, s.d))))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: isMobile ? '30px 0 0' : '44px 0 0',
      fontSize: 16,
      fontWeight: 500,
      lineHeight: 1.55
    }
  }, t.process.delay))), /*#__PURE__*/React.createElement("section", {
    id: "maintenance",
    style: {
      padding: '110px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: E_WRAP
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t.maintenance.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "cp-wipe",
    "data-cp-anim": true,
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontWeight: 500,
      fontSize: 52,
      lineHeight: 1.1,
      letterSpacing: '-.015em'
    }
  }, t.maintenance.title), /*#__PURE__*/React.createElement("p", {
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      margin: '18px 0 0',
      color: E_INK_SOFT,
      maxWidth: 560,
      fontSize: isMobile ? 15.5 : 17,
      lineHeight: 1.6
    }
  }, t.maintenance.sub), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: isMobile ? 28 : 52,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr',
      gap: isMobile ? 14 : 20,
      alignItems: 'stretch'
    }
  }, t.maintenance.tiers.map((m, i) => {
    const f = !!m.featured;
    return /*#__PURE__*/React.createElement("div", {
      key: m.tag,
      "data-cp-anim": true,
      className: "cp-pop",
      style: {
        display: 'flex',
        '--cp-d': `${i * 110}ms`
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#contact",
      onClick: cpGoTo('#contact', 'Forfait de suivi'),
      onMouseMove: cpSpot,
      className: "cp-card cp-spot",
      "aria-label": `Forfait ${m.tag} : en parler`,
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: isMobile ? 24 : 30,
        borderRadius: 24,
        background: f ? E_INV_BG : E_CARD_BG,
        color: f ? E_INV_INK : E_INK,
        border: `1px solid ${f ? 'transparent' : E_LINE}`,
        boxShadow: f ? '0 36px 70px -34px rgba(16,24,40,.6)' : E_SHADOW,
        textDecoration: 'none',
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: E_DISPLAY,
        fontWeight: 600,
        fontSize: 18,
        letterSpacing: '-.01em'
      }
    }, m.tag), /*#__PURE__*/React.createElement("span", {
      style: {
        padding: '5px 11px',
        borderRadius: 99,
        fontSize: 12,
        fontWeight: 500,
        background: f ? 'var(--cp-inv-accent)' : E_TERRA_SOFT,
        color: f ? 'var(--cp-inv-bg)' : E_TERRA
      }
    }, m.badge)), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 22,
        display: 'flex',
        alignItems: 'baseline',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: E_DISPLAY,
        fontWeight: 600,
        fontSize: isMobile ? 40 : 48,
        letterSpacing: '-.04em',
        lineHeight: 1
      }
    }, m.price, " \u20AC"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        color: f ? E_INV_INK_SOFT : E_INK_SOFT
      }
    }, "/ mois")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18,
        fontSize: 16,
        fontWeight: 600
      }
    }, m.t), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '8px 0 0',
        fontSize: 15,
        lineHeight: 1.55,
        color: f ? E_INV_INK_SOFT : E_INK_SOFT,
        flex: 1
      }
    }, m.d), /*#__PURE__*/React.createElement("span", {
      style: {
        marginTop: 24,
        fontSize: 14,
        fontWeight: 600,
        color: f ? 'var(--cp-inv-accent)' : E_TERRA,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8
      }
    }, t.maintenance.cta, " ", /*#__PURE__*/React.createElement("span", {
      className: "cp-arrow"
    }, "\u2192"))));
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: isMobile ? '22px 0 0' : '32px 0 0',
      maxWidth: 760,
      fontSize: 15.5,
      lineHeight: 1.6,
      color: E_INK_SOFT
    }
  }, t.maintenance.without))), /*#__PURE__*/React.createElement("section", {
    id: "faq",
    style: {
      padding: '110px 56px',
      background: E_BG_2,
      borderTop: `1px solid ${E_LINE}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...E_WRAP,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '.8fr 1.2fr',
      gap: isMobile ? 24 : 72,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: isMobile ? {} : {
      position: 'sticky',
      top: 110
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t.faq.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "cp-wipe",
    "data-cp-anim": true,
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontWeight: 500,
      fontSize: 48,
      lineHeight: 1.1,
      letterSpacing: '-.015em'
    }
  }, t.faq.title)), /*#__PURE__*/React.createElement("div", {
    className: "cp-faq",
    style: {
      display: 'grid',
      gap: 10
    }
  }, t.faq.items.map(([q, a], i) => /*#__PURE__*/React.createElement("details", {
    key: q,
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      background: E_CARD_BG,
      border: `1px solid ${E_LINE}`,
      borderRadius: 18,
      '--cp-d': `${Math.min(i, 4) * 60}ms`
    }
  }, /*#__PURE__*/React.createElement("summary", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      padding: isMobile ? '16px 18px' : '20px 24px',
      fontSize: isMobile ? 16 : 17,
      fontWeight: 600,
      letterSpacing: '-.01em',
      color: E_INK
    }
  }, q, /*#__PURE__*/React.createElement("span", {
    className: "cp-faq-plus",
    "aria-hidden": "true",
    style: {
      flexShrink: 0,
      width: 28,
      height: 28,
      borderRadius: 99,
      background: E_TERRA_SOFT,
      color: E_TERRA,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 18,
      lineHeight: 1
    }
  }, "+")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      padding: isMobile ? '0 18px 18px' : '0 24px 22px',
      fontSize: 15.5,
      lineHeight: 1.6,
      color: E_INK_SOFT,
      maxWidth: 640
    }
  }, a)))))), /*#__PURE__*/React.createElement("section", {
    id: "contact",
    className: "cp-inv",
    "data-cp-grow": true,
    style: {
      padding: '110px 56px 40px',
      background: E_INV_BG,
      color: E_INV_INK,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "data-cp-parallax": "0.14",
    style: {
      position: 'absolute',
      left: '-12%',
      top: '-6%',
      width: 620,
      height: 620,
      background: 'radial-gradient(circle, rgba(107,155,208,.22) 0%, transparent 62%)',
      filter: 'blur(40px)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...E_WRAP,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: isMobile ? 32 : 72,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    inv: true
  }, t.contact.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "cp-wipe",
    "data-cp-anim": true,
    style: {
      margin: 0,
      fontFamily: E_SERIF,
      fontWeight: 500,
      fontSize: 52,
      lineHeight: 1.1,
      letterSpacing: '-.015em'
    }
  }, t.contact.title, ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--cp-inv-accent)',
      fontStyle: 'italic'
    }
  }, t.contact.titleAccent)), /*#__PURE__*/React.createElement("p", {
    "data-cp-anim": true,
    className: "cp-reveal",
    style: {
      margin: '20px 0 0',
      fontSize: isMobile ? 16 : 18,
      lineHeight: 1.6,
      color: E_INV_INK_SOFT,
      maxWidth: 460
    }
  }, t.contact.sub), (E_PHONE || E_BOOKING_URL) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 26,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12
    }
  }, E_PHONE && /*#__PURE__*/React.createElement("a", {
    href: E_TEL_HREF,
    style: {
      padding: '15px 24px',
      borderRadius: 99,
      background: 'var(--cp-inv-accent)',
      color: 'var(--cp-inv-bg)',
      fontSize: 16,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, t.contact.call, " \xB7 ", E_PHONE), E_BOOKING_URL && /*#__PURE__*/React.createElement("a", {
    href: E_BOOKING_URL,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      padding: '15px 24px',
      borderRadius: 99,
      border: `1px solid ${E_INV_LINE}`,
      color: E_INV_INK,
      fontSize: 16,
      fontWeight: 500,
      textDecoration: 'none'
    }
  }, t.contact.book)), /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: '32px 0 0',
      display: 'grid',
      gap: 0
    }
  }, [['Email', /*#__PURE__*/React.createElement("a", {
    key: "m",
    href: "mailto:contact@corveepaper.fr",
    style: {
      color: E_INV_INK,
      textDecoration: 'none'
    }
  }, "contact@corveepaper.fr")], ...(E_PHONE ? [['Téléphone', /*#__PURE__*/React.createElement("a", {
    key: "p",
    href: E_TEL_HREF,
    style: {
      color: E_INV_INK,
      textDecoration: 'none'
    }
  }, E_PHONE)]] : []), ['Zone', t.contact.zone], ['Délai', t.contact.delay]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'grid',
      gridTemplateColumns: '96px 1fr',
      gap: 16,
      padding: '14px 0',
      borderTop: `1px solid ${E_INV_LINE}`,
      fontSize: 15,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      color: E_INV_INK_SOFT
    }
  }, k), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0
    }
  }, v))))), /*#__PURE__*/React.createElement(ContactForm, {
    t: t
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: isMobile ? 56 : 96,
      paddingTop: isMobile ? 36 : 48,
      borderTop: `1px solid ${E_INV_LINE}`,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr 1fr' : '1.4fr .8fr 1fr',
      gap: isMobile ? 28 : 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: isMobile ? '1 / -1' : 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Spectral, serif',
      fontSize: 28
    }
  }, "Corvee Paper", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--cp-inv-accent)',
      fontStyle: 'italic'
    }
  }, ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '12px 0 0',
      fontSize: 14,
      color: E_INV_INK_SOFT,
      lineHeight: 1.55,
      maxWidth: 380
    }
  }, t.footer.blurb)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: E_INV_INK_SOFT,
      marginBottom: 14
    }
  }, t.footer.navCol), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
      display: 'grid',
      gap: 0,
      marginTop: -13
    }
  }, t.nav.map(n => /*#__PURE__*/React.createElement("li", {
    key: n.label
  }, /*#__PURE__*/React.createElement("a", {
    href: n.href,
    onClick: cpGoTo(n.href),
    style: {
      color: E_INV_INK,
      textDecoration: 'none',
      fontSize: 14,
      cursor: 'pointer',
      display: 'inline-block',
      padding: '13px 0'
    }
  }, n.label))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "avis.html",
    style: {
      color: E_INV_INK,
      textDecoration: 'none',
      fontSize: 14,
      display: 'inline-block',
      padding: '13px 0'
    }
  }, t.avis.leave)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: E_INV_INK_SOFT,
      marginBottom: 14
    }
  }, t.footer.legalCol), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
      display: 'grid',
      gap: 0,
      marginTop: -13
    }
  }, t.footer.legalLinks.map(([label, href]) => /*#__PURE__*/React.createElement("li", {
    key: label
  }, /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      color: E_INV_INK,
      textDecoration: 'none',
      fontSize: 14,
      cursor: 'pointer',
      display: 'inline-block',
      padding: '13px 0'
    }
  }, label)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: isMobile ? 32 : 48,
      paddingTop: 22,
      borderTop: `1px solid ${E_INV_LINE}`,
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 8,
      fontSize: 12.5,
      color: E_INV_INK_SOFT
    }
  }, /*#__PURE__*/React.createElement("span", null, t.footer.note1), /*#__PURE__*/React.createElement("span", null, t.footer.note2))))));
}
window.DirectionEditorial = DirectionEditorial;
