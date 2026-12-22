function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// ════════════════════════════════════════════════════════════════════════════
// Page d'accueil Corvee Paper · « la rue de devantures » (v31, déc. 2026)
// ════════════════════════════════════════════════════════════════════════════
// Un site est une devanture : les six concepts forment une rue vue en enfilade,
// puis de face, et la dernière place libre de la rue est le formulaire.
// shared.jsx a déjà déclaré `useState`, `useEffect`, `useRef` et CP_PROJECTS
// (les deux scripts partagent la même portée globale).

// ─── Styles (injectés une seule fois, avant le premier affichage) ────────────
// Couleurs, polices et marges : tout se règle dans :root, ici et nulle part ailleurs.
// --cp-m = marge latérale ; --cp-u = 1 px de la maquette (390 de large au téléphone, 1440 à l'ordinateur).
function ensureEditorialCSS() {
  if (document.getElementById('cp-editorial-css')) return;
  const s = document.createElement('style');
  s.id = 'cp-editorial-css';
  s.textContent = `
:root {
  --cp-ciel: #e7e8ea; --cp-encre: #192230; --cp-bleu: #365b86; --cp-taupe: #9a8270; /* taupe : jamais pour du texte */
  --cp-serif: 'Spectral', Georgia, serif; --cp-sans: 'Geist', -apple-system, system-ui, sans-serif;
  --cp-m: 16px; --cp-u: calc(100vw / 390);
}
html { scroll-padding-top: 72px; -webkit-text-size-adjust: 100%; }
.cp-page, .cp-page * { box-sizing: border-box; margin: 0; }
.cp-page { background: var(--cp-ciel); color: var(--cp-encre); font: 400 1rem/1.45 var(--cp-sans); overflow-x: clip; }
.cp-page img { display: block; width: 100%; height: auto; }
.cp-page a { color: inherit; }
.cp-page :is(h1, h2, h3) { font-family: var(--cp-serif); font-weight: 800; line-height: .98; letter-spacing: -.025em; text-wrap: balance; }
.cp-page h2 { font-size: clamp(2.6rem, 6.4vw, 6.4rem); }
.cp-page :is(ul, ol) { list-style: none; padding: 0; }
.cp-page strong { font-weight: 600; }
.cp-page sup { font-size: .7em; line-height: 0; }
:focus-visible { outline: 3px solid var(--cp-bleu); outline-offset: 3px; }
.cp-inv :focus-visible { outline-color: var(--cp-ciel); }
.cp-saut:focus { position: fixed !important; z-index: 30; left: 8px; top: 8px; width: auto; height: auto; clip: auto; padding: 12px 16px; background: var(--cp-encre); color: var(--cp-ciel) !important; }

.cp-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 24px; border: 0; border-radius: 2px;
  background: var(--cp-bleu); color: var(--cp-ciel) !important; font: 600 1.0625rem/1.2 var(--cp-sans); text-decoration: none; cursor: pointer; }
.cp-btn:hover { background: var(--cp-encre); }
.cp-lien { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-underline-offset: 5px; text-decoration-thickness: 2px; }
.cp-lien:hover { text-decoration-thickness: 4px; }

/* En-tête */
.cp-tete { position: sticky; top: 0; z-index: 20; display: flex; align-items: center; gap: 8px; height: 64px; padding: 0 var(--cp-m); background: var(--cp-ciel); }
.cp-logo { display: flex; align-items: center; gap: 9px; min-height: 44px; margin-right: auto; font: 700 1.3rem/1 var(--cp-serif); letter-spacing: -.02em; text-decoration: none; white-space: nowrap; }
.cp-logo svg { width: 32px; height: 32px; flex: none; }
.cp-tete .cp-btn { white-space: nowrap; min-height: 44px; padding: 0 13px; font-size: 1rem; background: var(--cp-encre); }
.cp-tete .cp-btn:hover { background: var(--cp-bleu); }
.cp-burger { order: 1; flex: none; margin-right: -10px; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
.cp-menu { display: none; position: absolute; left: 0; right: 0; top: 64px; max-height: calc(100vh - 64px); overflow: auto; padding: 4px var(--cp-m) 20px; background: var(--cp-ciel); border-bottom: 6px solid var(--cp-encre); }
.cp-menu.cp-ouvert { display: block; }
.cp-menu a { display: flex; align-items: center; min-height: 56px; font: 700 1.7rem/1 var(--cp-serif); text-decoration: none; }

/* 1. La rue en enfilade */
.cp-haut { position: relative; overflow: hidden; }
.cp-mots { position: relative; z-index: 2; padding: 16px var(--cp-m) 0; pointer-events: none; } /* laisse passer le doigt vers la rue, dessous */
.cp-mots :is(h1, p, a) { pointer-events: auto; }
.cp-page h1 { font-size: clamp(1.9rem, 10.2vw, 5rem); }
.cp-page h1 span { display: block; }
.cp-mots p { margin-top: 14px; max-width: 32em; text-wrap: pretty; }
.cp-actions { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; margin-top: 18px; }
.cp-haut .cp-btn { padding: 0 18px; }
.cp-rue { position: relative; height: calc(var(--cp-u) * 400); margin-top: calc(var(--cp-u) * -94);
  perspective: calc(var(--cp-u) * 420); perspective-origin: 50% calc(var(--cp-u) * 345); }
.cp-mur { position: absolute; right: 0; top: 0; height: calc(var(--cp-u) * 400); display: flex; flex-direction: row-reverse; align-items: flex-end;
  transform-origin: 100% 50%; transform: rotateY(-50deg); }
.cp-mur:focus-visible { outline: 6px solid var(--cp-bleu); outline-offset: -6px; }
.cp-mur span { display: block; overflow: hidden; width: calc(var(--cp-u) * 185); height: var(--h, 100%); background: var(--cp-encre); }
.cp-pied-rue { position: relative; z-index: 1; background: var(--cp-encre); color: var(--cp-ciel); padding: 0 var(--cp-m) 18px; line-height: 1.4; }
.cp-pied-rue::before { content: ""; position: absolute; left: 0; right: 0; bottom: calc(100% - 1px); height: calc(var(--cp-u) * 41); background: inherit;
  clip-path: polygon(0 0, 100% 100%, 0 100%); pointer-events: none; }

/* 2. La rue de face. cp-tel : pleine largeur au téléphone ; cp-ordi : grande à l'ordinateur. */
.cp-troncon { display: grid; grid-template-columns: 1fr 1fr; align-items: end; row-gap: 12px; }
.cp-intro { grid-column: 1 / -1; padding: 30px var(--cp-m) 8px; }
.cp-intro p { margin-top: 16px; max-width: 34em; font-size: 1.0625rem; }
.cp-fac { position: relative; display: flex; flex-direction: column; min-width: 0; }
.cp-ens { background: var(--cp-encre); color: var(--cp-ciel); padding: 14px 14px 12px; display: grid; gap: 7px; }
.cp-ens :is(h3, strong) { font: 800 1.75rem/.95 var(--cp-serif); letter-spacing: -.025em; overflow-wrap: anywhere; }
.cp-ens p { line-height: 1.3; }
.cp-ens b { font-weight: 600; }
.cp-vit { overflow: hidden; height: var(--hm); background: var(--cp-encre); color: var(--cp-ciel); }
.cp-vit img { margin-top: var(--c, 0); }
.cp-seuil { background: var(--cp-encre); color: var(--cp-ciel); padding: 10px 14px 6px; flex: 1; display: flex; flex-direction: column; align-items: flex-start; justify-content: space-between; }
.cp-seuil p { line-height: 1.35; text-wrap: balance; }
.cp-seuil a { white-space: nowrap; }
.cp-seuil a::after { content: ""; position: absolute; inset: 0; } /* toute la façade ouvre le site */
.cp-seuil a:focus-visible { outline: none; }
.cp-seuil a:focus-visible::after { outline: 4px solid var(--cp-ciel); outline-offset: -8px; }
.cp-fac:hover .cp-lien { text-decoration-thickness: 4px; }
.cp-galerie { background: var(--cp-encre); color: var(--cp-ciel); padding: 6px var(--cp-m) 16px; }
.cp-galerie a { font: 700 1.6rem/1.1 var(--cp-serif); }

/* 3. La plaque émaillée */
.cp-plaque { background: var(--cp-bleu); color: var(--cp-ciel); padding: 12px; }
.cp-plaque > div { border: 3px solid var(--cp-ciel); padding: 22px 16px 18px; }
.cp-plaque h2 { font-size: clamp(2.6rem, 11.4vw, 11.5rem); line-height: .86; }
.cp-apo { margin-right: .05em; }
.cp-col { display: grid; gap: 10px; margin-top: 20px; }

/* 4. L'ardoise */
.cp-ardoise { background: var(--cp-encre); color: var(--cp-ciel); border: 10px solid var(--cp-taupe); padding: 24px 14px 18px; }
.cp-ardoise h2 { font-size: clamp(2.5rem, 5.6vw, 5.6rem); }
.cp-ligne { margin-top: 20px; }
.cp-tarif { display: flex; align-items: baseline; gap: 10px; font-family: var(--cp-serif); font-weight: 800; letter-spacing: -.02em; line-height: 1; }
.cp-tarif h3 { font-size: min(2rem, 7.1vw); } /* « Référencement » et son prix tiennent sur une ligne dès 320 px */
.cp-tarif i { flex: 1; min-width: 12px; border-bottom: 3px dotted currentColor; opacity: .55; }
.cp-tarif b { font-size: min(1.65rem, 6vw); white-space: nowrap; font-weight: 800; }
.cp-q { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 12px; min-height: 44px; }
.cp-q strong { font-weight: 600; }
.cp-petite :is(h3, b) { font-size: min(1.5rem, 6vw); }
.cp-compris { margin-top: 14px; padding-top: 18px; border-top: 3px solid var(--cp-ciel); }
.cp-compris h3 { font-size: min(1.25rem, 5vw); line-height: 1.1; }
.cp-compris ul { margin-top: 8px; }
.cp-compris li { letter-spacing: -.02em; padding: 2px 0; line-height: 1.35; }
.cp-paye { margin-top: 14px; font-weight: 600; }
.cp-suivi { padding: 30px var(--cp-m) 0; }
.cp-suivi h2 { font-size: clamp(2rem, 3.6vw, 3.6rem); }
.cp-suivi h2 + p { margin-top: 12px; }
.cp-suivi ul { margin-top: 16px; }
.cp-suivi li { display: grid; grid-template-columns: 1fr auto; gap: 4px 14px; align-items: baseline; padding: 10px 0; border-top: 2px solid var(--cp-encre); }
.cp-suivi h3 { font-size: 1.6rem; }
.cp-suivi li b { font: 800 1.6rem/1 var(--cp-serif); white-space: nowrap; }
.cp-suivi li p { grid-column: 1 / -1; line-height: 1.4; }
.cp-suivi em { display: block; font-style: normal; font-weight: 600; color: var(--cp-bleu); }
.cp-sans { padding-top: 10px; border-top: 2px solid var(--cp-encre); line-height: 1.4; }

/* 5. Le chantier */
.cp-methode { padding: 30px var(--cp-m) 0; }
.cp-etapes { margin-top: 12px !important; }
.cp-etapes li { display: grid; grid-template-columns: 64px 1fr; gap: 0 12px; align-items: end; border-bottom: 6px solid var(--cp-encre); }
.cp-etapes svg { width: 78px; margin-left: -12px; height: auto; display: block; }
.cp-etapes div { padding: 9px 0 8px; align-self: center; }
.cp-etapes h3 { font-size: 1.6rem; }
.cp-etapes p { margin-top: 4px; line-height: 1.4; }
.cp-delai { margin-top: 16px !important; line-height: 1.4; }

/* 6. Questions */
.cp-questions { padding: 30px var(--cp-m); }
.cp-liste { margin-top: 18px !important; }
.cp-liste details { border-top: 2px solid var(--cp-encre); }
.cp-liste details:last-child { border-bottom: 2px solid var(--cp-encre); }
.cp-liste summary { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 50px; padding: 7px 0; cursor: pointer; list-style: none; font: 700 clamp(1rem, 4.5vw, 1.125rem)/1.12 var(--cp-serif); }
.cp-liste summary::-webkit-details-marker { display: none; }
.cp-liste summary::after { content: "+"; font: 500 1.8rem/1 var(--cp-sans); }
.cp-liste [open] summary::after { content: "\\2212"; }
.cp-liste p { padding: 0 32px 18px 0; max-width: 40em; }

/* 7. La place libre */
.cp-txt { padding: 0 var(--cp-m) 18px; }
.cp-txt p { margin-top: 12px; max-width: 34em; }
.cp-txt .cp-lien { font: 700 1.45rem/1.1 var(--cp-serif); margin: 8px 20px 0 0; overflow-wrap: anywhere; }
.cp-libre { display: grid; align-items: end; }
.cp-voisin, .cp-nom { display: none; }
.cp-place { background: var(--cp-bleu); color: var(--cp-ciel); min-width: 0; }
.cp-form { position: relative; padding: 20px var(--cp-m) 22px; display: grid; gap: 11px; }
.cp-form label { display: block; font-weight: 600; }
.cp-form label span { font-weight: 400; }
.cp-form :is(input:not([type=hidden]), select, textarea) { display: block; width: 100%; min-height: 50px; margin-top: 5px; padding: 11px 12px; border: 0; border-radius: 2px; background: var(--cp-ciel); color: var(--cp-encre); font: 400 1rem/1.4 var(--cp-sans); }
.cp-form ::placeholder { color: var(--cp-encre); opacity: .72; }
.cp-form textarea { height: 72px; resize: vertical; }
.cp-form .cp-btn { background: var(--cp-encre); min-height: 58px; }
.cp-form .cp-btn:hover { background: var(--cp-ciel); color: var(--cp-encre) !important; }
.cp-form .cp-btn:disabled { opacity: .7; cursor: wait; }
.cp-form > p { line-height: 1.4; }
.cp-form .cp-erreur { padding: 12px; background: var(--cp-ciel); color: var(--cp-encre); overflow-wrap: anywhere; }
.cp-piege { position: absolute !important; left: -9999px; width: 1px !important; opacity: 0; }
.cp-merci { padding: 48px var(--cp-m); display: grid; gap: 16px; align-content: center; min-height: 380px; }
.cp-merci h3 { font-size: 2.1rem; line-height: 1.05; }

.cp-bas { background: var(--cp-encre); color: var(--cp-ciel); padding: 26px var(--cp-m) 22px; display: grid; gap: 10px; }
.cp-bas p { max-width: 34em; }
.cp-bas ul { display: flex; flex-wrap: wrap; gap: 0 18px; }
.cp-bas .cp-nv { display: none; }
.cp-bas li a { display: inline-flex; align-items: center; min-height: 44px; min-width: 44px; text-underline-offset: 4px; }

@media (max-width: 379px) { .cp-logo { font-size: 1.12rem; gap: 7px; } .cp-tete { gap: 4px; } .cp-tete .cp-btn { padding: 0 10px; } }
@media (max-width: 359px) { .cp-logo { font-size: 1rem; } .cp-logo svg { width: 26px; height: 26px; } .cp-tete .cp-btn { padding: 0 8px; } }
@media (max-width: 999px) {
  .cp-cale { --c: var(--cm); }
  .cp-tel { grid-column: 1 / -1; }
  .cp-tel .cp-ens { padding: 14px var(--cp-m) 12px; }
  .cp-tel h3 { font-size: min(4.4rem, 11.4vw); }
  .cp-tel .cp-seuil { padding: 8px var(--cp-m); flex-direction: row; align-items: center; gap: 16px; }
  .cp-tel.cp-tel .cp-seuil p { flex: 1; }
}
@media (min-width: 600px) and (max-width: 999px) {
  .cp-page h1 { font-size: min(4.2rem, 9vw); }
  .cp-mots p { max-width: 21em; font-size: 1.0625rem; }
  .cp-rue { margin-top: calc(var(--cp-u) * -138); }
  .cp-tel .cp-vit { height: var(--ht); }
}

@media (min-width: 1000px) {
  :root { --cp-m: clamp(32px, 3.9vw, 72px); --cp-u: calc(100vw / 1440); }
  .cp-page { line-height: 1.5; }
  .cp-tete { height: 72px; gap: 28px; }
  .cp-burger { display: none; }
  .cp-menu { display: flex; position: static; gap: 12px; padding: 0; border: 0; overflow: visible; }
  .cp-menu a { min-height: 44px; padding: 0 8px; font: 500 1rem/1.5 var(--cp-sans); }
  .cp-menu a:hover { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px; }
  .cp-logo { font-size: 1.6rem; }
  .cp-tete .cp-btn { padding: 0 20px; }

  .cp-haut { height: calc(var(--cp-u) * 828); }
  .cp-mots { padding-top: calc(var(--cp-u) * 22); }
  .cp-page h1 { font-size: calc(var(--cp-u) * 80); line-height: .95; }
  .cp-mots p { max-width: 26em; font-size: max(1rem, calc(var(--cp-u) * 18)); margin-top: calc(var(--cp-u) * 22); }
  .cp-actions { margin-top: calc(var(--cp-u) * 22); flex-direction: row; align-items: center; gap: 22px; }
  .cp-haut .cp-btn { padding: 0 24px; }
  .cp-rue { position: absolute; inset: 0; height: auto; margin: 0; perspective: calc(var(--cp-u) * 1171); perspective-origin: 50% calc(var(--cp-u) * 690); }
  .cp-mur { top: calc(var(--cp-u) * 20); height: calc(var(--cp-u) * 760); transform: rotateY(-55deg); }
  .cp-mur span { width: calc(var(--cp-u) * 351); }
  .cp-pied-rue { position: absolute; left: 0; right: 0; bottom: 0; height: calc(var(--cp-u) * 49); display: flex; align-items: center; padding: 0 var(--cp-m); }
  .cp-pied-rue::before { height: calc(var(--cp-u) * 84); }

  .cp-troncon { grid-template-columns: repeat(12, 1fr); position: relative; row-gap: 0; padding-top: 56px; }
  .cp-intro { position: absolute; left: 0; top: 0; width: 66.66%; padding: calc(var(--cp-u) * 78) var(--cp-m) 0; }
  .cp-intro p { font-size: 1.125rem; }
  .cp-troncon .cp-fac { grid-column: span 4; }
  .cp-troncon .cp-ordi { grid-column: span 8; }
  .cp-ordi.cp-tel { order: -1; } /* Brasa à gauche de Lacombe */
  .cp-troncon .cp-fac:nth-of-type(n+3) { margin-top: 72px; }
  .cp-ens { padding: 22px 28px 20px; }
  .cp-ens h3 { font-size: calc(var(--cp-u) * 44); }
  .cp-ordi h3 { font-size: calc(var(--cp-u) * 84); line-height: .86; }
  .cp-vit { height: var(--hd); }
  .cp-seuil { padding: 16px 28px 18px; min-height: 104px; flex: none; flex-direction: row; justify-content: space-between; align-items: center; gap: 24px; }
  .cp-bord :is(.cp-ens, .cp-seuil) { padding-left: var(--cp-m); }
  .cp-galerie { padding: 20px var(--cp-m) 60px; text-align: right; }
  .cp-galerie a { font-size: 2.4rem; }

  .cp-plaque { padding: 20px; }
  .cp-plaque > div { padding: calc(var(--cp-u) * 70) calc(var(--cp-m) - 23px) calc(var(--cp-u) * 60); border-width: 5px; }
  .cp-col { grid-template-columns: repeat(3, 1fr); gap: 40px; font-size: 1.1875rem; margin-top: calc(var(--cp-u) * 56); }

  .cp-prix { padding: 96px var(--cp-m) 0; }
  .cp-ardoise { border-width: 22px; padding: 64px 56px 52px; }
  .cp-deux { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: baseline; gap: 0 72px; margin-top: 20px; }
  .cp-ligne { margin-top: 44px; }
  .cp-q { margin-top: 6px; }
  .cp-tarif :is(h3, b) { font-size: calc((100vw - 2 * var(--cp-m) - 228px) * .04); } /* suit la largeur des colonnes */
  .cp-petite :is(h3, b) { font-size: 2.3vw; }
  .cp-compris { margin-top: 44px; padding-top: 32px; display: grid; grid-template-columns: 1fr 2fr; gap: 12px 48px; }
  .cp-compris h3 { font-size: 2rem; }
  .cp-compris ul { margin: 0; columns: 2; column-gap: 40px; }
  .cp-compris li { letter-spacing: 0; break-inside: avoid; padding: 5px 0; }
  .cp-paye { grid-column: 2; margin: 8px 0 0; }
  .cp-suivi { display: grid; grid-template-columns: 4fr 7fr; gap: 0 72px; padding: 88px 0 0; }
  .cp-suivi ul { margin: 0; }
  .cp-suivi li { grid-template-columns: 200px 1fr auto; gap: 28px; padding: 22px 0; }
  .cp-suivi li p { grid-column: 2; grid-row: 1; }
  .cp-suivi h3, .cp-suivi li b { font-size: 1.9rem; }
  .cp-sans { grid-column: 2; padding-top: 22px; }

  .cp-methode { padding: 130px 0 0; }
  .cp-methode h2, .cp-delai { padding: 0 var(--cp-m); }
  .cp-etapes { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 20px !important; background: linear-gradient(var(--cp-encre), var(--cp-encre)) 0 calc(25vw * 1.1) / 100% 200% no-repeat; }
  .cp-etapes li { display: block; border: 0; }
  .cp-etapes svg { width: 100%; margin: 0; }
  .cp-etapes div { padding: 24px 16% 40px; color: var(--cp-ciel); } /* 16 % : aligné sur les murs du dessin, donc sur la marge */
  .cp-etapes h3 { font-size: min(1.9rem, 1.9vw); }
  .cp-etapes p { margin-top: 10px; }
  .cp-delai { margin-top: 20px !important; }

  .cp-questions { display: grid; grid-template-columns: 5fr 7fr; gap: 72px; padding: 120px var(--cp-m) 130px; }
  .cp-questions h2 { font-size: clamp(3rem, 5vw, 5rem); }
  .cp-liste { margin: 0 !important; }
  .cp-liste summary { font-size: 1.6rem; min-height: 78px; }
  .cp-liste p { font-size: 1.0625rem; }

  .cp-txt { display: grid; grid-template-columns: 7fr 5fr; gap: 0 64px; align-items: end; padding-bottom: 56px; }
  .cp-txt h2 { font-size: calc(var(--cp-u) * 124); line-height: .86; }
  .cp-txt p { margin: 0; font-size: 1.125rem; }
  .cp-txt .cp-lien { font-size: 1.75rem; }
  .cp-libre { grid-template-columns: 3fr 6fr 3fr; }
  .cp-voisin { display: flex; }
  .cp-voisin .cp-ens { padding: 18px 22px; }
  .cp-ens strong { font-size: calc(var(--cp-u) * 34); }
  .cp-nom { display: block; background: var(--cp-encre); padding: 30px 48px 26px; font: 800 calc(var(--cp-u) * 76)/1 var(--cp-serif); letter-spacing: -.025em; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .cp-form { padding: 36px 48px 48px; grid-template-columns: 1fr 1fr; gap: 20px 24px; }
  .cp-large { grid-column: 1 / -1; }
  .cp-merci { padding: 48px; }
  .cp-bas { grid-template-columns: 5fr 3fr 4fr; gap: 20px 64px; padding: 56px var(--cp-m) 40px; align-items: start; }
  .cp-bas .cp-nv { display: grid; grid-template-columns: 1fr 1fr; }
  .cp-bas .cp-leg { display: block; }
  .cp-fin { grid-column: 1 / -1; }
}
@media (min-width: 1000px) and (max-width: 1219px) {
  .cp-page h1 { font-size: calc(var(--cp-u) * 66); }
  .cp-mots p { max-width: 19em; margin-top: 14px; }
  .cp-actions { flex-direction: column; align-items: flex-start; gap: 2px; margin-top: 14px; }
}
`;
  document.head.appendChild(s);
}
ensureEditorialCSS();

