// Lune : la lune du jour, le planning de la semaine et la réservation (démonstration, rien n'est envoyé).
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const CLES = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];
  const AGE = { lun: .56, mar: .7, mer: .85, jeu: 1, ven: 1.15, sam: 1.3, dim: 1.44 };
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- date et heure de Lyon ---- */
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const base = Date.UTC(+p.year, p.month - 1, +p.day), auj = new Date(base).getUTCDay(), min = +p.hour * 60 + +p.minute;
  const ecart = (num) => (num - auj + 7) % 7;
  const date = (num) => {
    const e = ecart(num), t = new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(base + e * 864e5);
    const ferme = ['12-25', '01-01', '05-01'].includes(new Date(base + e * 864e5).toISOString().slice(5, 10));
    return { e, ferme, texte: t, titre: (e === 0 ? `Aujourd’hui, ${t}` : e === 1 ? `Demain, ${t}` : t[0].toUpperCase() + t.slice(1)) + (ferme ? '\u00a0: le studio est fermé' : '') };
  };

  /* ---- phases : contour de la partie sombre, de 0 (nouvelle) à 1 (pleine) puis 2 ---- */
  function ombre(a) {
    const f = a <= 1 ? a : 2 - a, r = (Math.abs(2 * f - 1) * 50).toFixed(2), s = a <= 1 ? 0 : 1;
    return `M50 0A50 50 0 0 ${s} 50 100A${r} 50 0 0 ${f > .5 ? 1 - s : s} 50 0Z`;
  }
  function glisser(trace, but) {
    const de = trace.age ?? but, t0 = performance.now();
    trace.age = but; cancelAnimationFrame(trace.tour);
    if (calme || de === but) { trace.setAttribute('d', ombre(but)); return; }
    const pas = (t) => {
      const x = Math.min(1, (t - t0) / 420), k = 1 - (1 - x) ** 3;
      trace.setAttribute('d', ombre(de + (but - de) * k));
      if (x < 1) trace.tour = requestAnimationFrame(pas);
    };
    trace.tour = requestAnimationFrame(pas);
  }

  // un cours déjà commencé aujourd'hui, ou un jour férié, n'est plus réservable
  const etat = (el, num) => date(num).ferme ? 'Fermé' : ecart(num) === 0 && +el.dataset.min <= min ? 'Terminé' : '';
  // jour affiché en arrivant : le premier où il reste un cours à réserver (les cours passés sont déjà marqués)
  const jourUtile = (listes) => [0, 1, 2, 3].map((k) => (auj + k) % 7)
    .find((n) => $('[data-min]:not(.complet)', listes.find((l) => +l.dataset.num === n))) ?? auj;

  /* ---- accueil ---- */
  if ($('[data-semaine]')) {
    const listes = $$('[data-liste]'), voile = $('[data-voile]'), boutons = $$('.jour');
    listes.forEach((l) => {
      const n = +l.dataset.num; $('[data-titre]', l).textContent = date(n).titre;
      $$('[data-min]', l).forEach((a) => {
        const dit = etat(a, n); if (!dit) return;
        a.removeAttribute('href'); a.classList.add('complet'); $('.e', a).textContent = dit;
        a.parentElement.classList.toggle('termine', dit === 'Terminé');
      });
    });
    const montrer = (cle) => {
      boutons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.jour === cle));
      listes.forEach((l) => { l.hidden = l.dataset.liste !== cle; });
      glisser(voile, AGE[cle]);
    };
    boutons.forEach((b) => b.addEventListener('click', () => montrer(b.dataset.jour)));
    montrer(CLES[jourUtile(listes)]);
  }

  /* ---- la semaine, page Cours ---- */
  $$('.colonne').forEach((c) => c.classList.toggle('ce-jour', +c.dataset.num === auj));
  $$('[data-filtre]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-filtre]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.filtre;
    $$('.colonne').forEach((c) => {
      const l = $$('li', c); l.forEach((x) => { x.hidden = f !== 'tout' && x.dataset.fam !== f; });
      c.classList.toggle('vide', l.every((x) => x.hidden));
    });
  }));

  /* ---- réservation ---- */
  const form = $('#resa');
  if (!form) return;
  const blocs = $$('.choix-cours'), lune = $('.resa-disque .ombre'), v = (n) => form.elements[n].value;
  const choisi = () => $('input[name=cours]:checked', form);
  lune.age = .02;
  blocs.forEach((b) => {
    const n = +b.dataset.num; $('[data-titre]', b).textContent = date(n).titre;
    $$('label', b).forEach((l) => { const dit = etat(l, n); if (!dit) return; l.classList.add('complet'); $('input', l).disabled = true; $('.e', l).textContent = dit; });
  });

  function prix() {
    const c = choisi(); if (!c || !v('venu')) return '';
    if (c.dataset.prix === '0') return 'tarif annoncé avec le thème';
    return c.dataset.prix === '5' ? '5\u00a0€' : v('venu') === 'non' ? '12\u00a0€, tarif première séance' : '24\u00a0€, ou une séance de votre carte';
  }
  const phrase = () => {
    const c = choisi(), b = blocs.find((x) => x.dataset.jour === v('jour')), d = date(+b.dataset.num);
    return `${c.dataset.nom}, ${d.texte} à ${c.dataset.h}`;
  };
  function suivre() {
    const j = v('jour'), c = choisi();
    blocs.forEach((b) => { b.hidden = b.dataset.jour !== j; });
    const etapes = [j, c, v('venu'), v('nom').trim(), form.elements.mail.checkValidity() && v('mail')].filter(Boolean).length;
    glisser(lune, [.02, .22, .42, .62, .82, 1][etapes]);
    if (c) { const t = phrase(), m = prix(); $('#recap').textContent = `${t}${m ? `. ${m[0].toUpperCase() + m.slice(1)}` : ''}.`; } else $('#recap').textContent = 'Choisissez un cours\u00a0: la lune se remplit à mesure que vous avancez.';
  }
  form.addEventListener('input', (e) => {
    if (e.target.name === 'jour' && choisi()) choisi().checked = false;
    if ($('#erreur').textContent) $('#erreur').textContent = '';
    suivre();
  });

  const q = location.hash.match(/^#(\w{3})-(\d{3,4})$/);
  const voulu = q && $(`input[value="${q[1]}-${q[2]}"]`, form);
  $(`input[name=jour][value=${voulu ? q[1] : CLES[jourUtile(blocs)]}]`, form).checked = true;
  if (voulu && !voulu.disabled) voulu.checked = true;
  suivre();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const manque = !choisi() ? ['Choisissez un cours.', $('.choix-cours:not([hidden]) input:not(:disabled)')]
      : !v('venu') ? ['Dites-nous si c’est votre première fois.', $('input[name=venu]')]
      : !v('nom').trim() ? ['Il manque votre nom.', form.elements.nom]
      : !v('mail') || !form.elements.mail.checkValidity() ? ['Il manque une adresse e-mail valide.', form.elements.mail] : null;
    if (manque) { $('#erreur').textContent = manque[0]; (manque[1] || form.elements.jour[0]).focus(); return; }
    const prenom = v('nom').trim().split(/\s+/)[0], b = blocs.find((x) => x.dataset.jour === v('jour')), d = date(+b.dataset.num);
    $('#fin-titre').textContent = `À ${d.e === 0 ? 'tout à l’heure' : d.e === 1 ? 'demain' : JOURS[+b.dataset.num]}, ${prenom}.`;
    $('#fin-recap').textContent = `${phrase()}, au 34 montée de la Grande Côte. ${prix()[0].toUpperCase() + prix().slice(1)}, à régler sur place.`;
    form.hidden = true; $('#fin').hidden = false; $('#recap').textContent = 'La lune est pleine.';
    glisser(lune, 1); $('#fin').focus({ preventScroll: true }); $('.resa').scrollIntoView();
  });
  $('#recommencer').addEventListener('click', () => {
    form.reset(); form.hidden = false; $('#fin').hidden = true;
    $(`input[name=jour][value=${CLES[jourUtile(blocs)]}]`, form).checked = true; suivre(); $('.resa').scrollIntoView();
  });
})();
