// Yılbaşı karı: 29 Aralık 2026 - 1 Ocak 2027 arasında bütün sayfalarda hafif kar. sayac.js çağırır. 2 Ocak'tan sonra silinebilir.
(function(){
  if(window.KAR||matchMedia('(prefers-reduced-motion:reduce)').matches)return;window.KAR=1;
  var kapali=false;try{kapali=localStorage.getItem('abel-kar')==='0'}catch(e){}
  var c=document.createElement('canvas'),x=c.getContext('2d'),W,H,D,t=[],son=0,id=0,az=/^\/paragraf/.test(location.pathname)?.5:1;
  c.setAttribute('aria-hidden','true');c.className='karc';
  var st=document.createElement('style');st.textContent='.karc{position:fixed;inset:0;width:100%;height:100%;z-index:80;pointer-events:none}.karb{position:fixed;right:12px;bottom:12px;z-index:81;height:36px;padding:0 13px;border:1px solid #DCD3C6;border-radius:18px;background:rgba(255,255,255,.92);color:#4A423A;font:600 13.5px/1 Karla,sans-serif;cursor:pointer}.karb:focus-visible{outline:2px solid #26211C;outline-offset:2px}@media print{.karc,.karb{display:none}}';
  document.head.appendChild(st);document.body.appendChild(c);
  var b=document.createElement('button');b.type='button';b.className='karb';if(az<1)b.style.cssText='position:static;display:block;margin:0 auto 28px';document.body.appendChild(b);
  var nokta=document.createElement('canvas');nokta.width=nokta.height=32;(function(){var n=nokta.getContext('2d'),g=n.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(196,213,230,1)');g.addColorStop(.45,'rgba(188,207,226,.85)');g.addColorStop(1,'rgba(180,200,222,0)');n.fillStyle=g;n.fillRect(0,0,32,32)})();
  function yaz(){b.textContent=kapali?'❄ Karı aç':'❄ Karı durdur'}
  function tane(y){var d=Math.random();return{x:Math.random()*W,y:y,r:1.3+d*d*2.7,h:16+d*30,s:6+Math.random()*14,f:Math.random()*6.3,w:.35+Math.random()*.5,o:.45+d*.4}}
  function boy(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;
    var n=Math.round(Math.max(22,Math.min(70,W*H/19000))*az);while(t.length<n)t.push(tane(Math.random()*H));t.length=n}
  function ciz(z){id=requestAnimationFrame(ciz);if(z-son<30)return;var dt=Math.min(.1,(z-son)/1000);son=z;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);if(az<1){var op=document.querySelector('.optik');if(op&&op.getClientRects().length)return}
    for(var i=0;i<t.length;i++){var k=t[i];k.y+=k.h*dt;k.f+=k.w*dt;if(k.y>H+6)k=t[i]=tane(-6);var X=k.x+Math.sin(k.f)*k.s;
      x.globalAlpha=k.o;
      {var R=k.r*2.1;x.drawImage(nokta,X-R,k.y-R,R*2,R*2)}}}
  function basla(){cancelAnimationFrame(id);if(kapali||document.hidden){if(kapali)x.clearRect(0,0,W,H);return}son=performance.now();id=requestAnimationFrame(ciz)}
  b.onclick=function(){kapali=!kapali;try{localStorage.setItem('abel-kar',kapali?'0':'1')}catch(e){}yaz();basla()};
  addEventListener('resize',boy);document.addEventListener('visibilitychange',basla);yaz();boy();basla();
})();