// ─── Réglages à compléter par Edgar (vide = l'élément n'est pas affiché) ─────
const E_PHONE = ''; // ex. '06 12 34 56 78' → affiche un lien d'appel dans Contact
const E_BOOKING_URL = ''; // ex. 'https://cal.com/…' → affiche « Réserver un créneau »

// ════════════════════════════════════════════════════════════════════════════
// TEXTES — tout le contenu de la page d'accueil est ici
// (sauf les légendes des six concepts, dans CP_PROJECTS de shared.jsx).
// Les espaces avant « ? : € % » et après les nombres sont insécables (Alt + espace).
// ════════════════════════════════════════════════════════════════════════════
const E_COPY = {
  nav: [{
    label: 'Exemples',
    href: '#travaux'
  }, {
    label: 'Prix',
    href: '#services'
  }, {
    label: 'Méthode',
    href: '#methode'
  }, {
    label: 'Questions',
    href: '#faq'
  }],
  navCta: 'Me contacter',
  hero: {
    title: ['Je crée le site web', 'de votre cabinet,', 'de votre atelier ou', 'de votre restaurant.'],
    sub: 'Dès 890 €, prix fixé avant de commencer. Je m’appelle Edgar Jacquemart, je travaille seul, à Clamart, et c’est moi qui vous réponds. Je m’occupe aussi de votre référencement sur Google.',
    cta: 'Parler de votre projet',
    cta2: 'Voir les six exemples'
  },
  travaux: {
    title: 'Six sites à ouvrir et à parcourir.',
    note: 'Ce sont des concepts que j’ai créés pour montrer ce que je fais. Les établissements sont inventés, les sites se parcourent comme des vrais.',
    open: 'Voir le site',
    all: 'Voir toute la galerie'
  },
  about: {
    title: ['Corvee Paper, c', '’', 'est moi.'],
    // l'apostrophe est isolée pour régler son espacement
    points: ['Je m’appelle Edgar Jacquemart. Je dessine votre site, je le construis et je le mets en ligne.', 'Je suis basé à Clamart et je me déplace dans les Hauts-de-Seine et à Paris. Ailleurs, on se parle par téléphone ou en visio.', 'Le nom de domaine est à votre nom. Une fois le site livré et réglé, il vous appartient.']
  },
  services: {
    title: 'Ce que je fais, et à quel prix.',
    // `format` doit exister à l'identique dans contact.formats : il préremplit « Type de projet ».
    cards: [{
      t: 'Refonte',
      s: 'Vous avez déjà un site',
      d: 'Il a vieilli, s’affiche mal sur téléphone ou ne vous amène personne. Je le reprends entièrement.',
      from: 'dès 890 €',
      format: 'Refonte · dès 890 €',
      cta: 'Demander un devis',
      pour: ' pour une refonte'
    }, {
      t: 'Création',
      s: 'Vous partez de zéro',
      d: 'Vous vous lancez ou vous n’avez jamais eu de site. Je m’occupe de tout.',
      from: 'dès 890 €',
      format: 'Création · dès 890 €',
      cta: 'Demander un devis',
      pour: ' pour une création'
    }, {
      t: 'Référencement',
      s: 'On ne vous trouve pas sur Google',
      d: 'Je complète votre fiche Google, je corrige vos coordonnées dans les annuaires et je mets en place une façon simple de demander des avis à vos clients. Je ne promets pas une place sur Google : je mesure les appels et les demandes d’itinéraire.',
      from: 'dès 290 €',
      format: 'Référencement · dès 290 €',
      cta: 'Demander un devis',
      pour: ' pour le référencement'
    }, {
      t: 'Application',
      s: 'Un outil sur mesure',
      d: 'Prise de rendez-vous, espace client, outil interne : un outil pensé pour votre façon de travailler.',
      from: 'sur devis',
      format: 'Application · sur devis',
      cta: 'En parler',
      pour: ' pour une application'
    }],
    includedTitle: 'Compris dans chaque site, dès 890 €',
    included: ['Un design sur mesure, pas un modèle', 'Une version ordinateur et une version téléphone', 'Un formulaire de contact et un bouton d’appel', 'Un nom de domaine à votre nom', 'La mise en ligne', 'Une base propre pour être trouvé sur Google', '30 minutes de prise en main', 'Un aller-retour de corrections à chaque étape'],
    footnote: 'Acompte de 40 % à la signature, solde à la livraison. Paiement en 3 fois sans frais possible.'
  },
  maintenance: {
    title: 'Et une fois le site en ligne ?',
    sub: 'Trois forfaits de suivi, sans engagement, résiliables à tout moment avec 30 jours de préavis.',
    tiers: [{
      t: 'Sérénité',
      price: '19 €/mois',
      d: 'Hébergement, sauvegardes, surveillance du site et 30 minutes de modifications par mois.'
    }, {
      t: 'Évolution',
      price: '49 €/mois',
      d: 'Tout Sérénité, plus 2 heures de modifications par mois et l’ajout de nouvelles sections à la demande.',
      reco: 'Celui que je conseille'
    }, {
      t: 'Croissance',
      price: '99 €/mois',
      d: 'Tout Évolution, plus une page ou un article par mois sur une question que vos clients se posent, et un point mensuel sur vos positions Google.'
    }],
    without: 'Sans forfait, le nom de domaine et l’hébergement sont à votre nom : vous les réglez directement et je vous remets les accès.'
  },
  process: {
    title: 'Quatre étapes, dans cet ordre.',
    steps: [{
      t: '1. On en parle',
      d: '30 minutes, par téléphone, en visio ou autour d’un café à Clamart. Vous repartez avec un devis et une date de livraison.'
    }, {
      t: '2. La maquette',
      d: 'Je vous montre à quoi ressemblera votre site avant de le construire. Vous validez, j’ajuste.'
    }, {
      t: '3. La construction',
      d: 'Je construis le site, puis vous l’essayez sur votre propre téléphone avant la mise en ligne.'
    }, {
      t: '4. La mise en ligne',
      d: 'Je mets le site en ligne à votre nom et je vous montre comment il marche. Je reste joignable ensuite.'
    }],
    // Seul endroit de la page où le délai figure. Doit rester aligné sur cgv.html.
    delay: 'Délai indicatif : 14 jours ouvrés, une fois vos textes, photos et accès reçus.'
  },
  faq: {
    title: 'Les questions qu’on me pose.',
    items: [['En quoi c’est différent d’un Wix ou d’un Squarespace ?', 'Avec ces outils, vous construisez le site vous-même, en général avec un abonnement. Ici, je le fais pour vous, sur mesure, et il vous appartient.'], ['Je n’ai ni logo ni photos. C’est bloquant ?', 'Non. Je compose avec ce que vous avez et je vous oriente vers des solutions simples pour le reste : une séance photo près de chez vous, un logo simple.'], ['Pourrai-je modifier le site moi-même ?', 'Selon le projet, je peux prévoir un espace simple pour modifier vous-même textes, photos, horaires et tarifs. Sinon, je fais les modifications pour vous avec un forfait de suivi.'], ['Le référencement Google est-il garanti ?', 'Personne ne peut le garantir honnêtement. Je livre une base saine : pages rapides, structure propre, textes bien organisés. Le reste se construit dans la durée.'], ['Et si je ne suis pas satisfait ?', 'Un aller-retour de corrections est compris à chaque étape. Au-delà, j’ajuste sans facturer si la cause vient de moi.']]
  },
  contact: {
    title: 'Parlons de votre projet.',
    sub: '30 minutes d’échange, gratuites et sans engagement. Je réponds sous 24 heures ouvrées. Si je ne suis pas le bon choix pour vous, je vous le dis franchement.',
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
    call: 'Appeler',
    book: 'Réserver un créneau'
  },
  footer: {
    blurb: 'Sites web sur mesure et référencement Google pour praticiens, artisans et restaurateurs indépendants. Basé à Clamart (92), j’interviens en Île-de-France et à distance partout en France.',
    legalLinks: [['Mentions légales', 'mentions-legales.html'], ['Politique de confidentialité', 'confidentialite.html'], ['Conditions générales de vente', 'cgv.html']],
    note1: '© 2026 Corvee Paper · SIRET 105 561 716 00017',
    note2: 'Fait à Clamart · Aucun cookie'
  }
};

