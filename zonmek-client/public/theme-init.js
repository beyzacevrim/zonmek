// Tema sınıfını ilk boyamadan önce uygular (yanıp sönmeyi önler). CSP: harici dosya.
try {
  var t = JSON.parse(localStorage.getItem('zonmek-ui') || '{}').state;
  var th = t && t.theme;
  if (th === 'dark' || (!th && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark');
  if (t && t.lang === 'en') document.documentElement.lang = 'en';
} catch (e) {}
