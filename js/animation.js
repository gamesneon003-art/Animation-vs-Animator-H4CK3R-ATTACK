(() => {
 const layer=document.getElementById('victim-layer');
 const el=document.createElement('div');el.className='victim-figure';el.innerHTML='<svg viewBox="0 0 48 82"><g fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="10" r="7" fill="white"/><path d="M24 18 L24 48 M24 27 L9 39 M24 27 L39 37 M24 48 L11 72 M24 48 L38 71"/></g></svg>';layer.appendChild(el);
 window.victimVisual={el,layer};
})();