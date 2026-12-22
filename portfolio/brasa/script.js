// Brasa : panier partagé entre les pages, créneaux de retrait, état ouvert ou fermé.
(() => {
  const PLATS = {
    classique: ['Le Classique', 12], braise: ['La Braise', 13], bistrot: ['Le Bistrot', 14], champignon: ['Le Champignon', 12], triple: ['Le Triple', 16],
    frites: ['Frites maison', 4], fritesbrasa: ['Frites Brasa', 7], onion: ['Onion rings', 6], tenders: ['Tenders', 8],
    sbrasa: ['Sauce Brasa', 1], chipotle: ['Chipotle', 1], truffe: ['Mayo truffe', 1.5], ranch: ['Ranch fumé', 1],
    cookie: ['Cookie maison', 3], shake: ['Milkshake', 6], limonade: ['Limonade maison', 4],
  };
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const euros = (n) => (Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')) + '\u00a0€';
  const heure = (m) => `${Math.floor(m / 60)}\u00a0h${m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''}`;

  /* ---- panier ---- */
  const CLE = 'brasa-panier';
  let panier = {};
  const lire = () => { try { panier = JSON.parse(sessionStorage.getItem(CLE)) || {}; } catch { panier = {}; } };
  const garder = () => { try { sessionStorage.setItem(CLE, JSON.stringify(panier)); } catch { /* navigation privée */ } };
  // une formule est rangée sous « f:burger:boisson »
  const fiche = (id) => {
    if (!id.startsWith('f:')) return PLATS[id];
    const [, b, v] = id.split(':');
    return PLATS[b] && [`Formule ${PLATS[b][0]}, frites, ${v.toLowerCase()}`, 17];
  };
  const compte = () => Object.values(panier).reduce((s, n) => s + n, 0);
  const total = () => Object.entries(panier).reduce((s, [id, n]) => s + fiche(id)[1] * n, 0);
  const aFormule = () => Object.keys(panier).some((id) => id.startsWith('f:'));

  function changer(id, n) {
    panier[id] = (panier[id] || 0) + n;
    if (panier[id] <= 0) delete panier[id];
    garder(); afficher();
    $('#annonce').textContent = `${fiche(id)[0]} : ${panier[id] || 0} dans le panier. Total ${euros(total())}.`;
  }

  function afficher() {
    const n = compte();
    $$('.pas').forEach((p) => {
      const q = panier[p.dataset.id] || 0;
      $('.moins', p).hidden = $('.qte', p).hidden = !q;
      $('.qte', p).textContent = q;
    });
    $$('[data-commander]').forEach((a) => { a.textContent = n ? `Mon panier (${n})` : 'Commander'; });
    $$('[data-commander-long]').forEach((a) => { a.textContent = n ? `Voir mon panier, ${euros(total())}` : 'Commander à emporter'; });
    const page = !!$('#panier');
    $('[data-barre-texte]').textContent = n ? `Mon panier (${n})` : page ? 'Choisir mon heure' : 'Commander à emporter';
    $('[data-barre-total]').textContent = n ? euros(total()) : '';
    if (page) ticket();
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('.pas button, [data-ajout]');
    if (!b) return;
    if (b.dataset.ajout) {
      changer(b.dataset.ajout, 1);
      $('.etiquette-plus', b).textContent = '✓';
      setTimeout(() => { $('.etiquette-plus', b).textContent = '+'; }, 900);
      return;
    }
    const p = b.closest('.pas'), id = p.dataset.id;
    changer(id, b.classList.contains('plus') ? 1 : -1);
    if (b.hidden) $('.plus', p).focus();
  });

  /* ---- heures d'ouverture, à l'heure de Marseille ---- */
  const SERVICES = { 0: [[690, 870]], 1: [], 2: [[690, 870], [1110, 1380]], 3: [[690, 870], [1110, 1380]], 4: [[690, 870], [1110, 1380]], 5: [[690, 870], [1110, 1380]], 6: [[690, 1380]] };
  const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  function maintenant() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { jour: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: +p.hour * 60 + +p.minute };
  }
  const T = maintenant();
  const nomJour = (d) => (d === 0 ? 'aujourd’hui' : d === 1 ? 'demain' : JOURS[(T.jour + d) % 7]);

  // retraits : tous les quarts d'heure le midi, toutes les demi-heures ensuite, jusqu'à 30 min avant la fermeture
  function retraits(d) {
    const l = [];
    SERVICES[(T.jour + d) % 7].forEach(([o, f]) => {
      for (let m = o + 15; m <= f - 30; m += m < 840 ? 15 : 30) if (d || m >= T.min + 15) l.push(m);
    });
    return l;
  }
  const joursOuverts = () => { const l = []; for (let d = 0; l.length < 3 && d < 8; d++) if (retraits(d).length) l.push(d); return l; };

  function statut() {
    const s = SERVICES[T.jour].find(([o, f]) => T.min >= o && T.min < f);
    if (s) return `Ouvert, jusqu’à ${heure(s[1])}.`;
    const suite = SERVICES[T.jour].find(([o]) => o > T.min);
    if (suite) return `Ouvre à ${heure(suite[0])}.`;
    for (let d = 1; d < 8; d++) { const p = SERVICES[(T.jour + d) % 7][0]; if (p) return `Ouvre ${nomJour(d)} à ${heure(p[0])}.`; }
    return '';
  }
  $$('[data-statut]').forEach((n) => { n.textContent = statut(); });
  $(`[data-jour="${T.jour}"]`)?.classList.add('ce-jour');

  const zone = $('[data-creneaux]');
  if (zone) {
    const d = joursOuverts()[0], l = retraits(d).slice(0, 8);
    $('[data-creneaux-titre]').textContent = `Prochains retraits, ${nomJour(d)}`;
    zone.replaceChildren(...l.map((m) => { const a = document.createElement('a'); a.href = `commander.html#retrait-${d}-${m}`; a.textContent = heure(m); return a; }));
  }

  /* ---- filtre de la carte ---- */
  $$('[data-filtre]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-filtre]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    $$('[data-cat]').forEach((s) => { s.hidden = b.dataset.filtre !== 'tout' && s.dataset.cat !== b.dataset.filtre; });
    const haut = $('.filtre').offsetTop;
    if (scrollY > haut) scrollTo({ top: haut, behavior: 'instant' });
  }));

  /* ---- page Commander ---- */
  let choisi = null; // [jour, minute]
  const form = $('#panier');
  const permis = (d, m) => !aFormule() || (m < 900 && (T.jour + d) % 7 >= 2 && (T.jour + d) % 7 <= 5);

  function puce(nom, valeur, texte, coche, bloque) {
    const l = document.createElement('label'); l.className = 'puce';
    const i = document.createElement('input'); i.type = 'radio'; i.name = nom; i.value = valeur; i.checked = coche; i.disabled = bloque;
    const s = document.createElement('span'); s.textContent = texte;
    l.append(i, s); return l;
  }
  function horaires() {
    const jours = joursOuverts();
    const ok = (d) => retraits(d).some((m) => permis(d, m));
    if (!choisi || !jours.includes(choisi[0]) || !ok(choisi[0])) choisi = [jours.find(ok) ?? jours[0], null];
    const [d] = choisi, libres = retraits(d);
    if (choisi[1] === null || !libres.includes(choisi[1]) || !permis(d, choisi[1])) choisi[1] = libres.find((m) => permis(d, m));
    const maj = (s) => s[0].toUpperCase() + s.slice(1);
    $('#jours').replaceChildren(...jours.map((j) => puce('jour', j, maj(nomJour(j)), j === d, !ok(j))));
    const groupes = [['Midi', (m) => m <= 840], ['Après-midi', (m) => m > 840 && m < 1110], ['Soir', (m) => m >= 1110]];
    $('#heures').replaceChildren(...groupes.flatMap(([t, f]) => {
      const l = libres.filter((m) => f(m) && permis(d, m)); if (!l.length) return [];
      const p = document.createElement('p'); p.className = 'moment'; p.textContent = t;
      const z = document.createElement('div'); z.className = 'puces'; z.append(...l.map((m) => puce('heure', m, heure(m), m === choisi[1], false)));
      return [p, z];
    }));
    $('#note-formule').hidden = !aFormule();
  }
  function ticket() {
    const ids = Object.keys(panier);
    $('#lignes').replaceChildren(...ids.map((id) => {
      const li = document.createElement('li');
      li.innerHTML = '<span class="t-nom"></span><span class="t-pas"><button type="button">−</button><span></span><button type="button">+</button></span><span class="t-prix"></span>';
      $('.t-nom', li).textContent = fiche(id)[0];
      const [m, p] = $$('button', li);
      m.setAttribute('aria-label', `Retirer ${fiche(id)[0]}`); p.setAttribute('aria-label', `Ajouter ${fiche(id)[0]}`);
      m.onclick = () => { changer(id, -1); refocus(id, 0); }; p.onclick = () => { changer(id, 1); refocus(id, 1); };
      li.dataset.id = id; $('.t-pas span', li).textContent = panier[id]; $('.t-prix', li).textContent = euros(fiche(id)[1] * panier[id]);
      return li;
    }));
    $('#vide').hidden = ids.length > 0;
    $('#total').textContent = euros(total());
    if (ids.length) $('#erreur').textContent = '';
    horaires();
  }
  const refocus = (id, n) => { const li = $$('#lignes li').find((l) => l.dataset.id === id); (li ? $$('button', li)[n] : $('#panier h2')).focus?.(); };

  if (form) {
    const q = location.hash.match(/^#retrait-(\d+)-(\d+)$/); // heure choisie depuis l'accueil
    if (q) choisi = [+q[1], +q[2]];
    form.addEventListener('change', (e) => {
      if (e.target.name === 'jour') { choisi = [+e.target.value, null]; horaires(); $('#jours input:checked').focus(); }
      if (e.target.name === 'heure') choisi[1] = +e.target.value;
    });
    $('#formule').addEventListener('submit', (e) => {
      e.preventDefault();
      changer(`f:${e.target.b.value}:${e.target.v.value}`, 1);
      const b = $('button', e.target); b.textContent = 'Ajoutée'; setTimeout(() => { b.textContent = 'Ajouter la formule'; }, 1200);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nom = form.nom.value.trim();
      if (!compte()) { $('#erreur').textContent = 'Ton panier est vide : ajoute au moins un plat.'; return; }
      if (!nom) { $('#erreur').textContent = 'Il nous manque ton prénom.'; form.nom.focus(); return; }
      $('#fin-titre').textContent = `À ${choisi[0] === 0 ? 'tout de suite' : nomJour(choisi[0])}, ${nom} !`;
      $('#fin-recap').textContent = `${compte()} article${compte() > 1 ? 's' : ''}, ${euros(total())} à régler au comptoir. Retrait ${nomJour(choisi[0])} à ${heure(choisi[1])}, 12 cours Julien.`;
      form.hidden = true; $('#fin').hidden = false;
      panier = {}; garder(); afficher();
      document.body.classList.add('fini');
      $('#fin').focus({ preventScroll: true }); $('#fin').scrollIntoView({ block: 'center' });
    });
    $('#recommencer').addEventListener('click', () => { form.reset(); choisi = null; form.hidden = false; $('#fin').hidden = true; document.body.classList.remove('fini'); afficher(); scrollTo(0, 0); });
    $('[data-barre]').href = '#panier';
    new IntersectionObserver(([e]) => document.body.classList.toggle('panier-vu', e.isIntersecting), { rootMargin: '0px 0px -20% 0px' }).observe($('.cote'));
  }

  addEventListener('pageshow', () => { lire(); afficher(); });
})();
