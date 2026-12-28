/* ---------- Isabel ---------- */
const I_TOPICS=[
 {out:1,txt:"“How much do you weigh?” she asks, out of nowhere.",opts:[
   {line:'answer_honestly',t:'Answer honestly.',r:"She nods, as if filing it away."},
   {line:'thats_a_rude_question',t:'“That’s a rude question.”',r:"“Is it?” She genuinely wants to know."},
   {line:'less_than_ezekiel',t:'“Less than Ezekiel.”',chk:['hum',11],r:"A smile. A real one. Rare as a comet."},
   {line:'ask_her_the_same',tags:['asks'],note:['blunt','Asks startlingly blunt questions. Answers them just the same way.'],t:'Ask her the same.',r:"She tells you, exactly, without blinking."}]},
 {out:1,txt:"She hands you a folded note and looks the other way. Inside are two pages, sharp and very funny, about everyone she saw at a ball last night.",opts:[
   {line:'write_back_matching_her_wit',t:'Write back, matching her wit.',chk:['hum',12],r:"You scribble it on the back. She reads it twice and puts it in her pocket."},
   {line:'tell_her_how_much_you',t:'Tell her how much you loved it.',r:"She goes faintly pink and studies her gloves."},
   {line:'hand_it_back_without_a',t:'Hand it back without a word.',r:"“Oh,” she says, and puts it away."},
   {line:'why_not_just_say_it',tags:['asks'],note:['letters','Says ten words in person, then writes long, funny letters.'],t:'“Why not just say it?”',r:"“Saying is hard. Writing is easy.”"}]},
 {out:1,when:w=>likes(w,'level6'),txt:"“Three men have proposed,” she says. “I said no to all three. Father gives me one more season.”",opts:[
   {line:'why_no',tags:['asks'],note:['three','Has refused three proposals. They talked too much. Her father has given her one more season.'],t:'“Why no?”',r:"“They talked too much.”"},
   {line:'im_sure_the_fourth_will',t:'“I’m sure the fourth will be lucky.”',r:"“I'm not.”"},
   {line:'ill_try_not_to_talk',t:'“I’ll try not to talk too much.”',chk:['cha',12],r:"She looks at you. “You're doing well so far.”"},
   {line:'say_nothing',t:'Say nothing.',r:"She seems to find this the best answer."}]},
 {out:1,txt:"“There's a ball tomorrow,” she says, as if announcing a funeral. “I will hide in the stables.”",opts:[
   {line:'ill_bring_sandwiches',t:'“I’ll bring sandwiches.”',r:"She actually laughs. It startles both of you."},
   {line:'balls_are_fun',t:'“Balls are fun.”',r:"“For whom.”"},
   {line:'save_me_a_stall',t:'“Save me a stall.”',chk:['hum',11],r:"“The one next to Ezekiel. He snores.”"},
   {line:'why_do_you_hate_them',tags:['asks'],note:['stables','Hates ballrooms and crowds. Hides in the stables at her own parties.'],t:'“Why do you hate them?”',r:"“Everyone talks. No one says anything.”"}]},
 {out:1,when:w=>likes(w,'level10')&&!hasNote(w,'kentucky'),txt:"“Grandmother left me money,” she says suddenly. “At twenty-five. If I'm unmarried. Then: Kentucky. Horses. No balls.” She looks at you. “Twenty-five is in eight months.”",opts:[
   {line:'then_wait',t:'“Then wait.”',r:"Isabel looks at you as if you'd done something astonishing."},
   {line:'marry_me_and_you_wont',t:'“Marry me and you won’t need it.”',r:"She looks away, and doesn't say another word about it."},
   {line:'take_me_to_kentucky',t:'“Take me to Kentucky.”',chk:['ner',13],r:"A long silence. “Can you muck out a stall?”"},
   {line:'thats_a_long_time',t:'“That’s a long time.”',r:"“It is.”"},
   {line:'why_kentucky',tags:['asks'],note:['kentucky','Inherits her grandmother’s money at twenty-five, but only if she’s still unmarried. She wants a horse farm in Kentucky.'],t:'“Why Kentucky?”',r:"“Grass,” says Isabel. Then, after a while: “No neighbors.”"}]}
];
function isabelMeet(){
  const w=S.women.isabel;w.met=true;addNote(w,'where',AWAY.isabel.where());
  runScene('isabel',[
   {learn:["ezekiel","Her horse is an enormous gray named Ezekiel. She watches how he reacts to people."],txt:"On the bridle path, a tall woman on an enormous gray horse stops directly in front of you. The horse sniffs your hat. The woman watches the horse, not you.",opts:[
     {line:'stand_still_and_let_the',t:'Stand still and let the horse decide.',r:"The horse blows gently on your face. Something in the woman relaxes."},
     {line:'pat_the_horses_nose',t:'Pat the horse’s nose.',r:"The horse tolerates it. So does she."},
     {line:'step_back_nervous',t:'Step back, nervous.',r:"The horse snorts. So, nearly, does she."},
     {line:'say_something_knowing_about_his',t:'Say something knowing about his conformation.',chk:['acu',11],r:"Her eyes flick to you for the first time."}]},
   {learn:["silence","Says very little. Doesn't mind silence at all."],txt:"“This is Ezekiel,” she says. Then nothing. The silence goes on.",opts:[
     {line:'fill_the_silence_with_chatter',t:'Fill the silence with chatter.',r:"She waits politely for you to finish."},
     {line:'say_nothing_let_the_silence',t:'Say nothing. Let the silence be.',r:"It's oddly comfortable. Ezekiel grazes."},
     {line:'does_he_like_me',t:'“Does he like me?”',chk:['ner',12],r:"“He's undecided.” A pause. “So am I.”"},
     {line:'introduce_yourself',t:'Introduce yourself.',r:"“Isabel Crane.” Nothing more."}]},
   {txt:"She gathers the reins.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Prairie Avenue. The Crane house. Father will be rude. Come anyway.”":"“No.” A pause. “Not yet.”"},
     {line:'step_aside_for_ezekiel',t:'Step aside for Ezekiel.',r:"She nods. It might mean anything."}]}
  ],()=>afterCasual('isabel'));
}
function isabelDate(d){
  const w=S.women.isabel;
  if(d.kind==='call')return [
   {learn:["silas","Her father, the grain baron Silas Crane, is rude to everyone and fond of no one but her."],txt:"Silas Crane, the grain baron, does not look up from his newspaper. “Another one,” he says. “Speak.”",opts:[
     {t:`Tell him your worth: ${fmt(worth())}.`,shows:{has_saved:100},enough:{fam:'savings_enough',r:"He lowers the paper an inch."},short:{fam:'savings_short',r:"He raises it again."}},
     {t:'Talk wheat futures with him.',chk:['acu',12],fam:'talk_wheat_futures_with_him',r:"He folds the newspaper. That's never happened, Isabel tells you later."},
     {line:'im_here_for_isabel_sir',t:'“I’m here for Isabel, sir, not for you.”',chk:['ner',12],fam:'im_here_for_isabel_sir',r:"A grunt that might be a laugh."},
     {line:'stammer',t:'Stammer.',r:"“Next,” says Silas Crane."}]},
   {learn:["fourwords","Says almost nothing in her parents' parlor. Her mother kicks her under the table."],txt:"Isabel has said four words since you arrived. Her mother keeps kicking her under the table.",opts:[
     {line:'ask_isabel_about_ezekiel',t:'Ask Isabel about Ezekiel.',r:"She talks for two full minutes. Her mother looks stunned."},
     {line:'carry_the_whole_conversation_yourself',t:'Carry the whole conversation yourself.',r:"She looks grateful, and slightly worn out by you."},
     {line:'draw_her_mother_off_so',t:'Draw her mother off so Isabel can breathe.',chk:['cha',11],r:"Isabel slips out of the room. Later, a note: “Thank you.”"},
     {line:'ignore_isabel_and_charm_her',t:'Ignore Isabel and charm her mother.',fam:'ignore_isabel_and_charm_her',r:"Her mother is charmed. Isabel stares at the wall."}]},
   giftStage('isabel'),partStage('isabel')];
  return [
   {learn:["ride","Brought a second horse for me. It was very large."],txt:"She has brought a second horse for you. It's very large, and it's looking at you the way Silas Crane does.",opts:[
     {line:'ride_well',t:'Ride well.',chk:['mig',12],r:"You keep up. She doesn't say anything, but she rides beside you instead of ahead."},
     {line:'walk_beside_her_instead',t:'Walk beside her instead.',r:"She dismounts and walks with you. Ezekiel sighs."},
     {line:'refuse_the_horse',t:'Refuse the horse.',r:"She rides alone."},
     {line:'admit_you_cant_ride_and',t:'Admit you can’t ride and ask her to teach you.',r:"She's a patient teacher. Shockingly patient. The horse less so."}]},
   ()=>hasNote(w,'kentucky')&&!S.flags.iKy?{txt:"“Seven months,” she says. Nothing else. You know what she means.",opts:[
     {line:'ill_still_be_here',t:'“I’ll still be here.”',tags:['lasting'],fx:()=>{S.flags.iKy=1},r:"She looks at you a long while, then holds out her gloved hand to be shaken, like a contract."},
     {line:'seven_months_is_a_long',t:'“Seven months is a long time.”',tags:['lasting'],fx:()=>{S.flags.iKy=1},r:"“Yes.”"},
     {line:'say_nothing_and_ride_on',t:'Say nothing, and ride on beside her.',tags:['lasting'],fx:()=>{S.flags.iKy=1},r:"The best conversation you've ever had with her."}]}:pickTopic('isabel',I_TOPICS),
   giftStage('isabel'),()=>heartScene('isabel'),partStage('isabel')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.isabel={
 looking:{learn:['lookingfor',"Wants someone it’s easy to be quiet with."],txt:"“You asked me something last week,” Isabel says. You did. You'd asked her what she was looking for, and she'd said nothing, and you'd talked about the weather. “I've thought about it,” she says. “It's this.” She doesn't point at anything. You're just there, the two of you, and neither of you is saying a word.",opts:[
  {line:'look_say_nothing',t:"Say nothing.",r:"It goes on for quite some time. It's the best answer that anyone's ever given her."},
  {line:'look_this_is_easy',t:"“This is easy.”",r:"“Yes,” says Isabel. It seems to surprise her all over again. “It isn't, usually.”"},
  {line:'look_you_thought_about_it_all',t:"“You thought about it all week?”",r:"“Except Tuesday,” she says. “He threw a shoe.”"},
  {line:'look_this_what_do_you_mean',t:"“This? What do you mean, this?”",r:"“Never mind,” says Isabel. The horse, if there were a horse, would have sighed."}]},
 h:{note:"Likes looking at me. Says it like a fact.",txt:"“You're well made,” Isabel says. She's looking at your shoulders, quite openly, the way she'd look over a gate. “I meant to say it in the spring.” She goes scarlet then, all at once, a long way after the words."},
 c:{note:"Likes that I let her finish, however long it takes.",txt:"She gives you a note. It says: ‘You wait for me to get to the end. Everyone else finishes it for me. They always get it wrong. I. C.’ She studies the sky while you read it."},
 f:{note:"Likes that I make her laugh out loud.",txt:"“Father asked what the noise was,” Isabel says. “On Sunday. After you'd gone.” She thinks it over. “It was me. I was laughing. In the hall.”"},
 answers:{more:"“That's all of it,” says Isabel. She checks. “Yes. That's all.”",back:"You keep it short. You do the horse, and the letters, and the quiet. “Write it down,” she says. “So I can have it.”",head:"One corner of her mouth goes. “He'd eat your hat,” says Isabel. “Then where would you put it?”",shrug:"She nods. You've both been let off. You walk on, a good deal closer than before."}
};
SENT_AWAY.isabel={txt:"The butler looks at you as though you'd been left by the cat. Isabel's behind him. She has straw on her skirt. “I don't mind it,” she says. “I look like that by six.” There's a rustle of newspaper from the parlor, and a voice says, “Is it a tradesman?” Isabel sighs. “Father minds it,” she says.",
 sorry:"“Don't be sorry,” says Isabel. “Be clean. It's only for him.” She gives you something. It's a stable brush.",work:"“I can tell,” she says. She takes hold of your hand and turns it over, and looks at the palm, and gives it back. It's the butler who shuts the door.",go:"She watches you all the way to the gate. She'd have done the same thing herself."};
VIEWS.isabel={
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. Isabel's sitting where she can see the cab horses through the window. She's telling you about the bay. You've got eleven words so far.",
 dawn:"The lakefront at dawn, empty and gray and enormous. Isabel hasn't said anything since the car stop. She's smiling, though. You don't think she knows.",
 lecture:"A packed public lecture on electricity, gaslight hissing overhead. “Will it hurt the horses?” Isabel asks the professor, clearly, into a silence. Nobody had thought of that. It's in the papers the next day.",
 dance:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Isabel's found the one corner with a wall on both sides of it. Her lips are moving. She's counting the windows.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. You've each gone along your own bit of beach, heads down, not talking. Every so often she brings you something and goes away again.",
 races:"Washington Park on race day: silks, dust, ten thousand people shouting. Isabel doesn't see any of them. “The chestnut's sore,” she says. “He shouldn't be running.” He comes in last. She's gone round to find his groom before you've turned your head.",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Isabel watches the dog, and after a while she watches the man who works the dog. “He's kind to it,” she says. She lets go of the armrest.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. It isn't her family's box. There isn't a door. Isabel's hands are flat on her knees all the same, and her eyes are on the way out."
};

/* She isn't ready to say yes (notSure). */
NOT_YET.isabel={
 h:["“You're handsome,” says Isabel. A pause. “I'm not looking for that.”","She looks you over, as she would a colt. “Sound,” she says. “I don't know his temper yet.”"],
 c:["“You talk well,” Isabel says. “I'd like to know what you're like when you don't.”","“I like your company,” she says. It has cost her something to say it. “I don't know yet if I'd like it every day.”"],
 f:["“You're funny,” says Isabel, not smiling. After a moment: “It's a little loud. Sometimes.”","The corner of her mouth moves. “That's one thing,” she says. “I'm waiting to see if there's another.”"],
 none:["“No,” says Isabel. She thinks about it. “I don't know you. Neither does he.”"]
};
AWAY.isabel={where:()=>'Rides the bridle path in Lincoln Park on Sunday mornings.',
 learn:["ezekiel", "Her horse is an enormous gray named Ezekiel. She watches how he reacts to people."],
 who:"“Isabel Crane,” she says. She puts her hand on the gray's neck. “Ezekiel.” He gets the warmer introduction. She watches to see what he makes of you.",
 end:"Isabel gathers up the reins. She doesn't go yet.",
 bye:"She touches her hat. The horse looks back once.",
 opts:[
  {line:'away_walk_quietly',t:'Walk alongside for a while. Don’t say anything.',r:"It's a quarter of a mile before either of you speaks. “Thank you,” says Isabel."},
  {line:'away_holiday_noise',t:'“It’s quieter on this side.”',r:"“Yes,” says Isabel. She looks at you a second time."},
  {line:'away_join_party',t:'“You’re missing all the fun.”',r:"She listens to it for a moment. “No,” says Isabel."}],
 spots:{
  "Decoration Day":{see:'Take the quiet path',first:"The drums have started, over by the road, and a tall woman's walking an enormous gray horse up and down behind the trees with her hand flat on his neck. She's talking to him. It's a longer speech than you'd have guessed.",
   again:"There are drums over by the road. Isabel's walking Ezekiel behind the trees, where it's quieter. She nods you in alongside."},
  Thanksgiving:{see:'Take the quiet path',first:"The bridle path's empty, with everyone in at dinner, and the leaves are down. A tall woman comes along it at a walk on an enormous gray horse, with her face turned up and her eyes shut.",
   again:"The bridle path's empty but for Isabel, out on Ezekiel. “There are eleven people in our house,” she says. For her, that's a complaint."}}
};
