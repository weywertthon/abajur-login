let aceso = false;
 
  function toggleLamp() {
    aceso = !aceso;
 
    const wrap = document.getElementById('cord-wrap');
    wrap.classList.add('pulling');
    setTimeout(() => wrap.classList.remove('pulling'), 400);
 
    if (aceso) {
      document.body.classList.add('lit');
    } else {
      document.body.classList.remove('lit');
    }
  }
 
  function toggleSenha() {
    const input = document.getElementById('senha');
    const eye   = document.getElementById('eye');
    if (input.type === 'password') {
      input.type = 'text';
      eye.innerHTML = `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>`;
    } else {
      input.type = 'password';
      eye.innerHTML = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
    }
  }
 
  function entrar() {
    const btn = document.querySelector('.btn-login');
    btn.textContent = 'Entrando...';
    btn.style.opacity = '0.75';
    setTimeout(() => {
      btn.textContent = '✓ Acesso liberado!';
      btn.style.background = 'linear-gradient(135deg,#3a8a3a,#5ab05a)';
      btn.style.opacity = '1';
      setTimeout(() => {
        btn.textContent = 'Entrar';
        btn.style.background = '';
        btn.style.opacity = '';
      }, 2500);
    }, 1200);
  }