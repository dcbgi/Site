/* Giving gifts, and learning what she'd like. What each woman loves, likes and hates
   is in FEELINGS; what that's worth is in OUTCOMES. */
const giveable=()=>Object.keys(GIFTS).filter(g=>!GIFTS[g].nogift);
const gave=(id,g)=>(S.women[id].given||{})[g]!=null;   // the day you gave it: 0 on a life's first day
const wouldLike=(id,g)=>['loved','liked'].includes(howSheFinds(id,'gifts',g));

/* One option for each gift you're carrying. */
function giftOption(id,g){
  const w=S.women[id],t=`Give her ${lc(GIFTS[g].n)}.`,take=()=>{(w.given=w.given||{})[g]=S.day};
  const how=gave(id,g)?'repeat':howSheFinds(id,'gifts',g);
  return {t,needs:{item:g},mood:feelingSum(OUTCOMES['gift_'+how]),tags:['lasting'],fx:()=>{take();outcome(id,'gift_'+how);if(how!=='repeat')addNote(w,'gift_'+g,giftNote(how,g))},
    r:FEELINGS[id].thanks[how==='repeat'?'again':g]};
}
const giftNote=(how,g)=>`${{loved:'Loves',liked:'Likes',hated:'Can’t stand'}[how]} ${GIFTS[g].likes}.`;

/* WHAT SHE LIKES. Now and then the talk gets round to a subject. One choice asks her about
   it, and her answer is something she likes or can't stand; the rest is you talking, and she
   takes that as she takes anything you say (FEELINGS). The question is about something you
   haven't learned yet. asks: by the gift it bears on. says: line, words, and how it goes if
   she warms to it or doesn't. */
