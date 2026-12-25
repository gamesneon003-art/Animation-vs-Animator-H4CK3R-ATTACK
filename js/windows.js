(() => {
 const start=document.getElementById('start-button'), menu=document.getElementById('start-menu');
 start.addEventListener('click',()=>menu.classList.toggle('hidden'));
 document.addEventListener('click',e=>{if(!menu.contains(e.target)&&e.target!==start)menu.classList.add('hidden')});
 document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openWindow(b.dataset.open)));
 function openWindow(which){
   menu.classList.add('hidden');
   if(which==='paint'){document.getElementById('paint-window').classList.remove('hidden');return}
   const el=document.getElementById(which+'-window'); if(el)el.classList.remove('hidden');
 }
 document.querySelectorAll('.close-window').forEach(b=>b.addEventListener('click',()=>b.closest('.window').classList.add('hidden')));
 const close=document.getElementById('close-paint');
 close.addEventListener('click',()=>{document.getElementById('paint-window').classList.add('hidden');window.dispatchEvent(new Event('paintclosed'))});
 const clock=document.getElementById('clock');
 function tick(){clock.textContent=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}
 tick();setInterval(tick,15000);
 // Basic draggable Paint window, constrained above taskbar.
 const win=document.getElementById('paint-window'), bar=document.getElementById('paint-titlebar');let drag=null;
 bar.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=win.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top};bar.setPointerCapture(e.pointerId)});
 bar.addEventListener('pointermove',e=>{if(!drag)return;win.style.left=(e.clientX-drag.x+win.offsetWidth/2)+'px';win.style.top=(e.clientY-drag.y+win.offsetHeight/2)+'px';win.style.transform='none'});
 bar.addEventListener('pointerup',()=>drag=null);bar.addEventListener('pointercancel',()=>drag=null);
})();