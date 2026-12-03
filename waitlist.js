// Envio do formulário da lista de espera para o Supabase (sem bibliotecas).
(function () {
  var form = document.getElementById('waitlist-form');
  if (!form) return;

  var status = document.getElementById('waitlist-status');
  var button = document.getElementById('waitlist-submit');
  var cfg = window.GALLUMENI_CONFIG || {};

  function show(message, ok) {
    status.textContent = message;
    status.className = 'text-sm font-sans ' + (ok ? 'text-ice' : 'text-red-300');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Campo escondido: se um robô preencher, ignoramos em silêncio.
    if (form.elements['website'].value) { show('Obrigada! Você está na lista.', true); return; }

    var nome = form.elements['nome'].value.trim();
    var email = form.elements['email'].value.trim();
    var perfil = form.elements['perfil'].value;

    if (nome.length < 2) { show('Conte seu nome para entrarmos em contato.', false); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { show('Confira o e-mail: ele parece incompleto.', false); return; }
    if (!form.elements['aceite'].checked) { show('Precisamos do seu aceite para guardar seus dados.', false); return; }

    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
      console.warn('Gallumeni: preencha SUPABASE_URL e SUPABASE_ANON_KEY em config.js.');
      show('O cadastro está temporariamente indisponível. Escreva para contato@gallumeni.com.br.', false);
      return;
    }

    button.disabled = true;
    show('Enviando...', true);

    fetch(cfg.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/waitlist', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': cfg.SUPABASE_ANON_KEY,
        'Authorization': 'Bearer ' + cfg.SUPABASE_ANON_KEY,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({ nome: nome, email: email, perfil: perfil, origem: 'site' })
    }).then(function (res) {
      if (res.status === 201 || res.status === 204) {
        form.reset();
        show('Obrigada, ' + nome.split(' ')[0] + '! Você está na lista. Avisamos assim que a Gallumeni abrir.', true);
      } else if (res.status === 409) {
        show('Este e-mail já está na lista. Avisamos assim que a Gallumeni abrir.', true);
      } else {
        show('Não conseguimos cadastrar agora. Tente de novo em instantes.', false);
      }
    }).catch(function () {
      show('Sem conexão no momento. Tente de novo em instantes.', false);
    }).finally(function () {
      button.disabled = false;
    });
  });
})();
