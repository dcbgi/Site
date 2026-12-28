/* ---------- Vivienne ---------- */
const V_TOPICS=[
 {out:1,no:["park","ice","dawn","lecture","dance","dig","races","show"],txt:"The soprano cracks a high note. Vivienne's mouth twitches. “I play piano,” she says. “One hears these things.”",opts:[
   {line:'painful',t:'“Painful.”',r:"“Mm.”"},
   {line:'shes_been_flat_since_the',t:'“She’s been flat since the second act.”',chk:['acu',12],r:"Vivienne turns her head a fraction. “...Yes. She has.”"},
   {line:'i_thought_it_was_lovely',t:'“I thought it was lovely.”',r:"“Did you.”"},
   {line:'do_you_sing',tags:['asks'],note:['music','Plays piano. Hears every wrong note, her own first.'],t:'“Do you sing?”',r:"“No. And I play badly, I'm told. By my mother.”"}]},
 {txt:"In the box behind her, Mrs. Ashford is holding court, loudly, on a rival family's ruin.",opts:[
   {line:'your_mother_is_formidable',t:'“Your mother is... formidable.”',r:"“That's the kind word for it.”"},
   {line:'laugh_along_with_mrs_ashfords',t:'Laugh along with Mrs. Ashford’s story.',r:"Vivienne's face goes perfectly blank."},
   {line:'quietly_change_the_subject_for',t:'Quietly change the subject for her.',chk:['acu',12],r:"She lets out a breath she seems to have been holding all evening."},
   {line:'ruin_can_happen_to_anyone',t:'“Ruin can happen to anyone.”',r:"Something flickers in her eyes. Gone too fast to read."},
   {line:'always_like_this',tags:['asks'],note:['ashfordmother','Her mother is cutting, loud, and obsessed with money. That’s her being charming.'],t:'“Is she always like this?”',r:"“She's being charming,” says Vivienne. “You'll know when she isn't.”"}]},
 {out:"She's carrying a slim book of poetry, closed, held like a secret.",when:w=>!hasNote(w,'rossetti'),txt:"She has a slim book of poetry in her lap, closed, held like a secret.",opts:[
   {line:'what_are_you_reading',t:'“What are you reading?”',r:"“Nothing.”"},
   {line:'name_the_poet_from_the',tags:['asks'],note:['rossetti','Loves Christina Rossetti. Nobody else knows.'],t:'Name the poet from the cover’s tooling.',chk:['acu',13],r:"Her hand closes over the book. “Rossetti. How did you—” She stops. For the first time, she looks at you like a person."},
   {line:'poetrys_for_schoolgirls',t:'“Poetry’s for schoolgirls.”',r:"“Then I'm a schoolgirl.” Ice."},
   {line:'say_nothing_let_her_read',t:'Say nothing. Let her read.',r:"After a while she opens it, and tilts it so you can see the page too."}]},
 {txt:"Her father is talking railroads in the corridor. The stock he names is one you know: Lake Shore, falling all season.",opts:[
   {line:'tell_vivienne_quietly_what_you',t:'Tell Vivienne quietly what you know.',chk:['ner',13],r:"She doesn't look surprised. She looks relieved that someone finally said it out loud."},
   {line:'say_nothing',t:'Say nothing.',r:"You keep it to yourself. For now."},
   {line:'use_it_to_impress_her',t:'Use it to impress her mother.',r:"Mrs. Ashford goes white. Vivienne will not look at you again tonight."},
   {line:'ask_if_everything_is_all',tags:['asks'],note:['failing','The Ashford money is in railroad stock that’s been falling all season. Her family is in trouble.'],t:'Ask if everything is all right at home.',r:"“Of course,” she says. Too quickly."}]}
];
function vivGate(){return S.clothes>=2||S.flags.vivIntro}
function vivMeet(){
  const w=S.women.vivienne;w.met=true;addNote(w,'where','Sits in the Ashford box at the opera on Wednesday and Saturday evenings.');
  runScene('vivienne',[
   {learn:["ashford","Vivienne Ashford of Prairie Avenue. Very rich, very still, very sharp."],txt:S.flags.vivIntro?"At the intermission, you mention Eleanor Price's name at the Ashford box. A dark-haired young woman turns and looks at you the way a jeweler looks at paste.":"At the intermission, in your best suit, you manage to be in the corridor outside the Ashford box. A dark-haired young woman looks at you the way a jeweler looks at paste.",opts:[
     {line:'a_pleasure_miss_ashford',t:'“A pleasure, Miss Ashford.”',r:"“Is it.”"},
     {line:'you_are_the_loveliest_thing',t:'“You are the loveliest thing in this building.”',chk:['cha',13],r:"“Is that the line you use in the cheap seats?” Flattery is not the way."},
     {line:'you_dont_seem_to_be',t:'“You don’t seem to be enjoying the opera.”',chk:['acu',12],r:"A long pause. “...No one has ever noticed that.”"},
     {line:'ask_what_she_really_thinks',t:'Ask what she really thinks of the performance.',r:"“The soprano is flat. No one else will say so.”"}]},
   {learn:["tests","Tests every man for fortune hunting."],txt:"“And what is it you do?” The question is a test. She has asked it a hundred times.",opts:[
     {line:'tell_her_honestly_however_humble',t:'Tell her honestly, however humble it is.',r:"“...How refreshing. Everyone else here lies.”"},
     {line:'make_your_prospects_sound_grand',t:'Make your prospects sound grand.',r:"She has heard better lies from better men."},
     {line:'does_it_matter',t:'“Does it matter?”',r:"“To my mother, enormously. To me...” She doesn't finish."},
     {line:'turn_it_around_what_do',t:'Turn it around: “What do YOU do?”',chk:['ner',12],r:"No one has ever asked her that. She doesn't have an answer, and it shakes her."}]},
   {txt:"The bell rings for the next act.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Leave your card. My mother will decide whether you exist.”":"“I don't think so. Not yet.”"},
     {line:'bow_and_return_to_your',t:'Bow and return to your seat.',r:"You feel her eyes on your back all the way down the corridor."}]}
  ],()=>afterCasual('vivienne'));
}
function vivRepeat(){
  const pool=V_TOPICS.filter((t,i)=>i!==3||(liking('vivienne')>=TUNING.unlock.level8&&S.jobs.trade>0));
  runScene('vivienne',[pickTopic('vivienne',pool),giftStage('vivienne'),{txt:"The bell rings for the next act.",opts:[
    {t:askLine('vivienne','“May I call on you?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Leave your card.”":notSure('vivienne')},
    {line:'bow_and_go',t:'Bow and go.',r:"She inclines her head, exactly one inch."}]}],()=>afterCasual('vivienne'));
}
function vivDate(d){
  const w=S.women.vivienne;
  if(d.kind==='call')return [
   {learn:["mansion","The Ashford mansion is short of servants. Something is wrong there."],txt:"The Ashford mansion: a butler, a marble hall, and a silence you can hear. You notice half the rooms are shut up. Mrs. Ashford receives you without standing.",opts:[
     {t:'Perfect manners, every fork in place.',chk:['cha',13],fam:'perfect_manners_every_fork_in',r:"Mrs. Ashford can find nothing to fault. She looks annoyed by it."},
     {t:`Let her know you have ${fmt(worth())} to your name.`,shows:{has_saved:100},enough:{fam:'savings_enough',r:"Her eyes sharpen with interest."},short:{fam:'savings_short',r:"She doesn't bother to answer."}},
     {t:'“What a lovely home.”',fam:'what_a_lovely_home',r:"“Thank you.” She has heard it a thousand times."},
     {line:'speak_honestly_about_your_work',t:'Speak honestly about your work.',fam:'speak_honestly_about_your_work',r:"Mrs. Ashford's lip curls. Vivienne, very slightly, smiles."}]},
   {learn:["piano","Plays piano when ordered to. Wants the truth about her playing, not praise."],txt:"At her mother's command, Vivienne plays the piano. Mid-phrase, she stops and turns. “Well? The truth.”",opts:[
     {line:'beautiful_perfect',t:'“Beautiful. Perfect.”',r:"“That's what they all say.”"},
     {line:'the_left_hand_rushes_in',t:'“The left hand rushes in the middle. The rest was lovely.”',r:"A silence. Then, quietly: “Thank you. No one ever tells me.”"},
     {line:'name_the_piece_and_talk',t:'Name the piece and talk about it properly.',chk:['acu',12],r:"She forgets her mother is in the room."},
     {line:'i_dont_know_much_about',t:'“I don’t know much about music.”',r:"“Honest. Rare.”"}]},
   giftStage('vivienne'),partStage('vivienne')];
  return [
   {learn:["dawn","At dawn, alone by the lake, she becomes someone else: laughing, gloves off, hair coming loose."],txt:"The lakefront at dawn, empty. Vivienne has taken off her gloves. Her hair is coming loose and she hasn't fixed it.",opts:[
     {line:'say_nothing_just_walk_with',t:'Say nothing. Just walk with her.',r:"After a long while she takes your hand. Neither of you mentions it."},
     {line:'i_hardly_recognize_you',t:'“I hardly recognize you.”',r:"“Good. Don't tell anyone.”"},
     {line:'skip_a_stone_across_the',t:'Skip a stone across the water.',chk:['mig',10],r:"Seven skips. She laughs, really laughs, and tries it herself."},
     {line:'talk_about_her_familys_money',t:'Talk about her family’s money.',r:"The old mask slides back into place."}]},
   ()=>hasNote(w,'failing')&&!S.flags.vivTold?{txt:"She stops walking. “It's our railroad stock. It's failing, and everyone will know soon. Mother wants me married to money before they do.”",opts:[
     {line:'im_not_here_for_money',t:'“I’m not here for money. I never was.”',chk:['cha',12],tags:['lasting'],fx:()=>{S.flags.vivTold=1},r:"She searches your face for the lie. She doesn't find one."},
     {line:'then_let_me_help',t:'“Then let me help.”',tags:['lasting'],fx:()=>{S.flags.vivTold=1},r:"“How?” But she doesn't let go of your hand."},
     {line:'that_changes_things',t:'“That changes things.”',tags:['lasting'],fx:()=>{S.flags.vivTold=1},r:"“Yes,” she says. “I thought it might.”"}]}:pickTopic('vivienne',V_TOPICS,'dawn'),
   giftStage('vivienne'),()=>heartScene('vivienne'),partStage('vivienne')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.vivienne={
 looking:{learn:['lookingfor',"Wants to be known, not collected. Someone who’d want her with nothing."],txt:"“Do you know what they ask about me?” Vivienne says. “They ask my mother what I come with.” She's looking at the water, or the wall, or wherever it is she goes. “I've wondered who'd come if the answer were ‘nothing.’ I've never got as far as a face.”",opts:[
  {line:'look_i_would',t:"“I would.”",r:"She turns and looks at you for what must be a full minute. She's looking for it. The catch. “You're either honest or extremely good,” she says at last."},
  {line:'look_what_would_you_want_him',t:"“What would you want him to come with?”",r:"“Time,” she says at once. It surprises her. “I'd want him to have time.”"},
  {line:'look_you_could_never_have_nothing',t:"“You could never have nothing. You’d still be you.”",r:"“That's a pretty thing to say,” says Vivienne. You've lost her a little."}]},
 h:{note:"Finds me good to look at, and distrusts it.",txt:"“I look at beautiful things all day,” Vivienne says. “It's what the house is for. I don't generally want to go on looking.” She does, for a moment. “It's inconvenient.”"},
 c:{note:"Likes that I tell her the truth.",txt:"“I've begun saving things up,” Vivienne says. “During the week. I think, I'll ask what he makes of that. I don't believe I ever thought anyone's opinion was worth waiting for.”"},
 f:{note:"Likes that I can make her laugh when she’s being a statue.",txt:"“I laughed at breakfast,” Vivienne says. “Aloud. Father put down his newspaper. I said I had choked.”"},
 answers:{more:"“No,” says Vivienne. “I've been quite reckless enough.”",back:"You don't say one word about her face. She notices somewhere around the third thing. After that she stops walking altogether.",head:"“You'll be sent for,” says Vivienne. “They'll have you stuffed, for the hall.”",shrug:"“Thank you,” she says, for not making more of it."}
};
SENT_AWAY.vivienne={txt:"A maid leaves you on the step. It's Vivienne who comes, in evening gloves, and she looks at your collar, and then behind her at the lit hall. “They're all in there,” she says, very low. “They'd be so pleased, if you looked like this. They'd dine out on it for a month. I won't give it to them.”",
 sorry:"“I believe you,” she says. She touches your sleeve, just where it's worst, with one white finger. It leaves a mark on the glove. She doesn't rub it off.",work:"“Of course you did,” says Vivienne. “You're the only man I know who could have.” The door closes, all the same.",go:"When you look back, there's a curtain drawn aside on the second floor. It falls."};
VIEWS.vivienne={
 park:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Three people have bowed to Vivienne already. She's given each of them the same smile, like a coin.",
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. Everyone is looking at Vivienne. Her ice has melted. She hasn't been able to find a way to eat it.",
 lecture:"A packed public lecture on electricity, gaslight hissing overhead. In the dark, with no one looking, Vivienne leans forward. When the lamps come up she's sitting perfectly straight again.",
 dance:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. A brewer has asked Vivienne to dance. Then another. She's holding your arm as if the floor were tilting.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Vivienne turns over one stone with the toe of a very expensive boot. After a while she crouches, and uses her fingers.",
 races:"Washington Park on race day: silks, dust, ten thousand people shouting. Every man her mother knows is in the clubhouse, and every one of them has seen you.",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. The dog walks on its hind legs in a little dress, and everyone roars. Vivienne looks away. “They've put it in a dress,” she says.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. Vivienne looks down at her family's box, and the empty chair in it. “So that's what I look like,” she says."
};

/* She isn't ready to say yes (notSure). */
NOT_YET.vivienne={
 h:["“You are very decorative,” says Vivienne. “I'm surrounded by decorative things. I'm not certain what else you are.”","“I've no objection to your face,” she says. “It's that I can't tell what it wants.”"],
 c:["“You speak well,” says Vivienne. “Everyone who comes to our house speaks well. I listen for the place where it stops being true. I haven't found yours. I'm still listening.”","“I find I like what you say,” she says slowly. “I don't yet know why you say it to me.”"],
 f:["“You amuse me,” says Vivienne. From her that's a great deal. “I'd like to know if you can also be quiet.”","“I nearly laughed just then,” she says. “I don't know you well enough to do it in public.”"],
 none:["“I don't know what you are,” says Vivienne. It isn't unkind. She might be reading it off a label."]
};
