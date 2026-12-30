/* Moments every woman has in her own words. Her file in js/women/ fills in her rows. Those that can happen in more
   than one place say where each line doesn't fit (fitsAt, courting/outings.js).
   HEARTS     looking: what she's looking for, told once after a first date.
              h, c, f: what she likes about you (your looks, how you talk to her, that you
              make her laugh), told when that's what is winning her over.
              answers: how she takes the four things you can say to that.
   SENT_AWAY  how she calls off a date because you turned up dirty. txt may be a
              function of 'filthy' or 'grubby'. more: extra things you can say.
   NOT_YET    she isn't ready to let you call, or to come out: what she likes about you so
              far (h, c, f, as above) and what she isn't sure of. none: nothing yet.
   AWAY       meeting her anywhere but her usual place (courting/out-and-about.js).
   THERE      what happens at each place you take her, by venue. late: not how it begins. early: only how it begins.
              on: only when that's what it's about (a venue's on, like data/lectures.js).
   VIEWS      how she takes an outing she has no scenes of her own for, and what you can say to it, by venue, and by what
              it's about where that changes.
   FLOW       how her talk gets from one subject to the next (below). */
const FLOW={},HEARTS={},SENT_AWAY={},VIEWS={},NOT_YET={},AWAY={},THERE={};
/* A LONGER TALK (designer, 2026-12-29). A subject is a tree: each answer can lead to a branch
   (to, in the topic's own tree), and that branch splits again, until they all come back
   around. So a talk is short or long depending on what you say, and always ends the same way.
   A place has more than one thing happen there (THERE), so it isn't the same outing twice.
   Each of these moments counts for TUNING.talk.share of what she feels, so talking longer
   isn't an easier way to win her. */
const shareOf=m=>m&&{...m,share:TUNING.talk.share};
const subject=id=>[(sofar,before)=>shareOf(nextSubject(id,TOPICS[id](),before))];
/* HOW A TALK FLOWS. Every subject, branch and moment says what it's about (about: a list of
   words). The next subject is one that shares a word with what you were just talking about,
   if she has one left, and she gets to it with a few words of her own (FLOW, in her file):
     links   by word: said when the next subject shares it, so it has to follow from anything
             about that and lead into anything about that
     pauses  when it doesn't, so a change of subject reads as one
     points  how she comes to each subject about what she likes (POINTS, courting/gifts.js)
   before is what has gone before in this talk (runScene): about, any (has anything been said
   yet), said (the links and pauses already used), and at (where you are). */
const isAbout=(t,about)=>(t.about||[]).some(a=>about.includes(a));
function leadInto(id,t,before){
  if(!t||t.leads||!before.any)return t;
  const F=FLOW[id];
  const word=(t.about||[]).find(a=>before.about.includes(a)),all=(word?F.links[word]:F.pauses).filter(x=>fitsAt(x,id,before.at)).map(x=>x.txt),fresh=all.filter(x=>!before.said.includes(x)),from=fresh.length?fresh:all;
  const lead=from[Math.floor(rnd()*from.length)];before.said.push(lead);
  return {...t,txt:`${lead} ${wordsAt(t.txt,id,before.at)}`};
}
const nextSubject=(id,list,before)=>leadInto(id,pickTopic(id,list,before),before);
const heartStage=id=>(sofar,before)=>leadInto(id,heartScene(id),before);
/* At her usual place: something going on there first, and then talk. */
const belongsHere=t=>[t,...(Array.isArray(t.txt)?t.txt:[])].some(x=>x.no.includes('away'));
function usualTalk(id){
  const some=here=>(sofar,before)=>{const all=TOPICS[id](),of=all.filter(t=>belongsHere(t)===here&&fitsAt(t,id)&&(!t.when||t.when(S.women[id])));return shareOf(nextSubject(id,of.length?of:all,before))};
  return [some(true),some(false)];
}
/* An outing: something happens, you talk, and something else happens before it's over.
   between: a scene of her own that comes up in the middle. */
function outingTalk(id,venue,first,{gone,between=()=>null}={}){
  const [begin,later]=atThePlace(id,venue,first,gone),[one]=subject(id),[two]=subject(id);
  return [begin,one,(sofar,before)=>leadInto(id,between(sofar,before),before),two,later];
}
/* first: how it begins the first time you go there, if there's one. After that it can begin any way at all.
   gone: true if you've already left. on: what tonight's about; if she chose something else
   herself (first.on), it's about that. */
function atThePlace(id,venue,first,gone=()=>false){
  const w=S.women[id],all=THERE[id][venue];let on=VENUES[venue].on&&VENUES[venue].on();
  const fits=m=>!m.on||m.on===on;
  const been=first&&(first.learn||placeNote(id,venue))[0];
  const begin=()=>first&&!hasNote(w,been)?first:pickTopic(id,[...(first?[first]:[]),...all.filter(m=>!m.late&&fits(m))]);
  return [()=>{const m=begin();if(m&&m.on)on=m.on;return shareOf(m)},()=>gone()?null:shareOf(pickTopic(id,all.filter(m=>!m.early&&fits(m))))];
}
/* What you've got going for you with her, best first: only what's worth remarking on. */
function goingForYou(id){
  const W=TRAITS[id].w,w=S.women[id],T=TUNING.heart,has={h:handsome(id),c:w.charm||0,f:w.funny||0};
  return ['h','c','f'].filter(k=>W[k]&&has[k]>=T.remarks[{h:'looks',c:'charm',f:'funny'}[k]]).sort((a,b)=>W[b]*has[b]*(b==='h'?T.looksWeight:1)-W[a]*has[a]*(a==='h'?T.looksWeight:1));
}
/* The nth of a list, and the rest after it in turn: she says the first that fits where you are (wordsAt). */
const inTurn=(all,n)=>[...all.slice(n%all.length),...all.slice(0,n%all.length)];
/* You asked, and she doesn't like you enough yet: what she says for it, and what holds her back. */
function notSure(id){
  const w=S.women[id],says=NOT_YET[id][goingForYou(id)[0]||'none'],n=w.unsure||0;
  w.unsure=n+1;return inTurn(says,n);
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
