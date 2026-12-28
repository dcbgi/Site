/* ---------- Hannah ---------- */
const H_TOPICS=[
 {txt:"She's in the coal queue again, counting sacks under her breath. “Tjugo... tjugoett... tjugotvå...”",opts:[
   {line:'count_along_with_her_in',t:'Count along with her in English.',r:"She switches to English to keep pace with you, competitive about it."},
   {line:'ask_her_to_teach_you',tags:['asks'],note:['swedish1','Counts things under her breath, in Swedish. Taught me “ett, två, tre.” She was a strict teacher.'],t:'Ask her to teach you the numbers.',r:"“Ett. Två. Tre.” She corrects your accent four times. She enjoys it."},
   {line:'make_her_lose_count_on',t:'Make her lose count on purpose.',chk:['hum',12],r:"She swats your arm without looking and starts over, muttering what is certainly a curse."},
   {line:'interrupt_with_small_talk',t:'Interrupt with small talk.',r:"“Now I must start again.” She does not hide her annoyance."}]},
 {txt:"She squints at the coal man. “That varmint is cheating on the weight, I reckon.”",opts:[
   {line:'laugh',t:'Laugh.',r:"Her face goes red. “Is this not how Americans say it?”"},
   {line:'you_reckon_right',t:'“You reckon right.”',r:"She looks delighted, like a student who got the answer."},
   {line:'call_out_the_coal_mans',t:'Call out the coal man’s crooked scale.',chk:['ner',11],r:"The coal man adds four pounds, sulking. Hannah nods at you like a sheriff to her deputy."},
   {line:'where_did_you_learn_your',tags:['asks'],note:['western','Learned her English from Deadwood Dick, volumes one to eleven. Says “reckon” and “varmint.”'],t:'“Where did you learn your English?”',r:"“Deadwood Dick. Volumes one to eleven. Twelve is coming in the post.”"}]},
 {out:"You've each bought a roll. Hannah eats hers with visible disappointment. “American bread is like eating a pillow. Except the German bakery. That one is acceptable.”",txt:"She's eating a roll with visible disappointment. “American bread is like eating a pillow. Except the German bakery. That one is acceptable.”",opts:[
   {line:'defend_american_bread',t:'Defend American bread.',r:"She argues for five minutes, in two languages, and wins."},
   {line:'whats_swedish_bread_like',tags:['asks'],note:['bread','Thinks American bread is “like eating a pillow.” Misses rye crispbread.'],t:'“What’s Swedish bread like?”',r:"She describes rye crispbread with the longing of an exile."},
   {line:'agree_completely',t:'Agree completely.',r:"“Good. You have sense.”"},
   {line:'offer_her_a_bite_of',t:'Offer her a bite of yours.',chk:['cha',11],r:"She tastes it, considers, and pronounces it “not terrible.” High praise."}]},
 {out:"You turn back to her and find her reading a letter. When she sees you she folds it away very fast.",when:w=>likes(w,'level6')&&!hasNote(w,'minnesota'),txt:"She's sitting on a coal crate, reading a letter. When she sees you she folds it away very fast.",opts:[
   {line:'ask_what_it_is',t:'Ask what it is.',r:"“Nothing. From home.”"},
   {line:'say_nothing_sit_beside_her',t:'Say nothing. Sit beside her.',r:"After a while she sighs, and doesn't put the letter away again."},
   {line:'bad_news',tags:['asks'],note:['minnesota','Her father has promised her, by letter, to a farmer in Minnesota she has never met. She is meant to go in the spring.'],t:'“Bad news?”',chk:['cha',13],r:"She stares at nothing for a long time. “My father has found me a husband. In Minnesota. By post.” She laughs, not happily."},
   {line:'read_it_to_me',t:'“Read it to me?”',r:"She looks at you as if you'd asked to read her diary."}]},
 {out:1,txt:"Her knuckles are skinned raw. “The roof,” she explains. “Uncle Lars is too old and too proud. So I fixed it.”",opts:[
   {line:'you_fixed_a_roof',t:'“You fixed a roof?”',r:"“With a hammer. Like a person.”"},
   {line:'show_me_sometime',t:'“Show me sometime.”',r:"“If you hold the ladder and do not talk.”"},
   {line:'ever_thought_of_building_houses',tags:['asks'],note:['build','Fixed her uncle’s roof herself. Wants to build houses.'],t:'“Ever thought of building houses?”',r:"She looks at you as if you've read her mind, and is suspicious of it."},
   {line:'offer_to_carry_her_coal',here:1,t:'Offer to carry her coal sacks home.',chk:['mig',11],r:"She lets you carry one. She carries three."}]}
];
function hannahMeet(){
  const w=S.women.hannah;w.met=true;addNote(w,'where',AWAY.hannah.where());
  runScene('hannah',[
   {learn:["strong","Strong as any dock man. Hoists coal sacks like pillows."],txt:"In the queue at the coal scale, a tall young woman with a farm girl's shoulders hoists a sack onto her back that the man in front of her couldn't manage.",opts:[
     {line:'need_a_hand',t:'“Need a hand?”',r:"She looks at you, at the sack, and back at you. “No.”"},
     {line:'heft_a_sack_the_same',t:'Heft a sack the same size yourself.',chk:['mig',11],r:"“Good,” she says approvingly, like a foreman."},
     {line:'thats_a_lot_of_coal',t:'“That’s a lot of coal for a lady.”',r:"“Is a lot of coal for anybody.”"},
     {line:'nod_at_her_impressed',t:'Nod at her, impressed.',r:"She nods back. A whole conversation, in Swedish terms."}]},
   {learn:["english","Her English is still coming. Hates it when people talk to her slowly."],txt:"The coal man shortchanges her on the weight. She stares at the scale, then at him, lips moving, hunting for the English.",opts:[
     {line:'speak_to_her_slowly_and',t:'Speak to her slowly and loudly, to help.',r:"“I am Swedish. Not deaf.”"},
     {line:'point_out_the_scale_is',t:'Point out the scale is four pounds light.',chk:['acu',11],r:"The coal man fixes it. She looks at you sideways, impressed and trying not to be."},
     {line:'want_me_to_handle_him',t:'“Want me to handle him?”',r:"“No. But stand there. Look large.”"},
     {line:'stay_out_of_it',t:'Stay out of it.',r:"She sorts it out herself, in a mix of languages the coal man won't forget."}]},
   {txt:"“Hannah,” she says, shouldering the sack. “Lindqvist. My uncle's house is in Bridgeport. He does not like visitors.”",opts:[
     {t:'“Might I call on you anyway?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Sunday. After church. He will glare. It is how he says hello.”":"“I do not know you. Maybe I will, later.”"},
     {line:'good_luck_with_the_coal',t:'“Good luck with the coal.”',r:"“Luck is not needed. Shoulders are needed.”"}]}
  ],()=>afterCasual('hannah'));
}
function hannahDate(d){
  const w=S.women.hannah;
  if(d.kind==='call')return [
   {learn:["lars","Her uncle Lars glares at everyone. It's how he says hello."],txt:"Uncle Lars opens the door, looks at you for a very long time, and says one word in Swedish. Behind him, Hannah says, “He says welcome.” She is lying.",opts:[
     {t:'Shake his hand, hard.',fam:'shake_his_hand_hard',r:"He squeezes back harder. It becomes a contest. He seems pleased."},
     {line:'what_did_he_really_say',t:'“What did he really say?”',fam:'what_did_he_really_say',r:"Hannah snorts. “He said ‘skinny.’”"},
     {t:'Smile and wait.',fam:'smile_and_wait',r:"He grunts and stands aside."},
     {t:'Greet him in Swedish.',req:()=>hasNote(w,'swedish1'),chk:['acu',11],fam:'greet_him_in_swedish',r:"His eyebrows go up. He says something to Hannah. She goes pink."}]},
   {learn:["fika","“Fika”: coffee and something sweet, with company. In her house it's close to sacred."],txt:"She sets out coffee and cardamom buns with great ceremony. “Fika,” she says, as if that explains everything.",opts:[
     {line:'whats_fika',t:'“What’s fika?”',r:"A long, serious explanation. It is clearly very important."},
     {line:'eat_three_buns_without_stopping',t:'Eat three buns without stopping.',fam:'eat_three_buns_without_stopping',r:"Lars watches you eat with something approaching respect."},
     {line:'refuse_politely_youre_not_hungry',t:'Refuse politely. You’re not hungry.',fam:'refuse_politely_youre_not_hungry',r:"The room goes cold. Lars says something. Hannah doesn't translate."},
     {line:'ask_her_the_swedish_word',t:'Ask her the Swedish word for delicious.',chk:['cha',11],note:['gott','“Gott” means good, delicious. Lars nearly smiled when I said it.'],r:"“Gott.” You say it. Lars makes a noise that might be a laugh."}]},
   {learn:["cowboys","Wildly romantic about the American West, despite being sensible about everything else."],txt:"Lars leaves the room. Hannah leans in. “Tell me true. Have you seen a real cowboy?”",opts:[
     {line:'tell_her_a_tall_tale',t:'Tell her a tall tale about a cowboy you once met.',chk:['hum',12],r:"She hangs on every word and doesn't believe half of it. She loves it anyway."},
     {line:'cowboys_smell_terrible_i_hear',t:'“Cowboys smell terrible, I hear.”',r:"“So do I, after the coal yard.” She laughs."},
     {line:'theyre_mostly_in_books_i',t:'“They’re mostly in books, I think.”',r:"Her face falls a little. “Oh.”"},
     {line:'one_day_ill_take_you',t:'“One day I’ll take you to see the Wild West show.”',r:"“You promise? Say ‘I reckon’ when you promise.”"}]},
   giftStage('hannah'),partStage('hannah')];
  return [
   {learn:["horses","Ignores the betting at the races. Watches the horses' legs."],txt:"At Washington Park, Hannah has no interest in the betting. She stands at the rail watching the horses' legs, muttering in Swedish.",opts:[
     {line:'ask_her_which_horse_will',t:'Ask her which horse will win.',tags:['passing'],fx:()=>{if(rnd()<.6)toast('Her horse wins. She is unbearable about it for an hour.')},r:"She points without hesitation. “That one. Good legs. Stupid face, but good legs.”"},
     {line:'stand_quietly_with_her_at',t:'Stand quietly with her at the rail.',r:"She leans on your arm without seeming to notice."},
     {line:'talk_over_her_muttering',t:'Talk over her muttering.',r:"She stops muttering. She stops talking at all."},
     {line:'bet_a_dollar_on_the',t:'Bet a dollar on the long shot.',chk:['ner',11],r:"“Stupid face. Bad legs,” she says. She's right."}]},
   ()=>hasNote(w,'minnesota')&&!S.flags.hMinn?{txt:"“The farmer in Minnesota wrote again,” she says. “He sent a photograph.” She shows you. “He looks like a potato.”",opts:[
     {line:'dont_go',t:'“Don’t go.”',tags:['lasting'],fx:()=>{S.flags.hMinn=1},r:"She doesn't answer. She tears the photograph in two, very carefully."},
     {line:'potatoes_can_be_very_nice',t:'“Potatoes can be very nice.”',tags:['lasting'],fx:()=>{S.flags.hMinn=1},r:"She laughs so hard she has to sit down on the grass."},
     {line:'you_should_honor_your_fathers',t:'“You should honor your father’s wishes.”',tags:['lasting'],fx:()=>{S.flags.hMinn=1},r:"“Then you are no help at all.”"},
     {line:'what_do_you_want',t:'“What do you want?”',tags:['lasting'],fx:()=>{S.flags.hMinn=1},note:['stay','She doesn’t want Minnesota. She wants to stay, and build things.'],r:"No one has asked her that. “To stay,” she says slowly. “To build things. Houses. Here.”"}]}:pickTopic('hannah',H_TOPICS,'races'),
   giftStage('hannah'),()=>heartScene('hannah'),partStage('hannah')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.hannah={
 looking:{learn:['lookingfor',"Wants a man who’ll hold the other end of whatever she’s building."],txt:"“In the books the cowboy rides away,” Hannah says. “Always. She stands by the fence, and he rides away.” She frowns. “I used to think that was the good part. Now I think, who is going to help her with the fence?”",opts:[
  {line:'look_i_would_id_hold_the',t:"“I would. I’d hold the posts.”",r:"She looks at your hands. She turns one over, like something she's thinking of buying. “You would,” she says."},
  {line:'look_whats_wrong_with_the_fence',t:"“What’s wrong with the fence?”",r:"“Everything is wrong with the fence,” says Hannah, and tells you, for ten minutes. It's the happiest you've seen her all day."},
  {line:'look_maybe_he_comes_back_in',t:"“Maybe he comes back in volume twelve.”",r:"She stops dead. “Do you think?” she says."},
  {line:'look_you_wouldnt_want_a_man',t:"“You wouldn’t want a man underfoot anyway.”",r:"“No?” says Hannah. “You know this about me?”"}]},
 h:{note:"Likes my face, says it has weather in it.",txt:"“I will say a thing,” Hannah says. “You have a good face. It has been outside.” She nods. That's finished, then. Her neck is pink."},
 c:{note:"Likes that I talk to her like a person, not slowly.",txt:"“You talk to me in the same speed as other people,” Hannah says. “I noticed it the first week. I didn't say thank you. So. Thank you.”"},
 f:{note:"Likes that I make her laugh, even when it takes her a minute.",txt:"“I laughed in the coal queue,” Hannah says. “From something you told me on Sunday. It came late. They moved away from me.”"},
 answers:{more:"“No,” says Hannah. “It was in my head as one sentence, and I've used it.”",back:"You count them off on your fingers. She counts too, in Swedish, under her breath. “Åtta,” she says at the end. “Eight. That's many.”",head:"A silence. Then a snort like a horse. “NOW,” says Hannah, delighted. “He says now!”",shrug:"“Good,” says Hannah. “I also don't like to talk about it.”"}
};
SENT_AWAY.hannah={txt:"The door opens. It's Hannah. She looks at your boots, and then at the floor behind her, which is white with scrubbing. “I was on my knees for that floor two hours,” she says. “Lars has his good shirt on. No.”",
 sorry:"“Ja,” says Hannah. “It is a small thing. Water. Then come.” She almost touches your face, sees her clean hand, and doesn't.",work:"“I know,” she says. “I can see it's honest. But it's honest on my floor.”",go:"“He goes!” you hear Hannah say, inside, surprised. Lars says one word. It's probably ‘skinny.’"};
VIEWS.hannah={
 park:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Hannah has stopped to look at a bench. “Who built this?” she says. “He should be ashamed.” She fixes it.",
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. Hannah's chair is very small and gold. She's sitting on it as one might sit on an egg.",
 dawn:"The lakefront at dawn, empty and gray and enormous. Hannah has gone very quiet. “It looks like the sea,” she says. “If you don't taste it.”",
 lecture:"A packed public lecture on electricity, gaslight hissing overhead. Hannah listens with her brow furrowed. At the end she asks who puts up the poles. He doesn't know. She shakes her head at him.",
 dance:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Hannah doesn't know the steps. She goes through them like a gate. People have started to clap.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Hannah finds you a rock. It takes both of you to lift. “This is a good one,” she says.",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. A man comes on in a cowboy hat and twirls a rope. Hannah stands up. Everyone behind her shouts. She doesn't hear.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. Hannah's knees are against the rail. On the stage, someone has been stabbed and is singing about it. “She has a lot of breath,” Hannah whispers, “for somebody who is dead.”"
};

/* She isn't ready to say yes (notSure). */
NOT_YET.hannah={
 h:["“You are good to look at,” Hannah says. “So is a horse with a bad leg. I look at the leg.”","“Yes, the face is good,” says Hannah. “I have not seen you carry anything.”"],
 c:["“You talk nicely,” says Hannah. “In my village the one who talked nicely did not finish the roof.”","“I like how you say things to me,” she says. “Now I wait to see you do one.”"],
 f:["“You are funny,” Hannah says, quite seriously. “I do not know what is under the funny. I will wait.”","“I laughed,” Hannah admits. “It is not the same as yes.”"],
 none:["“I do not know you,” says Hannah. “I know the man who sells coal better, and I do not like him.”"]
};
AWAY.hannah={where:()=>'Buys coal for her uncle at the coal yard, Tuesday and Thursday mornings.',
 learn:["english", "Her English is still coming. Hates it when people talk to her slowly."],
 who:"“Hannah,” she says. “Lindqvist. My English is not finished. You can talk at the usual speed. I will tell you when I am lost.”",
 end:"Hannah looks at the sun. “I have a pot on,” she says.",
 bye:"She nods, once, and goes. She walks the way other people march.",
 opts:[
  {line:'away_cold_enough',t:'“Cold enough for you?”',r:"Hannah considers the air. “No,” she says. “This is October, at home.”"},
  {line:'away_strong_ice',t:'Ask her whether that ice would hold.',r:"She stamps on the edge and listens to it. “Four men,” says Hannah. “Not five.” She's pleased you asked."},
  {line:'away_homesick',t:'“You must miss home.”',r:"“Today, yes,” says Hannah. “Tomorrow I will have work.”"}],
 spots:{
  Thanksgiving:{see:'Walk by the water',first:"There's a skin of early ice along the edge of the pond. A tall young woman's crouching beside it, testing it with her fist. Everybody else in Chicago is at dinner.",
   again:"Hannah's crouching by the pond, testing the first ice with her fist. “They are all eating a turkey,” she says. “We don't have this day.”"},
  Christmas:{see:'Watch the skaters',first:"A tall young woman's crossing the pond in long, slow, easy strokes, with her hands behind her back. Grown men get out of her way.",
   again:"Hannah comes across the pond in long, easy strokes, and stops exactly in front of you without seeming to try."}}
};
