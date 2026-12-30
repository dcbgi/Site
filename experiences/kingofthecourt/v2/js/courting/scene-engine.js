/* ---------- scene engine ---------- */
/* Does a fact she tells you make it into your notebook? (designer, Acumen):
   1–2 → 50%, 3–4 → 70%, 5+ → always. The game always knows it either way. */
function remembers(){const N=TUNING.notes,a=sk('acu');return a>=N.allFrom||rnd()<(a>=N.midFrom?N.mid:N.low)}
/* She tells you something, or you see it for yourself: [key, what it says]. The one way a fact is learned. */
const learnt=(w,[k,t])=>addNote(w,k,t,!remembers());
/* What you know about her now, by key: 0 if it's in your notebook, or how many times it hasn't stuck. */
const notesOn=w=>Object.fromEntries(w.notes.map(n=>[n.k,Number(n.hide||0)]));
/* CHOICE TAGS. Rules about choices look at their tags, never at what's inside them.
     lasting: changes the story, your money, or where things stand between you, beyond
              what she feels about the line. The game never picks one for you.
     passing: does something small that doesn't outlive the moment.
     asks: gets to know her. What she tells you is its note. Only one a conversation or
              date: after it, you're only offered the choices that carry things along.
   Every choice with an effect (fx) or a price (needs) carries lasting or passing. What she thinks of a
   choice isn't here: line is its id, looked up in her own table (FEELINGS);
   fam is the same for her family (FAMILIES).
   A choice can depend on how things stand (kinds of need are in NEEDS):
     needs: only offered if you meet them; choosing it pays whatever they cost
     to:    the branch of the subject this answer leads to (a topic's tree, courting/own-moments.js)
     no:    where it isn't offered (fitsAt, courting/outings.js) · goes: where the two of you are after it
     shows: something about you comes out, like your savings. enough or short says how it goes. */
const shown=o=>{while(o.shows)o={...o,shows:null,...(can(o.shows)?o.enough:o.short)};return o};
const hasTag=(o,t)=>(o.tags||[]).includes(t);
/* start: what she already felt before a word was said (you couldn't pay, say).
   quiet: no "How it went" at the end (a proposal's answer speaks for itself), or a
   function that says so as things stand.
   learn: something being there with her tells you, whatever's said: a note like any other.
   at: where you are (a row of SETTING, courting/outings.js), or nothing at her usual place. A step can be somewhere
   else (its own at). What she says comes out in the version that fits there (wordsAt). */
