/* MEETING HER SOMEWHERE ELSE: on a holiday, or at a second place she goes. When and where is
   in WHEREABOUTS (systems/calendar.js); her words are in AWAY, in her file in js/women/:
   where   the note on where you'll usually find her
   who     the first time: she says who she is. learn: what you learn about her from it.
           hello: what you can say to that
   end     how it winds up
   yes     she'll let you call (or her line in ASKN). ask: how you ask, if not “May I call on you?”
   bye     what she does when you go
   spots   by holiday or place. corner: where you walk up to her before you know her (CORNERS). look: who
           you see there, if another woman can be at the same corner. first: what you see then. again: what you see once you know her. opts: what you can say to either, so
           nothing only someone who knew her would say. topics: more to talk about there.
           note: what you learn by finding her there. who, end, bye: if hers don't fit there */
/* What she says before she's told you her name can't say it for her. */
const unnamed=(txt,name)=>txt.replace(new RegExp(`\\b(says|whispers|asks) ${name}\\b`,'g'),'she $1').replace(new RegExp(`\\b${name}\\b`,'g'),'She');
function awayTalk(id,key){
  const w=S.women[id],A=AWAY[id],P=A.spots[key],met=w.met,at=WHEREABOUTS[id].find(r=>(r.holiday||r.at)===key).at;
  w.met=true;addNote(w,'where',A.where());if(P.note)addNote(w,'at_'+key,P.note);
  /* You don't know her yet, so it's nothing that leans on what she's told you. */
  const topics=met?[...(P.topics||[]),...TOPICS[id]()]:P.topics||conversationPoints(id);
  runScene(id,[
    met&&!P.again?null:{txt:met?P.again:P.first,opts:met?P.opts:P.opts.map(o=>({...o,r:unnamed(o.r,WOMEN[id].first)}))},
    met?null:{learn:A.learn,txt:P.who||A.who,opts:A.hello},
    (sofar,before)=>nextSubject(id,topics,before),
    met?giftStage(id):null,
    {txt:P.end||A.end,opts:[
      {t:askLine(id,A.ask||'“May I call on you?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?A.yes||ASKN[id]:notSure(id)},
      {t:`Wish her a good ${S.blk>1?'night':'day'} and go.`,r:P.bye||A.bye}]}
  ],()=>afterCasual(id),{at});
}
