(() => {
 const cursor=document.createElement('div');cursor.style.cssText='position:fixed;z-index:90;width:18px;height:24px;pointer-events:none;left:0;top:0;filter:drop-shadow(1px 1px 1px white)';
 cursor.innerHTML='<svg viewBox="0 0 18 24"><path d="M1 1 L1 19 L5.5 14.5 L9 22 L12 20.5 L8.5 13 L15 13 Z" fill="white" stroke="#111" stroke-width="1.2"/></svg>';document.body.appendChild(cursor);
 addEventListener('pointermove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});
 window.gameCursor=cursor;
})();