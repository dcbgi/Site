/* Giving gifts, and learning what she'd like. What each woman loves, likes and hates
   is in FEELINGS; what that's worth is in OUTCOMES. */
const giveable=()=>Object.keys(GIFTS).filter(g=>!GIFTS[g].nogift);
const gave=(id,g)=>!!(S.women[id].given||{})[g];
const wouldLike=(id,g)=>feels(id)?['loved','liked'].includes(howSheFinds(id,'gifts',g)):oldGiftScore(id,g)>0;

/* One option for each gift you're carrying. */
function giftOption(id,g){
  const w=S.women[id],P=WOMEN[id],t=`Give her ${lc(GIFTS[g].n)}.`,take=()=>{S.inv[g]--;(w.given=w.given||{})[g]=S.day};
  if(feels(id)){
    const how=gave(id,g)?'repeat':howSheFinds(id,'gifts',g);
    return {t,mood:feelingSum(OUTCOMES['gift_'+how]),tags:['lasting'],fx:()=>{take();outcome(id,'gift_'+how);if(how!=='repeat')addNote(w,'gift_'+g,giftNote(how,g))},
      r:how==='repeat'?feels(id).thanks.again:feels(id).thanks[g]};
  }
  const v=oldGiftScore(id,g),O=TUNING.oldScoring;
  return {t,e:v,tags:['charming','lasting'],fx:()=>{take();feel(id,{court:Math.max(-O.giftMax,Math.min(O.giftMax,v*O.giftScale))})},r:oldGiftReact(id,g,v)};
}
const giftNote=(how,g)=>`${{loved:'Would love',liked:'Would like',hated:'Has no use for'}[how]} ${lc(GIFTS[g].n)}.`;

/* She lets slip how she'd feel about something you could give her. Things you haven't
   learned come first; once you know them all, she comes back to ones you do. She's done
   with a gift once you've given it to her. */
function giftHint(id){
  const F=feels(id);if(!F||!F.hints)return '';
  const w=S.women[id],used=w.hints=w.hints||[],open=giveable().filter(g=>!gave(id,g));
  if(!open.length)return '';
  const known=g=>w.notes.some(n=>n.k==='gift_'+g&&!n.hide),fresh=open.filter(g=>!known(g)),from=fresh.length?fresh:open;
  const all=from.flatMap(g=>F.hints[g].map((_,i)=>[g,i])),key=([g,i])=>g+i;
  let left=all.filter(x=>!used.includes(key(x)));
  if(!left.length){const k=all.map(key);w.hints=used.filter(x=>!k.includes(x));left=all}
  const x=left[Math.floor(Math.random()*left.length)];w.hints.push(key(x));
  addNote(w,'gift_'+x[0],giftNote(howSheFinds(id,'gifts',x[0]),x[0]),!remembers());
  return F.hints[x[0]][x[1]];
}

/* OLD SCORING: gift categories, for women without an entry in FEELINGS yet. */
function oldGiftScore(id,g){
  const w=S.women[id],sp=special(id,g);if(sp)return sp.when(w)?sp.gift:sp.giftElse;
  if(GIFTS[g].flat!=null)return GIFTS[g].flat;
  return GIFTS[g].tags.reduce((a,t)=>a+(WOMEN[id].gift[t]||0),0);
}
function oldGiftReact(id,g,v){
  const f=WOMEN[id].first,sp=special(id,g);if(sp)return v>0?sp.yes:sp.no;
  if(v>=3) return f+" lights up. She can't stop turning it over in her hands.";
  if(v>=1) return f+" smiles. 'Thank you. Truly.'";
  if(v===0) return f+" thanks you politely, and sets it aside.";
  return f+"'s smile is a beat too late. 'You shouldn't have.' She means it.";
}