function runScene(id,plan,onEnd,{quiet=false,start=0,at,learn}={}){
  const stages=[...plan];   // a subject adds its branches as you go
  logEvent('Talk',`with ${WOMEN[id].name}`);
  const w=S.women[id];firstImpression(w);const notesBefore=notesOn(w);let total=start,asked=false;
  const isQuiet=()=>typeof quiet==='function'?quiet():quiet;
  let i=0;const before={about:[],any:false,said:[],at};   // what's gone before, and where you are (own-moments.js)
  const step=()=>{
    while(i<stages.length){const st=typeof stages[i]==='function'?stages[i](total,before):stages[i];if(st){show(st);return}i++}
    finish();
  };
  let cur=null;const where=()=>cur.at||before.at;
  const show=st=>{cur=st;before.about=st.about||[];before.any=true;
    const opts=(st.opts||[]).filter(o=>(!o.req||o.req())&&can(o.needs)&&fitsAt(o,id,where())&&!(asked&&hasTag(o,'asks')));
    const pen=Math.max(0,age()-25);
    openOv(`<div class="scene-layout">${portrait(id)}<div><p class="ui-muted">${w.named?WOMEN[id].name:"A stranger"}</p><p class="ui-story">${wordsAt(st.txt,id,where())}</p></div></div>
      <div class="ui-options">${opts.map((o,j)=>`<button data-j="${j}">${o.t}</button>`).join('')}</div>${i<stages.length-1?'<div class="ui-row"><button id="leave" class="scene-leave">Say goodbye and go</button></div>':''}`);
    /* You can always leave. The last step has its own ways to say goodbye. */
    if($('#leave'))$('#leave').onclick=()=>finish(true);
    $('#ovc').querySelectorAll('[data-j]').forEach(el=>el.onclick=()=>pick(opts,+el.dataset.j,pen,el));
  };
  const apply=o=>{payFor(o.needs);favor(id,familyFeels(id,o));if(o.note)learnt(w,o.note);if(o.fx)o.fx(w)};
  const pick=(opts,j,pen,el)=>{
    if($('#leave'))$('#leave').disabled=true;   // no leaving while an answer is being settled
    const o=opts[j];let use=o,ok=true,picked=null;
    if(o.chk){
      const [k,dc,bonus=0]=o.chk,c=skillCheck(k,dc+pen,{nerve:true,bonus,adv:!!(o.adv&&hasNote(w,o.adv)),dice:k==='hum'?DICE.joke:[]});
      ok=c.pass;
      follow(c,{pass:()=>gain(k,TUNING.skills.checkSuccessGain),fail:()=>{
        if(o.fail){use=o.fail;return}   // its own way of going wrong
        /* Never pick a choice tagged lasting. */
        const pool=opts.filter((x,n)=>n!==j&&!x.chk&&!hasTag(x,'lasting'));
        const other=littleFeeling(id,pool);
        use=other||{line:'froze',r:'You freeze, and the moment passes awkwardly.'};
        if(other)picked=$('#ovc').querySelector(`[data-j="${opts.indexOf(other)}"]`);
      }});
    }
    if(!o.chk){respond(use,'');return}
    const plain=x=>(x.t||'nothing').replace(/<[^>]+>/g,'');
    logEvent('Choice',ok?`${plain(o)} It worked.`:`${plain(o)} It failed${picked?`, so the game chose this instead: ${plain(use)}`:'.'}`);
    reveal(el,ok,picked,()=>respond(use,ok||!picked?'':`<p class="ui-muted">${/^“/.test(plain(use))?'Before you can think, you find yourself saying:':'Before you can think, you do this instead:'}</p><p><b>${(use.t||'…').replace(/<[^>]+>/g,'')}</b></p>`));
  };
  const respond=(use,html)=>{
    use=shown(use);if(hasTag(use,'asks'))asked=true;
    apply(use);if(cur&&cur.learn)learnt(w,cur.learn);
    const r=wordsAt(typeof use.r==='function'?use.r(w):use.r,id,where());if(use.goes)before.at=use.goes;
    const felt=answered(id,use,cur.share);total+=felt+(use.mood||0);   // mood: what the choice itself was worth to her (a gift)
    /* What you said leads to a branch of the same subject. */
    const branch=use.to&&cur.tree[use.to];if(branch)stages.splice(i+1,0,{about:cur.about,...branch,tree:cur.tree,share:cur.share});
    if(isQuiet()&&!r&&!html){i++;return step()}
    openOv(`<div class="scene-layout">${portrait(id)}<div>${html}${r?`<p class="scene-reaction">${r}</p>`:''}</div></div><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);
    $('#cont').onclick=()=>{i++;step()};
  };
  const finish=left=>{w.named=true;if(learn)learnt(w,learn);
    if(isQuiet())return onEnd&&onEnd(total,left===true);
    const H=TUNING.howItWent,d=total,mood=d>=H.delighted?'She seemed delighted with you.':d>=H.warmly?'It went warmly.':d>=H.pleasant?'It was pleasant enough.':d>H.polite?'Polite. Hard to read.':d>=H.cooled?'Things cooled a little.':'That went badly.';
    const nn=w.notes.filter(n=>!n.hide&&notesBefore[n.k]!==0),forgot=w.notes.some(n=>n.hide>(notesBefore[n.k]||0));
    openOv(`<h2>How it went</h2><p class="ui-story">${mood}</p>${nn.length?`<p class="ui-muted">Added to your notebook:</p><ul class="ui-list">${nn.map(n=>`<li>${n.t}</li>`).join('')}</ul>`:''}${forgot?`<p class="ui-muted">She told you something${nn.length?' else':''}, but you can’t remember what.</p>`:''}<div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);
    $('#cont').onclick=()=>onEnd&&onEnd(d,left===true);
  };
  step();
}
/* A check failed, so the game speaks for you: one of the lines she'd care least about. */
function littleFeeling(id,pool){
  if(!pool.length)return null;
  const size=x=>feelingSize(feelingAbout(id,x))+Math.abs(familyFeels(id,shown(x))),least=Math.min(...pool.map(size)),l=pool.filter(x=>size(x)===least);
  return l[Math.floor(rnd()*l.length)];
}
