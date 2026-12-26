/* ---------- Eleanor ---------- */
const E_TOPICS=[
 {out:"A dog-eared travel book is sticking out of Eleanor's bag. She sees you looking. “I was up half the night with it.”",learn:["travel","Reads travel books constantly. Wants to see the whole world."],txt:"She's on a bench with a dog-eared travel book.",opts:[
   {t:'“Where would you go first?”',tags:['ask'],e:1,r:"“Cairo. Then Constantinople. Then everywhere.”"},
   {t:'Talk about the pyramids as if you’d read everything.',tags:['charming'],chk:['acu',12],e:1.5,r:"She forgets the book entirely. “Go on.”"},
   {t:'“Travel’s dangerous for a woman.”',tags:['charming'],e:-1,r:"“So is boredom.” She turns away."},
   {t:'“I’ve never left Illinois.”',tags:['charming'],e:1,r:"“Then we're both prisoners.”"}]},
 {when:w=>season()!==3,learn:["handy","Not afraid of grease. Fixes her own bicycle."],txt:"She's wrestling a slipped chain back onto her bicycle, grease to the wrists.",opts:[
   {t:'Help her get it back on.',tags:['charming'],chk:['mig',10],e:1,r:"It goes on with a clank. She high-fives you with a greasy hand."},
   {t:'Take it from her and fix it yourself.',tags:['charming'],e:-1,r:"“I was doing that.” She takes it back."},
   {t:'Hand her your handkerchief.',tags:['charming'],e:1,r:"She ruins it cheerfully."},
   {t:'“You’re getting grease everywhere.”',e:0,r:"“That's what it's for.”"}]},
 {out:1,learn:["mother","Her mother wants her married to old money and plans dinners to make it happen."],txt:"“Mother's planning another dinner,” she groans. “Six courses and a banker's son.”",opts:[
   {t:'“Sounds dreadful.”',tags:['charming'],e:1,r:"“You have no idea.”"},
   {t:'“A banker’s son sounds like a good catch.”',tags:['charming'],e:-1,r:"“Then you marry him.”"},
   {t:'“I’ll send a telegram: banker’s son fallen in a hedge.”',tags:['funny'],chk:['hum',11],e:1.5,r:"She laughs so hard she has to sit down."},
   {t:'“Could I come?”',tags:['ask'],e:-1,r:"“Mother would have you shot.”"}]},
 {out:1,no:["races"],when:w=>!hasNote(w,'bold'),learn:["races","Loves the horse races at Washington Park."],txt:"“Have you ever been to the races at Washington Park?” Her eyes are very bright.",opts:[
   {t:'“Never. Take me.”',tags:['charming'],e:1,r:"“I might.”"},
   {t:'“I’ve a tip on a horse for Saturday.”',tags:['charming'],chk:['ner',11],e:1.5,r:"“Tell me EVERYTHING.”"},
   {t:'“Gambling’s a fool’s game.”',tags:['charming'],e:-1,r:"“Then I'm a fool. A happy one.”"},
   {t:'“I’ve played the faro tables.”',tags:['charming'],req:()=>S.gamN>0,e:1,r:"“Scandalous.” She sounds thrilled."}]},
 {learn:["vivienne","Knows Vivienne Ashford of Prairie Avenue. Could introduce me at the opera."],txt:"“You'd hate my friend Vivienne Ashford,” she says. “Or she'd hate you. She hates everyone. Prairie Avenue royalty. Sits in the family box at the opera every Wednesday and Saturday like a marble statue.”",opts:[
   {t:'“Introduce me sometime.”',e:0,tags:['lasting'],fx:()=>{S.flags.vivIntro=1},r:"“If you're brave. I'll tell her you're harmless.”"},
   {t:'“She sounds lonely.”',e:1,tags:['charming','lasting'],fx:()=>{S.flags.vivIntro=1},r:"Eleanor looks at you, surprised. “...She is, rather. I'll introduce you. Mention my name at the opera.”"},
   {t:'“I’m only interested in you.”',tags:['charming'],chk:['cha',12],e:1.5,r:"She goes pink and looks away."},
   {t:'“Never heard of her.”',e:0,r:"“You will.”"}]}
];
function eleanorMeet(){
  const w=S.women.eleanor;w.met=true;addNote(w,'where',(season()===3?'Skates':'Rides her bicycle')+' in Lincoln Park on Monday, Wednesday and Friday mornings.');
  runScene('eleanor',[
   {learn:season()===3?["skates","Skates far too fast. Laughs at her own crashes."]:["bicycle","Rides a safety bicycle, far too fast. Laughs at her own crashes."],txt:season()===3?"A young woman comes flying across the frozen pond on skates, far too fast, misses a child, and crashes straight into you. You both go down in the snow.":"A young woman on a safety bicycle comes tearing down the path far too fast, swerves to miss a dog, and goes straight into the hedge beside you.",opts:[
     {t:'Help her up.',tags:['charming'],e:1,r:"“Thank you. I'm fine. Mostly.”"},
     {t:season()===3?'Pick her up and check her skates.':'Lift the bicycle out and check the chain.',tags:['charming'],chk:['mig',10],e:1,r:"“Oh, you're useful,” she says, delighted."},
     {t:'Laugh.',tags:['funny'],e:1,r:"“It's not funny!” She's laughing harder than you are."},
     {t:'“Should a lady be doing that?”',tags:['ask'],e:-1,r:"“Should a gentleman be that dull?”"}]},
   {learn:["father","Her father Walter Price owns a dry-goods business and disapproves of everything fun."],txt:"“Eleanor Price.” She shakes your hand like a man. “My father would die if he saw me. He thinks this is for clerks and lunatics.”",opts:[
     {t:'“Which are you?”',tags:['ask'],e:1,r:"“Lunatic. Obviously.”"},
     {t:'“Your father may be right.”',tags:['charming'],e:-1,r:"“He usually thinks so.”"},
     {t:'“Race you next time.”',tags:['charming'],chk:['ner',11],e:1.5,r:"“Monday. Seven sharp. Don't be slow.”"},
     {t:'“Price — as in Price Dry Goods?”',e:0,r:"“The very same. Please don't be impressed.”"}]},
   {txt:"She brushes off her skirt. “Well. I'd better go before someone recognizes me.”",opts:[
     {t:'“Might I call on you properly?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Properly! Leave your card with Mother, then. Good luck.”":"“Let's see if you survive another crash first.”"},
     {t:'“Until next time.”',e:0,r:season()===3?"She's already skating off.":"She's already pedaling off."}]}
  ],()=>afterCasual('eleanor'));
}
function eleanorRepeat(){
  const pool=E_TOPICS.filter((t,i)=>i!==4||(liking('eleanor')>=TUNING.unlock.level8&&S.roster.includes('vivienne')&&!S.women.vivienne.met&&!S.flags.vivIntro));
  runScene('eleanor',[pickTopic('eleanor',pool),{txt:"She checks her watch. “I'm due home before Mother notices.”",opts:[
    {t:askLine('eleanor','“May I call on you?”'),e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Leave your card. Mother decides.”":"“Ask me again when I'm not late.”"},
    {t:'“Go — I’ll see you here.”',e:0,r:"She waves without looking back."}]}],()=>afterCasual('eleanor'));
}
function eleanorDate(d){
  const w=S.women.eleanor;
  if(d.kind==='call')return [
   {learn:["parlor","Her mother judges callers by their clothes and their prospects."],txt:"Mrs. Price receives you in a parlor so full of furniture you can barely move. Her eyes go straight to your suit.",opts:[
     {t:'Compliment the room, carefully.',chk:['cha',11],f:1,r:"Mrs. Price warms, as far as she can."},
     {t:'Talk honestly about your work.',tags:['charming'],f:S.hired.dock||S.hired.bartend?-1:0,e:1,r:"Mrs. Price's smile becomes very fixed."},
     {t:'Mention your savings at the bank.',req:()=>S.bank>=20,f:1,r:"“How prudent,” Mrs. Price says, meaning it."},
     {t:'Ask after her health.',f:1,r:"Forty minutes on her nerves follow."}]},
   {learn:["walter","Walter Price measures men by their bank accounts."],txt:"Walter Price arrives, still in his coat. “And what is it you do, young man?” He says 'young man' the way other men say 'pickpocket.'",opts:[
     {t:`Tell him plainly. You have ${fmt(worth())} to your name.`,f:worth()>=50?1.5:worth()>=20?0:-1,r:worth()>=50?"He grunts. “Not nothing.”":"He doesn't bother to hide his opinion."},
     {t:'Talk shop: wholesale prices, freight rates, the spring trade.',chk:['acu',12],f:1.5,r:"He sits down. You've found the only thing he loves."},
     {t:'“I mean to rise, sir.”',f:0,r:"“Everyone means to.”"},
     {t:'Joke about it.',tags:['funny'],f:-1,e:1,r:"Eleanor snorts. Her father does not."}]},
   {learn:["rescue","Desperate to escape her parents' parlor."],txt:"Behind her father's back, Eleanor catches your eye and mouths: <i>save me</i>.",opts:[
     {t:'Invent a reason for a turn around the garden.',tags:['charming'],chk:['cha',12],e:1.5,r:"Thirty glorious minutes among the rosebushes. She talks the whole time."},
     {t:'Stay perfectly polite.',e:0,f:1,r:"She sighs, very quietly."},
     {t:'Wink at her.',tags:['charming'],e:1,r:"Her mother sees. So does she. Only one of them is pleased."},
     {t:'Pretend not to see.',tags:['charming'],e:-1,r:"She looks away, disappointed."}]},
   giftStage('eleanor'),partStage('eleanor')];
  return [
   {learn:["bold","Bets big and laughs when she loses."],txt:"Washington Park on race day: silk colors, dust, ten thousand people shouting. Eleanor grips your arm. “Who do we back?”",opts:[
     {t:'Back the long shot, with a dollar of yours.',chk:['ner',12],e:1.5,req:()=>S.money>=1,tags:['charming','lasting'],fx:()=>{S.money-=1;if(rnd()<.35){S.money+=4;toast('The long shot came in! You won $4.')}},r:"You both scream yourselves hoarse."},
     {t:'Back the favorite, safely.',tags:['charming'],e:-1,r:"“Coward,” she says fondly."},
     {t:'Refuse to bet.',tags:['charming'],e:-1,r:"“Then why did you come?”"},
     {t:'Let her pick the horse.',tags:['charming'],e:1,r:"Her horse comes in last. She's thrilled anyway."}]},
   ()=>!hasNote(w,'runaway')&&likes(w,'level10')?{learn:["runaway","She's secretly saving to run away and see the world."],txt:"She lowers her voice. “I've been saving. Two hundred dollars. One day I'm getting on a ship, and I'm not coming back.”",opts:[
     {t:'“Take me with you.”',tags:['funny'],e:1.5,r:"She stares at you. Then she laughs, and doesn't say no."},
     {t:'“Your father would be furious.”',tags:['charming'],e:-1,r:"“That's rather the point.”"},
     {t:'“Don’t go.”',tags:['charming'],e:-1,r:"“Give me a reason.”"},
     {t:'“That’s wonderful.”',tags:['charming'],e:1,r:"“You don't think I'm mad?”"}]}:pickTopic('eleanor',E_TOPICS,'races'),
   giftStage('eleanor'),partStage('eleanor')];
}
