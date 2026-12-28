/* Saloon extras: pool tables and back-room fights.
   Saloon visits build Humor; pool builds Reflexes (docs/SPEC.txt → SKILLS).
   Back-room fighting is the Brawler career: risky + dangerous. */
function saloonVisit(){gain('hum',TUNING.growth.saloonVisitHumor)}

onPlace('saloon',add=>{
  add('Play pool',`${priceOf('pool_table')} a rack · takes the evening`,ITEMS.pool_table,()=>{
    saloonVisit();gain('ref',GAIN);advance(1);toast('A few racks at the back table.');closeOv()});

  add('Fight in the back room','Saturday evening · bare knuckles · a purse for the winner',{open:'fights',unhurt:true},brawl);
});

/* Three rounds (minigames/fight.js), then one hidden roll that they can tip. */
function brawl(){
  saloonVisit();
  mgFight(({won:rounds,shift,quit})=>{
    const B=TUNING.brawl,F=TUNING.fight,ahead=rounds>=F.roundsForBonus,bonus=shift+(ahead?1+Math.floor(rnd()*F.bonusDie):0);
    const won=!quit&&skillCheck('mig',B.dc[ahead?'won':'lost'],{nerve:true,dice:[...DICE.physical,...DICE.risky],bonus}).pass;
    const purse=todays(won?B.winMin+rnd()*(B.winMax-B.winMin):B.lose);
    earn(purse);S.jobs.brawl=(S.jobs.brawl||0)+1;S.lastBrawl=S.day;
    gain(won?'mig':'ref',.05);gain('sta',TUNING.growth.physicalShiftStamina);gain('ner',TUNING.growth.dangerousShiftNerve);markWorked();
    const I=quit?null:dangerousMoment('brawl');
    advance(1);
    openOv(`<h2>${won?'You win':quit?'You leave the ring':'You lose'}</h2><p class="ui-story">${won?'The other man stays down. The crowd roars and the hat comes round.':quit?'The crowd lets you know what it thinks of that.':'You go down hard on the sawdust. Someone pours beer on your head.'}</p><p class="ui-large">${won?'Purse':'For showing up'}: ${fmt(purse)}</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);
    $('#cont').onclick=()=>{I?injuryScreen(I):closeOv()};
  });
}
