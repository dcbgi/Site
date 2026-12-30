/* ---------- how far things have gone ----------
   How a man changed his mind in the 1880s, as the etiquette books had it (Decorum, 1880;
   Our Deportment, 1885). There are three stages, and each says what follows from it:
     seeing    you've been out together. You may take out as many women as you like: nobody
               minds, and there's nothing to end.
     serious   you've taken her out TUNING.courtship.seriousAfter times running, and nobody else.
     promised  you've said you mean to ask for her hand, and she's asked you to dinner (w.invited).
   seen: what being seen with somebody else does. left: what leaving her waiting does, on top of
   losing her. end: how you call it off, from her card in the notebook. Amounts are in OUTCOMES. */
const STAGES={
 seeing:{status:'Seeing each other'},
 serious:{status:'Courting',seen:'seen_with_another',
  end:{t:'Stop calling on her',ask:n=>`You’d stop courting ${n}.`,outcome:'stopped_calling',note:'I stopped calling on her.',
   done:n=>`You stop calling on ${n}.`}},
 promised:{status:'Courting',seen:'seen_after_promise',left:'promise_left',
  end:{t:'Write to break it off',ask:n=>`You’d write to ${n} that you won’t marry her, and send back everything she’s given you.`,outcome:'promise_broken',note:'I wrote to break it off. We sent everything back.',returns:1,
   done:(n,back)=>`You write to ${n} that you won’t marry her, and send back everything she’s given you. She sends back ${back.length?listed(back.map(g=>lc(GIFTS[g].n))):'your letters'}.`}}
};
const listed=l=>l.length<2?l.join(''):`${l.slice(0,-1).join(', ')} and ${l[l.length-1]}`;

/* Which stage you're at with her; nothing if you've never been out, or it's over. */
const stageWith=id=>{const w=S.women[id];return !w.met||!w.dates||w.gone||w.apart?null:w.invited?'promised':w.serious?'serious':'seeing'};
const seeing=id=>!!stageWith(id);

/* An outing with her is over. w.row counts the ones running, with nobody else in between. */
function countOuting(id){
  for(const o in S.women)if(o!==id)S.women[o].row=0;
  const w=S.women[id];w.dates++;w.last=S.day;w.apart=false;w.row=(w.row||0)+1;
  if(w.row>=TUNING.courtship.seriousAfter||w.invited)w.serious=true;
}
/* You're out with her. Word may reach any other woman it matters to. And if it matters to her, and
   you've been out with somebody else since you last saw her, she may have heard. */
function wordTravels(id){
  const T=TUNING.courtship,matters=o=>(STAGES[stageWith(o)]||{}).seen;
  for(const o in S.women)if(o!==id&&matters(o)&&rnd()<T.seen){outcome(o,matters(o));addNote(S.women[o],'jeal'+S.day,`Heard I was seen courting ${WOMEN[id].first}.`);toast(`Word travels: ${WOMEN[o].first} heard you were out with ${WOMEN[id].first}.`)}
  if(matters(id)&&!S.women[id].row&&rnd()<T.rumor){outcome(id,'rumor_of_another');addNote(S.women[id],'jealB'+S.day,'She\'s heard rumors I\'m courting someone else.')}
}

/* You aren't seeing each other any more. Ask her out again once she likes you enough, and going out
   together makes it up. */
function partWays(id){Object.assign(S.women[id],{apart:true,invited:false,serious:false,row:0});dropDates(id)}
/* You left it too long (TRAITS waits). If she wants to marry, she's marrying somebody else. If she
   isn't looking for a husband (notLooking), she only stops seeing you. */
function doneWaiting(id){
  const w=S.women[id],{left}=STAGES[stageWith(id)];
  if(left)outcome(id,left);
  if(TRAITS[id].notLooking){partWays(id);outcome(id,'stopped_seeing_you');addNote(w,'apart'+S.day,'She’s stopped seeing me. I left it too long.');return}
  w.gone=true;dropDates(id);addNote(w,'gone',`She accepted another man's proposal. I waited too long.`);hear(`${WOMEN[id].name} is engaged to another man.`);
}
/* You call it off yourself. After a promise the gifts go back, both ways: what she still has (not
   what's been eaten or used up) is yours again. */
function callItOff(id){
  const w=S.women[id],n=WOMEN[id].first,E=STAGES[stageWith(id)].end,card=()=>notebook('cards',id);
  choose(n,E.ask(n),[{t:E.t,f:()=>{
    const back=E.returns?Object.keys(w.given||{}).filter(g=>!GIFTS[g].usedUp):[];
    for(const g of back){S.inv[g]=(S.inv[g]||0)+1;delete w.given[g]}
    partWays(id);outcome(id,E.outcome);addNote(w,'ended'+S.day,E.note);save();render();
    choose(n,E.done(n,back),[{t:'Continue',f:card}]);
  }},{t:'Not now',f:card}]);
}
