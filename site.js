// Shared Moonveil interactions — Supabase Discord sign-in.
(() => {
  "use strict";
  const config = {
    supabaseUrl: 'https://mbcifayiwcbkatgwbxbi.supabase.co',
    supabasePublishableKey: 'sb_publishable_ee4IiF4l-V4wvRLTtoj7UA_MZM1Ntu8',
    authRedirectUrl: 'https://www.moonveilgrimoire.com/',
    ...window.MOONVEIL_CONFIG
  };
  const dialog = document.querySelector('.dialog');
  const title = dialog?.querySelector('h2');
  const body = dialog?.querySelector('p');
  const loginButtons = [...document.querySelectorAll('[data-discord="login"]')];
  let client = null;
  let account = null;
  let busy = false;
  let initPromise;

  function showMessage(heading, message) {
    if (dialog && title && body) {
      title.textContent = heading;
      body.textContent = message;
      if (!dialog.open) dialog.showModal();
    } else {
      window.alert(heading + '\n' + message);
    }
  }

  function browserKey(key) {
    if (typeof key !== 'string' || key.includes('REPLACE_ME')) return false;
    if (key.startsWith('sb_publishable_')) return true;
    // Also allow the old public JWT "anon" key, but never service_role.
    try {
      const raw = key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(raw)).role === 'anon';
    } catch { return false; }
  }

  function configured() {
    try {
      const project = new URL(config.supabaseUrl);
      const callback = new URL(config.authRedirectUrl);
      return project.protocol === 'https:' &&
        !project.hostname.includes('your-project-ref') &&
        callback.protocol === 'https:' &&
        callback.origin === location.origin &&
        !callback.hostname.includes('your-username') &&
        browserKey(config.supabasePublishableKey);
    } catch { return false; }
  }

  function loadSdk() {
    if (window.supabase?.createClient) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      script.async = true;
      script.onload = () => window.supabase?.createClient ? resolve() : reject(new Error('SDK unavailable'));
      script.onerror = () => reject(new Error('SDK unavailable'));
      document.head.appendChild(script);
    });
  }

  function renderAccount() {
    const name = account?.user_metadata?.full_name ||
      account?.user_metadata?.preferred_username ||
      account?.user_metadata?.user_name ||
      'Discord account';
    for (const button of loginButtons) {
      button.textContent = account ? 'Logout' : 'Login';
      button.title = account ? 'Signed in as ' + name : 'Sign in with Discord';
      button.setAttribute('aria-label', account ? 'Log out of Moonveil' : 'Login with Discord');
      button.disabled = busy;
    }
  }

  function cleanOAuthUrl() {
    const url = new URL(location.href);
    for (const key of ['code', 'error', 'error_code', 'error_description']) {
      url.searchParams.delete(key);
    }
    if (url.hash.includes('access_token=') || url.hash.includes('error=')) url.hash = '';
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  async function initAuth() {
    if (!configured()) return;
    await loadSdk();
    client = window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey, {
      auth: {
        flowType: 'pkce',
        // Handle the callback explicitly once, below.
        detectSessionInUrl: false,
        persistSession: true,
        autoRefreshToken: true
      }
    });

    const params = new URL(location.href).searchParams;
    const fragment = new URLSearchParams(location.hash.slice(1));
    if (params.has('error') || params.has('error_code') || fragment.has('error')) {
      cleanOAuthUrl();
      showMessage('Discord sign-in', 'The sign-in was cancelled or could not be completed. Please try again.');
    } else if (params.has('code')) {
      const code = params.get('code');
      try {
        const { error } = await client.auth.exchangeCodeForSession(code);
        if (error) throw error;
        const { data, error: userError } = await client.auth.getUser();
        if (userError || !data.user) throw userError || new Error('No account found');
        account = data.user;
        const username = account.user_metadata?.full_name ||
          account.user_metadata?.preferred_username ||
          account.user_metadata?.user_name;
        showMessage('Welcome to Moonveil', username
          ? 'You are signed in as ' + username + '.'
          : 'Your Discord account is now signed in.');
      } catch {
        showMessage('Sign-in unsuccessful', 'Could not complete the Discord callback. Start a fresh login in this same browser and confirm the redirect settings.');
      } finally { cleanOAuthUrl(); }
    } else {
      const { data: { session } } = await client.auth.getSession();
      if (session) {
        const { data, error } = await client.auth.getUser();
        account = !error ? data.user : null;
      }
    }
    client.auth.onAuthStateChange((event, session) => {
      // Display only; any restricted backend data must enforce authorization via RLS.
      account = session?.user || null;
      renderAccount();
    });
    renderAccount();
  }

  function ready() {
    if (!initPromise) {
      initPromise = initAuth().catch(() => {
        client = null;
        account = null;
        initPromise = null;
        renderAccount();
      });
    }
    return initPromise;
  }

  for (const button of document.querySelectorAll('[data-discord]')) {
    button.addEventListener('click', async event => {
      event.preventDefault();
      if (button.dataset.discord === 'join') {
        if (config.discordInvite) location.assign(config.discordInvite);
        else showMessage('Join Moonveil', 'The Discord invitation has not been configured yet.');
        return;
      }
      if (busy) return;
      if (!configured()) {
        showMessage('Discord login', 'Discord login is not configured. Open the live website at https://www.moonveilgrimoire.com/ and check the public Supabase settings.');
        return;
      }
      busy = true;
      renderAccount();
      try {
        await ready();
        if (!client) throw new Error('Connection unavailable');
        if (account) {
          const { error } = await client.auth.signOut({ scope: 'local' });
          if (error) throw error;
          account = null;
          showMessage('Signed out', 'You have been signed out of Moonveil on this browser.');
        } else {
          const { error } = await client.auth.signInWithOAuth({
            provider: 'discord',
            options: { redirectTo: config.authRedirectUrl }
          });
          if (error) throw error;
        }
      } catch {
        showMessage('Discord login', 'Unable to complete the request. Check your internet connection and Supabase settings, then try again.');
      } finally {
        busy = false;
        renderAccount();
      }
    });
  }
  dialog?.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => dialog.close()));
  dialog?.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    }
  });

  const search = document.querySelector('#rule-search');
  if (search) {
    const groups = [...document.querySelectorAll('.rule-section')];
    const count = document.querySelector('#rule-count');
    const filter = () => {
      const q = search.value.trim().toLowerCase();
      let found = 0;
      groups.forEach(group => {
        let matches = 0;
        group.querySelectorAll('details').forEach(d => {
          const visible = !q || d.textContent.toLowerCase().includes(q);
          d.hidden = !visible;
          if (visible) { matches++; found++; }
        });
        group.hidden = matches === 0;
      });
      count.textContent = found + ' rules shown';
    };
    search.addEventListener('input', filter);
    filter();
    document.querySelector('#expand')?.addEventListener('click', () =>
      document.querySelectorAll('.rule-section details:not([hidden])').forEach(d => d.open = true));
    document.querySelector('#collapse')?.addEventListener('click', () =>
      document.querySelectorAll('.rule-section details').forEach(d => d.open = false));
  }
  ready();
})();

// Mobile navigation disclosure
(() => {
  const bar = document.querySelector('.navbar');
  const toggle = bar?.querySelector('.menu-toggle');
  const links = bar?.querySelector('#site-links');
  if (!toggle || !links) return;
  const mobile = window.matchMedia('(max-width:850px)');
  const expanded = () => toggle.getAttribute('aria-expanded') === 'true';
  const close = () => toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(!expanded())));
  document.addEventListener('click', event => {
    if (expanded() && !toggle.contains(event.target) &&
        (!links.contains(event.target) || event.target.closest('a, button'))) close();
  });
  document.addEventListener('focusin', event => {
    if (!links.contains(event.target) && !toggle.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded()) {
      close();
      toggle.focus();
    }
  });
  mobile.addEventListener('change', close);
  window.addEventListener('pageshow', close);
  bar.classList.add('enhanced');
})();
