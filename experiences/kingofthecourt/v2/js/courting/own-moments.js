/* Moments every woman has in her own words. Her file in js/women/ fills in her rows.
   HEARTS     looking: what she's looking for, told once after a first date.
              h, c, f: what she likes about you (your looks, how you talk to her, that you
              make her laugh), told when that's what is winning her over.
              answers: how she takes the four things you can say to that.
   SENT_AWAY  how she calls off a date because you turned up dirty. txt may be a
              function of 'filthy' or 'grubby'. more: extra things you can say.
   NOT_YET    she isn't ready to let you call, or to come out: what she likes about you so
              far (h, c, f, as above) and what she isn't sure of. none: nothing yet.
   AWAY       meeting her anywhere but her usual place (courting/out-and-about.js).
   THERE      what happens at each place you take her, by venue. late: not how it begins.
   VIEWS      how she takes an outing she has no scenes of her own for, by venue. */
const HEARTS={},SENT_AWAY={},VIEWS={},NOT_YET={},AWAY={},THERE={};
/* A LONGER TALK (designer, 2026-12-29). A subject is a tree: each answer can lead to a branch
   (to, in the topic's own tree), and that branch splits again, until they all come back
   around. So a talk is short or long depending on what you say, and always ends the same way.
   A place has more than one thing happen there (THERE), so it isn't the same outing twice.
   Each of these moments counts for TUNING.talk.share of what she feels, so talking longer
   isn't an easier way to win her. */
const shareOf=m=>m&&{...m,share:TUNING.talk.share};
const subject=(id,venue)=>[()=>shareOf(pickTopic(id,TOPICS[id](),venue))];
/* first: how it begins the first time you go there. After that it can begin any way at all.
   gone: true if you've already left. */
function atThePlace(id,venue,first,gone=()=>false){
  const w=S.women[id],all=THERE[id][venue],open=!hasNote(w,first.learn[0])?()=>first:()=>pickTopic(id,[first,...all.filter(m=>!m.late)]);
  return [()=>shareOf(open()),()=>gone()?null:shareOf(pickTopic(id,all))];
}
/* What you've got going for you with her, best first: only what's worth remarking on. */
function goingForYou(id){
  const W=TRAITS[id].w,w=S.women[id],T=TUNING.heart,has={h:handsome(id),c:w.charm||0,f:w.funny||0};
  return ['h','c','f'].filter(k=>W[k]&&has[k]>=T.remarks[{h:'looks',c:'charm',f:'funny'}[k]]).sort((a,b)=>W[b]*has[b]*(b==='h'?T.looksWeight:1)-W[a]*has[a]*(a==='h'?T.looksWeight:1));
}
/* You asked, and she doesn't like you enough yet: what she says for it, and what holds her back. */
function notSure(id){
  const w=S.women[id],says=NOT_YET[id][goingForYou(id)[0]||'none'],n=w.unsure||0;
  w.unsure=n+1;return says[n%says.length];
}
/* Which of the three is winning her over most. */
const wonOverBy=id=>{const W=TRAITS[id].w,w=S.women[id],v={h:W.h*handsome(id)*TUNING.heart.looksWeight,c:W.c*w.charm,f:W.f*w.funny};return Object.keys(v).sort((a,b)=>v[b]-v[a])[0]};
/* What's on her mind tonight, or nothing. */
function heartScene(id){
  const w=S.women[id],H=HEARTS[id],by=wonOverBy(id),A=H.answers;
  if(w.dates>1&&likes(w,'level6')&&!hasNote(w,'likesme_'+by))return {learn:['likesme_'+by,H[by].note],txt:H[by].txt,opts:[
    {line:'tell_more_me',t:'“Go on. I’m listening.”',r:A.more},
    {line:'like_you_back',t:'“Do you want to know what I like about you?”',chk:['cha',10],r:A.back},
    {line:'big_head',t:'“I’ll be impossible to live with now.”',chk:['hum',11],r:A.head},
    {line:'shrug_off',t:'“It’s nothing.”',r:A.shrug}]};
  if(w.dates>=1&&!hasNote(w,'lookingfor'))return H.looking;
  return null;
}
function sentAwayScene(id,how){
  const A=SENT_AWAY[id];
  return [{txt:typeof A.txt==='function'?A.txt(how):A.txt,opts:[
    {line:'dirty_sorry',t:'“You’re right. I’m sorry. You deserved better.”',r:A.sorry},
    {line:'dirty_work',t:'“I came straight from work.”',r:A.work},
    ...(A.more||[]),
    {line:'dirty_go',t:'Take off your hat and go.',r:A.go}]}];
}
