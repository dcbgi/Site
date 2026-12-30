/* Shared by the saloon gambling games: picking a game, and leaving the table.
   Gambling builds Nerve. On its own it's never a habit. */
function gambleMenu(){
  choose('The back tables','Three games running tonight.',[
    {t:'Faro',f:mgFaro},{t:'Chuck-a-luck',f:mgChuck},{t:'Draw poker',needs:ITEMS.poker_hand,f:mgPoker},{t:'Not tonight',f:()=>openLoc('saloon')}]);
}
/* THE HABIT. It only comes to a man who gambles while he's trading heavily. Then every bet makes it likelier
   (S.gamN counts them all; the ones that matter start from S.gamFrom). With it, the tables call each evening:
   walk past enough times in a row (S.gamPast) and it's broken; any gambling starts that over. */
const tradingHeavily=()=>S.tradeDays.filter(d=>S.day-d<7).length>=TUNING.gambling.tradeDays;
function madeBet(){S.gamN++;S.gamPast=0;if(!tradingHeavily())S.gamFrom=S.gamN}
/* A night's gambling is over: you may have picked up the habit, and if so you're told before moving on. */
function nightOver(next){
  const G=TUNING.gambling;gain('ner',G.nerveGain);
  if(S.hook.gam||!tradingHeavily()||rnd()>=G.habitPerGame*(S.gamN-(S.gamFrom||0)))return next();
  S.hook.gam=true;
  choose('You’ve picked up a gambling habit','You’re halfway home before you notice you’re planning tomorrow night’s bets. From now on, the tables will call to you in the evenings.',[{t:'Continue',f:next}]);
}
function tablesCall(){
  const gaveIn=()=>{spend(1);madeBet();return 'You lost a dollar at the faro table.'},
    told=(h,t)=>choose(h,t,[{t:'Continue',f:closeOv}]);
  choose('The tables are calling','You’ve made a habit of gambling. You can hear the faro dealer from the street, and your hand is already in your pocket.',[
    {t:'Walk past',f:el=>{const c=skillCheck('ner',12);
      const [h,t]=follow(c,{
        pass:()=>{gain('ner',.2);S.gamPast=(S.gamPast||0)+1;
          if(S.gamPast<TUNING.gambling.breakAfter)return ['You keep walking','The dealer’s voice fades behind you. It was a little easier this time.'];
          S.hook.gam=false;S.gamPast=0;S.gamFrom=S.gamN;return ['You’ve broken the habit','You’re a block past the saloon before you realize you never heard the dealer at all.']},
        fail:()=>['You went in',`You meant to walk past. Your feet had other ideas. ${gaveIn()}`]});
      reveal(el,c.pass,null,()=>told(h,t))}},
    {t:'Go in',f:()=>told('You went in',gaveIn())}]);
}
function gambled(net){
  madeBet();
  advance(1);
  openOv(`<h2>You leave the table</h2><p class="ui-large">${net>=0?'Up':'Down'} ${fmt(Math.abs(net))} tonight</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);
  $('#cont').onclick=()=>nightOver(closeOv);
}
