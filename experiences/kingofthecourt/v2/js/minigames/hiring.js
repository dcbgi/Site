/* Gang boss: pick the day's crew at the gate. The work wants so many men, strong or quick enough. Each man is a
   face and two bars: swipe right to hire him, left to send him home, against a clock that's a little short.
   Nothing stops you hiring too many or too few. The tally at the end shows every mistake. */

/* What each mistake costs, as a share of a full score: each is out of the number of men you needed. */
const CREW_COST={wrong:1.5,extra:1,short:1};
const crewScore=(need,hired,wrong)=>Math.max(0,1-(wrong*CREW_COST.wrong+Math.max(0,hired-need)*CREW_COST.extra+Math.max(0,need-hired)*CREW_COST.short)/need);

/* A face made up at random. Stronger men are broader. */
function dockFace(strength){
  const any=a=>a[Math.floor(rnd()*a.length)],F=DOCK_MEN.face,skin=any(F.skin),hair=any(F.hair),coat=any(F.coat),w=26+strength*5,jaw=20+strength;
  const hat=any([
    `<path d="M${60-jaw-3} 44q0-24 ${jaw+3}-24t${jaw+3} 24z" fill="${coat}"/><path d="M${60-jaw-5} 44h${2*jaw+22}q-6 7-18 5H${60-jaw-5}z" fill="${coat}"/>`,
    `<path d="M${60-jaw+2} 42q0-26 ${jaw-2}-26t${jaw-2} 26z" fill="${coat}"/><rect x="${60-jaw-10}" y="40" width="${2*jaw+20}" height="6" rx="3" fill="${coat}"/>`,
    `<path d="M${60-jaw-1} 54q-3-32 ${jaw+1}-32t${jaw+1} 32q-6-14-14-15-14 4-30 0-6 4-8 15z" fill="${hair}"/>`]);
  const beard=any(['',
    `<path d="M48 73q6-5 12-1 6-4 12 1-6 4-12 2-6 2-12-2z" fill="${hair}"/>`,
    `<path d="M${60-jaw} 62q2 30 ${jaw} 32 ${jaw-2}-2 ${jaw}-32-5 10-10 9-10-5-20 0-5 1-10-9z" fill="${hair}"/>`]);
  const mouth=any(['M53 81h14','M53 80q7 5 14 0','M53 82q7-4 14 0']);
  return `<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M${60-w} 130q0-26 ${w-10}-30h20q${w-10} 4 ${w-10} 30z" fill="${coat}"/><path d="M50 84h20v18q-10 9-20 0z" fill="${skin}"/>
    <path d="M${60-jaw} 46q0-20 ${jaw}-20t${jaw} 20v18q-2 26-${jaw} 27-${jaw-2}-1-${jaw}-27z" fill="${skin}"/>${beard}${hat}
    <g fill="none" stroke="${F.ink}" stroke-width="2.4" stroke-linecap="round"><path d="M60 58l-3 11h5"/><path d="${mouth}"/><path d="M46 53l9 ${any([-1,1,2])}M65 ${any([54,55])}l9-2"/></g>
    <circle cx="51" cy="60" r="2.4" fill="${F.ink}"/><circle cx="69" cy="60" r="2.4" fill="${F.ink}"/></svg>`;
}

