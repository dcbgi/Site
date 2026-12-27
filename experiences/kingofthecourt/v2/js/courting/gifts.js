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

/* CONVERSATION POINTS. The talk gets round to a subject, you choose what to ask, and she
   answers that. It's the only way she tells you how she'd feel about a gift: nothing is ever
   added to something else she says. Each is one of her topics, so it comes up now and then.
   Only what you haven't learned (or already given her) can be asked; a subject with nothing
   left stops coming up. Her answers are FEELINGS[id].answers, by gift. */
const POINTS=[
 {txt:'You get to talking about books.',asks:{
  novel:'“Do you read novels? The romantic sort?”',sci:'“Did you ever take to science? Rocks, say?”',western:'“What do you make of cowboy books?”',poetry:'“Do you care for poetry?”'}},
 {txt:'You get to talking about clothes, and what people wear in this town.',asks:{
  hat:'“What do you think of the hats people are wearing?”',gloves:'“Do you like fine gloves?”',ribbon:'“Do you ever wear ribbons?”',brooch:'“Do you like a brooch?”',perfume:'“Do you wear scent?”'}},
 {txt:'You get to talking about food.',asks:{
  chocolates:'“Do you like chocolates?”',pickles:'“Are you fond of pickles?”',peppermint:'“Do you like peppermints?”'}},
 {txt:'You get to talking about home.',asks:{
  cook:'“Do you cook?”',pin:'“What would you say to a present for the kitchen?”',shawl:'“Do you feel the cold?”'}},
 {txt:'You get to talking about evenings out.',asks:{
  dance:'“Do you like dancing?”',opera:'“What do you think of the opera?”',music:'“Do you play, or sing?”'}},
 {txt:'You get to talking about the city’s parks.',asks:{
  violets:'“Do you like flowers?”',comb:'“Do you like horses?”',compass:'“Do you ever get lost?”'}}
];
const learned=(id,g)=>S.women[id].notes.some(n=>n.k==='gift_'+g&&!n.hide);
const canAskAbout=(id,p)=>Object.keys(p.asks).filter(g=>!gave(id,g)&&!learned(id,g));
/* Her answer, one you haven't heard if there is one, and the note if you remember it. */
function answerAbout(id,g){
  const w=S.women[id],all=FEELINGS[id].answers[g],heard=w.heard=w.heard||{},n=heard[g]||0;
  heard[g]=n+1;addNote(w,'gift_'+g,giftNote(howSheFinds(id,'gifts',g),g),!remembers());
  return all[n%all.length];
}
const conversationPoints=id=>POINTS.map(p=>({out:1,txt:p.txt,when:()=>canAskAbout(id,p).length>0,
  get opts(){return [...canAskAbout(id,p).map(g=>({line:'asked_her',t:(FEELINGS[id].asks||{})[g]||p.asks[g],r:()=>answerAbout(id,g)})),
    {t:'Let the subject drop.',r:'The talk moves on.'}]}}));
for(const id in TOPICS)TOPICS[id]().push(...conversationPoints(id));