// ─── Images des concepts (img/concept-<id>-<vue>-<largeur>.webp) ─────────────
const E_VUES = {
  telephone: {
    w: [240, 400, 780],
    ratio: 1688 / 780
  },
  'gros-plan': {
    w: [780],
    ratio: 640 / 780
  },
  // titre du concept, plein écran au téléphone
  ordinateur: {
    w: [1280, 1920],
    ratio: 1350 / 2160
  }
};
const E_RATIOS = {
  'brasa-gros-plan': 516 / 780,
  'brasa-telephone': 1624 / 780,
  'brasa-ordinateur': 1296 / 2160,
  'lacombe-ordinateur': 1080 / 2160
}; // recadrés
const cpImg = (id, vue) => {
  const {
    w,
    ratio
  } = E_VUES[vue];
  const max = w[w.length - 1];
  return {
    srcSet: w.map(n => `img/concept-${id}-${vue}-${n}.webp ${n}w`).join(', '),
    width: max,
    height: Math.round(max * (E_RATIOS[`${id}-${vue}`] || ratio))
  };
};
const cpSrc = (id, vue) => `img/concept-${id}-${vue}-${E_VUES[vue].w[0]}.webp`;

// La rue, du premier plan vers le fond. h : hauteur de la façade ; t / o : largeur
// utile de l'image au téléphone / à l'ordinateur (la perspective la réduit).
const E_RUE = [{
  id: 'lacombe',
  h: '100%',
  t: '47vw',
  o: '25vw'
}, {
  id: 'brasa',
  h: '91%',
  t: '34vw',
  o: '20vw'
}, {
  id: 'lune',
  h: '97%',
  t: '28vw',
  o: '17vw'
}, {
  id: 'comptoir',
  h: '88%',
  t: '24vw',
  o: '15vw'
}, {
  id: 'marchand',
  h: '100%',
  t: '21vw',
  o: '13vw'
}, {
  id: 'petrin',
  h: '93%',
  t: '18vw',
  o: '12vw'
}];

