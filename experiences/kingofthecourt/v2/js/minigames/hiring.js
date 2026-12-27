/* Gang boss: pick the day's crew at the gate. You're told the work, what it takes and how many men. Each man is
   a face and three bars, and comes by once: swipe right to hire him, left to send him home. Wait too long and he
   walks off. The crew is judged as a whole, so a strong man and a steady one even each other out. */

/* How the crew did, 0 to 1 (designer: meet or beat what the work takes for full marks, and the further you miss it
   the less you get). Each thing it takes is the crew's average, an empty place counting as nothing: full marks at
   J.enough. A near miss costs little and it gets worse faster further off: CREW_DROP times the gap squared. */
const CREW_DROP=2;
const crewAt=(J,need,crew,t)=>Math.max(0,1-CREW_DROP*Math.max(0,J.enough-crew.reduce((n,m)=>n+m[t],0)/need)**2);
const crewScore=(J,need,crew)=>{const T=Object.keys(J.takes);return T.reduce((n,t)=>n+crewAt(J,need,crew,t),0)/T.length};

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
  const G=step('dock').game,M=DOCK_MEN,ALL=Object.keys(M.stats),roll=(lo,hi)=>lo+Math.floor(rnd()*(hi-lo+1)),any=a=>a[Math.floor(rnd()*a.length)],mix=a=>a.map(x=>[rnd(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  const J=M.jobs[any(Object.keys(M.jobs))],need=roll(...G.crew);
  const names=mix(M.names),men=Array(4*need).fill().map((_,i)=>({name:names[i],...Object.fromEntries(ALL.map(t=>[t,any(M.spread)]))}));
  mgShell('Hiring at the gate',`${J.say} You need <b>${Count(need).toLowerCase()} men</b>. Swipe right to hire a man, left to send him home. He won’t wait long, and he won’t come by twice.`,()=>{
    const crew=[];let i=0,over=false,left=0,all=1,last=performance.now();
    openOv(`<h2>${J.title}</h2><svg class="work" viewBox="0 0 200 60" aria-hidden="true">${J.pic}</svg><p id="ct"></p><div class="timer"><b id="tm"></b></div><div class="mg gate" id="gt"></div><p class="ends"><span>← Send home</span><span>Hire →</span></p>`);
    const page=$('#gt');let gone=()=>{};
    const finish=()=>{over=true;
      const short=need-crew.length,q=crewScore(J,need,crew);
      const row=(ok,t)=>`<li class="${ok?'ok':'bad'}">${ok?'✓':'✕'} ${t}</li>`;
      openOv(`<h2>The day’s work</h2><ul class="tally">${Object.entries(J.takes).map(([t,how])=>{const ok=crewAt(J,need,crew,t)>=1;return row(ok,ok?how.good:how.bad)}).join('')}${short?row(q>=1,`You were ${Count(short).toLowerCase()} ${short===1?'man':'men'} short${q>=1?', but they managed':', and it showed'}.`):''}</ul><div class="row"><button class="pri" id="cont2">Continue</button></div>`);
      $('#cont2').onclick=()=>payout('dock',q)};
    const show=()=>{
      $('#ct').textContent=`${crew.length} of ${need} men`;
      if(crew.length>=need||i>=men.length)return finish();
      const m=men[i],c=document.createElement('div');let from=null,dx=0;
      all=left=G.wait[0]+(G.wait[1]-G.wait[0])*i/(men.length-1)+sk('cha')*.04;
      c.className='man-card';c.tabIndex=0;c.setAttribute('role','group');c.setAttribute('aria-label',`${m.name}. ${ALL.map(t=>`${M.stats[t]} ${m[t]}`).join(', ')}. Right arrow to hire, left arrow to send home.`);
      c.innerHTML=`${dockFace(m.strength)}<div><h3>${m.name}</h3>${ALL.map(t=>`<div class="stat"><span>${M.stats[t]}</span><i>${[1,2,3,4,5].map(k=>`<b class="${k<=m[t]?'on':''}"></b>`).join('')}</i></div>`).join('')}</div>`;
      const drag=x=>{dx=x;c.style.transform=`translateX(${x}px) rotate(${x/18}deg)`;c.classList.toggle('yes',x>20);c.classList.toggle('no',x<-20)};
      const next=()=>{i++;c.classList.add('off');setTimeout(()=>c.remove(),180);show()};
      const choose=yes=>{if(over||men[i]!==m)return;if(yes)crew.push(m);next();drag(yes?460:-460)};
      gone=()=>{next();c.style.transform='translateY(-120%)'};
      c.onpointerdown=e=>{e.preventDefault();from=e.clientX;try{c.setPointerCapture(e.pointerId)}catch(_){}};
      c.onpointermove=e=>{if(from!==null&&men[i]===m)drag(e.clientX-from)};
      c.onpointerup=()=>{if(from===null)return;from=null;if(men[i]===m)Math.abs(dx)>45?choose(dx>0):drag(0)};
      c.onpointercancel=()=>{from=null;if(men[i]===m)drag(0)};
      c.onkeydown=e=>{if(e.key==='ArrowRight')choose(true);if(e.key==='ArrowLeft')choose(false)};
      page.prepend(c);c.focus({preventScroll:true});
    };
    const tick=t=>{if(over||$('#gt')!==page)return;left-=Math.min(.25,(t-last)/1000);last=t;if(left<=0)gone();if(over)return;$('#tm').style.width=Math.max(0,left/all*100)+'%';requestAnimationFrame(tick)};
    show();requestAnimationFrame(tick);
  });
}
