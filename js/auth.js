// =========================================================================
// js/auth.js — Autenticação Estrita via Supabase (Compatível com Multi-Domínio)
// =========================================================================

const SUPABASE_URL = 'https://sqhymzvkfqudmridwmop.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_flOOhNjr0YJ8es0EtyLG5w_csXqh0n_';

let supabaseClient = null;
const isRealSupabaseConfigured =
  SUPABASE_URL.startsWith('https://') &&
  SUPABASE_URL.includes('.supabase.co') &&
  !SUPABASE_URL.includes('pending') &&
  !SUPABASE_URL.includes('COLE_AQUI') &&
  SUPABASE_ANON_KEY.length > 40;

try {
  if (window.supabase && isRealSupabaseConfigured) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
    window.supabaseClient = supabaseClient;
  }
} catch (err) {
  console.error('Erro ao iniciar cliente Supabase:', err);
}

// Limpa resíduos legados inseguros da versão anterior
function purgeLegacySessionData() {
  try { localStorage.removeItem('docslab_auth_session'); } catch (e) {}
  try { sessionStorage.removeItem('docslab_auth_session'); } catch (e) {}
  if (window.name && window.name.startsWith('DOCSLAB_SESSION:')) {
    window.name = '';
  }
}

function isCurrentlyOnLoginPage() {
  const cleanPath = window.location.pathname.toLowerCase();
  return cleanPath.includes('/login') || cleanPath.includes('\\login') || !!document.getElementById('form-login');
}

function getAppUrl(pathFromRoot) {
  if (window.location.protocol.startsWith('http')) {
    return window.location.origin + pathFromRoot;
  }
  return isCurrentlyOnLoginPage()
    ? (pathFromRoot === '/index.html' ? '../index.html' : 'login.html')
    : pathFromRoot.replace(/^\//, '');
}

function redirectToMainApp() {
  window.location.replace(getAppUrl('/index.html'));
}

function redirectToLogin() {
  if (!isCurrentlyOnLoginPage()) {
    window.location.replace(getAppUrl('/pages/login.html'));
  }
}

function showFeedback(msg, isError = true) {
  const box = document.getElementById('auth-feedback');
  if (!box) return;
  box.textContent = msg;
  box.className = isError
    ? 'p-3.5 rounded-2xl border text-xs font-bold text-center bg-red-500/20 text-red-300 border-red-500/40'
    : 'p-3.5 rounded-2xl border text-xs font-bold text-center bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
}

window.toggleAuthMode = function() {
  const formLogin = document.getElementById('form-login');
  const formRegister = document.getElementById('form-register');
  const toggleBtn = document.getElementById('toggle-auth-mode');
  if (!formLogin || !formRegister) return;

  const isLoginVisible = !formLogin.classList.contains('hidden');
  if (isLoginVisible) {
    formLogin.classList.add('hidden');
    formRegister.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = 'Já possui uma conta? Faça Login';
  } else {
    formRegister.classList.add('hidden');
    formLogin.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = 'Não tem uma conta? Cadastre-se gratuitamente';
  }
};

window.handleLoginSubmit = async function(e) {
  if (e) e.preventDefault();
  const email = (document.getElementById('login-email')?.value || '').trim().toLowerCase();
  const password = document.getElementById('login-password')?.value || '';
  const btn = document.getElementById('btn-submit-login');

  if (!email || !password) {
    showFeedback('Informe e-mail e senha.', true);
    return false;
  }

  if (!supabaseClient || !isRealSupabaseConfigured) {
    showFeedback('Serviço de autenticação não configurado. Verifique as credenciais do Supabase.', true);
    return false;
  }

  const originalText = btn ? btn.textContent : 'Entrar';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Entrando...';
  }

  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error || !data?.session || !data?.user) {
      showFeedback('Falha no login: ' + (error?.message || 'Credenciais inválidas.'), true);
      if (btn) {
        btn.disabled = false;
        btn.textContent = originalText;
      }
      return false;
    }

    showFeedback('Login realizado! Redirecionando...', false);
    setTimeout(() => redirectToMainApp(), 150);
  } catch (err) {
    showFeedback('Erro de conexão com o servidor de autenticação. Tente novamente.', true);
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }

  return false;
};

window.handleRegisterSubmit = async function(e) {
  if (e) e.preventDefault();
  const email = (document.getElementById('register-email')?.value || '').trim().toLowerCase();
  const password = document.getElementById('register-password')?.value || '';
  const btn = document.getElementById('btn-submit-register');

  if (!email || password.length < 6) {
    showFeedback('Informe um e-mail válido e senha com no mínimo 6 caracteres.', true);
    return false;
  }

  if (!supabaseClient || !isRealSupabaseConfigured) {
    showFeedback('Serviço de autenticação não configurado.', true);
    return false;
  }

  const originalText = btn ? btn.textContent : 'Criar Conta';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Criando conta...';
  }

  try {
    const redirectUrl = window.location.protocol.startsWith('http')
      ? window.location.origin + '/pages/login.html'
      : undefined;

    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: redirectUrl ? { emailRedirectTo: redirectUrl } : undefined
    });

    if (error) {
      showFeedback('Erro ao cadastrar: ' + error.message, true);
      if (btn) {
        btn.disabled = false;
        btn.textContent = originalText;
      }
      return false;
    }

    if (data?.session && data?.user) {
      showFeedback('Conta criada com sucesso! Redirecionando...', false);
      setTimeout(() => redirectToMainApp(), 200);
      return false;
    }

    showFeedback('Cadastro realizado. Confirme o link enviado ao seu e-mail antes de entrar.', false);
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  } catch (err) {
    showFeedback('Erro de conexão ao criar conta. Tente novamente.', true);
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }

  return false;
};

async function checkSessionGuard() {
  purgeLegacySessionData();
  const onLogin = isCurrentlyOnLoginPage();

  if (!supabaseClient || !isRealSupabaseConfigured) {
    if (!onLogin) {
      redirectToLogin();
    } else {
      showFeedback('Configure SUPABASE_URL e SUPABASE_ANON_KEY válidas em js/auth.js.', true);
    }
    return;
  }

  let activeUser = null;
  try {
    const { data: { session }, error } = await supabaseClient.auth.getSession();
    if (!error && session && session.user) {
      activeUser = { id: session.user.id, email: session.user.email };
    }
  } catch (err) {
    activeUser = null;
  }

  if (!activeUser && !onLogin) {
    redirectToLogin();
    return;
  }

  if (activeUser && onLogin) {
    redirectToMainApp();
    return;
  }

  if (activeUser && !onLogin) {
    window.currentSessionUser = activeUser;
    document.querySelectorAll('.user-display-email').forEach(el => {
      el.textContent = activeUser.email;
    });
    if (typeof window.syncAuthenticatedUser === 'function') {
      window.syncAuthenticatedUser(activeUser);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  checkSessionGuard();

  if (supabaseClient) {
    supabaseClient.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        window.currentSessionUser = null;
        redirectToLogin();
      }
    });
  }

  document.querySelectorAll('#btn-logout, .btn-logout').forEach(btn => {
    btn.addEventListener('click', async () => {
      purgeLegacySessionData();
      if (supabaseClient && isRealSupabaseConfigured) {
        try { await supabaseClient.auth.signOut(); } catch (e) {}
      }
      redirectToLogin();
    });
  });
});
