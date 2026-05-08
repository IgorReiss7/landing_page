function setTab(el, type) {

  document
    .querySelectorAll('.contact-tab')
    .forEach(t => t.classList.remove('active'));

  el.classList.add('active');

  const sel = document.getElementById('interest-select');

  const map = {
    partner: 'Parceiro',
    investor: 'Investidor',
    user: 'Futuro usuário'
  };

  if (map[type]) {
    sel.value = map[type];
  }
}

function submitForm() {

  const inputs = document.querySelectorAll(
    '.contact-form input, .contact-form select, .contact-form textarea'
  );

  let ok = true;

  inputs.forEach(i => {
    if (!i.value) {
      ok = false;
    }
  });

  if (!ok) {
    alert('Preencha todos os campos.');
    return;
  }

  document.getElementById('form-fields').style.display = 'none';

  document.getElementById('success-msg').style.display = 'block';
}

document.querySelectorAll('a[href^="#"]').forEach(a => {

  a.addEventListener('click', e => {

    e.preventDefault();

    const el = document.querySelector(
      a.getAttribute('href')
    );

    if (el) {
      el.scrollIntoView({
        behavior: 'smooth'
      });
    }

  });

});