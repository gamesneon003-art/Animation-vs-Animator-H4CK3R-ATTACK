(() => {
 const el=window.victimVisual.el,bar=document.getElementById('victim-health'),val=document.getElementById('health-value'),objective=document.getElementById('objective');
 let hp=100,active=false,timer=0,moveTimer=0;
 function update(){bar.style.width=hp+'%';val.textContent=hp+'%';if(hp<=0){objective.textContent='Victim has been defeated.';window.dispatchEvent(new Event('victimdefeated'))}}
 function hurt(amount){if(!active)return;hp=Math.max(0,hp-amount);el.classList.add('damaged');setTimeout(()=>el.classList.remove('damaged'),250);update()}
 function step(){if(!active)return;timer++;if(timer%5===0){const x=15+Math.random()*65,y=10+Math.random()*60;el.style.left=x+'%';el.style.top=y+'%'}
   if(timer%9===0&&window.paintAPI){window.paintAPI.damage();objective.textContent='Victim is attacking the Paint canvas!'} 
   if(timer>110&&hp>0){window.dispatchEvent(new Event('paintthreat'));timer=0}
 }
 document.getElementById('paint-canvas').addEventListener('pointerdown',e=>{if(!active)return;const r=el.getBoundingClientRect();if(e.clientX>=r.left-15&&e.clientX<=r.right+15&&e.clientY>=r.top-15&&e.clientY<=r.bottom+15)hurt(8)});
 document.getElementById('paint-canvas').addEventListener('click',()=>{if(active)hurt(2)});
 window.addEventListener('victimstart',()=>{active=true;objective.textContent='Click Victim to weaken it. Protect the Paint canvas.';moveTimer=setInterval(step,450)});
 window.addEventListener('victimdefeated',()=>{active=false;clearInterval(moveTimer);objective.textContent='LEVEL COMPLETE — VICTIM DEFEATED';});
 window.victimGame={hurt};
})();