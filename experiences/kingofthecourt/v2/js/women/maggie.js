/* ---------- Maggie ---------- */
const M_TOPICS=[
 {out:1,no:["park", "dawn", "dig", "races"],txt:"Someone sets a hat on a table. Maggie snatches it off like it's on fire. “Bad luck! Do you want us all dead by Friday?”",opts:[
   {line:'knock_on_wood_for_her',t:'Knock on wood for her.',r:"“Thank you. Finally, a man with sense.”"},
   {line:'mock_the_superstition',t:'Mock the superstition.',r:"“Laugh all you like. I'll be at your funeral, smug.”"},
   {line:'name_three_more_superstitions_she',t:'Name three more superstitions she hasn’t heard of.',chk:['acu',11],r:"She's appalled and fascinated. “Birds in the house? Oh, God help us.”"},
   {line:'im_sure_its_fine',t:'“I’m sure it’s fine.”',r:"“That's what they all say, right before.”"},
   {line:'learn_them_all',tags:['asks'],note:['superstition','Wildly superstitious. She got the lot from her gran, who lived to ninety.'],t:'“Where did you learn them all?”',r:"“My gran. She'd a cure for everything, and she died at ninety of nothing at all.”"}]},
 {out:1,txt:"“Mam's minding Tommy,” she says. “He's four, he bites, and he's the best man I know.”",opts:[
   {line:'tell_me_about_him',tags:['asks'],note:['tommy','Has a four-year-old son, Tommy. Her mother minds him on dance nights.'],t:'“Tell me about him.”',r:"She does, for twenty minutes, and her whole face changes."},
   {line:'ah_a_child',t:'“Ah. A child.”',r:"Her smile stays where it is, but her eyes don't. “Yes. A child.”"},
   {line:'does_he_dance',t:'“Does he dance?”',chk:['cha',11],r:"“Like a drunk bear. It's glorious.”"},
   {line:'biting_is_a_fine_quality',t:'“Biting is a fine quality in a man.”',r:"She laughs out loud. “You'd get along.”"}]},
 {when:w=>likes(w,'level6')&&!S.flags.shea,txt:"A heavy man in a bowler hat stops at the edge of the floor and tips it at Maggie. Her whole body goes rigid.",opts:[
   {line:'whos_that',tags:['asks'],note:['debts','Her late husband left gambling debts. A collector named Shea still comes around.'],t:'“Who’s that?”',r:"“Shea. My husband left me his friendship. And his debts.”"},
   {line:'walk_over_and_stare_him',t:'Walk over and stare him down.',chk:['ner',13],tags:['lasting'],fx:()=>{S.flags.shea=1},r:"Shea leaves. Maggie watches you come back with an expression you can't read."},
   {line:'pretend_you_didnt_see',t:'Pretend you didn’t see.',r:"She notices you pretending."},
   {line:'want_to_leave',t:'“Want to leave?”',r:"“Yes. No. Dance with me so I don't have to look at him.”"}]},
 {out:1,txt:"“I burned water last night,” she announces. “Actual water. The pot's ruined. Tommy applauded.”",opts:[
   {line:'laugh',t:'Laugh.',r:"“It's a gift. Not a useful one.”"},
   {line:'how_do_you_burn_water',tags:['asks'],note:['cooking','Cannot cook to save her life, and finds this hilarious.'],t:'“How do you burn water?”',r:"“Talent. Pure talent.”"},
   {line:'i_could_teach_you',t:'“I could teach you.”',r:"“You'd be the fourth to try.”"},
   {line:'a_woman_ought_to_know',t:'“A woman ought to know how to cook.”',r:"“And a man ought to know when to stop talking.”"}]},
 {out:1,txt:"“Two years a widow,” she says, “and I've still got all my teeth. Men find that very confusing.”",opts:[
   {line:'laugh_2',t:'Laugh.',r:"She grins. “Good. You can stay.”"},
   {line:'im_so_sorry_for_your',t:'“I’m so sorry for your loss.”',r:"“Oh, don't. Please, don't.”"},
   {line:'match_her_with_a_dark',t:'Match her with a dark joke of your own.',chk:['hum',12],r:"She stares, then cackles. “Oh, you're terrible. Again.”"},
   {line:'what_was_he_like',tags:['asks'],note:['grief','Jokes about being a widow. Misses him every day and is furious with him every day.'],t:'“What was he like?”',r:"She thinks. “Charming. Useless. I miss him every day and I'm furious with him every day.”"}]}
];
function maggieMeet(){
  const w=S.women.maggie;w.met=true;addNote(w,'where',AWAY.maggie.where());
  runScene('maggie',[
   {learn:["dancer","Dances like she's making up for lost years."],txt:"At Turner Hall, a dark-haired woman in a slightly out-of-date dress is dancing with an eighty-year-old man and clearly having the time of her life.",opts:[
     {line:'cut_in_politely',t:'Cut in, politely.',r:"The old man hands her over with a bow. “Mind her feet. She doesn't mind yours.”"},
     {line:'cut_in_with_a_joke',t:'Cut in, with a joke for the old man.',chk:['cha',12],r:"The old man roars. So does she."},
     {line:'wait_for_the_song_to',t:'Wait for the song to end.',r:"She notices you waiting. She dances one more song, on purpose."},
     {line:'remark_to_a_stranger_that',t:'Remark to a stranger that she’s rather old to dance like that.',r:"The dance has carried her right behind you. She heard."}]},
   {learn:["widow","A widow two years. Says so straight off, before anyone can ask."],txt:"Breathless, she looks you over. “Maggie Doyle. Widow. Before you ask.”",opts:[
     {line:'i_wasnt_going_to_ask',t:'“I wasn’t going to ask.”',r:"“Everyone asks.”"},
     {line:'im_sorry',t:'“I’m sorry.”',r:"“There it is.”"},
     {line:'before_i_ask_what',t:'“Before I ask what?”',chk:['hum',11],r:"She laughs. “Oh, I like you. That's a bad sign.”"},
     {line:'one_more_dance',t:'“One more dance?”',r:"“I thought you'd never ask.”"}]},
   {txt:"The band stops. “I've a son to get home to,” she says.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Bridgeport. Sunday. Tommy will inspect you. Bring nothing sticky.”":"“Ask me again after another dance.”"},
     {line:'next_wednesday_then',t:'“Next Wednesday, then.”',r:"“If my feet survive.”"}]}
  ],()=>afterCasual('maggie'));
}
function maggieDate(d){
  const w=S.women.maggie;
  if(d.kind==='call')return [
   {learn:["mam","Lives with her mother, Mrs. Keane, who watches every man like a hawk."],txt:"Her mother, Mrs. Keane, opens the door, takes one look at you, and shouts over her shoulder: “Margaret! Another one!”",opts:[
     {line:'another_one',t:'“Another one?”',r:"From inside: “Ignore her!”"},
     {t:'Charm her mother.',chk:['cha',11],fam:'charm_her_mother',r:"Mrs. Keane softens by one degree, which for her is enormous."},
     {t:'A formal bow.',fam:'a_formal_bow',r:"“Hm. Manners.” She lets you in."},
     {t:'Wipe your boots very thoroughly first.',fam:'wipe_your_boots_very_thoroughly',r:"Mrs. Keane watches this with approval."}]},
   {learn:["tommyrocks","Tommy collects rocks and judges men by whether they'll look at his rocks."],txt:"Tommy, aged four, marches up and holds out a fistful of rocks. “These are mine.”",opts:[
     {line:'examine_each_rock_seriously',t:'Examine each rock seriously.',r:"Tommy explains every rock. Maggie leans in the doorway, watching, very quiet."},
     {line:'pat_his_head_and_turn',t:'Pat his head and turn back to Maggie.',r:"Maggie notices. She notices everything about how men treat Tommy."},
     {line:'tell_him_which_one_is',t:'Tell him which one is granite.',chk:['acu',11],r:"Tommy gasps. You are now his favorite person in the world."},
     {line:'nice_rocks',t:'“Nice rocks.”',r:"Tommy looks at you as if you have failed a test."}]},
   {learn:["supper","Serves burnt supper with great ceremony. You are meant to laugh."],txt:"Supper is burnt. Maggie serves it with a flourish. “I made this myself, God help you.”",opts:[
     {line:'eat_every_bite_without_complaint',t:'Eat every bite without complaint.',r:"“Brave man. Or no sense of taste.”"},
     {line:'make_a_joke_about_it',t:'Make a joke about it.',chk:['hum',11],r:"Mrs. Keane laughs before she can stop herself. Maggie looks thrilled."},
     {line:'complain',t:'Complain.',r:"“Next time, you cook, then.”"},
     {line:'next_time_ill_cook',t:'“Next time I’ll cook.”',r:"“Promises, promises.”"}]},
   giftStage('maggie'),partStage('maggie')];
  return [
   {learn:["tenpolkas","Dances every single dance. Ten polkas is a warm-up."],txt:"Maggie dances every dance. By the tenth polka you can't feel your feet.",opts:[
     {line:'keep_up_with_her',t:'Keep up with her.',chk:['mig',11],r:"She's laughing so hard she can barely stand."},
     {line:'sit_one_out_and_watch',t:'Sit one out and watch her.',r:"She dances alone, showing off for you. It works."},
     {line:'lets_slow_down',t:'“Let’s slow down.”',r:"“Slow down? I've been slowed down for two years.”"},
     {line:'leave_early',t:'Leave early.',r:"She doesn't come with you."}]},
   ()=>hasNote(w,'debts')&&!S.flags.shea?{txt:"Shea is back, at the edge of the floor, smiling at Maggie like a man owed money.",opts:[
     {line:'walk_over_and_tell_him',t:'Walk over and tell him to leave her alone.',chk:['ner',13],tags:['lasting'],fx:()=>{S.flags.shea=1},r:"He leaves. Maggie is very quiet for the rest of the night, and doesn't let go of your hand."},
     {line:'offer_to_pay_something_toward',t:'Offer to pay something toward the debt.',needs:{money:5},tags:['lasting'],fx:()=>{S.flags.shea=1},r:"Five dollars buys a month of peace. Maggie is furious with you. And grateful. Mostly furious."},
     {line:'take_her_out_the_back',t:'Take her out the back way.',r:"“My hero,” she says, only half joking."},
     {line:'ignore_him',t:'Ignore him.',r:"She dances the rest of the night stiffly."}]}:pickTopic('maggie',M_TOPICS),
   giftStage('maggie'),()=>heartScene('maggie'),partStage('maggie')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.maggie={
 looking:{learn:['lookingfor',"Wants someone who stays. She’s had charming."],txt:"“I'll tell you what I'm after, because I'm too old to play at it,” says Maggie, who's twenty-seven. “I've had charming. Charming's lovely. It's out the door by nine, and it's got your rent.” She pulls a thread off her cuff. “I want the next one to be there in the morning. Even if he's cross.”",opts:[
  {line:'look_im_very_cross_in_the',t:"“I’m very cross in the morning.”",r:"She laughs, and she stops, and she looks at you. “Are you?” says Maggie. “Are you now?”"},
  {line:'look_were_you_ever_sure_of',t:"“Were you ever sure of him?”",r:"“Every single day,” she says. “That's what frightens me about it.”"},
  {line:'look_im_not_going_anywhere_maggie',t:"“I’m not going anywhere, Maggie.”",r:"“Knock on wood when you say that,” she says. She means it. You both knock."},
  {line:'look_you_cant_expect_a_man',t:"“You can’t expect a man to be home by nine.”",r:"“I don't,” she says. “I stopped expecting it. That's how I got good at jokes.”"}]},
 h:{note:"Likes how I look on a dance floor.",txt:"“There's a woman at Mass who says you're a fine figure of a man,” Maggie says. “I said I hadn't noticed.” She fans herself. “I went to confession about it.”"},
 c:{note:"Likes that I say a thing and then do it.",txt:"“You said Sunday, and it was Sunday,” Maggie says. “That's all. You said a day, and then you came on it. I've told everyone.”"},
 f:{note:"Likes that I can keep up with her jokes.",txt:"“I had a good one in the week,” Maggie says, “and I'd no one to tell, and I thought, I'll save that. I haven't saved up a joke for somebody in two years.”"},
 answers:{more:"“Would you listen to him!” says Maggie to nobody. “No. You'll get the next one at Christmas.”",back:"You tell her. She opens her mouth to make a joke, and you see her decide not to.",head:"“NOW, he says!” She's hanging on your arm. “As though he'd been a bargain before!”",shrug:"“That's my trick,” says Maggie. “Don't do my trick on me.”"}
};
SENT_AWAY.maggie={txt:"Maggie opens the door a crack. Behind her, someone small says, “He's DIRTY,” with great respect. “He is,” says Maggie, not taking her eyes off you. “And Mam's sitting there in her good collar telling me they're all the same. Would you look at the ammunition you've brought her?”",
 sorry:"“Go on with you,” says Maggie. She's softened. “Wash behind your ears. She checks.”",work:"“I believe you,” she says. “But I've stood in this door and believed it before.” She closes it.",go:"You hear Tommy, all the way down the stairs: “Can I be dirty? HE'S dirty!”"};
VIEWS.maggie={
 park:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Maggie counts children without meaning to. “Whose is that one?” she says. “Has nobody GOT that one?”",
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. Maggie has wrapped half her wafer in a handkerchief for Tommy. She's eaten the other half very slowly, looking at the ceiling.",
 dawn:"The lakefront at dawn, empty and gray and enormous. “I'm up at this hour every day of my life,” says Maggie, “and I'd no idea THIS was going on.”",
 lecture:"A packed public lecture on electricity, gaslight hissing overhead. Maggie has been whispering what she thinks the professor's wife is like. The whole row is listening to her instead.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Maggie picks up one rock, puts it in her pocket, and sighs. “I do this all week,” she says. “I'd thought there'd be chairs.”",
 races:"Washington Park on race day: silks, dust, ten thousand people shouting. Maggie's gone white. She knows the smell of the place, and the men by the rail. “He used to stand just there,” she says.",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Maggie's laugh gets there before everyone else's. The comic has started playing to her. By the end he's bowing to your row.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. “Who's that?” whispers Maggie. “Is that the husband? Is he a wrong one?” He is. “I KNEW it,” she says. “Look at his boots.”"
};

/* She isn't ready to say yes (notSure). */
NOT_YET.maggie={
 h:["“Oh, you're handsome,” says Maggie. “I married handsome once. It was never any help around the house.”","“Take that face away,” says Maggie, laughing. “I've a boy to think of. He'll want more than a face at breakfast.”"],
 c:["“You've a lovely way of talking,” Maggie says. Her smile goes a little crooked. “So had he.”","“I like you,” says Maggie. “That's what's worrying me. I'd want to see you turn up a few more times.”"],
 f:["“You'd have me laughing at a wake,” Maggie says. “It isn't the laughing I'm short of. It's the staying.”","“We're a pair of clowns,” says Maggie. “One of us would have to remember the coal. I'd need to know it wasn't always me.”"],
 none:["“And you'd be who, exactly?” says Maggie, kindly enough. “I've a son who'll ask.”"]
};
AWAY.maggie={where:()=>'Dances at Turner Hall on Wednesday nights.',
 learn:["widow", "A widow two years. Says so straight off, before anyone can ask."],
 who:"“Maggie Doyle,” she says. “Widow. I say it first, so nobody has to go feeling about for it. The one up the tree is mine.”",
 end:"Maggie looks up into the nearest tree. “Down, now,” she tells it. “We're going.”",
 bye:"“Mind how you go,” says Maggie. Someone small waves at you from a branch.",
 opts:[
  {line:'away_that_your_boy',t:'“Is that your boy in the tree?”',r:"“That's Tommy,” says Maggie. “He's not in it, he says. He's looking at it from close by.”"},
  {line:'away_keep_company',t:'“Would you like some company?”',r:"She gives it some thought. “I would,” says Maggie, as though it surprised her."},
  {line:'away_must_be_hard',t:'“It must be hard, a day like this.”',r:"“It's a day,” says Maggie. “It's got a morning and an evening, like the rest.”"}],
 spots:{
  "Decoration Day":{see:'Walk down the lilac path',first:"The paths are full of people with flowers, on their way to the cemeteries or on their way back. A dark-haired woman has sat down on the grass with her empty hands in her lap, and is looking at the lake.",
   again:"Maggie's sitting on the grass, looking at the lake. She's been to the cemetery and back already. “There you are,” she says, as if you were late."},
  Christmas:{see:'Watch the sledding',first:"There's one good hill in the park, and every child in the city is on it. A dark-haired woman comes down it on a tea tray, whooping. She's the oldest by twenty years.",
   again:"Maggie comes down the hill on a tea tray, and a small boy comes down after her on his stomach. “His turn,” she says, out of breath. “I'm told.”"}}
};
