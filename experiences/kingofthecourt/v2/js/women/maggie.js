/* ---------- Maggie ---------- */
const M_TOPICS=[
 {out:1,no:["park", "dawn", "dig", "races"],learn:["superstition","Wildly superstitious. Salt over the shoulder, never a hat on a table, the lot."],txt:"Someone sets a hat on a table. Maggie snatches it off like it's on fire. “Bad luck! Do you want us all dead by Friday?”",opts:[
   {t:'Knock on wood for her.',tags:['charming'],e:1,r:"“Thank you. Finally, a man with sense.”"},
   {t:'Mock the superstition.',tags:['charming'],e:-1,r:"“Laugh all you like. I'll be at your funeral, smug.”"},
   {t:'Name three more superstitions she hasn’t heard of.',tags:['charming'],chk:['acu',11],e:1.5,r:"She's appalled and fascinated. “Birds in the house? Oh, God help us.”"},
   {t:'“I’m sure it’s fine.”',tags:['charming'],e:-1,r:"“That's what they all say, right before.”"}]},
 {out:1,learn:["tommy","Has a four-year-old son, Tommy. Her mother minds him on dance nights."],txt:"“Mam's minding Tommy,” she says. “He's four, he bites, and he's the best man I know.”",opts:[
   {t:'“Tell me about him.”',tags:['charming'],e:1,r:"She does, for twenty minutes, and her whole face changes."},
   {t:'“Ah. A child.”',tags:['charming'],e:-1,r:"Her smile stays where it is, but her eyes don't. “Yes. A child.”"},
   {t:'“Does he dance?”',tags:['charming'],chk:['cha',11],e:1.5,r:"“Like a drunk bear. It's glorious.”"},
   {t:'“Biting is a fine quality in a man.”',tags:['funny'],e:1,r:"She laughs out loud. “You'd get along.”"}]},
 {when:w=>likes(w,'level6')&&!S.flags.shea,learn:["debts","Her late husband left gambling debts. A collector named Shea still comes around."],txt:"A heavy man in a bowler hat stops at the edge of the floor and tips it at Maggie. Her whole body goes rigid.",opts:[
   {t:'“Who’s that?”',tags:['ask'],e:1,r:"“Shea. My husband left me his friendship. And his debts.”"},
   {t:'Walk over and stare him down.',chk:['ner',13],e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.shea=1},r:"Shea leaves. Maggie watches you come back with an expression you can't read."},
   {t:'Pretend you didn’t see.',tags:['charming'],e:-1,r:"She notices you pretending."},
   {t:'“Want to leave?”',tags:['ask'],e:1,r:"“Yes. No. Dance with me so I don't have to look at him.”"}]},
 {out:1,learn:["cooking","Cannot cook to save her life, and finds this hilarious."],txt:"“I burned water last night,” she announces. “Actual water. The pot's ruined. Tommy applauded.”",opts:[
   {t:'Laugh.',tags:['charming'],e:1,r:"“It's a gift. Not a useful one.”"},
   {t:'“How do you burn water?”',tags:['ask'],e:1,r:"“Talent. Pure talent.”"},
   {t:'“I could teach you.”',tags:['charming'],e:1,r:"“You'd be the fourth to try.”"},
   {t:'“A woman ought to know how to cook.”',tags:['charming'],e:-1,r:"“And a man ought to know when to stop talking.”"}]},
 {out:1,learn:["grief","Jokes about being a widow so nobody gets to pity her first."],txt:"“Two years a widow,” she says, “and I've still got all my teeth. Men find that very confusing.”",opts:[
   {t:'Laugh.',tags:['funny'],e:1,r:"She grins. “Good. You can stay.”"},
   {t:'“I’m so sorry for your loss.”',tags:['charming'],e:-1,r:"“Oh, don't. Please, don't.”"},
   {t:'Match her with a dark joke of your own.',tags:['funny'],chk:['hum',12],e:1.5,r:"She stares, then cackles. “Oh, you're terrible. Again.”"},
   {t:'“What was he like?”',tags:['ask'],e:1,r:"She thinks. “Charming. Useless. I miss him every day and I'm furious with him every day.”"}]}
];
function maggieMeet(){
  const w=S.women.maggie;w.met=true;addNote(w,'where','Dances at Turner Hall on Wednesday nights.');
  runScene('maggie',[
   {learn:["dancer","Dances like she's making up for lost years."],txt:"At Turner Hall, a dark-haired woman in a slightly out-of-date dress is dancing with an eighty-year-old man and clearly having the time of her life.",opts:[
     {t:'Cut in, politely.',tags:['charming'],e:1,r:"The old man hands her over with a bow. “Mind her feet. She doesn't mind yours.”"},
     {t:'Cut in, with a joke for the old man.',tags:['charming'],chk:['cha',12],e:1.5,r:"The old man roars. So does she."},
     {t:'Wait for the song to end.',e:0,r:"She notices you waiting. She dances one more song, on purpose."},
     {t:'Remark to a stranger that she’s rather old to dance like that.',tags:['charming'],e:-1,r:"The dance has carried her right behind you. She heard."}]},
   {learn:["widow","A widow two years. Says so straight off, before anyone can ask."],txt:"Breathless, she looks you over. “Maggie Doyle. Widow. Before you ask.”",opts:[
     {t:'“I wasn’t going to ask.”',tags:['charming'],e:1,r:"“Everyone asks.”"},
     {t:'“I’m sorry.”',tags:['charming'],e:-1,r:"“There it is.”"},
     {t:'“Before I ask what?”',tags:['funny'],chk:['hum',11],e:1,r:"She laughs. “Oh, I like you. That's a bad sign.”"},
     {t:'“One more dance?”',tags:['ask'],e:1,r:"“I thought you'd never ask.”"}]},
   {txt:"The band stops. “I've a son to get home to,” she says.",opts:[
     {t:'“Might I call on you?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Bridgeport. Sunday. Tommy will inspect you. Bring nothing sticky.”":"“Ask me again after another dance.”"},
     {t:'“Next Wednesday, then.”',e:0,r:"“If my feet survive.”"}]}
  ],()=>afterCasual('maggie'));
}
function maggieDate(d){
  const w=S.women.maggie;
  if(d.kind==='call')return [
   {learn:["mam","Lives with her mother, Mrs. Keane, who watches every man like a hawk."],txt:"Her mother, Mrs. Keane, opens the door, takes one look at you, and shouts over her shoulder: “Margaret! Another one!”",opts:[
     {t:'“Another one?”',tags:['ask'],e:1,r:"From inside: “Ignore her!”"},
     {t:'Charm her mother.',chk:['cha',11],f:1,r:"Mrs. Keane softens by one degree, which for her is enormous."},
     {t:'A formal bow.',f:1,r:"“Hm. Manners.” She lets you in."},
     {t:'Wipe your boots very thoroughly first.',f:1,r:"Mrs. Keane watches this with approval."}]},
   {learn:["tommyrocks","Tommy collects rocks and judges men by whether they'll look at his rocks."],txt:"Tommy, aged four, marches up and holds out a fistful of rocks. “These are mine.”",opts:[
     {t:'Examine each rock seriously.',tags:['charming'],e:1.5,r:"Tommy explains every rock. Maggie leans in the doorway, watching, very quiet."},
     {t:'Pat his head and turn back to Maggie.',tags:['charming'],e:-1,r:"Maggie notices. She notices everything about how men treat Tommy."},
     {t:'Tell him which one is granite.',tags:['charming'],chk:['acu',11],e:1.5,r:"Tommy gasps. You are now his favorite person in the world."},
     {t:'“Nice rocks.”',tags:['charming'],e:1,r:"Tommy looks at you as if you have failed a test."}]},
   {learn:["supper","Serves burnt supper with great ceremony. You are meant to laugh."],txt:"Supper is burnt. Maggie serves it with a flourish. “I made this myself, God help you.”",opts:[
     {t:'Eat every bite without complaint.',tags:['charming'],e:1,r:"“Brave man. Or no sense of taste.”"},
     {t:'Make a joke about it.',tags:['funny'],chk:['hum',11],e:1.5,r:"Mrs. Keane laughs before she can stop herself. Maggie looks thrilled."},
     {t:'Complain.',tags:['charming'],e:-1,r:"“Next time, you cook, then.”"},
     {t:'“Next time I’ll cook.”',tags:['charming'],e:1,r:"“Promises, promises.”"}]},
   giftStage('maggie'),partStage('maggie')];
  return [
   {learn:["tenpolkas","Dances every single dance. Ten polkas is a warm-up."],txt:"Maggie dances every dance. By the tenth polka you can't feel your feet.",opts:[
     {t:'Keep up with her.',tags:['funny'],chk:['mig',11],e:1.5,r:"She's laughing so hard she can barely stand."},
     {t:'Sit one out and watch her.',tags:['charming'],e:1,r:"She dances alone, showing off for you. It works."},
     {t:'“Let’s slow down.”',e:0,r:"“Slow down? I've been slowed down for two years.”"},
     {t:'Leave early.',tags:['charming'],e:-1,r:"She doesn't come with you."}]},
   ()=>hasNote(w,'debts')&&!S.flags.shea?{txt:"Shea is back, at the edge of the floor, smiling at Maggie like a man owed money.",opts:[
     {t:'Walk over and tell him to leave her alone.',chk:['ner',13],e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.shea=1},r:"He leaves. Maggie is very quiet for the rest of the night, and doesn't let go of your hand."},
     {t:'Offer to pay something toward the debt.',req:()=>S.money>=5,e:1.5,tags:['charming','lasting'],fx:()=>{S.money-=5;S.flags.shea=1},r:"Five dollars buys a month of peace. Maggie is furious with you. And grateful. Mostly furious."},
     {t:'Take her out the back way.',tags:['charming'],e:1,r:"“My hero,” she says, only half joking."},
     {t:'Ignore him.',tags:['charming'],e:-1,r:"She dances the rest of the night stiffly."}]}:pickTopic('maggie',M_TOPICS),
   giftStage('maggie'),partStage('maggie')];
}
