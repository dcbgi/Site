/* MEETING HER SOMEWHERE ELSE: on a holiday, or at a second place she goes. When and where is
   in WHEREABOUTS (systems/calendar.js); her words are in AWAY, in her file in js/women/:
   where   the note on where you'll usually find her
   learn   what you learn about her the first time, told in who
   who     the first time: she says who she is
   end     after that: how it winds up
   yes     she'll let you call (or her line in ASKN). ask: how you ask, if not “May I call on you?”
   bye     what she does when you go
   opts    what you can say to begin with, wherever it is
   spots   by holiday or place. see: the button before you know her. first: what you see
           then. again: what you see once you know her. topics: more to talk about there.
           note: what you learn by finding her there */
function awayTalk(id,key){
  const w=S.women[id],A=AWAY[id],P=A.spots[key],met=w.met,at=WHEREABOUTS[id].find(r=>(r.holiday||r.at)===key).at;
  w.met=true;addNote(w,'where',A.where());if(P.note)addNote(w,'at_'+key,P.note);
  /* You don't know her yet, so it's nothing that leans on what she's told you. */
  const topics=met?[...(P.topics||[]),...TOPICS[id]()]:P.topics||conversationPoints(id);
  runScene(id,[
    met&&!P.again?null:{txt:met?P.again:P.first,opts:A.opts},
    (sofar,before)=>nextSubject(id,topics,at,before),
    met?giftStage(id):null,
    {...(met?{}:{learn:A.learn}),txt:met?A.end:A.who,opts:[
      {t:askLine(id,A.ask||'“May I call on you?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?A.yes||ASKN[id]:notSure(id)},
      {t:'Wish her a good day and go.',r:A.bye}]}
  ],()=>afterCasual(id));
}
