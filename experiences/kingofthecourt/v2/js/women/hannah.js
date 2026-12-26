/* ---------- Hannah ---------- */
const H_TOPICS=[
 {learn:["counting","Counts things under her breath, in Swedish."],txt:"She's in the coal queue again, counting sacks under her breath. “Tjugo... tjugoett... tjugotvå...”",opts:[
   {t:'Count along with her in English.',tags:['charming'],e:1,r:"She switches to English to keep pace with you, competitive about it."},
   {t:'Ask her to teach you the numbers.',tags:['charming'],e:1,note:['swedish1','Taught me to count in Swedish: “ett, två, tre.” She was a strict teacher.'],r:"“Ett. Två. Tre.” She corrects your accent four times. She enjoys it."},
   {t:'Make her lose count on purpose.',tags:['funny'],chk:['hum',12],e:1,r:"She swats your arm without looking and starts over, muttering what is certainly a curse."},
   {t:'Interrupt with small talk.',tags:['charming'],e:-1,r:"“Now I must start again.” She does not hide her annoyance."}]},
 {learn:["western","Learned her English from dime-novel westerns. Says “reckon” and “varmint” in a Swedish accent."],txt:"She squints at the coal man. “That varmint is cheating on the weight, I reckon.”",opts:[
   {t:'Laugh.',tags:['charming'],e:-1,r:"Her face goes red. “Is this not how Americans say it?”"},
   {t:'“You reckon right.”',tags:['charming'],e:1,r:"She looks delighted, like a student who got the answer."},
   {t:'Call out the coal man’s crooked scale.',tags:['charming'],chk:['ner',11],e:1.5,r:"The coal man adds four pounds, sulking. Hannah nods at you like a sheriff to her deputy."},
   {t:'“Where did you learn your English?”',tags:['ask'],e:1,r:"“Deadwood Dick. Volumes one to eleven. Twelve is coming in the post.”"}]},
 {out:"You've each bought a roll. Hannah eats hers with visible disappointment. “American bread is like eating a pillow. Except the German bakery. That one is acceptable.”",learn:["bread","Thinks American bread is “like eating a pillow.” Except the German bakery's, which is “acceptable.”"],txt:"She's eating a roll with visible disappointment. “American bread is like eating a pillow. Except the German bakery. That one is acceptable.”",opts:[
   {t:'Defend American bread.',tags:['charming'],e:-1,r:"She argues for five minutes, in two languages, and wins."},
   {t:'“What’s Swedish bread like?”',tags:['ask'],e:1,r:"She describes rye crispbread with the longing of an exile."},
   {t:'Agree completely.',tags:['charming'],e:1,r:"“Good. You have sense.”"},
   {t:'Offer her a bite of yours.',tags:['charming'],chk:['cha',11],e:1,r:"She tastes it, considers, and pronounces it “not terrible.” High praise."}]},
 {out:"You turn back to her and find her reading a letter. When she sees you she folds it away very fast.",when:w=>likes(w,'level6')&&!hasNote(w,'minnesota'),learn:["letter","Carries a letter she reads and refolds and never answers."],txt:"She's sitting on a coal crate, reading a letter. When she sees you she folds it away very fast.",opts:[
   {t:'Ask what it is.',tags:['charming'],e:-1,r:"“Nothing. From home.”"},
   {t:'Say nothing. Sit beside her.',tags:['charming'],e:1,r:"After a while she sighs, and doesn't put the letter away again."},
   {t:'“Bad news?”',tags:['charming'],chk:['cha',13],e:1.5,note:['minnesota','Her father has promised her, by letter, to a farmer in Minnesota she has never met. She is meant to go in the spring.'],r:"She stares at nothing for a long time. “My father has found me a husband. In Minnesota. By post.” She laughs, not happily."},
   {t:'“Read it to me?”',tags:['ask'],e:-1,r:"She looks at you as if you'd asked to read her diary."}]},
 {out:1,learn:["roof","Fixed her uncle’s roof herself. Good with tools. Wants to build things."],txt:"Her knuckles are skinned raw. “The roof,” she explains. “Uncle Lars is too old and too proud. So I fixed it.”",opts:[
   {t:'“You fixed a roof?”',tags:['ask'],e:-1,r:"“With a hammer. Like a person.”"},
   {t:'“Show me sometime.”',tags:['charming'],e:1,r:"“If you hold the ladder and do not talk.”"},
   {t:'“Ever thought of building houses?”',tags:['ask'],e:1.5,note:['build','Wants to build houses. Lit up when I asked.'],r:"She looks at you as if you've read her mind, and is suspicious of it."},
   {here:1,t:'Offer to carry her coal sacks home.',chk:['mig',11],e:0,r:"She lets you carry one. She carries three."}]}
];
function hannahMeet(){
  const w=S.women.hannah;w.met=true;addNote(w,'where','Buys coal for her uncle at the coal yard, Tuesday and Thursday mornings.');
  runScene('hannah',[
   {learn:["strong","Strong as any dock man. Hoists coal sacks like pillows."],txt:"In the queue at the coal scale, a tall young woman with a farm girl's shoulders hoists a sack onto her back that the man in front of her couldn't manage.",opts:[
     {t:'“Need a hand?”',tags:['ask'],e:-1,r:"She looks at you, at the sack, and back at you. “No.”"},
     {t:'Heft a sack the same size yourself.',tags:['charming'],chk:['mig',11],e:1,r:"“Good,” she says approvingly, like a foreman."},
     {t:'“That’s a lot of coal for a lady.”',tags:['charming'],e:-1,r:"“Is a lot of coal for anybody.”"},
     {t:'Nod at her, impressed.',tags:['charming'],e:1,r:"She nods back. A whole conversation, in Swedish terms."}]},
   {learn:["english","Her English is still coming. Hates it when people talk to her slowly."],txt:"The coal man shortchanges her on the weight. She stares at the scale, then at him, lips moving, hunting for the English.",opts:[
     {t:'Speak to her slowly and loudly, to help.',tags:['charming'],e:-1,r:"“I am Swedish. Not deaf.”"},
     {t:'Point out the scale is four pounds light.',tags:['charming'],chk:['acu',11],e:1.5,r:"The coal man fixes it. She looks at you sideways, impressed and trying not to be."},
     {t:'“Want me to handle him?”',tags:['ask'],e:1,r:"“No. But stand there. Look large.”"},
     {t:'Stay out of it.',e:0,r:"She sorts it out herself, in a mix of languages the coal man won't forget."}]},
   {txt:"“Hannah,” she says, shouldering the sack. “Lindqvist. My uncle's house is in Bridgeport. He does not like visitors.”",opts:[
     {t:'“Might I call on you anyway?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Sunday. After church. He will glare. It is how he says hello.”":"“I do not know you. Maybe I will, later.”"},
     {t:'“Good luck with the coal.”',e:0,r:"“Luck is not needed. Shoulders are needed.”"}]}
  ],()=>afterCasual('hannah'));
}
function hannahDate(d){
  const w=S.women.hannah;
  if(d.kind==='call')return [
   {learn:["lars","Her uncle Lars glares at everyone. It's how he says hello."],txt:"Uncle Lars opens the door, looks at you for a very long time, and says one word in Swedish. Behind him, Hannah says, “He says welcome.” She is lying.",opts:[
     {t:'Shake his hand, hard.',f:1,r:"He squeezes back harder. It becomes a contest. He seems pleased."},
     {t:'“What did he really say?”',tags:['ask'],e:1,f:-1,r:"Hannah snorts. “He said ‘skinny.’”"},
     {t:'Smile and wait.',f:1,r:"He grunts and stands aside."},
     {t:'Greet him in Swedish.',tags:['remembers'],req:()=>hasNote(w,'swedish1'),chk:['acu',11],f:1.5,r:"His eyebrows go up. He says something to Hannah. She goes pink."}]},
   {learn:["fika","“Fika”: coffee and something sweet, with company. In her house it's close to sacred."],txt:"She sets out coffee and cardamom buns with great ceremony. “Fika,” she says, as if that explains everything.",opts:[
     {t:'“What’s fika?”',tags:['ask'],e:1,r:"A long, serious explanation. It is clearly very important."},
     {t:'Eat three buns without stopping.',tags:['charming'],e:1,f:1,r:"Lars watches you eat with something approaching respect."},
     {t:'Refuse politely. You’re not hungry.',tags:['charming'],e:-1,f:-1,r:"The room goes cold. Lars says something. Hannah doesn't translate."},
     {t:'Ask her the Swedish word for delicious.',tags:['charming'],chk:['cha',11],e:1.5,note:['gott','“Gott” means good, delicious. Lars nearly smiled when I said it.'],r:"“Gott.” You say it. Lars makes a noise that might be a laugh."}]},
   {learn:["cowboys","Wildly romantic about the American West, despite being sensible about everything else."],txt:"Lars leaves the room. Hannah leans in. “Tell me true. Have you seen a real cowboy?”",opts:[
     {t:'Tell her a tall tale about a cowboy you once met.',tags:['funny'],chk:['hum',12],e:1.5,r:"She hangs on every word and doesn't believe half of it. She loves it anyway."},
     {t:'“Cowboys smell terrible, I hear.”',tags:['funny'],e:1,r:"“So do I, after the coal yard.” She laughs."},
     {t:'“They’re mostly in books, I think.”',tags:['charming'],e:-1,r:"Her face falls a little. “Oh.”"},
     {t:'“One day I’ll take you to see the Wild West show.”',tags:['charming'],e:1,r:"“You promise? Say ‘I reckon’ when you promise.”"}]},
   giftStage('hannah'),partStage('hannah')];
  return [
   {learn:["horses","Ignores the betting at the races. Watches the horses' legs."],txt:"At Washington Park, Hannah has no interest in the betting. She stands at the rail watching the horses' legs, muttering in Swedish.",opts:[
     {t:'Ask her which horse will win.',e:1,tags:['charming','passing'],fx:()=>{if(rnd()<.6)toast('Her horse wins. She is unbearable about it for an hour.')},r:"She points without hesitation. “That one. Good legs. Stupid face, but good legs.”"},
     {t:'Stand quietly with her at the rail.',tags:['charming'],e:1,r:"She leans on your arm without seeming to notice."},
     {t:'Talk over her muttering.',tags:['charming'],e:-1,r:"She stops muttering. She stops talking at all."},
     {t:'Bet a dollar on the long shot.',tags:['charming'],chk:['ner',11],e:1,r:"“Stupid face. Bad legs,” she says. She's right."}]},
   ()=>hasNote(w,'minnesota')&&!S.flags.hMinn?{txt:"“The farmer in Minnesota wrote again,” she says. “He sent a photograph.” She shows you. “He looks like a potato.”",opts:[
     {t:'“Don’t go.”',e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.hMinn=1},r:"She doesn't answer. She tears the photograph in two, very carefully."},
     {t:'“Potatoes can be very nice.”',e:1,tags:['funny','lasting'],fx:()=>{S.flags.hMinn=1},r:"She laughs so hard she has to sit down on the grass."},
     {t:'“You should honor your father’s wishes.”',e:-1,tags:['charming','lasting'],fx:()=>{S.flags.hMinn=1},r:"“Then you are no help at all.”"},
     {t:'“What do you want?”',e:1.5,tags:['ask','lasting'],fx:()=>{S.flags.hMinn=1},note:['stay','She doesn’t want Minnesota. She wants to stay, and build things.'],r:"No one has asked her that. “To stay,” she says slowly. “To build things. Houses. Here.”"}]}:pickTopic('hannah',H_TOPICS,'races'),
   giftStage('hannah'),partStage('hannah')];
}
