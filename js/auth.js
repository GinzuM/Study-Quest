// =========================================================================
// js/auth.js — Autenticação Estrita + Sessão Única + Recuperação de Senha
// =========================================================================

const SUPABASE_URL = 'https://sqhymzvkfqudmridwmop.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_flOOhNjr0YJ8es0EtyLG5w_csXqh0n_';

const SESSION_TOKEN_KEY = 'studylab_quest_session_token';
const SESSION_NOTICE_KEY = 'studylab_quest_session_notice';

const MSG_DISCONNECTED = 'Essa sessão foi iniciada em outro dispositivo.';
const MSG_PREV_CLOSED = 'A sessão anterior foi encerrada.';

let supabaseClient = null;
let sessionRealtimeChannel = null;
let sessionHeartbeatTimer = null;
let sessionVisibilityTimer = null;
let sessionVisibilityHandler = null;
let consecutiveSessionErrors = 0;
let isKickingOut = false;
let isLoggingIn = false;
let isRecoveryModeActive = false;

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

// =========================================================================
// NAVEGAÇÃO, VIEWS DE LOGIN E FEEDBACK
// =========================================================================
function isCurrentlyOnLoginPage() {
  const cleanPath = window.location.pathname.toLowerCase();
  return cleanPath.includes('/login') || cleanPath.includes('\\login') || !!document.getElementById('form-login');
}

function isRecoveryUrl() {
  const params = new URLSearchParams(window.location.search);
  const hash = (window.location.hash || '').toLowerCase();
  return isRecoveryModeActive || params.get('mode') === 'reset' || hash.includes('type=recovery');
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

function redirectToLogin(reason) {
  if (!isCurrentlyOnLoginPage()) {
    const suffix = reason ? `?reason=${encodeURIComponent(reason)}` : '';
    window.location.replace(getAppUrl('/pages/login.html') + suffix);
  }
}

function showFeedback(msg, tone = 'error') {
  const box = document.getElementById('auth-feedback');
  if (!box) return;
  box.textContent = msg;

  if (tone === true || tone === 'error') {
    box.className = 'p-3.5 rounded-2xl border text-xs font-bold text-center bg-red-500/20 text-red-300 border-red-500/40';
  } else if (tone === 'warn') {
    box.className = 'p-3.5 rounded-2xl border text-xs font-bold text-center bg-amber-500/20 text-amber-300 border-amber-500/40';
  } else {
    box.className = 'p-3.5 rounded-2xl border text-xs font-bold text-center bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
  }
}

function hideFeedback() {
  const box = document.getElementById('auth-feedback');
  if (box) box.classList.add('hidden');
}

function showSessionNoticeBanner(message) {
  if (!message || document.getElementById('session-notice-toast')) return;

  const toast = document.createElement('div');
  toast.id = 'session-notice-toast';
  toast.setAttribute('role', 'status');
  toast.className = 'fixed top-20 right-4 z-50 max-w-sm px-4 py-3 rounded-2xl bg-slate-900/95 border border-amber-400/60 shadow-2xl backdrop-blur-md flex items-center justify-between gap-3 text-xs font-bold';

  const textSpan = document.createElement('span');
  textSpan.textContent = message;
  textSpan.className = 'text-amber-300';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.textContent = 'Fechar';
  closeBtn.className = 'text-[11px] font-bold text-slate-400 hover:text-white shrink-0 cursor-pointer';
  closeBtn.addEventListener('click', () => toast.remove());

  toast.appendChild(textSpan);
  toast.appendChild(closeBtn);
  document.body.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 7000);
}

window.showAuthView = function(view) {
  const formLogin = document.getElementById('form-login');
  const formForgot = document.getElementById('form-forgot');
  const formReset = document.getElementById('form-reset-password');
  if (!formLogin) return;

  hideFeedback();
  formLogin.classList.toggle('hidden', view !== 'login');
  if (formForgot) formForgot.classList.toggle('hidden', view !== 'forgot');
  if (formReset) formReset.classList.toggle('hidden', view !== 'reset');
};

// =========================================================================
// CONTROLE DE SESSÃO ÚNICA GLOBAL (1 DISPOSITIVO E 1 SITE POR CONTA)
// =========================================================================
function generateSessionToken() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}

function getLocalSessionToken() {
  try { return localStorage.getItem(SESSION_TOKEN_KEY); } catch (e) { return null; }
}

function setLocalSessionToken(token) {
  try { localStorage.setItem(SESSION_TOKEN_KEY, token); } catch (e) {}
}