// Les façades de face. hm / ht / hd : hauteur de l'image au téléphone, à partir de
// 600 px (pleine largeur seulement) et à l'ordinateur ; large : à partir de quelle
// largeur d'écran la capture ordinateur remplace la capture téléphone.
const E_FACADES = [{
  id: 'lacombe',
  cls: 'cp-tel',
  hm: '60.5vw',
  ht: '49.9vw',
  hd: '71vw',
  base: 'gros-plan',
  large: '(min-width: 600px) and (max-width: 999px)'
}, {
  id: 'brasa',
  cls: 'cp-tel cp-ordi cp-bord',
  hm: '66vw',
  ht: '59vw',
  hd: '39.9vw',
  base: 'gros-plan',
  large: '(min-width: 600px)'
}, {
  id: 'marchand',
  cls: 'cp-bord',
  hm: '58vw',
  hd: '50vw'
}, {
  id: 'comptoir',
  cls: 'cp-ordi',
  hm: '58vw',
  hd: '41.6vw',
  large: '(min-width: 1000px)',
  c: '-39%'
}, {
  id: 'lune',
  cls: 'cp-ordi cp-bord',
  hm: '54vw',
  hd: '38vw',
  large: '(min-width: 1000px)'
}, {
  id: 'petrin',
  cls: '',
  hm: '58vw',
  hd: '43.4vw'
}];
const cpConcept = id => CP_PROJECTS.find(p => p.id === id);
function Metier({
  p
}) {
  return /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, "Concept."), " ", p.metier);
}
function Facade({
  f,
  t
}) {
  const p = cpConcept(f.id);
  const base = f.base || 'telephone';
  return /*#__PURE__*/React.createElement("article", {
    className: `cp-fac cp-inv ${f.cls}`,
    style: {
      '--hm': f.hm,
      '--ht': f.ht,
      '--hd': f.hd
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-ens"
  }, /*#__PURE__*/React.createElement("h3", null, p.name), /*#__PURE__*/React.createElement(Metier, {
    p: p
  })), /*#__PURE__*/React.createElement("div", {
    className: `cp-vit ${f.c ? 'cp-cale' : ''}`,
    style: {
      '--cm': f.c
    }
  }, /*#__PURE__*/React.createElement("picture", null, f.id === 'lacombe' && /*#__PURE__*/React.createElement("source", _extends({
    media: "(min-width: 1000px)",
    sizes: "34vw"
  }, cpImg(f.id, 'telephone'))), f.large && /*#__PURE__*/React.createElement("source", _extends({
    media: f.large,
    sizes: "(min-width: 1000px) 67vw, 100vw"
  }, cpImg(f.id, 'ordinateur'))), /*#__PURE__*/React.createElement("img", _extends({
    src: cpSrc(f.id, base)
  }, cpImg(f.id, base), {
    sizes: base === 'gros-plan' ? '100vw' : '(min-width: 1000px) 34vw, 50vw',
    alt: p.alt,
    loading: "lazy",
    decoding: "async"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "cp-seuil"
  }, /*#__PURE__*/React.createElement("p", null, p.montre), /*#__PURE__*/React.createElement("a", {
    className: "cp-lien",
    href: p.href
  }, t.open, /*#__PURE__*/React.createElement("span", {
    className: "sr-only"
  }, " ", p.name))));
}

// Façades voisines du formulaire (ordinateur seulement, décoratives).
function Voisin({
  id,
  hd
}) {
  const p = cpConcept(id);
  return /*#__PURE__*/React.createElement("div", {
    className: "cp-fac cp-voisin",
    "aria-hidden": "true",
    style: {
      '--hd': hd
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-ens"
  }, /*#__PURE__*/React.createElement("strong", null, p.name), /*#__PURE__*/React.createElement(Metier, {
    p: p
  })), /*#__PURE__*/React.createElement("div", {
    className: "cp-vit"
  }, /*#__PURE__*/React.createElement("img", _extends({
    src: cpSrc(id, 'telephone')
  }, cpImg(id, 'telephone'), {
    sizes: "25vw",
    alt: "",
    loading: "lazy",
    decoding: "async"
  }))));
}

// ─── En-tête : menu en ligne à l'ordinateur, panneau au téléphone ────────────
function Entete({
  t
}) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);

  // Échap ferme le menu et rend le focus au bouton.
  useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    /*#__PURE__*/
    // Sortir de l'en-tête au clavier referme le menu. relatedTarget est vide quand
    // on touche un lien dans Safari : ne rien faire alors, sinon le lien disparaît.
    React.createElement("header", {
      className: "cp-tete",
      onBlur: e => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }
    }, /*#__PURE__*/React.createElement("a", {
      className: "cp-logo",
      href: "#haut",
      "aria-label": "Corvee Paper, haut de page"
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 32 32",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "1",
      y: "1",
      width: "30",
      height: "30",
      rx: "9",
      fill: "none",
      stroke: "var(--cp-encre)",
      strokeWidth: "1.6"
    }), /*#__PURE__*/React.createElement("path", {
      fill: "var(--cp-encre)",
      d: "M15.1 19.62Q14.24 21.15 13.26 21.98Q12.29 22.81 11.13 22.81Q9.54 22.81 8.74 21.89Q7.94 20.96 7.94 19.2Q7.94 18.06 8.38 16.95Q8.82 15.84 9.6 14.92Q10.38 14.01 11.36 13.45Q12.35 12.9 13.44 12.9Q14.16 12.9 14.64 13.19Q15.12 13.49 15.37 13.89Q15.63 14.28 15.63 14.58Q15.63 14.94 15.33 15.1L14.49 15.63L13.27 13.74L13.25 13.72Q12.43 13.72 11.65 14.36Q10.86 15 10.35 16.04Q9.83 17.08 9.83 18.3Q9.83 19.72 10.37 20.49Q10.9 21.26 11.99 21.26Q12.54 21.26 13.22 20.92Q13.9 20.58 14.81 19.41H14.87Z"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "22",
      cy: "20.4",
      r: "2.9",
      fill: "var(--cp-bleu)"
    })), "Corvee Paper"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "cp-burger",
      ref: btnRef,
      "aria-controls": "cp-menu",
      "aria-expanded": open,
      "aria-label": open ? 'Fermer le menu' : 'Ouvrir le menu',
      onClick: () => setOpen(o => !o)
    }, /*#__PURE__*/React.createElement("svg", {
      width: "24",
      height: "20",
      viewBox: "0 0 24 20",
      "aria-hidden": "true",
      stroke: "currentColor",
      strokeWidth: "3"
    }, /*#__PURE__*/React.createElement("path", {
      d: open ? 'M4 2l16 16M20 2L4 18' : 'M0 3h24M0 10h24M0 17h24'
    }))), /*#__PURE__*/React.createElement("nav", {
      id: "cp-menu",
      "aria-label": "Menu",
      className: `cp-menu ${open ? 'cp-ouvert' : ''}`
    }, t.nav.map(n => /*#__PURE__*/React.createElement("a", {
      key: n.href,
      href: n.href,
      onClick: () => setOpen(false)
    }, n.label))), /*#__PURE__*/React.createElement("a", {
      className: "cp-btn",
      href: "#contact",
      onClick: () => setOpen(false)
    }, t.navCta))
  );
}

