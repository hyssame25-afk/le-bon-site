  const btnMenu = document.querySelector('.menu-btn');
  const menu = document.querySelector('nav ul');
  btnMenu.addEventListener('click', () => {
    const ouvert = menu.classList.toggle('ouvert');
    btnMenu.setAttribute('aria-expanded', ouvert);
  });
  
  const DEST = 'tokmerve.intelcia@gmail.com';
  const form = document.getElementById('form');
  if (form) {
  const err = document.getElementById('erreur');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const email = v('email'), tel = v('tel');
    let msg = '';
    if (!v('nom')) msg = 'Merci d\'indiquer votre nom.';
    else if (!email && !tel) msg = 'Merci de laisser votre e-mail ou votre téléphone.';
    else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg = 'L\'adresse e-mail semble incomplète.';
    else if (!v('message')) msg = 'Merci d\'écrire votre message.';
    if (msg) { err.textContent = msg; err.hidden = false; return; }
    err.hidden = true;
    const moyen = form.querySelector('input[name=moyen]:checked').value;
    const taches = [...form.querySelectorAll('#taches input:checked')].map(c => c.value).join(', ') || '-';
    const corps = `Nom : ${v('nom')}\nE-mail : ${email || '-'}\nTéléphone : ${tel || '-'}\nÊtre recontacté : ${moyen}\nDisponibilités : ${v('dispo') || '-'}\nBesoins : ${taches}\n\nMessage :\n${v('message')}`;
    location.href = `mailto:${DEST}?subject=${encodeURIComponent('Demande depuis le site : ' + v('nom'))}&body=${encodeURIComponent(corps)}`;
    document.getElementById('champs-form').hidden = true;
    document.getElementById('merci').hidden = false;
  });
  }

  // Barre fixe en bas sur telephone (sauf page contact)
  if (!document.getElementById('form')) {
    const barre = document.createElement('div');
    barre.className = 'barre-mobile';
    barre.innerHTML = '<a class="btn btn-plein" href="contact.html">Me parler de votre besoin</a>';
    document.body.appendChild(barre);
    document.body.classList.add('avec-barre');
    const appel = document.querySelector('.appel');
    const maj = () => {
      const bas = appel && appel.getBoundingClientRect().top < innerHeight;
      barre.classList.toggle('visible', scrollY > 500 && !bas);
    };
    addEventListener('scroll', maj, { passive: true });
    maj();
  }