function clearLocalSessionToken() {
  try { localStorage.removeItem(SESSION_TOKEN_KEY); } catch (e) {}
}

function cleanupSessionWatchers() {
  if (sessionHeartbeatTimer) {
    clearInterval(sessionHeartbeatTimer);
    sessionHeartbeatTimer = null;
  }
  if (sessionVisibilityTimer) {
    clearTimeout(sessionVisibilityTimer);
    sessionVisibilityTimer = null;
  }
  if (sessionVisibilityHandler) {
    document.removeEventListener('visibilitychange', sessionVisibilityHandler);
    sessionVisibilityHandler = null;
  }
  if (sessionRealtimeChannel && supabaseClient) {
    try { supabaseClient.removeChannel(sessionRealtimeChannel); } catch (e) {}
    sessionRealtimeChannel = null;
  }
}

async function registerSingleSession(userId) {
  const previousLocalToken = getLocalSessionToken();

  let replacedPrevious = false;
  try {
    const { data: existing } = await supabaseClient
      .from('user_sessions')
      .select('session_token')
      .eq('user_id', userId)
      .maybeSingle();

    if (existing && existing.session_token && existing.session_token !== previousLocalToken) {
      replacedPrevious = true;
    }
  } catch (e) {}

  const token = generateSessionToken();
  setLocalSessionToken(token);

  const { error } = await supabaseClient
    .from('user_sessions')
    .upsert(
      { user_id: userId, session_token: token, updated_at: new Date().toISOString() },
      { onConflict: 'user_id' }
    );

  if (error) {
    clearLocalSessionToken();
    throw error;
  }

  try {
    await supabaseClient.auth.signOut({ scope: 'others' });
  } catch (e) {}

  return { replacedPrevious };
}

async function verifyDeviceSession(userId) {
  const localToken = getLocalSessionToken();
  if (!localToken) return 'mismatch';

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return 'transient_error';
  }

  const queryRemote = async () => {
    return await supabaseClient
      .from('user_sessions')
      .select('session_token')
      .eq('user_id', userId)
      .maybeSingle();
  };

  try {
    let { data, error } = await queryRemote();

    if (error) {
      // Confirma se a sessao ainda existe no servidor (evita expulsar por oscilacao de rede ou refresh em andamento)
      const { data: sessData, error: sessErr } = await supabaseClient.auth.getSession();
      if (!sessErr && !sessData?.session) {
        return 'mismatch';
      }
      await new Promise((r) => setTimeout(r, 1200));
      ({ data, error } = await queryRemote());
      if (error) return 'transient_error';
    }

    if (!data || !data.session_token) return 'mismatch';
    return data.session_token === localToken ? 'valid' : 'mismatch';
  } catch (e) {
    return 'transient_error';
  }
}

async function enforceDeviceSession(userId) {
  const status = await verifyDeviceSession(userId);
  if (status === 'valid') {
    consecutiveSessionErrors = 0;
    return true;
  }
  if (status === 'mismatch') {
    consecutiveSessionErrors = 0;
    await kickOutSession('session_replaced');
    return false;
  }
  consecutiveSessionErrors += 1;
  if (consecutiveSessionErrors >= 3) {
    consecutiveSessionErrors = 0;
    await kickOutSession('session_replaced');
    return false;
  }
  return true;
}

async function isCurrentDeviceSessionValid(userId) {
  const status = await verifyDeviceSession(userId);
  if (status === 'mismatch') return false;
  if (status === 'valid') {
    consecutiveSessionErrors = 0;
    return true;
  }
  return true;
}

async function kickOutSession(reason = 'session_replaced') {
  if (isKickingOut) return;
  isKickingOut = true;

  cleanupSessionWatchers();
  clearLocalSessionToken();
  window.currentSessionUser = null;

  if (supabaseClient) {
    try { await supabaseClient.auth.signOut({ scope: 'local' }); } catch (e) {}
  }

  if (isCurrentlyOnLoginPage()) {
    isKickingOut = false;
    window.showAuthView('login');
    if (reason === 'session_replaced') {
      showFeedback(MSG_DISCONNECTED, 'error');
    }
  } else {
    redirectToLogin(reason);
  }
}