// ════════════════════════════════════════════════════════════════════════════
// FORMULAIRE DE CONTACT — envoi vers Formspree sans quitter la page.
// ════════════════════════════════════════════════════════════════════════════
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqejbpry';
function ContactForm({
  t,
  format,
  setFormat
}) {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [activite, setActivite] = useState(''); // s'affiche sur l'enseigne (ordinateur)
  const merciRef = useRef(null);
  const f = t.fields;
  const optional = /*#__PURE__*/React.createElement("span", null, f.optional);
  useEffect(() => {
    if (status === 'success') merciRef.current.focus();
  }, [status]);
  const onSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(e.target),
        headers: {
          'Accept': 'application/json'
        }
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch (_err) {
      setStatus('error');
    }
  };
  const nom = activite.trim();
  return /*#__PURE__*/React.createElement("div", {
    className: "cp-place cp-inv"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-nom",
    "aria-hidden": "true"
  }, nom ? nom[0].toUpperCase() + nom.slice(1) : f.activite), status === 'success' ? /*#__PURE__*/React.createElement("div", {
    className: "cp-merci",
    role: "status",
    tabIndex: -1,
    ref: merciRef
  }, /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("strong", null, "Demande re\xE7ue")), /*#__PURE__*/React.createElement("h3", null, "Merci. Je reviens vers vous sous 24 h."), /*#__PURE__*/React.createElement("p", null, "Si vous ne voyez pas ma r\xE9ponse, jetez un \u0153il aux ind\xE9sirables : j\u2019\xE9cris depuis contact@corveepaper.fr.")) : /*#__PURE__*/React.createElement("form", {
    className: "cp-form",
    onSubmit: onSubmit,
    action: FORMSPREE_ENDPOINT,
    method: "POST"
  }, /*#__PURE__*/React.createElement("input", {
    className: "cp-piege",
    type: "text",
    name: "_gotcha",
    tabIndex: -1,
    autoComplete: "off",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("input", {
    type: "hidden",
    name: "_subject",
    value: "[Corvee Paper] Nouveau lead"
  }), /*#__PURE__*/React.createElement("label", null, f.name, /*#__PURE__*/React.createElement("input", {
    name: "name",
    autoComplete: "name",
    required: true
  })), /*#__PURE__*/React.createElement("label", null, f.email, /*#__PURE__*/React.createElement("input", {
    name: "email",
    type: "email",
    autoComplete: "email",
    required: true
  })), /*#__PURE__*/React.createElement("label", null, f.activite, " ", optional, /*#__PURE__*/React.createElement("input", {
    name: "activite",
    placeholder: f.activitePlaceholder,
    value: activite,
    onChange: e => setActivite(e.target.value)
  })), /*#__PURE__*/React.createElement("label", null, f.format, /*#__PURE__*/React.createElement("select", {
    name: "format",
    value: format,
    onChange: e => setFormat(e.target.value)
  }, t.formats.map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o)))), /*#__PURE__*/React.createElement("label", {
    className: "cp-large"
  }, f.message, " ", optional, /*#__PURE__*/React.createElement("textarea", {
    name: "message"
  })), status === 'error' && /*#__PURE__*/React.createElement("p", {
    role: "alert",
    className: "cp-erreur cp-large"
  }, "Erreur d\u2019envoi. R\xE9essayez ou \xE9crivez directement \xE0 ", /*#__PURE__*/React.createElement("strong", null, "contact@corveepaper.fr"), "."), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "cp-btn cp-large",
    disabled: status === 'sending'
  }, status === 'sending' ? 'Envoi…' : t.send), /*#__PURE__*/React.createElement("p", {
    className: "cp-large"
  }, t.rgpd)));
}

