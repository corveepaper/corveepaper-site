/* Pétrin : démonstration, rien n'est envoyé.
   Tout part de l'heure de Nantes : la prochaine fournée, les jours et les créneaux de retrait. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ESP = '\u00a0';

  // ---- L'heure (?maintenant=2026-12-22T14:30 dans l'adresse permet de voir la page à un autre moment)
  const essai = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(new URLSearchParams(location.search).get('maintenant') || '');
  const morceaux = () => {
    if (essai) return essai.slice(1).map(Number);
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map(x => [x.type, x.value]));
    return [p.year, p.month, p.day, p.hour, p.minute].map(Number);
  };
  const [an, mois, jour, hh, mm] = morceaux();
  const minuit = Date.UTC(an, mois - 1, jour), maintenant = hh * 60 + mm;
  const enMinutes = h => { const [a, b] = h.split('h'); return a * 60 + +b; };
  const AVANCE = 30; // minutes entre la commande et le retrait
  const CRENEAUX = ['7h30', '9h30', '12h00', '15h30', '17h30'];

  // Les quatre prochains jours d'ouverture où l'on peut encore retirer une commande
  const jours = [];
  for (let i = 0; jours.length < 4; i++) {
    const d = new Date(minuit + i * 864e5), n = d.getUTCDay(), cle = d.toISOString().slice(0, 10);
    if (n === 1 || ['12-25', '01-01', '05-01'].includes(cle.slice(5))) continue; // fermé
    const dimanche = n === 0, fin = dimanche ? 780 : 1200;
    const creneaux = CRENEAUX.filter(h => enMinutes(h) < fin && (i > 0 || enMinutes(h) >= maintenant + AVANCE));
    const nom = new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', weekday: 'long' }).format(d);
    const j = { i, cle, dimanche, fin, creneaux, nom, dit: i === 0 ? 'aujourd’hui' : i === 1 ? 'demain' : nom,
      long: new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(d) };
    if (i === 0) jours.auj = j;
    if (creneaux.length) jours.push(j);
  }

  // ---- La commande, gardée d'une page à l'autre
  const CLE = 'petrin-commande';
  let commande = {};
  try { commande = JSON.parse(localStorage.getItem(CLE)) || {}; } catch { /* stockage indisponible : la commande vit le temps de la page */ }
  const nombre = () => Object.values(commande).reduce((a, b) => a + b, 0);
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(commande)); } catch { /* idem */ } };
  const changer = (id, n) => {
    n = Math.max(0, Math.min(20, n));
    if (n) commande[id] = n; else delete commande[id];
    garder();
    afficher();
  };
  const articles = n => n + ESP + (n > 1 ? 'articles' : 'article');

  const afficher = () => {
    const n = nombre();
    $$('[data-compte]').forEach(c => { c.hidden = !n; c.textContent = n; c.setAttribute('aria-label', articles(n)); });
    $$('[data-recap]').forEach(r => { r.hidden = !n || r.dataset.cache === '1'; $('[data-recap-texte]', r).textContent = articles(n); });
    $$('.pas').forEach(p => {
      const q = commande[p.dataset.id] || 0;
      if (p.dataset.q === String(q)) return;
      const ici = p.contains(document.activeElement);
      p.dataset.q = q; p.classList.toggle('vide', !q);
      p.innerHTML = q
        ? `<button type="button" data-d="-1" class="signe" aria-label="Retirer : ${p.dataset.nom}">−</button><span aria-live="polite">${q}</span><button type="button" data-d="1" class="signe" aria-label="Ajouter : ${p.dataset.nom}">+</button>`
        : `<button type="button" data-d="1" aria-label="Ajouter : ${p.dataset.nom}">Ajouter</button>`;
      if (ici) $('button:last-child', p).focus();
    });
    billet?.();
  };
  let billet = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('.pas button');
    if (b) { const id = b.parentElement.dataset.id; changer(id, (commande[id] || 0) + +b.dataset.d); }
  });

  // ---- Accueil : le tableau des fournées
  const fournees = $$('.fournee');
  if (fournees.length) {
    const auj = jours.auj, cuitAuj = f => auj && (!auj.dimanche || f.dataset.dimanche === '1');
    let prochaine = fournees.find(f => cuitAuj(f) && enMinutes(f.dataset.heure) > maintenant);
    const autreJour = prochaine ? null : jours.find(j => j.i > 0);
    if (!prochaine) prochaine = fournees[0];
    const reste = enMinutes(prochaine.dataset.heure) - maintenant;
    const dans = reste < 60 ? `${reste}${ESP}min` : `${Math.floor(reste / 60)}${ESP}h${reste % 60 ? ESP + String(reste % 60).padStart(2, '0') : ''}`;

    fournees.forEach(f => {
      const m = enMinutes(f.dataset.heure), jourF = autreJour || auj;
      f.dataset.etat = f === prochaine ? (autreJour ? `Prochaine fournée, ${autreJour.dit}` : `Prochaine fournée, dans ${dans}`)
        : jourF.dimanche && f.dataset.dimanche !== '1' ? 'pas le dimanche'
        : autreJour ? autreJour.dit
        : m <= maintenant ? 'sortie du four' : 'à venir';
      $('.f-etat', f).textContent = f.dataset.etat;
      // le premier retrait possible après cette fournée
      const j = jours.find(x => x.creneaux.some(h => enMinutes(h) >= enMinutes(f.dataset.creneau)) && (!x.dimanche || f.dataset.dimanche === '1'));
      const h = j.creneaux.find(x => enMinutes(x) >= enMinutes(f.dataset.creneau));
      const a = $('.bouton', f);
      a.textContent = `Réserver pour ${j.dit}, ${h}`;
      a.href = `commander.html#pain=${f.dataset.pain}&jour=${j.cle}&heure=${h}`;
    });
    const ouvrir = f => fournees.forEach(x => { x.classList.toggle('ouverte', x === f); $('button', x).setAttribute('aria-expanded', x === f); });
    ouvrir(prochaine);
    fournees.forEach(f => $('button', f).addEventListener('click', () => ouvrir(f)));

    $('[data-quand]').textContent = autreJour ? autreJour.dit : 'aujourd’hui';
    const suivant = jours.find(j => j.i > 0);
    $('[data-ouvert]').textContent = auj && maintenant < 420 ? 'Ouvre à 7h ce matin.'
      : auj && maintenant < auj.fin ? `Ouvert jusqu’à ${auj.fin / 60}h.${auj.creneaux.length ? '' : ` Les commandes en ligne reprennent pour ${suivant.dit}.`}` : `Ouvre ${suivant.dit} à 7h.`;
  }

  // ---- La carte : filtre
  const filtres = $$('[data-filtre]');
  filtres.forEach(b => b.addEventListener('click', () => {
    filtres.forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('[data-cat]').forEach(c => { c.hidden = b.dataset.filtre !== 'tout' && c.dataset.cat !== b.dataset.filtre; });
    const o = $('.ouverture'), bas = o.offsetTop + o.offsetHeight;
    if (scrollY > bas) scrollTo({ top: bas });
  }));

  // ---- Commander
  const form = $('#billet');
  if (form) {
    const P = Object.fromEntries($$('.rang').map(r => [r.dataset.id, { nom: r.dataset.nom, prix: +r.dataset.prix, dispo: enMinutes(r.dataset.dispo), sortie: r.dataset.dispo }]));
    Object.keys(commande).forEach(id => { if (!P[id]) delete commande[id]; });
    const euros = n => n.toFixed(2).replace('.', ',').replace(',00', '') + ESP + '€';

    // Arrivée depuis une fournée : le pain est déjà dans la commande, à l'heure voulue
    const h = new URLSearchParams(location.hash.slice(1));
    let choixJour = jours.find(j => j.cle === h.get('jour')), choixHeure = h.get('heure');
    if (P[h.get('pain')]) {
      if (!commande[h.get('pain')]) commande[h.get('pain')] = 1;
      garder();
      history.replaceState(null, '', location.pathname + location.search);
    }

    const tardif = () => Object.keys(commande).map(id => P[id]).reduce((a, p) => (!a || p.dispo > a.dispo ? p : a), null);
    const possibles = j => { const t = tardif(); return j.creneaux.filter(c => !t || enMinutes(c) >= t.dispo); };
    $('#b-jours').innerHTML = jours.map(j => `<label><input type="radio" name="jour" value="${j.cle}"><span>${j.i < 2 ? j.dit[0].toUpperCase() + j.dit.slice(1) : j.nom.slice(0, 3) + '.' + ESP + +j.cle.slice(8)}</span></label>`).join('');

    billet = () => {
      if (!choixJour) choixJour = jours.find(j => possibles(j).length) || jours[0];
      const ok = possibles(choixJour), t = tardif();
      if (!ok.includes(choixHeure)) choixHeure = ok.find(x => choixHeure && enMinutes(x) >= enMinutes(choixHeure)) || ok[0] || null;
      $(`#b-jours [value="${choixJour.cle}"]`).checked = true;
      const avait = document.activeElement?.name === 'heure';
      $('#b-heures').innerHTML = choixJour.creneaux.map(c => `<label><input type="radio" name="heure" value="${c}"${c === choixHeure ? ' checked' : ''}${ok.includes(c) ? '' : ' disabled'}><span>${c}</span></label>`).join('');
      if (avait) $('#b-heures input:checked')?.focus();
      $('#b-info').textContent = !ok.length ? `${t.nom} : pas de cuisson à temps ${choixJour.i < 2 ? choixJour.dit : 'ce ' + choixJour.nom}. Choisissez un autre jour.`
        : ok.length < choixJour.creneaux.length ? `${t.nom} : sortie du four à ${t.sortie}. Retrait possible à partir de ${ok[0]}.` : '';
      $('#b-quand').innerHTML = choixHeure ? `<i>${choixJour.i < 2 ? choixJour.dit : choixJour.nom}</i>${choixHeure}` : `<i>${choixJour.i < 2 ? choixJour.dit : choixJour.nom}</i>à choisir`;
      const lignes = Object.entries(commande).map(([id, q]) => `<li><span>${q} × ${P[id].nom}</span><span>${euros(q * P[id].prix)}</span></li>`).join('');
      const total = euros(Object.entries(commande).reduce((a, [id, q]) => a + q * P[id].prix, 0));
      $('#b-liste').innerHTML = lignes || '<li>Votre commande est vide. Ajoutez un pain ou une viennoiserie pour commencer.</li>';
      $('#b-total').textContent = total;
      if (nombre() && $('#b-erreur').dataset.de === 'vide') erreur('');
    };
    const erreur = (texte, de = '') => { const e = $('#b-erreur'); e.textContent = texte; e.dataset.de = de; form.nom.setAttribute('aria-invalid', de === 'nom'); };
    form.addEventListener('change', e => {
      if (e.target.name === 'jour') choixJour = jours.find(j => j.cle === e.target.value);
      if (e.target.name === 'heure') choixHeure = e.target.value;
      billet();
    });
    form.nom.addEventListener('input', () => { if ($('#b-erreur').dataset.de === 'nom' && form.nom.value.trim()) erreur(''); });
    let validee = {}; // la commande confirmée : elle quitte le panier, « Modifier » la remet
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!nombre()) return erreur('Ajoutez au moins un produit à votre commande.', 'vide');
      if (!choixHeure) return erreur('Choisissez un autre jour : ce pain ne sera pas cuit à temps.', 'heure');
      if (form.nom.value.trim().length < 2) { erreur('Indiquez le nom à donner au comptoir.', 'nom'); form.nom.focus(); return; }
      erreur('');
      $('#fait-jour').textContent = `Retrait ${choixJour.i === 0 ? 'aujourd’hui' : choixJour.long}`;
      $('#fait-heure').textContent = choixHeure;
      $('#fait-nom').textContent = `Au nom de ${form.nom.value.trim()}`;
      $('#fait-liste').innerHTML = $('#b-liste').innerHTML;
      $('#fait-total').textContent = $('#b-total').textContent;
      $('#commande').hidden = true; $('#fait').hidden = false;
      validee = commande; commande = {}; garder();
      $('.recap').dataset.cache = '1'; afficher(); scrollTo(0, 0); $('#fait').focus();
    });
    $('#fait-modifier').addEventListener('click', () => { commande = validee; garder(); $('#fait').hidden = true; $('#commande').hidden = false; $('.recap').dataset.cache = '0'; afficher(); scrollTo(0, 0); });
    // le rappel s'efface quand le billet est à l'écran
    new IntersectionObserver(([x]) => { if ($('#fait').hidden) { $('.recap').dataset.cache = x.isIntersecting ? '1' : '0'; afficher(); } }, { rootMargin: '0px 0px -120px' }).observe(form);
  }
  afficher();
})();
