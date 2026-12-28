/* Amateur night — dancing (Stamina): a marker turns round a wheel, switching
   between clockwise and counter-clockwise. Stop it inside the gold arc. Six steps.
   done(q): share of steps on the beat. */
function mgDancing(done){
  mgShell('Clog dancing','A marker turns round the wheel and keeps changing direction. Tap <b>Step!</b> when it\'s inside the gold arc. Six steps.',()=>{
    let n=0,hits=0,a=0,dir=1,sp=2.2,raf,last=performance.now(),flip=1+Math.random(),tgt=0,W=.7;
    const R=110,cx=130,cy=130,pt=t=>[cx+R*Math.cos(t),cy+R*Math.sin(t)];
    const arc=()=>{const [x0,y0]=pt(tgt-W/2),[x1,y1]=pt(tgt+W/2);return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`};
    const place=()=>{tgt=Math.random()*Math.PI*2;W=Math.max(.35,.7-n*.06)};place();
    openOv(`<h2>Clog dancing</h2><p id="ds" class="ui-muted">Step 1 of 6</p><svg viewBox="0 0 260 260" style="width:100%;max-width:300px;display:block;margin:auto"><circle cx="130" cy="130" r="${R}" fill="none" stroke="#c9b48a" stroke-width="14"/><path id="arc" d="${arc()}" fill="none" stroke="#d9a03a" stroke-width="14"/><circle id="mk" r="11" fill="#7a2e3a"/></svg><div class="ui-row"><button class="ui-primary" id="st" style="min-height:64px;font-size:22px">Step!</button></div>`);
    const loop=t=>{const dt=(t-last)/1000;last=t;flip-=dt;if(flip<=0){dir*=-1;flip=.6+Math.random()*1.4}a+=dir*sp*dt;const m=$('#mk');if(!m)return;const [x,y]=pt(a);m.setAttribute('cx',x);m.setAttribute('cy',y);raf=requestAnimationFrame(loop)};
    $('#st').onclick=()=>{let d=Math.abs(((a-tgt)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);if(d<=W/2)hits++;n++;sp+=.35;
      if(n>=6){cancelAnimationFrame(raf);return done(hits/6)}
      place();$('#arc').setAttribute('d',arc());$('#ds').textContent=`Step ${n+1} of 6 · ${hits} on the beat`};
    raf=requestAnimationFrame(loop);
  });
}