// Une ligne de l'ardoise. Le lien préremplit « Type de projet » dans le formulaire.
function Tarif({
  c
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "cp-tarif"
  }, /*#__PURE__*/React.createElement("h3", null, c.t), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("b", null, c.from));
}
function Formule({
  c,
  setFormat
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "cp-q"
  }, /*#__PURE__*/React.createElement("strong", null, c.s), /*#__PURE__*/React.createElement("a", {
    className: "cp-lien",
    href: "#contact",
    onClick: () => setFormat(c.format)
  }, c.cta, /*#__PURE__*/React.createElement("span", {
    className: "sr-only"
  }, c.pour))), /*#__PURE__*/React.createElement("p", null, c.d));
}

// La même devanture à quatre moments : le terrain, le tracé, le gros œuvre, l'ouverture.
const E_CHANTIER = [/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
  d: "M16 110V92M84 110V92",
  stroke: "var(--cp-encre)",
  strokeWidth: "2.5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M16 96Q50 101 84 96",
  fill: "none",
  stroke: "var(--cp-bleu)",
  strokeWidth: "1.2"
})), /*#__PURE__*/React.createElement("g", {
  fill: "none",
  stroke: "var(--cp-bleu)",
  strokeWidth: "1.2",
  strokeDasharray: "4 3"
}, /*#__PURE__*/React.createElement("path", {
  d: "M16 110V16H84V110M16 38H84M24 110V48H56V92H24M64 110V48H78V110"
})), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
  fill: "var(--cp-encre)",
  fillRule: "evenodd",
  d: "M16 110V38H84V110H78V48H64V110H56V92H24V110ZM24 48V92H56V48Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M16 38V16H84V38",
  fill: "none",
  stroke: "var(--cp-bleu)",
  strokeWidth: "1.2",
  strokeDasharray: "4 3"
}), /*#__PURE__*/React.createElement("path", {
  d: "M34 110 44 28M42 110 52 28M35.5 98h8M37 86h8M38.5 74h8M40 62h8M41.5 50h8M43 38h8",
  stroke: "var(--cp-taupe)",
  strokeWidth: "2"
})), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
  fill: "var(--cp-encre)",
  d: "M16 16H84V110H16Z"
}), /*#__PURE__*/React.createElement("path", {
  fill: "var(--cp-bleu)",
  d: "M16 16H84V38H16Z"
}), /*#__PURE__*/React.createElement("path", {
  stroke: "var(--cp-ciel)",
  strokeWidth: "3.5",
  d: "M26 27H62"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "70",
  cy: "27",
  r: "2.6",
  fill: "var(--cp-ciel)"
}), /*#__PURE__*/React.createElement("path", {
  fill: "var(--cp-ciel)",
  d: "M24 48H56V92H24Z"
}), /*#__PURE__*/React.createElement("path", {
  fill: "var(--cp-taupe)",
  d: "M64 48H78V110H64Z"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "67.5",
  cy: "80",
  r: "1.3",
  fill: "var(--cp-encre)"
}))];