function mgHiring(){
  const G=step('dock').game,M=DOCK_MEN,roll=(lo,hi)=>lo+Math.floor(rnd()*(hi-lo+1)),mix=a=>a.map(x=>[rnd(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  const want=rnd()<.5?'strength':'speed',other=want==='speed'?'strength':'speed',need=roll(...G.crew),bar=roll(3,4),W=M.stats[want];
  const man=right=>({right,[want]:right?roll(bar,5):roll(1,bar-1),[other]:roll(1,5)});
  /* two more good men than you need, and a few more than that who won't do */
  const names=mix(M.names),men=mix([...Array(need+2).fill(true),...Array(need+3).fill(false)]).map((r,i)=>({...man(r),name:names[i]}));
  const pips=(t,n)=>`<div class="stat${t===want?' key':''}"><span>${M.stats[t].name}</span><i>${[1,2,3,4,5].map(k=>`<b class="${k<=n?'on':''}"></b>`).join('')}</i></div>`;
  mgShell('Hiring at the gate',`${W.say} Hire <b>${Count(need).toLowerCase()} men</b> with <b>${W.name} ${bar} or better</b>. Swipe right to hire, left to send home. Tap Start work when you have your crew.`,()=>{
    const all=men.length*G.each+sk('cha')*.2,crew=[];let i=0,left=all,over=false,last=performance.now();
    openOv(`<h2>${W.name} ${bar} or better</h2><p id="ct"></p><div class="timer"><b id="tm"></b></div><div class="mg gate" id="gt"></div><p class="ends"><span>← Send home</span><span>Hire →</span></p><div class="row"><button class="pri" id="sw">Start work</button></div>`);
    const page=$('#gt');
    const finish=late=>{if(over)return;over=true;
      const wrong=crew.filter(m=>!m.right),off=crew.length-need,q=crewScore(need,crew.length,wrong.length),some=n=>`${COUNT[n]||n} ${n===1?'man':'men'}`;
      const row=(ok,t)=>`<li class="${ok?'ok':'bad'}">${ok?'✓':'✕'} ${t}</li>`;
      openOv(`<h2>The day’s crew</h2>${late?'<p>The clock ran out.</p>':''}<ul class="tally">${
        row(!off,`Hired ${crew.length}, needed ${need}${off>0?`: ${some(off)} too many`:off<0?`: ${some(-off)} short`:''}`)}${
        crew.length?row(!wrong.length,wrong.length?`${Count(wrong.length)} not ${W.enough}`:`All ${W.enough}`):''}${
        wrong.map(m=>`<li class="who"><b>${m.name}</b> ${W.name} ${m[want]}, needed ${bar}</li>`).join('')}</ul>
        <p>${q>=1?'Full pay':'Pay'}: <b>${fmt(wage('dock',q))}</b>${q>=1?'':` of ${fmt(wage('dock',1))}`}</p><div class="row"><button class="pri" id="cont2">Continue</button></div>`);
      $('#cont2').onclick=()=>payout('dock',q)};
    $('#sw').onclick=()=>finish(false);
    const show=()=>{
      $('#ct').textContent=`Need ${need} · Hired ${crew.length}`;
      if(i>=men.length)return finish(false);
      const m=men[i],c=document.createElement('div');let from=null,dx=0;
      c.className='man-card';c.tabIndex=0;c.setAttribute('role','group');c.setAttribute('aria-label',`${m.name}. Strength ${m.strength}, speed ${m.speed}. Right arrow to hire, left arrow to send home.`);
      c.innerHTML=`${dockFace(m.strength)}<div><h3>${m.name}</h3>${pips('strength',m.strength)}${pips('speed',m.speed)}</div>`;
      const drag=x=>{dx=x;c.style.transform=`translateX(${x}px) rotate(${x/18}deg)`;c.classList.toggle('yes',x>20);c.classList.toggle('no',x<-20)};
      const choose=yes=>{if(over||men[i]!==m)return;i++;if(yes)crew.push(m);
        c.classList.add('off');drag(yes?460:-460);setTimeout(()=>c.remove(),180);show()};
      c.onpointerdown=e=>{e.preventDefault();from=e.clientX;try{c.setPointerCapture(e.pointerId)}catch(_){}};
      c.onpointermove=e=>{if(from!==null)drag(e.clientX-from)};
      c.onpointerup=()=>{if(from===null)return;from=null;Math.abs(dx)>45?choose(dx>0):drag(0)};
      c.onpointercancel=()=>{from=null;drag(0)};
      c.onkeydown=e=>{if(e.key==='ArrowRight')choose(true);if(e.key==='ArrowLeft')choose(false)};
      page.prepend(c);c.focus({preventScroll:true});
    };
    const tick=t=>{if(over||$('#gt')!==page)return;left-=Math.min(.25,(t-last)/1000);last=t;$('#tm').style.width=Math.max(0,left/all*100)+'%';if(left<=0)return finish(true);requestAnimationFrame(tick)};
    show();requestAnimationFrame(tick);
  });
}
