// Adèle Marchand : la lettre de contact. Rien n'est envoyé, c'est une démonstration.
(() => {
  const form = document.getElementById('lettre');
  if (!form) return;
  const c = form.elements;
  const regles = {
    prenom: (v) => (v ? '' : 'Il manque votre prénom, ou le nom que vous voulez.'),
    mail: (v) => (/^\S+@\S+\.\S{2,}$/.test(v) ? '' : 'Il manque une adresse e-mail complète, pour que je puisse répondre.'),
  };
  const verifier = (id) => {
    const faute = regles[id](c[id].value.trim());
    document.getElementById('e-' + id).textContent = faute;
    c[id].setAttribute('aria-invalid', String(!!faute));
    return !faute;
  };
  Object.keys(regles).forEach((id) => c[id].addEventListener('input', () => { if (c[id].hasAttribute('aria-invalid')) verifier(id); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const faux = Object.keys(regles).filter((id) => !verifier(id));
    if (faux.length) return c[faux[0]].focus();

    const v = (id) => c[id].value.trim();
    const p = (texte, classe) => { const el = document.createElement('p'); el.textContent = texte; if (classe) el.className = classe; return el; };
    const fin = document.createElement('div');
    fin.className = 'envoyee';
    fin.tabIndex = -1;
    const titre = document.createElement('h2');
    titre.textContent = 'Cette lettre n’est pas partie.';
    const corps = document.createElement('div');
    corps.className = 'corps';
    corps.append(
      p('Bonjour Adèle,'),
      p(`Je m’appelle ${v('prenom')} et je voudrais vous voir ${v('lieu')}, plutôt ${v('moment')}.`),
      p(`Répondez-moi à ${v('mail')}${v('tel') ? ` ou, si vous préférez, au ${v('tel')}` : ''}.`));
    if (v('mot')) corps.append(p(v('mot')));
    const retour = document.createElement('button');
    retour.type = 'button';
    retour.className = 'bouton';
    retour.textContent = 'Reprendre la lettre';
    retour.addEventListener('click', () => { fin.remove(); form.hidden = false; c.prenom.focus(); });
    fin.append(titre, p('Vous êtes sur un site de démonstration\u00a0: rien n’a été envoyé ni conservé. Sur un vrai site, Adèle aurait reçu ceci et répondrait sous 72\u00a0heures.', 'aide'), corps, retour);
    form.hidden = true;
    form.after(fin);
    fin.focus();
  });
})();
