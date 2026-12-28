/* LAUDANUM. Every dose makes the habit likelier (S.laudN counts them; after you break it, the
   count starts over from S.laudFrom). With it, you buy a dose each night, or go without if you
   can't. To quit, stay in bed for whole days in a row (S.sweat); a day up and about starts
   that over. */
const HOOKED_ON_LAUDANUM='The pain is gone, but you reach for the bottle anyway. You can’t sleep without it now, and you’ll need a dose every night.';
function takeDose(next){
  S.laudN++;
  if(S.hook.laud||rnd()>=INJ.addictionPerDose*(S.laudN-(S.laudFrom||0)))return next();
  S.hook.laud=true;S.sweat=0;
  choose('You’ve picked up a laudanum habit',HOOKED_ON_LAUDANUM,[{t:'Continue',f:next}]);
}
/* Each night with the habit. */
function laudanumNight(){
  if(!S.hook.laud)return;
  if(S.sweatDay===S.day){
    S.sweat=(S.sweat||0)+1;
    if(S.sweat>=TUNING.injury.sweatDays){S.hook.laud=false;S.laudFrom=S.laudN;S.sweat=0}
    return;
  }
  S.sweat=0;
  attempt(ITEMS.laudanum_habit,{
    pass:()=>quietly(`You bought your laudanum. ${priceOf('laudanum_habit')}.`),
    fail:()=>{if(!S.inj){S.inj=1;S.injMode=null;S.injName='the shakes'}quietly('No laudanum tonight. Your hands shake.')}});
}
/* A whole day in bed without it. */
function sweatItOut(){
  S.sweatDay=S.day;S.blk=3;sleep();
  if(S.over)return;
  const [h,t]=S.hook.laud?['A bad day','You shook until dark and soaked the sheets through. Morning comes, and you still want it. Getting up now would mean starting over.']
    :['You’ve broken the habit','You wake up hungry. The sheets are cold, your hands are steady, and it takes you a minute to notice you haven’t thought about the bottle.'];
  choose(h,t,[{t:'Continue',f:()=>openLoc(homeAt())}]);
}
