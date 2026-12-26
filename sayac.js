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
