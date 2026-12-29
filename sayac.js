// Yılbaşı karı (29 Aralık - 1 Ocak). Odaklanma odasında çağrılmaz. 2 Ocak'tan sonra bu blok silinebilir.
(function(){
  var g;try{g=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul'}).format(new Date())}catch(e){return}
  if(g<'2026-12-29'||g>'2027-01-01'||/^\/odak/.test(location.pathname))return;
  function ac(){var s=document.createElement('script');s.src='/kar.js';document.body.appendChild(s)}
  if(document.body)ac();else document.addEventListener('DOMContentLoaded',ac);
})();
// Ziyaret sayacı: hangi sayfaya kaç kez girildiğini ve hangi düğmelere dokunulduğunu sayar. Çerez kullanmaz.
(function(){
  if(!/(^|\.)abelmatematik\.com$/.test(location.hostname))return;
  window.goatcounter={path:function(p){return p.replace(/[?&]v=[^&]*/g,'')||'/'}};
  function say(ad,baslik){try{if(window.goatcounter.count)window.goatcounter.count({path:ad,title:baslik||ad,event:true})}catch(e){}}
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
    var h=a.href||'';
    if(/wa\.me|whatsapp/.test(h))say('whatsapp','WhatsApp düğmesi '+location.pathname);
    else if(/\.pdf([?#]|$)/i.test(h))say('indir-'+decodeURIComponent(h.split('/').pop().split(/[?#]/)[0]),'PDF');
    else if(/instagram\.com\/([^\/?#]+)/.test(h))say('instagram-'+RegExp.$1,'Instagram hesabı');
  },true);
  document.addEventListener('submit',function(e){if(!e.target||!/^(kf|yf)$/.test(e.target.id))return;say('form'+location.pathname,'Form gönderildi '+location.pathname)},true);
  var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.setAttribute('data-goatcounter','https://abelmatematik.goatcounter.com/count');
  document.head.appendChild(s);
})();