const POINTS=[
 {key:'books',asks:{
  novel:'“Do you read novels? The romantic sort?”',sci:'“Did you ever take to science? Rocks, say?”',western:'“What do you make of cowboy books?”',poetry:'“Do you care for poetry?”'},says:[
  {line:'books_streetcar',t:'“I read whatever’s left on the streetcar.”',warm:[{no:[],txt:'She wants to know what was on it today. You have to admit it was a timetable.'}],cool:[{no:[],txt:'She looks at you as if you’d said you eat whatever’s left there, too.'}]},
  {line:'books_live_it',t:'“I’d rather live it than read it.”',warm:[{no:[],txt:'She looks at you a moment longer than she needs to.'}],cool:[{no:[],txt:'She lets that one go by without a word.'}]},
  {line:'books_best_line',t:'“Read me the best line you know.”',warm:[{no:[],txt:'She thinks, and then she says it, and for a second neither of you says anything else.'}],cool:[{no:[],txt:'She can’t think of one, now that she’s been told to.'}]}]},
 {key:'clothes',asks:{
  hat:'“What do you think of the hats people are wearing?”',gloves:'“Do you like fine gloves?”',ribbon:'“Do you ever wear ribbons?”',brooch:'“Do you like a brooch?”',perfume:'“Do you wear scent?”'},says:[
  {line:'clothes_one_coat',t:'“I own one good coat. This is it.”',warm:[{no:[],txt:'She looks the coat over, and gives it a small nod.'}],cool:[{no:[],txt:'She looks the coat over. She doesn’t say anything about the coat.'}]},
  {line:'clothes_flour_sack',t:'“You’d look well in a flour sack.”',warm:[{no:[],txt:'She tries not to smile, and doesn’t manage it.'}],cool:[{no:[],txt:'She looks down at what she’s wearing, and back up at you.'}]},
  {line:'clothes_each_other',t:'“People dress to be looked at. I can’t see why.”',warm:[{no:[],txt:'She nods slowly, as if she’d been waiting for someone to say so.'}],cool:[{no:[],txt:'She waits, in case you’d like to think about that a little longer.'}]}]},
 {key:'food',asks:{
  chocolates:'“Do you like chocolates?”',pickles:'“Are you fond of pickles?”',peppermint:'“Do you like peppermints?”'},says:[
  {line:'food_not_moving',t:'“I’d eat anything that isn’t moving.”',warm:[{no:[],txt:'That gets a laugh out of her, or the start of one.'}],cool:[{no:[],txt:'She moves her own plate, in her mind, a little further from yours.'}]},
  {line:'food_else_cooked',t:'“Nothing beats a meal somebody else cooked.”',warm:[{no:[],txt:'She agrees with that entirely.'}],cool:[{no:[],txt:'She thinks about the somebody else.'}]},
  {line:'food_last_bite',t:'“I’ll fight you for the last bite.”',warm:[{no:[],txt:'Her eyes narrow. She likes her chances.'}],cool:[{no:[],txt:'“You may have it,” she says.'}]}]},
 {key:'home',asks:{
  cook:'“Do you cook?”',pin:'“Do you ever bake?”',shawl:'“Do you feel the cold?”'},says:[
  {line:'home_landlady',when:()=>myHome()==='boarding',t:'“Home’s a room and a landlady, just now.”',warm:[{no:[],txt:'She takes that as it was meant. It’s a start.'}],cool:[{no:[],txt:'She can’t find anything to say about the room.'}]},
  {line:'home_place_own',when:()=>!owns(myHome()),t:'“I’d like a place of my own one day.”',warm:[{no:[],txt:'She asks what it would have in it, and listens to the answer.'}],cool:[{no:[],txt:'She says that would be nice, but she doesn’t sound interested.'}]},
  {line:'home_not_written',t:'“I haven’t written home in months.”',warm:[{no:[],txt:'She doesn’t scold you. She looks as if she knows how it happens.'}],cool:[{no:[],txt:'“You should,” she says, and that’s the end of that.'}]}]},
 {key:'evenings',asks:{
  dance:'“Do you like dancing?”',opera:'“What do you think of the opera?”',music:'“Do you play, or sing?”'},says:[
  {line:'eve_asleep_boots',t:'“By eight I’m usually asleep in my boots.”',warm:[{no:[],txt:'She can see it. It seems to please her.'}],cool:[{no:['outdoors'],txt:'She looks at the clock, and then at your boots.'},
   {no:[],txt:'She looks at your boots, and then at you.'}]},
  {line:'eve_crowd_noise',t:'“I like a crowd and a bit of noise.”',warm:[{no:[],txt:'So does she, by the look of her.'}],cool:[{no:['seated'],txt:'She takes a small step back. That isn’t her idea of a good evening.'},
   {no:[],txt:'She moves a little further off. That isn’t her idea of a good evening.'}]},
  {line:'eve_one_person',t:'“I’d sooner have one person to talk to.”',warm:[{no:[],txt:'She’s quiet for a moment. It’s a good sort of quiet.'}],cool:[{no:[],txt:'She looks around for the other people.'}]}]},
 {key:'parks',asks:{
  violets:'“Do you like flowers?”',comb:'“Do you like horses?”',compass:'“Do you ever get lost?”'},says:[
  {line:'park_air',t:'“It’s the only air in Chicago worth breathing.”',warm:[{no:['indoors','races','beer','coal','street'],txt:'She takes a deep breath, to check, and lets it out slowly.'},
   {no:[],txt:'She looks as if she could do with some of it.'}],cool:[{no:[],txt:'She sniffs. She isn’t so sure.'}]},
  {line:'park_race',t:'“I’ll race you to a lamppost, one of these days.”',warm:[{no:[],txt:'She looks as if she’s picking out the lamppost.'}],cool:[{no:[],txt:'She looks down at her shoes.'}]},
  {line:'park_just_look',t:'“Best thing to do in a park is sit and look at it.”',warm:[{no:['park','dawn','dig'],txt:'She thinks so too. For a while you both picture it.'},
   {no:['indoors','races','beer','coal','street'],txt:'She thinks so too. For a while you both do.'}],cool:[{no:[],txt:'She gives it some thought, and then starts talking again.'}]}]}
];
const learned=(id,g)=>S.women[id].notes.some(n=>n.k==='gift_'+g&&!n.hide);
/* What there is left to ask her on a subject: things she has something to say about, the ones
   she's told you about least first. */
const timesTold=(id,g)=>(S.women[id].heard||{})[g]||0;
const canAskAbout=(id,p)=>Object.keys(p.asks).filter(g=>FEELINGS[id].answers[g]&&!gave(id,g)&&!learned(id,g)).sort((a,b)=>timesTold(id,a)-timesTold(id,b));
/* Her answer, one you haven't heard if there is one, and the note if you remember it. */
function answerAbout(id,g){
  const w=S.women[id],all=FEELINGS[id].answers[g],n=timesTold(id,g);
  (w.heard=w.heard||{})[g]=n+1;addNote(w,'gift_'+g,giftNote(howSheFinds(id,'gifts',g),g),!remembers());
  return inTurn(all,n);
}
const conversationPoints=id=>POINTS.map(p=>({...FLOW[id].points[p.key],leads:1,
  when:w=>S.day-(w.likesAt??-99)>=TUNING.notes.likesGap&&canAskAbout(id,p).length>0,
  get opts(){
    const g=canAskAbout(id,p)[0],F=FEELINGS[id],came=w=>{w.likesAt=S.day};   // came up today
    const says=p.says.filter(x=>!x.when||x.when()).map(({line,t,warm,cool})=>({line,t,tags:['passing'],fx:came,r:()=>feelingSum(F.lines[line])>0?warm:cool}));
    return g?[{line:'asked_her',t:(F.asks||{})[g]||p.asks[g],tags:['asks','passing'],fx:came,r:()=>answerAbout(id,g)},...says]:says}}));
for(const id in TOPICS)TOPICS[id]().push(...conversationPoints(id));
