/* ---------- Clara ---------- */
const C_TOPICS=[
 {txt:"She's on her knees by the water again, arguing with herself over a shell fragment, notebook open on a rock.",opts:[
   {line:'what_do_you_think_it',tags:['asks'],note:['notebook','Writes everything down in a little notebook. Her handwriting is tiny.'],t:'“What do you think it is?”',r:"Ten minutes later you know more about Devonian seas than you ever expected to."},
   {line:'hold_her_notebook_out_of',t:'Hold her notebook out of the spray.',r:"“Thank you.” She doesn't look up, but she means it."},
   {line:'identify_it_before_she_does',t:'Identify it before she does.',chk:['acu',12],r:"She stares at you. “That's... correct. Annoyingly.”"},
   {line:'isnt_this_all_a_bit',t:'“Isn’t this all a bit dull?”',r:"She turns back to her rock. The conversation is over."}]},
 {out:"“There was a professor in the paper this morning,” Clara says, frowning. “He says women's brains are too small for mathematics.”",txt:"She's reading a newspaper, frowning. “Listen to this. A professor says women's brains are too small for mathematics.”",opts:[
   {line:'hes_an_idiot',t:'“He’s an idiot.”',r:"“A tenured idiot. The worst kind.”"},
   {line:'so_prove_him_wrong',t:'“So prove him wrong.”',r:"“I intend to.” Her chin goes up."},
   {line:'argue_the_professors_side_just',t:'Argue the professor’s side, just to see what she does.',chk:['acu',12],r:"She demolishes you in four sentences, and she's grinning the whole time."},
   {line:'well_he_is_a_professor',t:'“Well — he is a professor.”',r:"“And you are a fool.”"},
   {line:'tell_him_here',tags:['asks'],note:['debate','Loves a good argument. Cannot stand being told what women can do.'],t:'“What would you tell him, if he were here?”',r:"“That I'd be delighted to compare brains,” says Clara. “His on the table. Mine in use.”"}]},
 {out:1,when:w=>!hasNote(w,'secret'),txt:"She mentions an article in the morning paper on the new electric lights, by a C. W. Hale. She knows it nearly word for word.",opts:[
   {line:'you_wrote_that_didnt_you',tags:['asks'],note:['secret','She writes newspaper articles under the pen name C. W. Hale. I must keep it secret.'],t:'“You wrote that, didn’t you.”',chk:['acu',13],r:"She goes white, then pink. “If you tell a soul, I will drown you in the lake.” She is almost smiling."},
   {line:'sounds_like_a_clever_man',t:'“Sounds like a clever man.”',r:"Her mouth twitches strangely. “Yes. Very clever.”"},
   {line:'i_skip_the_science_pages',t:'“I skip the science pages.”',r:"“Of course you do.”"},
   {line:'you_should_write_for_the',t:'“You should write for the papers yourself.”',r:"She looks at you sharply. “...Perhaps I should.”"}]},
 {txt:"A gust takes her hat clean off and drops it in the shallows.",opts:[
   {line:'wade_in_after_it',t:'Wade in after it.',chk:['mig',10],r:"You come back soaked to the knee. She laughs, then thanks you properly."},
   {line:'laugh',t:'Laugh.',r:"“Thank you. Very helpful.” She's already wading in."},
   {line:'hold_her_notebook_while_she',t:'Hold her notebook while she fetches it.',r:"She hands it to you without hesitation. That seems to mean something."},
   {line:'let_me_get_that_for',t:'“Let me get that for you, miss.”',r:"She's already in the water. “I am perfectly capable.”"},
   {line:'hat_often',tags:['asks'],note:['practical','Practical to the bone. Has lost four hats to the lake and won’t buy a good one.'],t:'“Does this happen often?”',r:"“I've lost four hats to this lake and one to a goat,” says Clara. “I've stopped buying good ones.”"}]},
 {out:1,txt:"She's quiet today. “Mrs. Abernathy says a teacher who keeps company with a man is courting dismissal.”",opts:[
   {line:'then_ill_be_discreet',t:'“Then I’ll be discreet.”',r:"“Discreet.” She considers you. “Yes. All right.”"},
   {line:'would_losing_it_be_so',t:'“Would losing it be so bad?”',r:"“It's everything I have.” Ice."},
   {line:'what_would_you_do_if',tags:['asks'],note:['dismiss','Married women can’t teach. If she couldn’t teach, she’d write.'],t:'“What would you do, if you couldn’t teach?”',r:"A long pause. “Write,” she says at last, as if confessing."},
   {line:'promise_shed_never_have_to',t:'Promise she’d never have to give up her work for you.',chk:['cha',12],r:"She looks away for a long time. “People promise that.” But she doesn't say she disbelieves you."}]}
];
function claraMeet(){
  const w=S.women.clara;w.met=true;addNote(w,'where',AWAY.clara.where());
  runScene('clara',[
   {learn:["fossils","Hunts fossils on the lakeshore. Doesn't care what it does to her dress."],txt:"Down by the water, a woman in a sensible gray dress is on her knees in the gravel, skirts muddied, peering at a rock through a magnifying glass.",opts:[
     {line:'lost_something',t:'“Lost something?”',r:"“Found something. Three hundred million years old.” She doesn't look up."},
     {line:'is_that_a_fossil',t:'“Is that a fossil?”',r:"She looks up, surprised. “A crinoid. A sea lily. Most people just walk past.”"},
     {line:'a_crinoid_isnt_it_from',t:'“A crinoid, isn’t it? From when all this was sea.”',chk:['acu',12],note:['crinoid','Thrilled that I knew what a crinoid was.'],r:"She sits back on her heels and stares at you. “Who ARE you?”"},
     {line:'youll_ruin_that_dress_down',t:'“You’ll ruin that dress down there.”',r:"“It's a dress. It's for wearing.” Frosty."}]},
   {learn:["teacher","Teaches at a school on Wells Street. Came west alone from New England."],txt:"She stands and brushes off her knees. “Clara Whitfield. I teach at the Wells Street school. Came out from Massachusetts on my own.” She looks at you frankly. “And you are?”",opts:[
     {line:'introduce_yourself_plainly',t:'Introduce yourself plainly.',r:"“Well. How do you do.” A firm handshake."},
     {line:'a_man_who_knows_nothing',t:'“A man who knows nothing about rocks, but would like to.”',r:"“That's the correct order of things. Ignorance, then curiosity.”"},
     {line:'make_your_work_sound_grander',t:'Make your work sound grander than it is.',r:"Her eyebrow climbs. She doesn't believe a word, and lets you see it."},
     {line:'someone_wholl_be_back_next',t:'“Someone who’ll be back next Saturday to see what you dig up.”',chk:['hum',12],r:"“Bring a trowel, then.”"}]},
   {txt:"She tucks the magnifying glass away. “I should get back before Mrs. Abernathy sends out a search party.”",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"She considers. “Sunday afternoon. Mrs. Abernathy will be watching. She always is.”":"“I don't know you yet. Come and dig sometime.”"},
     {t:'Wish her good hunting and go.',r:"“Good afternoon.” She's already back on her knees."}]}
  ],()=>afterCasual('clara'));
}
function claraRepeat(){runScene('clara',[pickTopic('clara',C_TOPICS),giftStage('clara'),{txt:"She closes her notebook. “Well?”",opts:[
  {t:askLine('clara','“May I call on you?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Sunday afternoon. Mrs. Abernathy will be watching.”":notSure('clara')},
  {t:'“Same time next Saturday?”',r:"“The rocks aren't going anywhere.”"}]}],()=>afterCasual('clara'))}
function claraDate(d){
  const w=S.women.clara;
  if(d.kind==='call')return [
   {learn:["abernathy","Her landlady Mrs. Abernathy watches every caller. The parlor door stays open."],txt:"Mrs. Abernathy opens the door and looks you up and down like a suspicious hen. “Miss Whitfield receives callers in the front parlor. The door stays open.”",opts:[
     {t:'“Of course, ma’am.”',fam:'of_course_maam',r:"She sniffs, which seems to be approval."},
     {line:'compliment_her_parlor_sincerely_and',t:'Compliment her parlor, sincerely and specifically.',chk:['cha',11],fam:'compliment_her_parlor_sincerely_and',r:"Mrs. Abernathy thaws by several degrees. Behind her, Clara is trying not to laugh."},
     {line:'is_that_really_necessary',t:'“Is that really necessary?”',fam:'is_that_really_necessary',r:"“In my house, it is.”"},
     {line:'tip_your_hat_and_say',t:'Tip your hat and say nothing.',r:"She lets you in. Barely."}]},
   {learn:["chess","Plays chess. Ruthlessly."],txt:"Clara has a chessboard set up by the window. “Do you play?”",opts:[
     {line:'play_to_win',t:'Play to win.',chk:['acu',12],r:"It takes her forty minutes to beat you. She looks delighted that it took that long."},
     {line:'teach_me',t:'“Teach me.”',r:"She's a patient teacher and a merciless opponent."},
     {line:'play_badly_on_purpose_so',t:'Play badly on purpose so she wins.',r:"She sees it on the third move. “Don't you dare.”"},
     {line:'chess_is_for_old_men',t:'“Chess is for old men.”',r:"“Then I'm an old man.” She plays alone."}]},
   {learn:["work","Believes a married woman should be allowed to keep working."],txt:"Between moves, without looking up: “Do you think a married woman should keep working?”",opts:[
     {line:'if_she_wants_to_yes',t:'“If she wants to, yes.”',r:"She looks up. Something in her face goes very still."},
     {line:'a_wifes_place_is_at',t:'“A wife’s place is at home.”',r:"“Then I'll never be anyone's wife.” She means it."},
     {line:'that_depends_on_her_husband',t:'“That depends on her husband.”',r:"“Does it.”"},
     {line:'what_do_you_think',t:'“What do you think?”',r:"She tells you, at length, and with footnotes."}]},
   giftStage('clara'),partStage('clara')];
  const lec=d.venue==='lecture';
  return [
   lec?{learn:["lectures","Never misses a public lecture. Takes notes faster than anyone."],txt:"The lecture hall is packed for a talk on electricity. Clara takes notes as if her life depends on it.",opts:[
     {line:'ask_the_speaker_a_sharp',t:'Ask the speaker a sharp question at the end.',chk:['acu',12],r:"The speaker fumbles. Clara squeezes your arm in triumph."},
     {line:'take_notes_for_her_when',t:'Take notes for her when her pencil breaks.',r:"She reads your notes later and corrects two of them. Fondly."},
     {line:'whisper_jokes_about_the_speakers',t:'Whisper jokes about the speaker’s mustache.',r:"“Hush.” But her shoulders shake."},
     {line:'doze_off',t:'Doze off.',r:"You wake to her cold stare."}]}
   :{learn:["dig","Digs with a proper trowel and a field notebook, like a real geologist."],txt:"Back on the lakeshore. She hands you a trowel. “Make yourself useful.”",opts:[
     {line:'dig_carefully_where_she_points',t:'Dig carefully where she points.',r:"You find nothing. She finds three things. You're having a wonderful time."},
     {line:'spot_something_she_missed',t:'Spot something she missed.',chk:['acu',12],r:"“A trilobite! You absolute— give it here.” She's beaming."},
     {line:'complain_about_the_cold',t:'Complain about the cold.',r:"“Then go home.”"},
     {line:'ask_her_how_she_learned',t:'Ask her how she learned all this.',r:"Library books, alone, by lamplight, in a boarding house in Worcester. She tells it without self-pity."}]},
   ()=>!hasNote(w,'secret')?C_TOPICS[2]:{txt:"“Do you know what C. W. Hale earns for an article?” she says. “Half what a man would. And no one knows she exists.”",opts:[
     {line:'one_day_sign_them_with',t:'“One day, sign them with your own name.”',r:"“One day.” She says it like trying a word in a foreign language."},
     {line:'isnt_the_pen_name_enough',t:'“Isn’t the pen name enough?”',r:"“Would it be enough for you?”"},
     {line:'i_know_she_exists',t:'“I know she exists.”',chk:['cha',12],r:"She doesn't answer. She just takes your arm, and keeps it."},
     {line:'change_the_subject',t:'Change the subject.',r:"She lets you. She notices."}]},
   giftStage('clara'),()=>heartScene('clara'),partStage('clara')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.clara={
 looking:{learn:['lookingfor',"Wants someone who’ll argue with her for fifty years and never once tell her to stop working."],txt:"“I've been asked what I require in a husband,” Clara says. “By Mrs. Abernathy, over the turnips. I said I'd never drawn up a specification.” She takes off her spectacles. “I've thought about it since. I require someone who'd be sorry if I stopped.”",opts:[
  {line:'look_stopped_what',t:"“Stopped what?”",r:"“Working. Arguing. Any of it.” She puts the spectacles back on to look at you properly."},
  {line:'look_id_be_sorry_in_the',t:"“I’d be sorry in the first ten minutes.”",r:"“You'd have the washing-up to distract you,” says Clara. But she has gone quite pink."},
  {line:'look_turnips',t:"“Turnips?”",r:"“Every Thursday,” says Clara. “It's a form of theology.”"},
  {line:'look_youll_feel_differently_once_youve',t:"“You’ll feel differently once you’ve children.”",r:"“People do say so,” she says. “It's generally people who haven't asked.”"}]},
 h:{note:"Notices how I look, against her better judgment.",txt:"“I've been trying to work out why I look at you so much,” Clara says. “I had several theories. I'm afraid it's only the obvious one.”"},
 c:{note:"Likes that I talk to her as an equal.",txt:"“You don't lower your voice when you explain a thing to me,” Clara says. “You don't raise it, either. You've no idea how rare the specimen is.”"},
 f:{note:"Likes that I make her laugh in the middle of being serious.",txt:"“I laughed in front of the fourth grade,” Clara says. “I'd remembered something you said. They were terrified.”"},
 answers:{more:"“I haven't finished collecting,” says Clara. “I'll let you know when I publish.”",back:"You give her three reasons, with examples. She takes them very seriously. She writes one down.",head:"“That can't be measured,” says Clara, “but I'd support the hypothesis.”",shrug:"“It's a result,” says Clara. “One doesn't argue with a result.”"}
};
SENT_AWAY.clara={txt:"Clara opens the door herself, and adjusts her spectacles. “Oh dear,” she says. “I don't mind mud. You know I don't. But Mrs. Abernathy is directly behind me, and she writes to the school board.”",
 sorry:"“Thank you,” she says. “Saturday would be better. And soap.” She almost smiles.",work:"“That's to your credit,” says Clara. “It isn't to your collar's.” Behind her, Mrs. Abernathy coughs.",go:"“Sensible,” you hear her say through the door. It's not clear to whom."};
VIEWS.clara={
 park:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Clara keeps leaving the path to look at things. You've met four beetles.",
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. “It's a question of the salt lowering the freezing point,” Clara says, and eats hers with tremendous attention.",
 dawn:"The lakefront at dawn, empty and gray and enormous. Clara has forgotten you're there, and then she remembers, and looks glad about it.",
 dance:"Turner Hall on a Wednesday night: a loud band, a louder crowd. Clara stands with her back against the wall like a woman waiting for a train. “Is it always this circular?” she asks.",
 races:"Washington Park on race day: silks, dust, ten thousand people shouting. Clara has worked out the odds on the back of her program. “They've arranged it so that everyone loses,” she says. “Does no one mind?”",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Clara explains, quietly, how the mind reader does it. She's right. The man in front asks her to stop.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. Clara spends the overture studying the chandelier. “Gas and electric both,” she whispers. “They don't trust it yet.”"
};

/* She isn't ready to say yes (notSure). */
NOT_YET.clara={
 h:["“You're agreeable to look at,” says Clara, in the voice she'd use for a rock. “I'd be a poor scientist if I stopped there.”","“I find you handsome,” Clara says. “It's a nuisance. It keeps getting in the way of finding out what you think.”"],
 c:["“You talk to me sensibly,” says Clara. “I'm not certain yet that you'd go on doing it once you'd got what you came for.”","“I like the way you ask things,” she says. “I'm still waiting to see whether you mind the answers.”"],
 f:["“You're very funny,” says Clara. “I can't always tell when you've stopped. I'd like to be sure you take some things seriously.”","“I laugh a good deal around you,” Clara says, frowning. “It isn't evidence. I wish it were.”"],
 none:["“I haven't enough to go on,” says Clara. “A name and an opinion about the weather. You must see that.”"]
};
const CLARA_LIBRARY=[
 {txt:"The reading room's nearly empty. Clara slides a book across the table and puts her finger on a paragraph. “Read that,” she whispers, “and tell me what's wrong with it.”",opts:[
   {line:'lib_find_the_fault',t:'Read it, and find the fault.',chk:['acu',12],r:"You put your finger on it. “YES,” says Clara, out loud. Somebody says shh."},
   {line:'lib_what_did_you_see',tags:['asks'],note:['margins','Argues with books in the margins. She only does it to her own.'],t:'“What did you see in it?”',r:"She shows you. He's counted the same thing twice. “I'd have written it in the margin,” says Clara, “if it were mine. All of mine are covered.”"},
   {line:'lib_he_must_know',t:'“I expect the author knows best.”',r:"“I expect he thinks so,” says Clara, and takes the book back."},
   {line:'lib_whisper_joke',t:'Whisper: “It’s upside down.”',chk:['hum',11],r:"She looks. She actually looks. She has to put her forehead down on the table until she's stopped laughing."}]},
 {txt:"Clara's got a stack of forty copybooks at her elbow and red ink on her chin. She doesn't know about the chin.",opts:[
   {line:'lib_help_mark',t:'Take half the stack.',r:"She watches you do the first three before she'll look at her own. “You're too kind to them,” says Clara. She lets you go on."},
   {line:'lib_worst_one',tags:['asks'],note:['pupils','Keeps the worst speller in the school after class. She says he’s the cleverest one she has.'],t:'“Which one’s the worst?”',r:"She has it on top. There isn't a word in it spelled right. “He's the cleverest child I've ever taught,” says Clara. “I keep him after school. He thinks that it's a punishment.”"},
   {line:'lib_ink_on_chin',t:'Tell her about the ink.',r:"“Thank you,” says Clara. She rubs at it, and now it's on her cheek as well."},
   {line:'lib_give_it_up_soon',t:'“You’ll be glad to give this up one day.”',r:"The pen stops. “Shall I,” says Clara."}]},
 {txt:"“There's a geology they won't let me take out,” Clara whispers. “It's reference. I've been copying it. I'm up to the letter M.”",opts:[
   {line:'lib_read_it_out',t:'Read it out to her while she writes.',r:"You do four pages, very low, with your heads close together over the lamp. It's all about gravel."},
   {line:'lib_why_copy',tags:['asks'],note:['copying','Copying out a geology by hand, because the library won’t lend it. She means to write her own.'],t:'“What will you do when you get to Z?”',r:"“Write a better one,” says Clara. Then she looks as if she wished she hadn't said it, and then as if she didn't."},
   {line:'lib_under_my_coat',t:'“I could get it out under my coat.”',chk:['ner',12],r:"She's tempted. You can see it. “It's nine pounds,” she says at last. “They'd notice.”"},
   {line:'lib_sounds_dull',t:'“Isn’t there anything livelier?”',r:"“Than the age of the earth?” says Clara."}]}
];
AWAY.clara={where:()=>'Hunts fossils on the Lincoln Park lakeshore, Saturday afternoons.',
 learn:["teacher", "Teaches at a school on Wells Street. Came west alone from New England."],
 who:"“Clara Whitfield,” she says. “I teach at the Wells Street school. I came out from Massachusetts, on my own.” She waits, in case you'd like to say something about that.",
 end:"Clara shuts her notebook. “Well?” she says.",
 yes:"“Sunday afternoon,” says Clara. “Mrs. Abernathy will be watching. She always is.”",
 bye:"“Good day,” says Clara. By the time you look back she's writing again.",
 opts:[
  {line:'away_taking_notes',t:'“Are you taking notes?”',r:"“Observations,” says Clara. “Crowds are very regular, if you watch them long enough. They'd be appalled to know.”"},
  {line:'away_no_school',t:'“No school today.”',r:"“No,” she says. “Forty children, loose in the city. I think of it as an experiment.”"},
  {line:'away_all_alone',t:'“You oughtn’t to be out here on your own.”',r:"“I've managed the walk from Wells Street,” says Clara."}],
 spots:{
  "Decoration Day":{see:'Stop by the bandstand',first:"A band's playing for the old soldiers, and the park smells of cut lilac. A young woman in spectacles sits very straight on a bench at the back, writing something in a small notebook.",
   again:"The band's playing for the old soldiers. Clara's on a bench at the back with her notebook. She moves her bag so that you can sit."},
  "Independence Day":{see:'Find a spot for the fireworks',first:"It's nearly dark, and the whole park is looking up. A young woman in spectacles is looking at her watch instead. “Eleven seconds between them,” she remarks, possibly to you.",
   again:"It's nearly dark. Clara's timing the fireworks with her watch. “Eleven seconds,” she says, by way of good evening."},
  library:{see:'Sit at the long table',first:"There's one lamp still lit at the long table in the reading room, and a young woman in spectacles behind a wall of books. She's reading two of them at once.",topics:CLARA_LIBRARY,note:'Reads at the Public Library on Tuesday evenings.'}}
};
