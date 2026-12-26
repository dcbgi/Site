/* Shared by the saloon gambling games: picking a game, and leaving the table.
   Gambling builds Nerve and can become a habit. */
function gambleMenu(){
  choose('The back tables','Three games running tonight.',[
    {t:'Faro',f:mgFaro},{t:'Chuck-a-luck',f:mgChuck},{t:'Draw poker',needs:ITEMS.poker_hand,f:mgPoker},{t:'Not tonight',f:()=>openLoc('saloon')}]);
}
function gambled(net){
  S.gamN++;gain('ner',TUNING.gambling.nerveGain);
  if(!S.hook.gam&&rnd()<TUNING.gambling.habitPerGame*S.gamN)S.hook.gam=true;
  advance(1);
  openOv(`<h2>You leave the table</h2><p class="big2">${net>=0?'Up':'Down'} ${fmt(Math.abs(net))} tonight</p><div class="row"><button class="pri" id="cont">Continue</button></div>`);
  $('#cont').onclick=closeOv;
}
