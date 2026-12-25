/* Forge: precision game */
function mgForge(){
  mgShell('At the forge','Fold the steel. Tap <b>Strike</b> to drop each layer onto the last. Whatever hangs over is lost, and the bar gets thinner. Eight strikes. Quality decides your pay.',()=>{
    openOv(`<h2>At the forge</h2><p id="ct">Strike 1 of 8</p><div class="mg forge" id="fg"></div><div class="row"><button class="pri" id="st" style="min-height:64px;font-size:22px">Strike</button></div>`);
    const fg=$('#fg');const layers=[{x:.15,w:.7}];let cur={x:0,w:.7},dir=1,sp=.55-sk('mig')*.02+(S.inj?.15:0),n=0,raf,last=performance.now();
    const draw=()=>{fg.innerHTML=layers.map((l,i)=>`<div style="left:${l.x*100}%;width:${l.w*100}%;bottom:${4+i*20}px"></div>`).join('')+`<div style="left:${cur.x*100}%;width:${cur.w*100}%;bottom:${4+layers.length*20}px"></div>`};
    const loop=t=>{const dt=(t-last)/1000;last=t;cur.x+=dir*sp*dt;if(cur.x+cur.w>1){cur.x=1-cur.w;dir=-1}if(cur.x<0){cur.x=0;dir=1}if(!$('#fg'))return;draw();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    $('#st').onclick=()=>{const p=layers[layers.length-1],a=Math.max(p.x,cur.x),b=Math.min(p.x+p.w,cur.x+cur.w),w=Math.max(0,b-a);n++;
      if(w<=.01||n>=8){cancelAnimationFrame(raf);const q=w<=.01?0:w/.7;advance(2);payout('smithy',q,1.1+1.3*q,shiftGains('smithy',q));return}
      layers.push({x:a,w});if(layers.length>8)layers.shift();cur={x:0,w};dir=1;sp+=.08;$('#ct').textContent=`Strike ${n+1} of 8`};
  });
}