// ════════════════════════════════════════════════════════════════════════════
// LA PAGE
// ════════════════════════════════════════════════════════════════════════════
// Les identifiants de section (#travaux, #services, #faq, #manifeste…) sont visés
// depuis la galerie et d'anciens liens : ne pas les renommer.
function DirectionEditorial() {
  const t = E_COPY;
  const [format, setFormat] = useState(t.contact.formats[0]);

  // Arrivée sur une ancre (/#faq) : la section n'existait pas encore au chargement.
  useEffect(() => {
    const cible = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (cible) cible.scrollIntoView({
      behavior: 'instant'
    });
  }, []);
  const [refonte, creation, referencement, application] = t.services.cards;
  return /*#__PURE__*/React.createElement("div", {
    className: "cp-page"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#contenu",
    className: "sr-only cp-saut"
  }, "Aller au contenu"), /*#__PURE__*/React.createElement(Entete, {
    t: t
  }), /*#__PURE__*/React.createElement("main", {
    id: "contenu"
  }, /*#__PURE__*/React.createElement("section", {
    className: "cp-haut",
    id: "haut"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-mots"
  }, /*#__PURE__*/React.createElement("h1", null, t.hero.title.map(l => /*#__PURE__*/React.createElement(React.Fragment, {
    key: l
  }, /*#__PURE__*/React.createElement("span", null, l), ' '))), /*#__PURE__*/React.createElement("p", null, t.hero.sub), /*#__PURE__*/React.createElement("div", {
    className: "cp-actions"
  }, /*#__PURE__*/React.createElement("a", {
    className: "cp-btn",
    href: "#contact"
  }, t.hero.cta), /*#__PURE__*/React.createElement("a", {
    className: "cp-lien",
    href: "#travaux"
  }, t.hero.cta2))), /*#__PURE__*/React.createElement("div", {
    className: "cp-rue"
  }, /*#__PURE__*/React.createElement("a", {
    className: "cp-mur",
    href: "#travaux",
    "aria-label": t.hero.cta2
  }, E_RUE.map(r => /*#__PURE__*/React.createElement("span", {
    key: r.id,
    style: {
      '--h': r.h
    }
  }, /*#__PURE__*/React.createElement("img", _extends({
    src: cpSrc(r.id, 'telephone')
  }, cpImg(r.id, 'telephone'), {
    sizes: `(min-width: 1000px) ${r.o}, ${r.t}`,
    alt: ""
  })))))), /*#__PURE__*/React.createElement("p", {
    className: "cp-pied-rue"
  }, "Concepts : ", E_RUE.map(r => cpConcept(r.id).name).join(', '))), /*#__PURE__*/React.createElement("section", {
    id: "travaux",
    "aria-labelledby": "t-travaux"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-troncon"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-intro"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "t-travaux"
  }, t.travaux.title), /*#__PURE__*/React.createElement("p", null, t.travaux.note)), E_FACADES.map(f => /*#__PURE__*/React.createElement(Facade, {
    key: f.id,
    f: f,
    t: t.travaux
  }))), /*#__PURE__*/React.createElement("p", {
    className: "cp-galerie cp-inv"
  }, /*#__PURE__*/React.createElement("a", {
    className: "cp-lien",
    href: "portfolio/index.html"
  }, t.travaux.all))), /*#__PURE__*/React.createElement("section", {
    className: "cp-plaque",
    id: "apropos",
    "aria-labelledby": "manifeste"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    id: "manifeste"
  }, t.about.title[0], /*#__PURE__*/React.createElement("span", {
    className: "cp-apo"
  }, t.about.title[1]), t.about.title[2]), /*#__PURE__*/React.createElement("div", {
    className: "cp-col"
  }, t.about.points.map(p => /*#__PURE__*/React.createElement("p", {
    key: p
  }, p))))), /*#__PURE__*/React.createElement("section", {
    className: "cp-prix",
    id: "services",
    "aria-labelledby": "t-services"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-ardoise cp-inv"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "t-services"
  }, t.services.title), /*#__PURE__*/React.createElement("div", {
    className: "cp-deux"
  }, [refonte, creation, referencement, application].map(c => /*#__PURE__*/React.createElement("div", {
    key: c.t,
    className: `cp-ligne ${c === application ? 'cp-petite' : ''}`
  }, /*#__PURE__*/React.createElement(Tarif, {
    c: c
  }), /*#__PURE__*/React.createElement(Formule, {
    c: c,
    setFormat: setFormat
  })))), /*#__PURE__*/React.createElement("div", {
    className: "cp-compris"
  }, /*#__PURE__*/React.createElement("h3", null, t.services.includedTitle), /*#__PURE__*/React.createElement("ul", null, t.services.included.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, l))), /*#__PURE__*/React.createElement("p", {
    className: "cp-paye"
  }, t.services.footnote))), /*#__PURE__*/React.createElement("div", {
    className: "cp-suivi",
    id: "maintenance"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, t.maintenance.title), /*#__PURE__*/React.createElement("p", null, t.maintenance.sub)), /*#__PURE__*/React.createElement("ul", null, t.maintenance.tiers.map(m => /*#__PURE__*/React.createElement("li", {
    key: m.t
  }, /*#__PURE__*/React.createElement("h3", null, m.t), /*#__PURE__*/React.createElement("b", null, m.price), /*#__PURE__*/React.createElement("p", null, m.reco && /*#__PURE__*/React.createElement("em", null, m.reco), m.d)))), /*#__PURE__*/React.createElement("p", {
    className: "cp-sans"
  }, t.maintenance.without))), /*#__PURE__*/React.createElement("section", {
    className: "cp-methode",
    id: "methode",
    "aria-labelledby": "t-methode"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "t-methode"
  }, t.process.title), /*#__PURE__*/React.createElement("ol", {
    className: "cp-etapes"
  }, t.process.steps.map((s, i) => /*#__PURE__*/React.createElement("li", {
    key: s.t
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 110",
    "aria-hidden": "true"
  }, E_CHANTIER[i]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, s.t), /*#__PURE__*/React.createElement("p", null, s.d))))), /*#__PURE__*/React.createElement("p", {
    className: "cp-delai"
  }, t.process.delay)), /*#__PURE__*/React.createElement("section", {
    className: "cp-questions",
    id: "faq",
    "aria-labelledby": "t-faq"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "t-faq"
  }, t.faq.title), /*#__PURE__*/React.createElement("div", {
    className: "cp-liste"
  }, t.faq.items.map(([q, a]) => /*#__PURE__*/React.createElement("details", {
    key: q
  }, /*#__PURE__*/React.createElement("summary", null, q), /*#__PURE__*/React.createElement("p", null, a))))), /*#__PURE__*/React.createElement("section", {
    id: "contact",
    "aria-labelledby": "t-contact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cp-txt"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "t-contact"
  }, t.contact.title), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", null, t.contact.sub), /*#__PURE__*/React.createElement("a", {
    className: "cp-lien",
    href: "mailto:contact@corveepaper.fr"
  }, "contact@corveepaper.fr"), E_PHONE && /*#__PURE__*/React.createElement("a", {
    className: "cp-lien",
    href: 'tel:+33' + E_PHONE.replace(/\D/g, '').replace(/^0/, '')
  }, t.contact.call, " : ", E_PHONE), E_BOOKING_URL && /*#__PURE__*/React.createElement("a", {
    className: "cp-lien",
    href: E_BOOKING_URL
  }, t.contact.book))), /*#__PURE__*/React.createElement("div", {
    className: "cp-libre"
  }, /*#__PURE__*/React.createElement(Voisin, {
    id: "petrin",
    hd: "40vw"
  }), /*#__PURE__*/React.createElement(ContactForm, {
    t: t.contact,
    format: format,
    setFormat: setFormat
  }), /*#__PURE__*/React.createElement(Voisin, {
    id: "lune",
    hd: "36vw"
  })))), /*#__PURE__*/React.createElement("footer", {
    className: "cp-bas cp-inv"
  }, /*#__PURE__*/React.createElement("p", null, t.footer.blurb), /*#__PURE__*/React.createElement("ul", {
    className: "cp-nv"
  }, t.nav.map(n => /*#__PURE__*/React.createElement("li", {
    key: n.href
  }, /*#__PURE__*/React.createElement("a", {
    href: n.href
  }, n.label)))), /*#__PURE__*/React.createElement("ul", {
    className: "cp-leg"
  }, t.footer.legalLinks.map(([l, h]) => /*#__PURE__*/React.createElement("li", {
    key: h
  }, /*#__PURE__*/React.createElement("a", {
    href: h
  }, l)))), /*#__PURE__*/React.createElement("p", {
    className: "cp-fin"
  }, t.footer.note1, /*#__PURE__*/React.createElement("br", null), t.footer.note2)));
}
window.DirectionEditorial = DirectionEditorial;