function startSingleSessionWatcher(userId) {
  cleanupSessionWatchers();
  consecutiveSessionErrors = 0;

  sessionRealtimeChannel = supabaseClient
    .channel(`quest-single-session-${userId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'user_sessions',
        filter: `user_id=eq.${userId}`
      },
      (payload) => {
        const localToken = getLocalSessionToken();
        if (payload.eventType === 'DELETE') {
          kickOutSession('session_replaced');
          return;
        }
        const remoteToken = payload.new ? payload.new.session_token : '';
        if (remoteToken !== localToken) {
          kickOutSession('session_replaced');
        }
      }
    )
    .subscribe();

  sessionVisibilityHandler = () => {
    if (document.visibilityState === 'visible' && window.currentSessionUser) {
      if (sessionVisibilityTimer) clearTimeout(sessionVisibilityTimer);
      sessionVisibilityTimer = setTimeout(() => {
        if (window.currentSessionUser) {
          enforceDeviceSession(userId);
        }
      }, 1500);
    }
  };
  document.addEventListener('visibilitychange', sessionVisibilityHandler);

  sessionHeartbeatTimer = setInterval(() => {
    if (!window.currentSessionUser) return;
    enforceDeviceSession(userId);
  }, 60000);
}

// =========================================================================
// HANDLERS: LOGIN, ESQUECI A SENHA E REDEFINIÇÃO
// =========================================================================
window.handleLoginSubmit = async function(e) {
  if (e) e.preventDefault();
  const email = (document.getElementById('login-email')?.value || '').trim().toLowerCase();
  const password = document.getElementById('login-password')?.value || '';
  const btn = document.getElementById('btn-submit-login');

  if (!email || !password) {
    showFeedback('Informe e-mail e senha.', 'error');
    return false;
  }

  if (!supabaseClient || !isRealSupabaseConfigured) {
    showFeedback('Serviço de autenticação não configurado. Verifique as credenciais do Supabase.', 'error');
    return false;
  }

  isLoggingIn = true;
  const originalText = btn ? btn.textContent : 'Entrar';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Entrando...';
  }

  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error || !data?.session || !data?.user) {
      isLoggingIn = false;
      showFeedback('Falha no login: ' + (error?.message || 'Credenciais inválidas.'), 'error');
      if (btn) {
        btn.disabled = false;
        btn.textContent = originalText;
      }
      return false;
    }

    const { replacedPrevious } = await registerSingleSession(data.user.id);

    if (replacedPrevious) {
      try { sessionStorage.setItem(SESSION_NOTICE_KEY, MSG_PREV_CLOSED); } catch (e2) {}
      showFeedback(`${MSG_PREV_CLOSED} Redirecionando...`, 'warn');
      setTimeout(() => redirectToMainApp(), 700);
    } else {
      showFeedback('Login realizado! Redirecionando...', 'success');
      setTimeout(() => redirectToMainApp(), 150);
    }
  } catch (err) {
    isLoggingIn = false;
    try { await supabaseClient.auth.signOut({ scope: 'local' }); } catch (e2) {}
    showFeedback('Erro ao registrar sessão única. Verifique sua conexão e tente novamente.', 'error');
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }

  return false;
};

window.handleForgotPasswordSubmit = async function(e) {
  if (e) e.preventDefault();
  const email = (document.getElementById('forgot-email')?.value || '').trim().toLowerCase();
  const btn = document.getElementById('btn-submit-forgot');

  if (!email) {
    showFeedback('Informe o e-mail da sua conta.', 'error');
    return false;
  }

  if (!supabaseClient || !isRealSupabaseConfigured) {
    showFeedback('Serviço de autenticação não configurado.', 'error');
    return false;
  }

  const originalText = btn ? btn.textContent : 'Enviar link de redefinição';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Enviando...';
  }

  try {
    const redirectTo = getAppUrl('/pages/login.html') + '?mode=reset';
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo });

    if (error && (error.status === 429 || /rate limit/i.test(error.message || ''))) {
      showFeedback('Limite temporário de envios atingido. Aguarde alguns minutos e tente novamente.', 'error');
    } else {
      showFeedback('Se o e-mail estiver cadastrado, enviaremos um link de redefinição em instantes. Verifique também a caixa de spam.', 'success');
    }
  } catch (err) {
    showFeedback('Erro de conexão ao solicitar redefinição.', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }

  return false;
};

window.handleResetPasswordSubmit = async function(e) {
  if (e) e.preventDefault();
  const newPassword = document.getElementById('reset-password')?.value || '';
  const confirmPassword = document.getElementById('reset-password-confirm')?.value || '';
  const btn = document.getElementById('btn-submit-reset');

  if (newPassword.length < 8) {
    showFeedback('A nova senha deve ter no mínimo 8 caracteres.', 'error');
    return false;
  }

  if (newPassword !== confirmPassword) {
    showFeedback('As senhas digitadas não coincidem.', 'error');
    return false;
  }

  if (!supabaseClient || !isRealSupabaseConfigured) {
    showFeedback('Serviço de autenticação não configurado.', 'error');
    return false;
  }

  const originalText = btn ? btn.textContent : 'Salvar nova senha';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Atualizando senha...';
  }

  try {
    const { data, error } = await supabaseClient.auth.updateUser({ password: newPassword });
    if (error || !data?.user) {
      showFeedback('Não foi possível redefinir a senha. O link pode ter expirado; solicite um novo.', 'error');
      if (btn) {
        btn.disabled = false;
        btn.textContent = originalText;
      }
      return false;
    }

    isRecoveryModeActive = false;
    const { replacedPrevious } = await registerSingleSession(data.user.id);
    if (replacedPrevious) {
      try { sessionStorage.setItem(SESSION_NOTICE_KEY, MSG_PREV_CLOSED); } catch (e2) {}
    }
    showFeedback('Senha atualizada com sucesso. Redirecionando...', 'success');
    setTimeout(() => redirectToMainApp(), 300);
  } catch (err) {
    showFeedback('Erro ao salvar a nova senha. Tente solicitar um novo link.', 'error');
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }

  return false;
};

// =========================================================================
// GUARDA DE SESSÃO
// =========================================================================
async function checkSessionGuard() {
  purgeLegacySessionData();
  const onLogin = isCurrentlyOnLoginPage();

  if (!supabaseClient || !isRealSupabaseConfigured) {
    if (!onLogin) {
      redirectToLogin();
    } else {
      showFeedback('Configure SUPABASE_URL e SUPABASE_ANON_KEY válidas em js/auth.js.', 'error');
    }
    return;
  }

  if (onLogin) {
    const params = new URLSearchParams(window.location.search);
    if (isRecoveryUrl()) {
      isRecoveryModeActive = true;
      window.showAuthView('reset');
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (!session) {
        showFeedback('Link de redefinição inválido ou expirado. Solicite um novo link.', 'error');
      }
      return;
    }

    if (params.get('reason') === 'session_replaced') {
      showFeedback(MSG_DISCONNECTED, 'error');
    }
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

  if (!activeUser) {
    if (!onLogin) redirectToLogin();
    return;
  }

  const deviceValid = await isCurrentDeviceSessionValid(activeUser.id);
  if (!deviceValid) {
    if (onLogin) {
      clearLocalSessionToken();
      try { await supabaseClient.auth.signOut({ scope: 'local' }); } catch (e) {}
      return;
    }
    await kickOutSession('session_replaced');
    return;
  }

  if (onLogin) {
    redirectToMainApp();
    return;
  }

  window.currentSessionUser = activeUser;
  document.querySelectorAll('.user-display-email').forEach(el => {
    el.textContent = activeUser.email;
  });

  startSingleSessionWatcher(activeUser.id);

  if (typeof window.syncAuthenticatedUser === 'function') {
    window.syncAuthenticatedUser(activeUser);
  }

  try {
    const pendingNotice = sessionStorage.getItem(SESSION_NOTICE_KEY);
    if (pendingNotice) {
      sessionStorage.removeItem(SESSION_NOTICE_KEY);
      showSessionNoticeBanner(pendingNotice);
    }
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  if (supabaseClient) {
    supabaseClient.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        isRecoveryModeActive = true;
        if (isCurrentlyOnLoginPage()) {
          window.showAuthView('reset');
          showFeedback('Link validado. Defina sua nova senha abaixo.', 'success');
        } else {
          window.location.replace(getAppUrl('/pages/login.html') + '?mode=reset');
        }
        return;
      }

      if (event === 'SIGNED_OUT') {
        cleanupSessionWatchers();
        clearLocalSessionToken();
        window.currentSessionUser = null;
        if (!isKickingOut && !isLoggingIn && !isRecoveryModeActive) {
          redirectToLogin();
        }
      }
    });
  }

  checkSessionGuard();

  document.querySelectorAll('#btn-logout, .btn-logout').forEach(btn => {
    btn.addEventListener('click', async () => {
      isKickingOut = true;
      cleanupSessionWatchers();
      purgeLegacySessionData();
      const uid = window.currentSessionUser?.id;

      if (supabaseClient && isRealSupabaseConfigured) {
        if (uid) {
          try {
            await supabaseClient
              .from('user_sessions')
              .update({ session_token: '', updated_at: new Date().toISOString() })
              .eq('user_id', uid);
          } catch (e) {}
        }
        try { await supabaseClient.auth.signOut({ scope: 'local' }); } catch (e) {}
      }

      clearLocalSessionToken();
      redirectToLogin();
    });
  });
});
