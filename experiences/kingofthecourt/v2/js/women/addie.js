/* ---------- Addie ---------- */
const A_TOPICS=[
 {out:1,no:["dawn"],txt:"She's writing in a small red book, smiling grimly. “The Book of Fools,” she says. “Today's entry: a man told me I was ‘very well-spoken.’ He meant it as a compliment.”",opts:[
   {line:'laugh',t:'Laugh.',r:"“It's the only way to survive them.”"},
   {line:'whats_wrong_with_that',t:'“What’s wrong with that?”',r:"She writes something down. You suspect it's you."},
   {line:'please_tell_me_im_not',t:'“Please tell me I’m not in there.”',chk:['hum',12],r:"“Not yet,” she says sweetly. “The day is young.”"},
   {line:'ask_to_hear_more_entries',tags:['asks'],note:['foolsbook','Keeps a little red book of foolish things men say to her. Reads from it aloud.'],t:'Ask to hear more entries.',r:"She reads you six. You can't breathe for laughing."}]},
 {out:"A child trips and splits her lip. Addie is there before anyone else, calm and quick, pressing a handkerchief.",no:["dawn"],when:w=>likes(w,'level6')&&!hasNote(w,'medicine'),txt:"A child falls on the bank steps and splits her lip. Addie is there before anyone else, calm and quick, pressing a handkerchief.",opts:[
   {line:'help_hold_the_child_still',t:'Help hold the child still.',r:"“Good. Gentle. Just like that.”"},
   {line:'youve_done_that_before',t:'“You’ve done that before.”',r:"“Once or twice.” She doesn't look up."},
   {line:'ask_where_she_learned_that',tags:['asks'],note:['medicine','Wants to be a doctor. Reads her late brother’s anatomy books at night. Her father doesn’t know.'],t:'Ask where she learned that.',chk:['acu',12],r:"A pause. “My brother's old anatomy books. I want to be a doctor.” She looks at you like she's daring you to laugh."},
   {line:'stand_back_out_of_the',t:'Stand back out of the way.',r:"She manages perfectly well without you."}]},
 {out:1,when:w=>!hasNote(w,'croquetdate'),txt:"“Do you play croquet?” she asks. “Be honest. I've broken a mallet.”",opts:[
   {line:'im_unbeatable',t:'“I’m unbeatable.”',chk:['ner',11],r:"“We'll see about that.” A dangerous smile."},
   {line:'never_played',t:'“Never played.”',r:"“Good. You'll lose with dignity.”"},
   {line:'croquet_is_for_children',t:'“Croquet is for children.”',r:"“Then you'll have no trouble beating me.”"},
   {line:'id_let_you_win',t:'“I’d let you win.”',r:w=>hasNote(w,'foolsbook')?"“If you ever do that, you go in the book.”":"“I keep a book of foolish things men say. If you ever do that, you go in it.”"},
   {line:'how_break_mallet',tags:['asks'],note:['croquet','Plays croquet ferociously. Broke a mallet over a ball that was out.'],t:'“How do you break a mallet?”',r:"“By being right,” says Addie, “about a ball that was out.”"}]},
 {out:"She's humming something intricate under her breath without noticing. Church music, maybe.",txt:"She's humming something intricate under her breath while she waits. Church music, maybe.",opts:[
   {line:'hum_along',t:'Hum along.',r:"She glances at you, amused, and harmonizes."},
   {line:'ask_what_it_is',tags:['asks'],note:['music','Sings in her church choir. Hums constantly without noticing.'],t:'Ask what it is.',r:"“Bach. We're doing it on Sunday. Our tenors are a disgrace.”"},
   {line:'name_the_piece',t:'Name the piece.',chk:['acu',12],r:"She stops. “Well. Aren't you full of surprises.”"},
   {line:'youre_humming_rather_loudly',t:'“You’re humming rather loudly.”',r:"“Am I?” She stops, and doesn't start again."}]},
 {out:"As the two of you walk, a man on the sidewalk stares and mutters something ugly.",no:["dawn", "dig"],when:w=>likes(w,'level5'),txt:"As you walk her to the corner, a man on the sidewalk stares at the two of you and mutters something ugly.",opts:[
   {line:'say_something_back_to_him',t:'Say something back to him.',chk:['ner',12],r:"She puts a hand on your arm. “Not worth it. But thank you.”"},
   {line:'keep_walking_keep_talking_to',t:'Keep walking. Keep talking to her.',r:"She lets out a breath. “Good. That's exactly right.”"},
   {line:'let_go_of_her_arm',t:'Let go of her arm.',r:"She notices. She says nothing at all."},
   {line:'ask_her_if_shes_all',tags:['asks'],note:['stares','People stare when we walk together. She watches how I handle it.'],t:'Ask her if she’s all right.',r:"“I've had worse. I'll have worse again. Walk.”"}]}
];
function addieMeet(){
  const w=S.women.addie;w.met=true;addNote(w,'where',AWAY.addie.where());
  runScene('addie',[
   {learn:["ledger","Keeps the books for her father's catering business. Never wrong about a number."],txt:"At the bank, a young Black woman in a smart gray suit is politely, relentlessly explaining to a teller why he has added up her father's deposit wrong. She's right. He doesn't want her to be.",opts:[
     {line:'back_her_up_to_the',t:'Back her up to the teller.',chk:['ner',11],r:"The teller rechecks, sullen. She's right, of course."},
     {line:'point_out_the_exact_error',t:'Point out the exact error.',chk:['acu',12],r:"The teller flushes. She gives you a long, measuring look."},
     {line:'stay_out_of_it',t:'Stay out of it.',r:"She wins without you."},
     {line:'maam_let_the_man_do',t:'“Ma’am, let the man do his job.”',r:"She doesn't even look at you."}]},
   {learn:["monroe","Her father runs Monroe Catering, one of the finest in the city."],txt:"She gathers her receipts and turns to you. “Adelaide Monroe. Addie. Monroe Catering, if you've eaten anything good at a wedding this year.”",opts:[
     {line:'praise_the_best_wedding_food',t:'Praise the best wedding food you ever ate.',chk:['cha',11],r:"“That was ours. The duck. Father will be insufferable.”"},
     {line:'ive_never_been_to_a',t:'“I’ve never been to a wedding.”',r:"“Then you've never lived.”"},
     {line:'ask_how_long_shes_kept',t:'Ask how long she’s kept the books.',r:"“Since I was fourteen. Father's brilliant with food. Less so with arithmetic.”"},
     {line:'your_father_must_be_proud',t:'“Your father must be proud.”',r:"“He's mostly busy.”"}]},
   {txt:"“I'd better get back before Father sends a search party.”",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Sunday. Mother will feed you until you can't stand. Consider yourself warned.”":"“I'll think about it. I think about everything.”"},
     {line:'good_day_miss_monroe',t:'“Good day, Miss Monroe.”',r:"“Good day.” She's already reading her receipts."}]}
  ],()=>afterCasual('addie'));
}
function addieDate(d){
  const w=S.women.addie;
  if(d.kind==='call')return [
   {learn:["mothermonroe","Her mother feeds every visitor until they can't stand."],txt:"Mrs. Monroe opens the door and immediately hands you a plate.",opts:[
     {line:'eat_everything',t:'Eat everything.',fam:'eat_everything',r:"Mrs. Monroe refills the plate before it's empty."},
     {t:'Compliment the food, specifically.',chk:['cha',11],fam:'compliment_the_food_specifically',r:"Mrs. Monroe beams and tells you the secret is the butter."},
     {line:'refuse_politely',t:'Refuse politely.',fam:'refuse_politely',r:"A terrible silence."},
     {line:'ask_for_the_recipe',t:'Ask for the recipe.',fam:'ask_for_the_recipe',r:"“Absolutely not,” says Mrs. Monroe, delighted."}]},
   {learn:["fathertalk","Her father worries what courting me will cost her. He isn't wrong to."],txt:"Mr. Monroe, dignified in a crisp waistcoat, studies you a long while. “I'll be plain. People will make things hard for her if she's seen with you. And for you. Have you thought about that?”",opts:[
     {t:'“I have, sir. I’m not going anywhere.”',chk:['ner',12],fam:'i_have_sir_im_not',r:"He holds your gaze, then nods once."},
     {t:'“People should mind their business.”',fam:'people_should_mind_their_business',r:"“They won't.”"},
     {line:'honestly_i_hadnt',t:'“Honestly? I hadn’t.”',fam:'honestly_i_hadnt',r:"“Honest. Think on it.”"},
     {t:'“It doesn’t matter to me.”',fam:'it_doesnt_matter_to_me',r:"“It matters to her.”"}]},
   {learn:["porch","Likes a debrief on the porch after anything difficult."],txt:"Addie walks you out to the porch. “So. Was that dreadful?”",opts:[
     {line:'ive_been_interrogated_by_worse',t:'“I’ve been interrogated by worse. Never fed so well during it.”',chk:['hum',12],r:"She laughs, a real one, head back."},
     {line:'your_fathers_terrifying',t:'“Your father’s terrifying.”',r:"“He's a lamb. Wait till you meet my aunt.”"},
     {line:'not_at_all',t:'“Not at all.”',r:"“Liar.” Fondly."},
     {line:'yes_and_id_do_it',t:'“Yes. And I’d do it again.”',r:"She goes quiet, and smiles at the street."}]},
   giftStage('addie'),partStage('addie')];
  return [
   {learn:["croquetdate","Brought croquet mallets to Lincoln Park. Plays to destroy."],txt:"She has brought croquet mallets to Lincoln Park. Of course she has.",opts:[
     {line:'play_to_win',t:'Play to win.',chk:['acu',11],r:"You lose narrowly. She's thrilled you made her work for it."},
     {line:'let_her_win',t:'Let her win.',note:['letwin','Hates being let win. Threatened to put me in the Book of Fools.'],r:w=>hasNote(w,'foolsbook')?"“The book,” she says darkly. “You're going in the book.”":"“I keep a Book of Fools,” she says darkly. “You're going in it.”"},
     {line:'cheat_obviously',t:'Cheat, obviously.',chk:['ner',12],r:"She catches you, and laughs so hard she has to lean on her mallet."},
     {line:'complain_about_the_rules',t:'Complain about the rules.',r:"She explains them again, slower, with relish."}]},
   ()=>hasNote(w,'medicine')&&!S.flags.aMed?{txt:"“There's a women's medical college in the city,” she says. “They'd take me. I'd need money, and Father's blessing, and courage. I have one of the three.”",opts:[
     {line:'which_one',t:'“Which one?”',tags:['lasting'],fx:()=>{S.flags.aMed=1},r:"“Courage,” she says. “Obviously.”"},
     {line:'ill_help_you_with_the',t:'“I’ll help you with the money.”',tags:['lasting'],fx:()=>{S.flags.aMed=1},r:"“I didn't ask you for that.” But she's smiling."},
     {line:'doctoring_is_hard_work_for',t:'“Doctoring is hard work for a wife.”',tags:['lasting'],fx:()=>{S.flags.aMed=1},r:w=>hasNote(w,'foolsbook')?"She takes out the red book. She doesn't even pretend to hide it.":"She takes out a little red book and writes that down. “I collect foolish remarks,” she says."},
     {line:'talk_to_your_father_ill',t:'“Talk to your father. I’ll stand with you.”',chk:['cha',12],tags:['lasting'],fx:()=>{S.flags.aMed=1},r:"She takes your hand on a public path, and doesn't care who sees."}]}:pickTopic('addie',A_TOPICS,'park'),
   giftStage('addie'),()=>heartScene('addie'),partStage('addie')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.addie={
 looking:{learn:['lookingfor',"Wants a man who’ll stand still when the world pushes."],txt:"“I've been asked what I'm waiting for,” Addie says. “My aunt asks it weekly. Like a bill.” She closes the ledger, or the program, or whatever she's holding. “I want somebody who won't be surprised. When it gets hard. Everybody's so SURPRISED. I'd like one man to look at it coming and say, ‘Yes, I thought it would,’ and take my arm.”",opts:[
  {line:'look_yes_i_thought_it_would',t:"“Yes. I thought it would.”",r:"She looks down at her arm, and then up at you. “You're quick,” says Addie. She doesn't write that down."},
  {line:'look_what_does_your_aunt_say',t:"“What does your aunt say to that?”",r:"“That I'll die alone, with excellent records,” says Addie."},
  {line:'look_how_hard_does_it_get',t:"“How hard does it get?”",r:"She tells you. She doesn't dress it up, and it takes a while, and you don't interrupt her."},
  {line:'look_maybe_it_wont_be_as',t:"“Maybe it won’t be as bad as you think.”",r:"“There it is,” says Addie. “Surprised already.”"}]},
 h:{note:"Has it on record that I’m good-looking.",txt:"“I make it a rule to write things down as I see them,” Addie says. She clears her throat. “‘Tuesday. He came in out of the rain. No improvement possible.’ I've underlined it. I can't think why I'm telling you.”"},
 c:{note:"Likes that I listen before I answer.",txt:"“You wait,” Addie says. “I get to the end of a sentence with you. Do you know how few of my sentences have got ends?”"},
 f:{note:"Likes that I get her laughing at the hard things.",txt:"“I've started a second book,” Addie says. “It's things you've said that made me laugh. The first one's gone very quiet lately. I think it's jealous.”"},
 answers:{more:"“You may apply in writing,” says Addie.",back:"You number them. She makes you go back to four and give an example.",head:"“Then I'll dock it,” says Addie. “An inch a week, until it fits the hat.”",shrug:"“It isn't nothing,” she says. “I audited it.”"}
};
SENT_AWAY.addie={txt:"Mrs. Monroe has the door open before you've knocked. She has a plate in her hand. She looks at you, and she takes the plate back. That's when you know it's serious. “Adelaide,” she calls, not turning round. Addie comes and looks over her shoulder. “Oh, my,” says Addie.",
 sorry:"“I'll tell her you said it nicely,” says Addie, low. “I'd come at noon next week. With a neck.” Mrs. Monroe has already gone to put your dinner back in the oven.",work:"“So did Father,” Addie says, “and Mother used to turn the hose on him.” She's trying hard not to smile. The door closes.",go:"“‘Withdrew in good order,’” you hear Addie say, and a pencil."};
VIEWS.addie={
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. The waiter has gone past your table three times. The fourth time, Addie tells him what his cream costs per quart, and he fetches two spoons.",
 dawn:"The lakefront at dawn, empty and gray and enormous. There isn't a soul here to look at the two of you. Addie notices it when you do. She puts her arm through yours and leaves it there.",
 lecture:"A packed public lecture on electricity, gaslight hissing overhead. Addie has covered both sides of a sheet and started up the margins. “He's skipped a step,” she whispers. “He's hoping no one saw.”",
 dance:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Some people move away from you, and some people don't. Addie looks at the ones who don't and gives them a nod. Then she leads.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Addie sorts what you've found by size, and then by kind. Then she tells you which one's a chicken bone.",
 races:"Washington Park on race day: silks, dust, ten thousand people shouting. “I've costed it,” says Addie. “If each of them stayed home, they could buy the horse.”",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Then a man comes out in burnt cork. Addie looks at her program until he's gone, and turns over one page, and then another. When the dog comes back she claps for it, once.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. “We did this one in the pantry,” Addie whispers. She's word perfect. In the pause before the last act she's still holding a note that no one else can hear."
};

/* She isn't ready to say yes (notSure). */
NOT_YET.addie={
 h:["“You're good-looking. I've noted it,” says Addie. “It goes in the column with the weather. Pleasant. Can't be relied on.”","“You'd look very well in our parlor,” Addie says. “I'm trying to work out what you'd do when somebody on the street had something to say about it.”"],
 c:["“You say good things,” says Addie. “I've a whole book of things men say. I'd like to see one hold up.”","“I like the way you talk to me,” she says. “It's cost you nothing so far. That's all I'm waiting on.”"],
 f:["“You make me laugh and I resent it,” says Addie. “A man can joke his way right past a question. I've got questions.”","“That's very funny,” says Addie, who is trying not to show it. “Now say something you'd have to stand behind.”"],
 none:["“On what grounds?” says Addie. She'd honestly like to know. “I've nothing in the ledger under your name.”"]
};
AWAY.addie={where:()=>'Does her father’s banking on Monday and Wednesday mornings.',
 learn:["monroe", "Her father runs Monroe Catering, one of the finest in the city."],
 who:"“Adelaide Monroe,” she says. “Addie. Monroe Catering. If there's a good dinner on Prairie Avenue tonight, it's ours.”",
 end:"Addie closes her book on a finger. “Father'll be counting the spoons,” she says. “He counts them wrong.”",
 bye:"“Good day,” says Addie. She's found her page again.",
 opts:[
  {line:'away_what_reading',t:'“What are you reading?”',r:"She turns the cover so you can see it. It has a diagram of a lung on it. “It's lighter than it looks,” says Addie."},
  {line:'away_day_of_rest',t:'“I’d have thought you’d be working.”',r:"“I did the accounts at six,” says Addie. “I'm resting. Can't you tell?” She has a pencil behind each ear."},
  {line:'away_walk_with_me',t:'“Walk with me as far as the lake.”',r:"She looks at the path, and at the people on it, and at you. “As far as the lake,” says Addie."}],
 spots:{
  "Decoration Day":{see:'Stop by the bandstand',first:"The old soldiers have marched by, and some of them are standing about in the sun with their medals on. A young Black woman in gray gets up from her bench to give an old sergeant her seat, and goes on reading standing up.",
   again:"The old soldiers are resting in the shade. Addie's given one of them her bench. She's reading against a tree, and lifts one finger to say she's nearly at the end of the page."},
  Christmas:{see:'Walk by the pond',first:"A young Black woman in a good gray coat's walking slowly around the pond with a book open in one glove, turning the pages with her teeth. She hasn't walked into anybody yet.",
   again:"Addie's walking around the pond with a book open in one glove. She turns a page with her teeth and sees you see it. “My hands were cold,” says Addie."}}
};
