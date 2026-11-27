(function(){
var Q=[['Quel est mon jeu préféré ?',['Need for Speed','Gran Turismo','Formule 1'],1],['Quelle société a créé Gran Turismo ?',['Nintendo','Polyphony Digital','Ubisoft'],1],['Dans quel pays se déroulent les 24 Heures du Mans ?',['L’Italie','L’Allemagne','La France'],2],
['Quelle écurie de F1 a un cheval cabré comme logo ?',['Ferrari','McLaren','Red Bull'],0],
['À peu près à quelle vitesse maximale peut aller une F1 ?',['150 km/h','350 km/h','800 km/h'],1],
['Combien dure un arrêt aux stands très rapide en F1 (4 pneus changés) ?',['Environ 20 secondes','Environ 2 minutes','Environ 2 secondes'],2],
['Le drift, cette glisse contrôlée en virage, vient de quel pays ?',['Le Japon','Les États-Unis','L’Italie'],0],
['À quoi sert le retour de force (force feedback) d’un volant de jeu ?',['À faire vibrer le téléphone','À changer la musique','À sentir la route dans les mains'],2],
['En quelle année le premier Gran Turismo est-il sorti ?',['1987','1997','2007'],1]];
var qi=0,sc=0,qb=document.getElementById('qq');
function showQ(){qb.innerHTML='';
 if(qi>=Q.length){var f=document.createElement('p');f.textContent='Score : '+sc+' / '+Q.length+(sc===Q.length?' — Bravo, tu me connais parfaitement ! 🏁':' — Pas mal, essaie encore !');var rb=document.createElement('button');rb.className='qb';rb.textContent='Rejouer';rb.onclick=function(){qi=0;sc=0;showQ()};qb.appendChild(f);qb.appendChild(rb);return}
 var q=Q[qi],h=document.createElement('p');h.style.color='#fff';h.textContent=(qi+1)+'. '+q[0];qb.appendChild(h);
 q[1].forEach(function(o,j){var b=document.createElement('button');b.className='qb';b.textContent=o;
  b.onclick=function(){if(j===q[2]){sc++;b.classList.add('ok')}else{b.classList.add('no')}
   Array.prototype.forEach.call(qb.querySelectorAll('button'),function(z){z.disabled=true});
   setTimeout(function(){qi++;showQ()},900)};qb.appendChild(b)})}
showQ();
})();
