if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
let s=0,sun=document.getElementById('sun'),sc=document.getElementById('score');
function mv(){sun.style.left=Math.random()*(innerWidth-80)+'px';sun.style.top=(80+Math.random()*(innerHeight-160))+'px';}
sun.onclick=()=>{s++;sc.textContent='Punkte:'+s;mv()};mv();