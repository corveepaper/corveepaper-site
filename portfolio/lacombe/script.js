// Cabinet Lacombe : le compteur de la séance (accueil) et la prise de rendez-vous simulée (contact).
(() => {
  // Accueil : la minute affichée suit la lecture. Sans JavaScript, le compteur reste sur 45.
  const chiffre = document.querySelector('.compteur b');
  if (chiffre) {
    const temps = [...document.querySelectorAll('.temps')];
    const suivre = () => {
      const ligne = innerHeight * 0.42;
      let minute = 0;
      for (const t of temps) {
        const r = t.getBoundingClientRect();
        const part = Math.min(1, Math.max(0, (ligne - r.top) / r.height));
        if (part > 0) minute = +t.dataset.debut + part * parseFloat(t.style.getPropertyValue('--duree'));
      }
      chiffre.textContent = Math.round(minute);
    };
    addEventListener('scroll', suivre, { passive: true });
    addEventListener('resize', suivre);
    suivre();
  }

  // Contact : motif, jour, heure, coordonnées. Rien n'est envoyé.
  const form = document.getElementById('rdv');
  if (!form) return;
  const $ = (id) => document.getElementById(id);
  const FERIES = ['1-1', '1-5', '8-5', '14-7', '15-8', '1-11', '11-11', '25-12'];
  const PAR_PAGE = 6, PAGES = 3;
  const jours = [];
  for (const d = new Date(); jours.length < PAR_PAGE * PAGES;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() && !FERIES.includes(`${d.getDate()}-${d.getMonth() + 1}`)) jours.push(new Date(d));
  }
  let page = 0, jour = 0;
  const motif = () => form.elements.motif.value && form.querySelector('[name=motif]:checked').dataset;
  const ecrire = (min) => `${Math.floor(min / 60)}\u00a0h${min % 60 ? '\u00a0' + String(min % 60).padStart(2, '0') : ''}`;
  const enLettres = (d) => d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  function montrerJours() {
    $('jours').innerHTML = jours.slice(page * PAR_PAGE, (page + 1) * PAR_PAGE).map((d, i) => {
      const n = page * PAR_PAGE + i;
      const f = (o) => d.toLocaleDateString('fr-FR', o);
      return `<div><input type="radio" name="jour" id="j${n}" value="${n}"${n === jour ? ' checked' : ''}>` +
        `<label for="j${n}">${f({ weekday: 'long' })}<b>${d.getDate()}</b>${f({ month: 'long' })}</label></div>`;
    }).join('');
    $('avant').hidden = page === 0;
    $('apres').hidden = page === PAGES - 1;
  }

  // Créneaux d'exemple : toujours les mêmes pour un même jour, certains sont déjà pris.
  function montrerHeures() {
    const d = jours[jour], duree = +motif().duree, libres = [];
    const plages = d.getDay() === 6 ? [[540, 780]] : [[510, 750], [840, 1170]];
    plages.forEach(([debut, fin]) => {
      for (let m = debut; m + duree <= fin; m += duree) if ((d.getDate() * 7 + m / 5) % 5 > 1) libres.push(m);
    });
    $('heures').innerHTML = libres.map((m) =>
      `<div><input type="radio" name="heure" id="h${m}" value="${m}"><label for="h${m}">${ecrire(m)}</label></div>`).join('');
    resumer();
  }

  function phrase() {
    const h = form.elements.heure && form.elements.heure.value;
    const m = motif();
    return `${m.nom}, ${enLettres(jours[jour])}${h ? ` à ${ecrire(+h)}` : ''}. ${m.duree}\u00a0min, ${m.prix}\u00a0€.`;
  }
  const resumer = () => { $('recap').textContent = phrase(); };

  form.addEventListener('change', (e) => {
    if (e.target.name === 'jour') jour = +e.target.value;
    if (e.target.name === 'jour' || e.target.name === 'motif') montrerHeures();
    if (e.target.name === 'heure') { $('e-heure').textContent = ''; resumer(); }
  });
  const tourner = (sens) => { page += sens; jour = page * PAR_PAGE; montrerJours(); montrerHeures(); $('j' + jour).focus(); };
  $('avant').addEventListener('click', () => tourner(-1));
  $('apres').addEventListener('click', () => tourner(1));

  const verifier = (champ) => {
    const v = champ.value.trim();
    const faute = champ.id === 'tel' ? (v.replace(/\D/g, '').length >= 10 ? '' : 'Indiquez un numéro à dix chiffres.')
      : (v.length > 1 ? '' : 'Indiquez votre prénom et votre nom.');
    $('e-' + champ.id).textContent = faute;
    champ.setAttribute('aria-invalid', String(!!faute));
    return !faute;
  };
  ['nom', 'tel'].forEach((id) => $(id).addEventListener('input', () => { if ($(id).hasAttribute('aria-invalid')) verifier($(id)); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const heure = form.elements.heure && form.elements.heure.value;
    $('e-heure').textContent = heure ? '' : 'Choisissez une heure.';
    const bons = ['nom', 'tel'].map((id) => verifier($(id)));
    if (!heure) return document.querySelector('[name=heure]').focus();
    if (!bons[0]) return $('nom').focus();
    if (!bons[1]) return $('tel').focus();
    const fin = document.createElement('div');
    fin.className = 'fini';
    fin.tabIndex = -1;
    fin.innerHTML = '<h2>C’est une démonstration</h2><p class="chapo" style="color:#fff"></p>' +
      '<p>Rien n’a été envoyé ni réservé. Sur un vrai site, Émilie recevrait votre demande et la confirmerait par téléphone.</p>' +
      '<button class="texte-bouton" type="button">Choisir un autre rendez-vous</button>';
    fin.querySelector('p').textContent = phrase();
    form.hidden = true;
    form.after(fin);
    fin.focus();
    fin.scrollIntoView({ block: 'center' });
    fin.querySelector('button').addEventListener('click', () => { fin.remove(); form.hidden = false; form.scrollIntoView(); });
  });

  const voulu = $('m-' + new URLSearchParams(location.search).get('motif'));
  if (voulu) voulu.checked = true;
  montrerJours();
  montrerHeures();
})();
