/* Saloon extras: pool tables and back-room fights.
   Saloon visits build Humor; pool builds Reflexes (docs/SPEC.txt → SKILLS).
   Back-room fighting is the Brawler career: risky + dangerous. */
function saloonVisit(){gain('hum',TUNING.growth.saloonVisitHumor)}

onPlace('saloon',add=>{
  const ev=S.blk===2;
  const why=!ev?'The pool tables are busy in the evening only.':S.money<TUNING.pool.price?`You need ${Math.round(TUNING.pool.price*100)}¢.`:'';
  add('Play pool',`${Math.round(TUNING.pool.price*100)}¢ a rack · takes the evening`,!why,why,()=>{
    S.money-=TUNING.pool.price;saloonVisit();gain('ref',GAIN);advance(1);toast('A few racks at the back table.');closeOv()});

  const fw=wd()!==5||!ev?'Fights are Saturday nights, in the back room.':injuredBlock();
  add('Fight in the back room','Saturday evening · bare knuckles · a purse for the winner',!fw,fw,()=>work(1,brawl));
});

function brawl(){
  saloonVisit();
  const B=TUNING.brawl,won=check('mig',B.dc,{nerve:true,dice:[...DICE.physical,...DICE.risky]});
  const purse=won?Math.round((B.winMin+rnd()*(B.winMax-B.winMin))*100)/100:B.lose;
  S.money+=purse;S.jobs.brawl=(S.jobs.brawl||0)+1;S.lastBrawl=S.day;
  gain(won?'mig':'ref',.05);gain('sta',TUNING.growth.physicalShiftStamina);gain('ner',TUNING.growth.dangerousShiftNerve);markWorked();advance(1);
  const I=dangerousMoment('brawl');
  openOv(`<h2>${won?'You win':'You lose'}</h2><p class="say">${won?'The other man stays down. The crowd roars and the hat comes round.':'You go down hard on the sawdust. Someone pours beer on your head.'}</p><p class="big2">${won?'Purse':'For showing up'}: ${fmt(purse)}</p><div class="row"><button class="pri" id="cont">Continue</button></div>`);
  $('#cont').onclick=()=>afterShift('brawl',()=>{I?injuryScreen(I):closeOv()});
}
