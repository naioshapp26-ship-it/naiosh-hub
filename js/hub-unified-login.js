/**
 * الدخول الموحد في صفحتي الدخول وإنشاء الحساب:
 * يعرض اسم النظام الذي سيعود إليه المستخدم، وينقل next بين الصفحتين.
 */
(() => {
  'use strict';

  const LABELS = {
    ERP: 'نايوش إي آر بي',
    LAW: 'نايوش لو',
    FIT: 'نايوش فيت',
    ACADEMY: 'أكاديمية نايوش',
  };

  const next = new URLSearchParams(window.location.search).get('next') || '';
  const active = next.startsWith('/sso/authorize?');

  window.HubUnifiedLogin = {
    active,
    next: active ? next : '',
    /** The authorize page reads the session from the cookie, so make sure it carries this token. */
    storeCookie(token) {
      if (!active || !token) return;
      const secure = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `hub_session=${encodeURIComponent(token)}; Path=/; SameSite=Lax; Max-Age=2592000${secure}`;
    },
  };
  if (!active) return;

  document.addEventListener('DOMContentLoaded', () => {
    const label = LABELS[new URLSearchParams(next.split('?')[1]).get('system')] || 'النظام';
    const onLogin = !!document.getElementById('loginForm');
    const subtitle = document.querySelector('.auth-subtitle');
    if (subtitle) {
      subtitle.textContent = onLogin
        ? `سجّل الدخول بحساب نايوش هوب للمتابعة إلى ${label}. حساب واحد لكل أنظمة نايوش.`
        : `أنشئ حساب نايوش هوب للمتابعة إلى ${label}. حساب واحد لكل أنظمة نايوش.`;
    }
    document.querySelectorAll('a[href="create-account.html"]').forEach((a) => {
      a.href = `create-account.html?next=${encodeURIComponent(next)}`;
    });
    document.querySelectorAll('a[href^="login.html"]:not(#successLoginBtn)').forEach((a) => {
      a.href = `login.html?next=${encodeURIComponent(next)}`;
    });
  });
})();
