/* ---------- Jo ---------- */
const J_TOPICS=[
 {txt:"Backstage, the manager is fussing over a seventeen-year-old soprano in a loud, flattering voice. Jo watches, chewing a pickle very slowly.",opts:[
   {line:'hes_a_fool',t:'“He’s a fool.”',r:"“He's a fool with a payroll.”"},
   {line:'she_is_very_pretty',t:'“She is very pretty.”',r:"Jo takes another pickle and turns her back on you."},
   {line:'a_cutting_remark_about_the',t:'A cutting remark about the manager’s waistcoat.',chk:['hum',12],r:"Jo chokes on her pickle laughing."},
   {line:'are_you_worried',tags:['asks'],note:['manager','The theater manager wants to replace her with a younger singer.'],t:'“Are you worried?”',r:"“I'm thirty. I'm always worried.”"}]},
 {txt:"The stagehands are gathered around Jo, who is reading Macbeth aloud and doing all the voices.",opts:[
   {line:'listen_quietly',t:'Listen quietly.',r:"She does Lady Macbeth straight at you. You'll have dreams."},
   {line:'take_a_part',t:'Take a part.',chk:['acu',12],r:"You're a terrible Banquo. The stagehands cheer anyway."},
   {line:'heckle_playfully',t:'Heckle, playfully.',r:"She throws the book at you. Literally. It's a good throw."},
   {line:'shakespeares_dull',t:'“Shakespeare’s dull.”',r:"Every stagehand in the room turns to look at you."},
   {line:'where_shakespeare',tags:['asks'],note:['shakespeare','Reads Shakespeare to the stagehands. Learned it from a book left in a trunk in Toledo.'],t:'“Where did you learn it?”',r:"“Out of a trunk somebody left in a boarding house in Toledo,” says Jo. “One boot and the whole of Shakespeare.”"}]},
 {out:"She's slipping most of a week's pay into an envelope addressed in careful handwriting.",when:w=>likes(w,'level6')&&!hasNote(w,'liesl'),txt:"She's counting her pay envelope, slipping most of it into another envelope addressed in careful handwriting.",opts:[
   {line:'ask_who_its_for',tags:['asks'],note:['liesl','Pays for her little sister Liesl’s convent school in Milwaukee. Nobody knows.'],t:'Ask who it’s for.',chk:['cha',13],r:"A long pause. “My sister. Liesl. Convent school. She's going to be a lady.” She says it fiercely."},
   {line:'say_nothing',t:'Say nothing.',r:"She notices you not asking. She likes it."},
   {line:'saving_for_a_rainy_day',t:'“Saving for a rainy day?”',r:"“Something like that.”"},
   {line:'thats_a_lot_to_send',t:'“That’s a lot to send away.”',r:"“Mind your business.”"}]},
 {txt:"A rich man with a gold-topped cane is waiting at the stage door with orchids. Jo groans.",opts:[
   {line:'tell_him_shes_already_gone',t:'Tell him she’s already gone home.',chk:['ner',12],r:"He leaves. Jo, hiding behind a flat, blows you a kiss."},
   {line:'show_her_the_back_way',t:'Show her the back way out.',r:"“A man who knows the back way. Dangerous.”"},
   {line:'lucky_girl',t:'“Lucky girl.”',r:"She looks at you like you're one of them."},
   {line:'stand_back_and_see_what',t:'Stand back and see what she does.',r:"She sends him off with three words. You don't hear them. He does."},
   {line:'johnnies_want',tags:['asks'],note:['johnnies','Despises stage-door Johnnies. Not one of them could name a song.'],t:'“What do they want?”',r:"“To be seen waiting,” says Jo. “Not one of them could name a song.”"}]},
 {out:"She's in a strange quiet mood today, humming a German lullaby to herself.",txt:"She's in a strange quiet mood tonight, humming a German lullaby to herself.",opts:[
   {line:'ask_about_home',tags:['asks'],note:['milwaukee','From Milwaukee. German family. Hasn’t been home in six years.'],t:'Ask about home.',r:"“Milwaukee. Beer, Lutherans, and my mother's disappointment.”"},
   {line:'hum_along',t:'Hum along.',chk:['acu',11],r:"She stops, startled, then sings the second verse softly, just for you."},
   {line:'homesick',t:'“Homesick?”',r:"“Always. Never.”"},
   {line:'leave_her_be',t:'Leave her be.',r:"She squeezes your hand."}]}
];
function joMeet(){
  const w=S.women.jo;w.met=true;addNote(w,'where',AWAY.jo.where());
  runScene('jo',[
   {learn:["pickles","Eats pickles straight from the jar backstage. Hates champagne."],txt:"After the show, a wrong turn takes you backstage, where the singer from the second act is sitting on a costume trunk eating a pickle out of a jar. There's a bottle of champagne beside her, unopened. “Somebody sent it,” she says. “I hate champagne.”",opts:[
     {line:'wrong_turn_sorry',t:'“Wrong turn. Sorry.”',r:"“Everyone says that.” She offers you a pickle anyway."},
     {line:'i_came_to_critique_your',t:'“I came to critique your pickle technique.”',chk:['hum',11],r:"She laughs so hard she has to put the jar down."},
     {line:'praise_her_singing_lavishly',t:'Praise her singing lavishly.',r:"“Mm. Heard that one.”"},
     {line:'ask_for_her_autograph',t:'Ask for her autograph.',r:"“From a woman eating a pickle? No.”"}]},
   {learn:["thirty","Thirty, and the theater thinks that's old. She's sharp about it."],txt:"“Jo Kessler,” she says. “Thirty years old, which in this business is a hundred. Don't say anything nice. I can't stand it.”",opts:[
     {line:'say_something_nice_anyway',t:'Say something nice anyway.',chk:['cha',12],r:"She rolls her eyes. She's pleased."},
     {line:'thirtys_young',t:'“Thirty’s young.”',r:"“Not here it isn't.”"},
     {line:'say_something_rude_cheerfully',t:'Say something rude, cheerfully.',chk:['ner',12],r:"“Oh, I like you,” she says, appalled."},
     {line:'why_sing_then',t:'“Why sing, then?”',r:"“Because I'm good at it. And it pays for... things.”"}]},
   {txt:"The stage manager bellows for her.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Call on a vaudeville singer? Your mother would faint.” She considers. “Saturday, after the show. Stage door. Bring pickles.”":"“Come back to a few more shows first.”"},
     {line:'ill_see_the_show_again',t:'“I’ll see the show again.”',r:"“Front row. I'll be watching for you. Maybe.”"}]}
  ],()=>afterCasual('jo'));
}
function joDate(d){
  const w=S.women.jo;
  if(d.kind==='call')return [
   {learn:["supper","Likes a late supper at a cheap German place after the show. Hates fancy restaurants."],txt:"Supper after the show, at a cheap German place where everyone knows her. She orders for both of you without asking.",opts:[
     {line:'eat_whatever_arrives',t:'Eat whatever arrives.',r:"Pickled herring, black bread, beer. It's wonderful."},
     {line:'complain_that_you_didnt_get',t:'Complain that you didn’t get to choose.',r:"“Then go to Delmonico's.”"},
     {line:'raise_a_toast_to_her',t:'Raise a toast to her performance.',chk:['cha',11],r:"The whole table joins in. She pretends to hate it."},
     {line:'order_champagne_for_the_two',t:'Order champagne for the two of you.',r:"“I hate champagne.” She drinks your beer instead."}]},
   {learn:["notashamed","Watches whether I'm ashamed to be seen with her."],txt:"A table of rough men recognizes her and starts singing her song, badly, at her.",opts:[
     {line:'sing_along_louder',t:'Sing along, louder.',chk:['ner',12],r:"The whole room joins in. Jo laughs until she cries."},
     {line:'ask_them_to_stop',t:'Ask them to stop.',r:"They stop. Jo looks oddly touched."},
     {line:'laugh',t:'Laugh.',r:"She laughs too."},
     {line:'look_embarrassed_to_be_seen',t:'Look embarrassed to be seen with her.',r:"She notices. She always notices."}]},
   giftStage('jo'),partStage('jo')];
  return [
   {learn:["frontrow","Sang a whole verse straight at me from the stage."],txt:"From the front row, you watch Jo sing. Halfway through, she finds you in the crowd and sings the next verse straight at you.",opts:[
     {line:'hold_her_gaze',t:'Hold her gaze.',r:"The audience turns to see who she's singing to. You don't care."},
     {line:'look_away_embarrassed',t:'Look away, embarrassed.',r:"She finishes the verse to someone else."},
     {line:'stand_and_applaud_in_the',t:'Stand and applaud in the middle of the song.',chk:['ner',12],r:"Scandalous. She nearly breaks character laughing."},
     {line:'whistle',t:'Whistle.',r:"“Stage-door Johnny,” she mouths at you, not kindly."}]},
   ()=>hasNote(w,'liesl')&&!S.flags.jLiesl?{txt:"“Liesl wrote,” she says, waving a letter. “She came top in French. Top! My sister, the lady.”",opts:[
     {line:'you_did_that',t:'“You did that.”',tags:['lasting'],fx:()=>{S.flags.jLiesl=1},r:"Jo turns away fast so you won't see her face."},
     {line:'we_should_visit_her',t:'“We should visit her.”',tags:['lasting'],fx:()=>{S.flags.jLiesl=1},r:"“In Milwaukee? With you?” She looks at you as if you'd offered her the moon."},
     {line:'does_she_know_where_the',t:'“Does she know where the money comes from?”',tags:['lasting'],fx:()=>{S.flags.jLiesl=1},r:"“No. And she never will.” A door closes."}]}:pickTopic('jo',J_TOPICS),
   giftStage('jo'),()=>heartScene('jo'),partStage('jo')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.jo={
 looking:{learn:['lookingfor',"Wants someone who’ll still be there when the lights go up."],txt:"“You want to know what's wrong with every man who ever came through that door?” Jo says. “They're in love with her.” She jerks a thumb. There's a playbill on the wall, or a passing omnibus, with a painted face on it that's nearly hers. “I'm forty minutes a night. The rest of the time I've got a cold, and I'm darning. I want someone who's come for the darning.”",opts:[
  {line:'look_i_cant_darn_i_could',t:"“I can’t darn. I could hold the wool.”",r:"“Could you,” says Jo. She looks away over your shoulder for a bit, like someone hunting for a prompt."},
  {line:'look_ive_seen_her_i_like',t:"“I’ve seen her. I like this one better.”",r:"“You've got no taste,” says Jo. It comes out all wrong. It comes out nearly gentle."},
  {line:'look_what_do_you_darn',t:"“What do you darn?”",r:"“Stockings. Tights. The tenor,” says Jo. “He splits.”"},
  {line:'look_but_youre_wonderful_up_there',t:"“But you’re wonderful up there!”",r:"“I know I am,” says Jo. She picks up her bag. “Isn't she just.”"}]},
 h:{note:"Likes my face, claims it’s because she’s tired.",txt:"“You've a face for the front row,” Jo says. “I look for it. I've got nine hundred faces out there, and I go along like a woman after her own coat.” She sniffs. “It's the footlights. They're very flattering.”"},
 c:{note:"Likes that I don’t flatter her.",txt:"“You've never told me I was marvelous,” Jo says. “Not once. You said the second verse dragged.” She's fiddling with a hook on her sleeve. “It did drag. I fixed it. I sang it at you to see if you'd notice.”"},
 f:{note:"Likes that I’m funny when I’m not trying to be.",txt:"“I stole a line off you,” Jo says. “Tuesday's second house. It stopped the show. I stood there, and I thought, he's not even IN tonight, the idiot, and I wanted to run out and tell you.”"},
 answers:{more:"“Never give them two encores,” says Jo.",back:"You leave out the singing altogether. She waits for it, and waits, and it doesn't come. When you've finished, she says a very bad word in German, quite tenderly.",head:"“Now you're getting it!” says Jo. “Pause longer. Then hit ‘insufferable.’”",shrug:"“Take the bow, you donkey,” says Jo. “God knows when there'll be another.”"}
};
SENT_AWAY.jo={txt:"Jo comes out of the stage door with her coat on over the spangles. She stops on the step and walks round you, once, the whole way, like a woman buying a horse. “Well, I've played with a mud act,” she says. “But the German's just had her tablecloths done, and she's the only cook in Chicago who'll feed me after eleven.”",
 sorry:"“You're forgiven, you're disgusting, good night,” says Jo, and kisses her own finger and puts it on the one clean bit of your forehead.",work:"“I know the look,” she says. “I've had it myself, with sequins.” She buttons her coat. “Go to bed. I can eat a herring by myself. I've had the practice.”",go:"“And he's OFF,” says Jo to the alley. There's some applause from a window."};
VIEWS.jo={
 park:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Jo's in a gray skirt with her face scrubbed. No one knows her. She's lying flat on the grass like a dropped glove. “Daylight,” she says. “I'd heard about it.”",
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. One lady's stopped pretending. Jo lifts her spoon to her, very graciously, with her little finger out.",
 dawn:"The lakefront at dawn, empty and gray and enormous. “I've only ever seen this from the other end,” says Jo. She's got her shoes in her hand.",
 lecture:"A packed public lecture on electricity, gaslight hissing overhead. “He's dying up there,” Jo mutters. “Look at him. He's lost the balcony. Do a FALL, man.”",
 dance:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Jo's dancing like a sack of coal, on purpose. She's treading on everybody. You've never seen anyone so happy.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Jo pockets a striped one when she thinks you aren't looking. “It's for a friend,” she says. “She likes a stripe.”",
 races:"Washington Park on race day: silks, dust, ten thousand people shouting. Jo shouts loudest. She can hit the back wall of a theater, and she can certainly hit a jockey.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. The soprano takes a high note, and holds it, and holds it. Jo's lips have gone thin. “Flat,” she says. It wasn't. You both know it."
};

/* She isn't ready to say yes (notSure). */
NOT_YET.jo={
 h:["“You've a face for the front row,” says Jo. “I've met the front row. They go home at eleven.”","“Look at you,” Jo says. “You could be on a poster. I'm on a poster. It's no way to know a person.”"],
 c:["“You've good lines,” says Jo. “I know good lines. I just can't tell who's writing them.”","“I like you,” Jo says, looking for something in her bag. “I've liked people before. They were ever so sorry when they left.”"],
 f:["“You're funny,” says Jo. “God help me, you're actually funny. That isn't the same as sticking about.”","“Two comics in one house,” says Jo. “Who sees to the stove? Think about it. I am.”"],
 none:["“Get in line, love,” says Jo, not unkindly. “I don't know you from the tenor.”"]
};
AWAY.jo={where:()=>'Sings at the Vaudeville Theater on Saturday nights.',
 learn:["thirty", "Thirty, and the theater thinks that's old. She's sharp about it."],
 who:"“Jo Kessler,” she says. “I sing at the Vaudeville. I'm thirty, before you go trying to work it out. The manager can't, and he's got it in writing.”",
 end:"“I'd better be seen somewhere else,” says Jo. “They'll want me to sing.”",
 bye:"She tips an imaginary hat, and gets it exactly like yours.",
 opts:[
  {line:'away_not_working',t:'“Not singing today?”',r:"“Somebody else's turn,” says Jo. “Listen to that. He's murdering it. I'm having a lovely time.”"},
  {line:'away_buy_pretzel',t:'“I’ll fetch you something to eat.”',r:"“Something with vinegar on it,” says Jo at once. “You're a prince.”"},
  {line:'away_know_you',t:'“Don’t I know you from somewhere?”',r:"“No,” says Jo. “I've just got one of those faces. It's on a wall on Clark Street.”"}],
 spots:{
  "Independence Day":{see:'Sit near the band',first:"A tenor's working his way through something about the flag. At the next table a yellow-haired woman has her feet up on a chair and her eyes shut, and is quietly singing it better.",
   again:"Jo's at a table by the band with her feet up and her eyes shut. She pushes out a chair for you with one foot, without opening them."},
  Thanksgiving:{see:'Walk by the water',first:"It's too early, and too cold, and there's almost nobody in the park. A yellow-haired woman in a man's overcoat is feeding most of a pie to the ducks.",
   again:"Jo's by the water in a man's overcoat, feeding a pie to the ducks. “The company had a dinner,” she says. “I lasted as far as the speeches.”"}}
};
