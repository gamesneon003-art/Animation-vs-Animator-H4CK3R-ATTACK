(() => {
 document.getElementById('start-game').addEventListener('click',()=>{document.getElementById('intro-overlay').style.display='none';window.dispatchEvent(new Event('victimstart'))});
})();