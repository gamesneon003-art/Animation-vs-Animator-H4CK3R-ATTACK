(() => {
 const canvas=document.getElementById('paint-canvas'),ctx=canvas.getContext('2d'),palette=document.getElementById('palette');
 const colors=['#000000','#ffffff','#808080','#c0c0c0','#800000','#ff0000','#808000','#ffff00','#008000','#00ff00','#008080','#00ffff','#000080','#0000ff','#800080','#ff00ff','#804000','#ff8040','#408080','#80ffff','#404080','#8080ff','#804080','#ff80ff','#004000','#80ff80','#004040','#80ffff'];
 let color='#000000',size=2,tool='pencil',drawing=false,start=null,snapshot=null;
 ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
 colors.forEach(c=>{const b=document.createElement('button');b.style.background=c;b.title=c;b.addEventListener('click',()=>{color=c;document.getElementById('current-color').style.background=c;document.getElementById('fg-preview').style.background=c});palette.appendChild(b)});
 document.querySelectorAll('.tool').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tool').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');tool=b.dataset.tool}));
 document.querySelectorAll('.size').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.size').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');size=+b.dataset.size}));
 function point(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
 function down(e){drawing=true;start=point(e);snapshot=ctx.getImageData(0,0,canvas.width,canvas.height);canvas.setPointerCapture(e.pointerId);if(tool==='pencil'||tool==='brush'||tool==='eraser'){ctx.beginPath();ctx.moveTo(start.x,start.y)}}
 function move(e){if(!drawing)return;const p=point(e);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=tool==='brush'?size*2:size;ctx.strokeStyle=tool==='eraser'?'#fff':color;
   if(tool==='pencil'||tool==='brush'||tool==='eraser'){ctx.lineTo(p.x,p.y);ctx.stroke()}
   else {ctx.putImageData(snapshot,0,0);ctx.strokeStyle=color;ctx.lineWidth=size;ctx.beginPath();if(tool==='line'){ctx.moveTo(start.x,start.y);ctx.lineTo(p.x,p.y)}else if(tool==='rect'){ctx.rect(start.x,start.y,p.x-start.x,p.y-start.y)}else if(tool==='ellipse'){ctx.ellipse((start.x+p.x)/2,(start.y+p.y)/2,Math.abs(p.x-start.x)/2,Math.abs(p.y-start.y)/2,0,0,Math.PI*2)}ctx.stroke()}
 }
 function up(){if(!drawing)return;drawing=false;ctx.closePath()}
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 window.paintAPI={damage(){ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#111';for(let i=0;i<8;i++){ctx.fillRect(Math.random()*canvas.width,Math.random()*canvas.height,30+Math.random()*100,2+Math.random()*8)}ctx.restore()},clear(){ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)},get canvas(){return canvas}};
})();