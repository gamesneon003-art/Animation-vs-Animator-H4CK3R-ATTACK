(() => {
 function over(){document.getElementById('game-over').classList.remove('hidden')}
 document.getElementById('retry-game').addEventListener('click',()=>location.reload());
 window.addEventListener('paintclosed',()=>{if(window.victimGame)window.victimGame.hurt(5)});
 window.addEventListener('paintthreat',()=>{document.getElementById('paint-window').classList.add('hit');setTimeout(()=>document.getElementById('paint-window').classList.remove('hit'),350)});
 window.gameOver=over;
})();