/* Google Analytics 4 do portfólio.
   Só liga com um ID de medição real e só no domínio juliocezardev.com.br.
   Sem anúncios, sem sinais do Google e sem personalização: só a contagem de visitas. */
(function () {
  var ID = 'G-9R58H4EQX8';
  if (!/^G-[A-Z0-9]{6,}$/.test(ID) || ID === 'G-XXXXXXXXXX') return;
  if (!/(^|\.)juliocezardev\.com\.br$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'granted'
  });
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
})();
