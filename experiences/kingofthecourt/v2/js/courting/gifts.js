/* Giving gifts, and learning what she'd like. What each woman loves, likes and hates
   is in FEELINGS; what that's worth is in OUTCOMES. */
const giveable=()=>Object.keys(GIFTS).filter(g=>!GIFTS[g].nogift);
const gave=(id,g)=>!!(S.women[id].given||{})[g];
const wouldLike=(id,g)=>['loved','liked'].includes(howSheFinds(id,'gifts',g));

/* One option for each gift you're carrying. */
function giftOption(id,g){
  const w=S.women[id],t=`Give her ${lc(GIFTS[g].n)}.`,take=()=>{(w.given=w.given||{})[g]=S.day};
  const how=gave(id,g)?'repeat':howSheFinds(id,'gifts',g);
  return {t,needs:{item:g},mood:feelingSum(OUTCOMES['gift_'+how]),tags:['lasting'],fx:()=>{take();outcome(id,'gift_'+how);if(how!=='repeat')addNote(w,'gift_'+g,giftNote(how,g))},
    r:FEELINGS[id].thanks[how==='repeat'?'again':g]};
}
const giftNote=(how,g)=>`${{loved:'Would love',liked:'Would like',hated:'Has no use for'}[how]} ${lc(GIFTS[g].n)}.`;

/* She lets slip how she'd feel about something you could give her. Things you haven't
   learned come first; once you know them all, she comes back to ones you do. She's done
   with a gift once you've given it to her. */
function giftHint(id){
  const F=FEELINGS[id],w=S.women[id],used=w.hints=w.hints||[],open=giveable().filter(g=>!gave(id,g));
  if(!open.length)return '';
  const known=g=>w.notes.some(n=>n.k==='gift_'+g&&!n.hide),fresh=open.filter(g=>!known(g)),from=fresh.length?fresh:open;
  const all=from.flatMap(g=>F.hints[g].map((_,i)=>[g,i])),key=([g,i])=>g+i;
  let left=all.filter(x=>!used.includes(key(x)));
  if(!left.length){const k=all.map(key);w.hints=used.filter(x=>!k.includes(x));left=all}
  const x=left[Math.floor(Math.random()*left.length)];w.hints.push(key(x));
  addNote(w,'gift_'+x[0],giftNote(howSheFinds(id,'gifts',x[0]),x[0]),!remembers());
  return F.hints[x[0]][x[1]];
}

