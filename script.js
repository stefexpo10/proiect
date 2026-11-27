(function(){
var c=document.getElementById('bg'),x=c.getContext('2d'),W,H,D=Math.min(window.devicePixelRatio||1,2);
function rs(){W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}
addEventListener('resize',rs);rs();
var sy=0,tg=0,bar=document.getElementById('bar');
function mx(){return Math.max(1,document.documentElement.scrollHeight-innerHeight)}
function hs(n){var v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)}
function bWarp(t){
  var cx=W/2,cy=H/2,R=Math.max(W,H)*.75,i;
  var g=x.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,'#1a0838');g.addColorStop(1,'#02020a');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.lineCap='round';
  for(i=0;i<170;i++){var a=i*2.399,z=(hs(i)+t/3500+sy/2500)%1,z2=Math.max(0,z-.06-Math.abs(tg-sy)/4000),r1=z*z*R,r0=z2*z2*R;
    x.strokeStyle='hsla('+(190+hs(i+9)*140)+',100%,'+(60+z*25)+'%,'+(.15+z*.8)+')';x.lineWidth=.5+z*2.2;
    x.beginPath();x.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);x.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);x.stroke()}
}
function bDesert(t){
  var hz=H*.55,i,g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#2b0a3d');g.addColorStop(.6,'#d6366b');g.addColorStop(1,'#ffb347');x.fillStyle=g;x.fillRect(0,0,W,hz);
  x.fillStyle='#fff1c9';x.beginPath();x.arc(W*.5,hz-H*.02,Math.min(W,H)*.14,Math.PI,0);x.fill();
  for(var L=0;L<2;L++){x.fillStyle=L?'#2a0d3a':'#4a1747';x.beginPath();x.moveTo(0,hz);
    for(i=0;i<=W;i+=16){x.lineTo(i,hz-(Math.abs(Math.sin(i/(130-L*50)+sy/(1200-L*500)+L*2))*.7+.2)*H*(.14-L*.05))}
    x.lineTo(W,hz);x.fill()}
  var gg=x.createLinearGradient(0,hz,0,H);gg.addColorStop(0,'#3a1235');gg.addColorStop(1,'#12061c');x.fillStyle=gg;x.fillRect(0,hz,W,H-hz);
  x.fillStyle='#15101f';x.beginPath();x.moveTo(W/2-6,hz);x.lineTo(W/2+6,hz);x.lineTo(W/2+W*.38,H);x.lineTo(W/2-W*.38,H);x.fill();
  var off=(t/1400+sy/500)%1;x.fillStyle='#ffd36b';
  for(i=0;i<9;i++){var p0=((i+off)%9)/9,p1=p0+.045,y0=hz+(H-hz)*p0*p0,y1=hz+(H-hz)*p1*p1,w0=1+p0*p0*W*.012,w1=1+p1*p1*W*.012;
    x.beginPath();x.moveTo(W/2-w0,y0);x.lineTo(W/2+w0,y0);x.lineTo(W/2+w1,y1);x.lineTo(W/2-w1,y1);x.fill()}
}
var BG=[bWarp,bDesert];
function frame(t){
  tg=scrollY;sy+=(tg-sy)*.09;
  var pr=Math.min(1,Math.max(0,sy/mx()));
  bar.style.width=(pr*100)+'%';
  var seg=pr*2,bi=Math.min(1,Math.floor(seg)),f=seg-bi;
  x.globalAlpha=1;BG[bi](t);
  if(bi<1&&f>.8){x.globalAlpha=(f-.8)*5;BG[bi+1](t);x.globalAlpha=1}
  var vg=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,.1)');vg.addColorStop(1,'rgba(0,0,0,.6)');
  x.fillStyle=vg;x.fillRect(0,0,W,H);
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
var secs=document.querySelectorAll('section'),dots=document.getElementById('dots');
secs.forEach(function(s,j){var b=document.createElement('button');b.setAttribute('aria-label','Section '+(j+1));b.onclick=function(){s.scrollIntoView({behavior:'smooth'})};dots.appendChild(b)});
var so=new IntersectionObserver(function(e){e.forEach(function(n){if(n.isIntersecting){var j=Array.prototype.indexOf.call(secs,n.target);Array.prototype.forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===j)})}})},{threshold:.5});
secs.forEach(function(s){so.observe(s)});
var io=new IntersectionObserver(function(e){e.forEach(function(n){if(n.isIntersecting)n.target.classList.add('v')})},{threshold:.2});
document.querySelectorAll('.r').forEach(function(el){io.observe(el)});
})();
