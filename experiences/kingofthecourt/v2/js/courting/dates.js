/* ---------- dates ---------- */
function startDate(d){
  S.dates=S.dates.filter(x=>x!==d);
  const id=d.who,w=S.women[id];let short='',shamed=false;
  for(const o in S.women){const ow=S.women[o];if(o!==id&&ow.dates>=1&&!ow.gone&&rnd()<.3){court(o,TUNING.courtship.seenWithAnother);repAdd(TUNING.reputation.seenCourtingAnother);addNote(ow,'jeal'+S.day,`Heard I was seen courting ${WOMEN[id].first}.`);toast(`Word travels: ${WOMEN[o].first} heard you were out with ${WOMEN[id].first}.`)}}
  if(Object.keys(S.women).some(o=>o!==id&&S.women[o].dates>=1&&!S.women[o].gone)&&rnd()<.15){court(id,TUNING.courtship.rumor);addNote(w,'jealB'+S.day,'She\'s heard rumors I\'m courting someone else.')}
  /* Grubby or filthy: she cancels, and it counts as a missed date (designer). */
  if(S.clean<50){court(id,TUNING.courtship.missedDate);addNote(w,'dirty'+S.day,`Turned up ${S.clean<25?'filthy':'grubby'}. She sent me away. Counts as a missed date.`);openOv(`<h2>${WOMEN[id].first}</h2><p class="say">She takes one look at you and shakes her head. “Not like that. Not today.”</p><div class="row"><button class="pri" id="cont">Continue</button></div>`);$('#cont').onclick=closeOv;return}
  if(id==='nora'&&S.clothes){addNote(w,'suit'+S.clothes,S.clothes===2?'Couldn’t stop admiring my tailored suit.':'Noticed my Sunday suit. Approved.')}
  if(id==='greta'&&S.clothes===2){addNote(w,'suit2','Teased me about my fancy tailored suit. “Who are you trying to impress?”')}
  if(id==='jo'){repAdd(TUNING.reputation.seenWithActress);addNote(w,'repjo','People talk when I’m seen with an actress. My reputation takes the hit.')}
  if(d.kind==='out'&&VENUES[d.venue]&&vcost(d.venue)){const c=vcost(d.venue);if(S.money>=c)S.money-=c;
    else if(putsUpWith(id)){addNote(w,'broke'+S.day,`I couldn't pay for ${VENUES[d.venue].l}. She paid, and let it go.`);short=` You need ${fmt(c)} and you don't have it. ${WOMEN[id].first} pays for both of you, and lets it go.`}
    else{shamed=true;court(id,TUNING.courtship.couldntPay);addNote(w,'broke'+S.day,`I couldn't pay for ${VENUES[d.venue].l}. She had to pay. Mortifying.`);short=` You need ${fmt(c)} and you don't have it. ${WOMEN[id].first} has to pay for both of you. She thinks a great deal less of you for it.`}}
  const stages=d.kind==='out'&&!NATIVE[id].includes(d.venue)?genericOut(id,d.venue):id==='greta'?(d.kind==='call'?gretaCall():gretaOut(d.venue)):id==='nora'?noraOut(d.venue):id==='clara'?claraDate(d):id==='eleanor'?eleanorDate(d):id==='vivienne'?vivDate(d):DATEFN[id](d);
  const CT=TUNING.courtship;if(!shamed)court(id,CT.keptDate);   // no credit for a date she had to pay for
  if(d.kind==='out'){const p=(PREF[id]||{})[d.venue]||0;if(!shamed)court(id,Math.max(-CT.outingMax,Math.min(CT.outingMax,p*CT.outingScale)));if(d.venue==='park')exercise()}
  if(d.kind==='call'&&!w.called){firstImpression(w);w.fam=Math.min(10,w.fam+sk('cha')/TUNING.firstImpression.charismaDivisor)}
  if(d.kind==='call')w.called=true;
  const begin=()=>runScene(id,stages,()=>{
    /* cleared before time passes: that saves the game, and a leftover would propose for you next time */
    const asked=S.flags.propose===id;S.flags.propose=null;
    w.dates++;w.last=S.day;gain('cha',.15);advance(1);
    if(asked)return proposal(id);
    maybeEncounter('date',id,()=>schedule(id));
  });
  if(d.kind==='out'&&VENUES[d.venue])choose(`Out with ${WOMEN[id].first}`,travelText(id,d.venue)+short,[{t:'Continue',f:begin}]);else begin();
}
function proposal(id){
  const w=S.women[id];S.flags.pCheck=false;
  const st=PROP[id]?PROP[id](w):id==='greta'?[
   {txt:"Heinrich sets down his pipe. “So. You want my daughter. What do you bring?”",opts:[
     {t:'“What I earn, I earn honestly.”',f:S.jobs.trade>2||S.gamN>2?-1:1,r:"He weighs that."},
     {t:`Show him your savings: ${fmt(worth())}.`,f:worth()>=30?1.5:-1,r:worth()>=30?"His eyebrows rise. “Hm. Careful with money. Good.”":"He looks at the coins, then at you. Unimpressed."},
     {t:'“One day, she’ll have a bakery with her own name over the door.”',req:()=>hasNote(w,'bakery'),e:1,f:1,r:"From the kitchen doorway, a sharp breath. Greta."},
     {t:'“Love. And a strong back.”',e:1,r:"“Love.” He snorts. But he doesn't say no."}]},
   {txt:"He waits. The clock on the mantel is very loud.",opts:[
     {t:'Ask him plainly for her hand.',chk:['ner',12],e:1,tags:['passing'],fx:()=>{S.flags.pCheck=true},r:"You say it straight, without a tremor. He respects that."},
     {t:'Make a speech about devotion.',chk:['cha',13],e:1,tags:['passing'],fx:()=>{S.flags.pCheck=true},r:"Somehow, the words come out right."},
     {t:'Mumble something about the weather.',e:-1,f:-1,r:"Heinrich stares at you. Greta, in the doorway, covers her face."},
     {t:'Look to Greta to speak for you.',e:-1,r:"“He's asking for me, Papa,” she says. “He can manage the rest himself.”"}]}]
  :[
   {txt:"The Quinns' kitchen in Bridgeport: eight chairs, three rooms, everyone watching you. Mrs. Quinn folds her hands. “And what are your prospects?”",opts:[
     {t:`Show her your savings: ${fmt(worth())}.`,f:worth()>=40?1.5:-1,r:worth()>=40?"Mrs. Quinn sits back, satisfied.":"Her lips thin. “I see.”"},
     {t:'“I’m rising. Give me five years.”',f:0,r:"“Five years is a long time for a girl.”"},
     {t:'Charm her with talk of Nora’s talents.',chk:['cha',12],f:1,r:"Mrs. Quinn melts, very slightly."},
     {t:'“Money isn’t everything, ma’am.”',f:-1,r:"From the stove, Mr. Quinn laughs once. Not kindly."}]},
   {txt:"Mr. Quinn speaks for the first time. “Catholic, are you?”",opts:[
     {t:'“I am.”',f:1,r:"He nods. That's settled."},
     {t:'“I’d convert, for her.”',f:1,r:"“Would you now.”"},
     {t:'“Does it matter?”',f:-1,r:"Silence. Nora closes her eyes."}]},
   {txt:"Nora stands by the window, twisting her lace collar. Everyone looks at you.",opts:[
     {t:'Go down on one knee, there in the kitchen.',chk:['ner',12],e:1,tags:['passing'],fx:()=>{S.flags.pCheck=true},r:"Her little sisters shriek. Nora puts both hands over her mouth."},
     {t:'Ask her quietly, just for her.',e:1,r:"The room goes quiet. She looks at nobody but you."},
     {t:'Ask her father instead of her.',e:-1,r:"Nora's chin comes up. “I'm standing right here.”"}]}];
  st.push(()=>{
    const out=decide(id);S.flags.accepted=out==='yes'||out==='elope';S.flags.outcome=out;settleAnswer(id,out);
    const txt=out==='yes'?RES[id][0]:out==='veto'?RES[id][1]:out==='no'?`${WOMEN[id].first} looks at you a long moment, then shakes her head. “No. I'm sorry.”`:`Her family says no. ${WOMEN[id].first} takes your hand anyway. “Then we'll go without their blessing.”`;
    return {txt,opts:[{t:S.flags.accepted?'Take her hand.':'Leave with your hat in your hands.',e:0}]};
  });
  runScene(id,st,(d,left)=>{
    if(left)return closeOv();   // left before asking: no answer given
    if(S.flags.accepted)return vows(id);
    closeOv();aloneNow();
  },{quiet:true});
}
function vows(id){
  const w=S.women[id],her=VOW[id].her,mine=VOW[id].mine(w);
  openOv(`<div class="slide"><div class="yr">${year()}</div><h2>The wedding</h2>${portrait(id)}<p class="say">${her}</p><p class="muted">Your vow:</p><div class="opts">${mine.map((m,i)=>`<button data-i="${i}">${m}</button>`).join('')}</div></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{setUnlock('clerk');ending('married',id)});
}
