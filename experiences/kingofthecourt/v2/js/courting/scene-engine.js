/* ---------- scene engine ---------- */
/* Does a fact she tells you make it into your notebook? (designer, Acumen):
   1–2 → 50%, 3–4 → 70%, 5+ → always. The game always knows it either way. */
function remembers(){const N=TUNING.notes,a=sk('acu');return a>=N.allFrom||rnd()<(a>=N.midFrom?N.mid:N.low)}
/* CHOICE TAGS. Rules about choices look at their tags, never at what's inside them.
     lasting: changes the story, your money, or where things stand between you, beyond
              good / neutral / bad. The game never picks one for you.
     passing: does something small that doesn't outlive the moment.
     charming / funny / ask: what the answer is, so which of her opinions of you it moves.
     remembers: uses something you learned about her.
   Every choice with an effect (fx) carries lasting or passing. Every
   choice worth points (e) carries charming, funny or ask. */
const hasTag=(o,t)=>(o.tags||[]).includes(t);
/* quiet: no "How it went" at the end (a proposal's answer speaks for itself). */
function runScene(id,stages,onEnd,{quiet=false}={}){
  logEvent('Talk',`with ${WOMEN[id].name}`);
  const w=S.women[id];firstImpression(w);const notesBefore=w.notes.length;let total=0;
  let i=0;
  const step=()=>{
    while(i<stages.length){const st=typeof stages[i]==='function'?stages[i]():stages[i];if(st){show(st);return}i++}
    finish();
  };
  let cur=null;
  const show=st=>{cur=st;
    const opts=(st.opts||[]).filter(o=>!o.req||o.req());
    const pen=Math.max(0,age()-25);
    openOv(`<div class="scene">${portrait(id)}<div><p class="muted">${w.named?WOMEN[id].name:"A stranger"}</p><p class="say">${st.txt}</p></div></div>
      <div class="opts">${opts.map((o,j)=>`<button data-j="${j}">${o.t}</button>`).join('')}</div>${i<stages.length-1?'<div class="row"><button id="leave" class="quiet">Say goodbye and go</button></div>':''}`);
    /* You can always leave. The last step has its own ways to say goodbye. */
    if($('#leave'))$('#leave').onclick=()=>finish(true);
    $('#ovc').querySelectorAll('[data-j]').forEach(el=>el.onclick=()=>pick(opts,+el.dataset.j,pen,el));
  };
  const apply=o=>{w.fam=Math.max(0,Math.min(10,w.fam+land(o.f||0)));if(o.note)addNote(w,o.note[0],o.note[1],!remembers());if(o.fx)o.fx(w)};
  const pick=(opts,j,pen,el)=>{
    if($('#leave'))$('#leave').disabled=true;   // no leaving while an answer is being settled
    const o=opts[j];let use=o,ok=true,picked=null;
    if(o.chk){
      const [k,dc]=o.chk;
      ok=check(k,dc+pen,{nerve:true,adv:!!(o.adv&&hasNote(w,o.adv)),dice:k==='hum'?DICE.joke:[]});
      if(ok)gain(k,TUNING.skills.checkSuccessGain);
      else if(o.fail)use=o.fail;   // its own way of going wrong
      else{
        /* Never pick a choice tagged lasting. */
        const pool=opts.filter((x,n)=>n!==j&&!x.chk&&!hasTag(x,'lasting')), cat=x=>{const v=(x.e||0)+(x.f||0);return v<0?'neg':v>0?'pos':'neu'};
        const want=(q=>q<.5?'neg':q<.8?'neu':'pos')(rnd()), order={neg:['neg','neu','pos'],neu:['neu','neg','pos'],pos:['pos','neu','neg']}[want];
        let c=null;for(const g of order){const l=pool.filter(x=>cat(x)===g);if(l.length){c=l[Math.floor(rnd()*l.length)];break}}
        use=c||{tags:['charming'],e:-1,r:'You freeze, and the moment passes awkwardly.'};
        if(c)picked=$('#ovc').querySelector(`[data-j="${opts.indexOf(c)}"]`);
      }
    }
    if(!o.chk){respond(use,'');return}
    const plain=x=>(x.t||'nothing').replace(/<[^>]+>/g,'');
    logEvent('Choice',ok?`${plain(o)} It worked.`:`${plain(o)} It failed${picked?`, so the game chose this instead: ${plain(use)}`:'.'}`);
    reveal(el,ok,picked,()=>respond(use,ok||!picked?'':`<p class="muted">${/^“/.test(plain(use))?'Before you can think, you find yourself saying:':'Before you can think, you do this instead:'}</p><p><b>${(use.t||'…').replace(/<[^>]+>/g,'')}</b></p>`));
  };
  const respond=(use,html)=>{
    apply(use);if(cur&&cur.learn)addNote(w,cur.learn[0],cur.learn[1],!remembers());
    const r=typeof use.r==='function'?use.r(w):use.r;
    total+=answerGrade(use.e||0);scoreAnswer(id,use);if(hasTag(use,'remembers'))court(id,TUNING.courtship.remembered);
    if(quiet&&!r&&!html){i++;return step()}
    openOv(`<div class="scene">${portrait(id)}<div>${html}${r?`<p class="react">${r}</p>`:''}</div></div><div class="row"><button class="pri" id="cont">Continue</button></div>`);
    $('#cont').onclick=()=>{i++;step()};
  };
  const finish=left=>{w.named=true;
    if(quiet)return onEnd&&onEnd(total,left===true);
    const H=TUNING.howItWent,d=total,mood=d>=H.delighted?'She seemed delighted with you.':d>=H.warmly?'It went warmly.':d>=H.pleasant?'It was pleasant enough.':d===0?'Polite. Hard to read.':d>=H.cooled?'Things cooled a little.':'That went badly.';
    const nn=w.notes.slice(notesBefore).filter(n=>!n.hide);
    openOv(`<h2>How it went</h2><p class="say">${mood}</p>${nn.length?`<p class="muted">Added to your notebook:</p><ul class="notes">${nn.map(n=>`<li>${n.t}</li>`).join('')}</ul>`:''}<div class="row"><button class="pri" id="cont">Continue</button></div>`);
    $('#cont').onclick=()=>onEnd&&onEnd(d,left===true);
  };
  step();
}
