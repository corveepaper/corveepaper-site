/* Comptoir Vauban : démonstration, rien n'est envoyé.
   Les jours et les heures proposés sont ceux des services réellement ouverts, à l'heure de Paris. */
(() => {
  const params = new URLSearchParams(location.search || location.hash.slice(1));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Heure de Paris, quel que soit le fuseau du visiteur
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  const jourZero = new Date(Date.UTC(+p.year, p.month - 1, +p.day));
  const minutes = +p.hour * 60 + +p.minute;

  const FERMES = ['12-25', '01-01', '05-01'];
  const MIDI = ['12h00', '12h30', '13h00', '13h30'];
  const SOIR = ['19h30', '20h00', '20h30', '21h00', '21h30'];
  const enMinutes = h => { const [a, b] = h.split('h'); return a * 60 + +b; };
  const dit = (d, o) => new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', ...o }).format(d);

  const jours = [];
  for (let i = 0; jours.length < 10; i++) {
    const d = new Date(jourZero.getTime() + i * 864e5), n = d.getUTCDay();
    if (n < 2 || FERMES.includes(d.toISOString().slice(5, 10))) continue; // dimanche, lundi et grands jours fériés : fermé
    const libre = h => i > 0 || enMinutes(h) > minutes + 30; // une demi-heure d'avance au moins
    const midi = n === 6 ? [] : MIDI.filter(libre), soir = SOIR.filter(libre);
    if (!midi.length && !soir.length) continue;
    jours.push({ cle: d.toISOString().slice(0, 10), midi, soir, i,
      court: dit(d, { weekday: 'short' }), num: dit(d, { day: 'numeric' }), mois: dit(d, { month: 'short' }),
      long: dit(d, { weekday: 'long', day: 'numeric', month: 'long' }) });
  }
  const nomJour = j => j.i === 0 ? 'Aujourd’hui' : j.i === 1 ? 'Demain' : j.long[0].toUpperCase() + j.long.slice(1);

  // Accueil : prochain service
  const info = $('[data-jour]');
  if (info) {
    const j = jours[0], quand = j.midi.length ? 'à midi' : 'à 19h30';
    const n = jourZero.getUTCDay(), fin = n === 6 ? 1350 : 1320; // fin du service du soir : 22h, 22h30 le samedi
    const enSalle = j.i > 0 && n > 1 && !FERMES.includes(jourZero.toISOString().slice(5, 10)) && minutes < fin;
    info.textContent = enSalle ? 'Service du soir en cours. Prochaine table à réserver : ' + (j.i === 1 ? 'demain' : j.long) + ' ' + quand + '.'
      : j.i === 0 ? (j.midi.length ? 'Ouvert ce midi et ce soir.'.replace(' et ce soir', j.soir.length ? ' et ce soir' : '') : 'Ouvert ce soir dès 19h30.')
      : 'Prochain service : ' + (j.i === 1 ? 'demain' : j.long) + ' ' + quand + '.';
  }

  // Accueil et carte : la photo suit le plat pointé
  const change = (img, src, alt) => {
    if (!img || img.src === src) return;
    const n = new Image(); img.dataset.voulu = src;
    n.onload = () => { if (img.dataset.voulu !== src) return; img.removeAttribute('srcset'); img.src = src; img.alt = alt; img.classList.remove('neuve'); void img.offsetWidth; img.classList.add('neuve'); };
    n.src = src;
  };
  const grand = matchMedia('(min-width: 900px)');
  $$('.plat').forEach(a => ['mouseenter', 'focus'].forEach(e => a.addEventListener(e, () => {
    if (!grand.matches) return;
    change($('.flanc-photo img'), a.dataset.photo, a.dataset.legende);
    $('.flanc-photo figcaption').textContent = a.dataset.legende;
  })));
  $$('.mets').forEach(li => li.addEventListener('mouseenter', () => {
    if (!grand.matches) return;
    const cat = li.closest('.categorie');
    change($('.cat-photo img', cat), li.dataset.photo, li.dataset.alt);
    $('.cat-photo figcaption', cat).textContent = $('h3', li).textContent;
  }));

  // Accueil : réservation rapide
  const vite = $('[data-resa-vite]');
  if (vite) {
    const { jour, heure } = vite.elements;
    jour.innerHTML = jours.map(j => `<option value="${j.cle}">${nomJour(j)}</option>`).join('');
    const remplir = () => {
      const j = jours.find(x => x.cle === jour.value), garde = heure.value;
      const liste = [...j.midi, ...j.soir];
      heure.innerHTML = liste.map(h => `<option>${h}</option>`).join('');
      heure.value = liste.includes(garde) ? garde : j.soir.includes('20h00') ? '20h00' : liste[0];
    };
    jour.addEventListener('change', remplir); remplir();
    vite.addEventListener('submit', ev => { // après le # : le choix survit aux redirections du serveur
      ev.preventDefault(); location.href = 'reserver.html#' + new URLSearchParams(new FormData(vite));
    });
  }

  // Carte : filtre
  const filtres = $$('[data-filtre]');
  const filtrer = f => {
    filtres.forEach(b => b.setAttribute('aria-pressed', b.dataset.filtre === f));
    $$('[data-cat]').forEach(c => { c.hidden = f !== 'tout' && c.dataset.cat !== f; });
  };
  filtres.forEach(b => b.addEventListener('click', () => {
    filtrer(b.dataset.filtre);
    const haut = $('.filtres').offsetTop, ouv = $('.ouverture');
    if (scrollY > haut) scrollTo({ top: ouv.offsetTop + ouv.offsetHeight });
  }));

  // Page Réserver
  const resa = $('#resa');
  if (!resa) return;
  const e = resa.elements;
  const val = n => resa.querySelector(`input[name="${n}"]:checked`)?.value;
  $('#jours').innerHTML = jours.map(j => `<label><input type="radio" name="jour" value="${j.cle}" aria-label="${j.long}"><span>${j.i === 0 ? 'Auj.' : j.court}<b>${j.num}</b>${j.mois}</span></label>`).join('');

  const jourChoisi = () => jours.find(j => j.cle === val('jour'));
  const heures = voulue => {
    const j = jourChoisi(), liste = [...j.midi, ...j.soir];
    const h = liste.includes(voulue) ? voulue : j.soir.includes('20h00') ? '20h00' : liste[0];
    const bloc = (t, l) => l.length ? `<h3>${t}</h3><div class="cases">${l.map(x => `<label><input type="radio" name="heure" value="${x}"${x === h ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div>` : '';
    $('#heures').innerHTML = bloc('Déjeuner', j.midi) + bloc('Dîner', j.soir);
  };
  const dire = () => {
    const n = +val('couverts'), sept = n === 7;
    $('#tablee').hidden = !sept; $('#suite-resa').hidden = sept; $('#resume').hidden = sept;
    resa.classList.toggle('sept', sept);
    if (sept) return;
    $('#r-qui').textContent = `Une table pour ${n}`;
    $('#r-jour').textContent = jourChoisi().long;
    $('#r-heure').textContent = `à ${val('heure')}`;
  };

  const c = params.get('couverts');
  if (/^[1-7]$/.test(c || '')) resa.querySelector(`[name="couverts"][value="${c}"]`).checked = true;
  (resa.querySelector(`[name="jour"][value="${/^[\d-]+$/.test(params.get('jour') || '') ? params.get('jour') : 'x'}"]`) || $('[name="jour"]')).checked = true;
  heures(params.get('heure')); dire();
  resa.addEventListener('change', ev => { if (ev.target.name === 'jour') heures(val('heure')); dire(); });

  const REGLES = {
    nom: v => v.trim().length > 1 ? '' : 'Indiquez le nom de la réservation.',
    tel: v => v.replace(/\D/g, '').length >= 10 ? '' : 'Indiquez un numéro à 10 chiffres, pour vous joindre en cas d’imprévu.'
  };
  const verifier = n => {
    const m = REGLES[n](e[n].value);
    $('#e-' + n).textContent = m; e[n].setAttribute('aria-invalid', !!m);
    return !m;
  };
  Object.keys(REGLES).forEach(n => e[n].addEventListener('input', () => { if (e[n].getAttribute('aria-invalid') === 'true') verifier(n); }));

  resa.addEventListener('submit', ev => {
    ev.preventDefault();
    const faux = Object.keys(REGLES).filter(n => !verifier(n));
    if (faux.length) { e[faux[0]].focus(); return; }
    $('#merci-titre').textContent = `À bientôt, ${e.nom.value.trim()}`;
    $('#merci-phrase').textContent = `Une table pour ${val('couverts')}, ${jourChoisi().long} à ${val('heure')}.`;
    resa.hidden = true; $('#merci').hidden = false; scrollTo(0, 0); $('#merci').focus();
  });
  $('#modifier').addEventListener('click', () => { $('#merci').hidden = true; resa.hidden = false; scrollTo(0, 0); });
})();
