// Page « Laisser un avis » : envoi sans quitter la page. Sans JavaScript, le formulaire part quand même.
(function () {
  var form = document.getElementById('avis');
  var merci = document.getElementById('merci');
  var erreur = form.querySelector('.erreur');
  var bouton = form.querySelector('button');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    erreur.hidden = true;
    bouton.disabled = true;
    bouton.textContent = 'Envoi…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.hidden = true;
        merci.hidden = false;
        merci.focus();
      })
      .catch(function () {
        erreur.hidden = false;
        bouton.disabled = false;
        bouton.textContent = 'Envoyer mon avis';
      });
  });
})();
