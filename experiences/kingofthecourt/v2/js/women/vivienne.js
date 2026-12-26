/* ---------- Vivienne ---------- */
const V_TOPICS=[
 {out:1,no:["park","ice","dawn","lecture","dance","dig","races","show"],learn:["music","Plays piano. Hears every wrong note."],txt:"The soprano cracks a high note. Vivienne's mouth twitches. “I play piano,” she says. “One hears these things.”",opts:[
   {t:'“Painful.”',tags:['charming'],e:1,r:"“Mm.”"},
   {t:'“She’s been flat since the second act.”',tags:['charming'],chk:['acu',12],e:1.5,r:"Vivienne turns her head a fraction. “...Yes. She has.”"},
   {t:'“I thought it was lovely.”',tags:['charming'],e:-1,r:"“Did you.”"},
   {t:'“Do you sing?”',tags:['ask'],e:1,r:"“No. And I play badly, I'm told. By my mother.”"}]},
 {learn:["ashfordmother","Her mother is cutting, loud, and obsessed with money."],txt:"In the box behind her, Mrs. Ashford is holding court, loudly, on a rival family's ruin.",opts:[
   {t:'“Your mother is... formidable.”',tags:['charming'],e:1,r:"“That's the kind word for it.”"},
   {t:'Laugh along with Mrs. Ashford’s story.',tags:['charming'],e:-1,r:"Vivienne's face goes perfectly blank."},
   {t:'Quietly change the subject for her.',tags:['charming'],chk:['acu',12],e:1.5,r:"She lets out a breath she seems to have been holding all evening."},
   {t:'“Ruin can happen to anyone.”',tags:['charming'],e:1,r:"Something flickers in her eyes. Gone too fast to read."}]},
 {out:"She's carrying a slim book of poetry, closed, held like a secret.",when:w=>!hasNote(w,'rossetti'),learn:["poetry","Carries a slim book of poetry with her, held like a secret."],txt:"She has a slim book of poetry in her lap, closed, held like a secret.",opts:[
   {t:'“What are you reading?”',tags:['ask'],e:1,r:"“Nothing.”"},
   {t:'Name the poet from the cover’s tooling.',tags:['charming'],chk:['acu',13],e:1.5,note:['rossetti','Loves Christina Rossetti. Nobody else knows.'],r:"Her hand closes over the book. “Rossetti. How did you—” She stops. For the first time, she looks at you like a person."},
   {t:'“Poetry’s for schoolgirls.”',tags:['charming'],e:-1,r:"“Then I'm a schoolgirl.” Ice."},
   {t:'Say nothing. Let her read.',tags:['charming'],e:1,r:"After a while she opens it, and tilts it so you can see the page too."}]},
 {learn:["failing","The Ashford money is in railroad stock that's been falling all season. Her family is in trouble."],txt:"Her father is talking railroads in the corridor. The stock he names is one you know: Lake Shore, falling all season.",opts:[
   {t:'Tell Vivienne quietly what you know.',tags:['charming'],chk:['ner',13],e:1.5,r:"She doesn't look surprised. She looks relieved that someone finally said it out loud."},
   {t:'Say nothing.',e:0,r:"You keep it to yourself. For now."},
   {t:'Use it to impress her mother.',tags:['charming'],e:-1,r:"Mrs. Ashford goes white. Vivienne will not look at you again tonight."},
   {t:'Ask if everything is all right at home.',tags:['charming'],e:1,r:"“Of course,” she says. Too quickly."}]}
];
function vivGate(){return S.clothes>=2||S.flags.vivIntro}
function vivMeet(){
  const w=S.women.vivienne;w.met=true;addNote(w,'where','Sits in the Ashford box at the opera on Wednesday and Saturday evenings.');
  runScene('vivienne',[
   {learn:["ashford","Vivienne Ashford of Prairie Avenue. Very rich, very still, very sharp."],txt:S.flags.vivIntro?"At the intermission, you mention Eleanor Price's name at the Ashford box. A dark-haired young woman turns and looks at you the way a jeweler looks at paste.":"At the intermission, in your best suit, you manage to be in the corridor outside the Ashford box. A dark-haired young woman looks at you the way a jeweler looks at paste.",opts:[
     {t:'“A pleasure, Miss Ashford.”',e:0,r:"“Is it.”"},
     {t:'“You are the loveliest thing in this building.”',tags:['charming'],chk:['cha',13],e:-1,r:"“Is that the line you use in the cheap seats?” Flattery is not the way."},
     {t:'“You don’t seem to be enjoying the opera.”',tags:['charming'],chk:['acu',12],e:1.5,r:"A long pause. “...No one has ever noticed that.”"},
     {t:'Ask what she really thinks of the performance.',tags:['charming'],e:1,r:"“The soprano is flat. No one else will say so.”"}]},
   {learn:["tests","Tests every man for fortune hunting."],txt:"“And what is it you do?” The question is a test. She has asked it a hundred times.",opts:[
     {t:'Tell her honestly, however humble it is.',tags:['charming'],e:1,r:"“...How refreshing. Everyone else here lies.”"},
     {t:'Make your prospects sound grand.',tags:['charming'],e:-1,r:"She has heard better lies from better men."},
     {t:'“Does it matter?”',tags:['ask'],e:1,r:"“To my mother, enormously. To me...” She doesn't finish."},
     {t:'Turn it around: “What do YOU do?”',tags:['ask'],chk:['ner',12],e:1.5,r:"No one has ever asked her that. She doesn't have an answer, and it shakes her."}]},
   {txt:"The bell rings for the next act.",opts:[
     {t:'“Might I call on you?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Leave your card. My mother will decide whether you exist.”":"“I don't think so. Not yet.”"},
     {t:'Bow and return to your seat.',e:0,r:"You feel her eyes on your back all the way down the corridor."}]}
  ],()=>afterCasual('vivienne'));
}
function vivRepeat(){
  const pool=V_TOPICS.filter((t,i)=>i!==3||(liking('vivienne')>=TUNING.unlock.level8&&S.jobs.trade>0));
  runScene('vivienne',[pickTopic('vivienne',pool),{txt:"The bell rings for the next act.",opts:[
    {t:askLine('vivienne','“May I call on you?”'),e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Leave your card.”":"“Not yet.”"},
    {t:'Bow and go.',e:0,r:"She inclines her head, exactly one inch."}]}],()=>afterCasual('vivienne'));
}
function vivDate(d){
  const w=S.women.vivienne;
  if(d.kind==='call')return [
   {learn:["mansion","The Ashford mansion is short of servants. Something is wrong there."],txt:"The Ashford mansion: a butler, a marble hall, and a silence you can hear. You notice half the rooms are shut up. Mrs. Ashford receives you without standing.",opts:[
     {t:'Perfect manners, every fork in place.',chk:['cha',13],f:1.5,r:"Mrs. Ashford can find nothing to fault. She looks annoyed by it."},
     {t:`Let her know you have ${fmt(worth())} to your name.`,f:worth()>=100?1.5:-1,r:worth()>=100?"Her eyes sharpen with interest.":"She doesn't bother to answer."},
     {t:'“What a lovely home.”',f:0,r:"“Thank you.” She has heard it a thousand times."},
     {t:'Speak honestly about your work.',tags:['charming'],f:-1,e:1,r:"Mrs. Ashford's lip curls. Vivienne, very slightly, smiles."}]},
   {learn:["piano","Plays piano when ordered to. Wants the truth about her playing, not praise."],txt:"At her mother's command, Vivienne plays the piano. Mid-phrase, she stops and turns. “Well? The truth.”",opts:[
     {t:'“Beautiful. Perfect.”',tags:['charming'],e:-1,r:"“That's what they all say.”"},
     {t:'“The left hand rushes in the middle. The rest was lovely.”',tags:['charming'],e:1.5,r:"A silence. Then, quietly: “Thank you. No one ever tells me.”"},
     {t:'Name the piece and talk about it properly.',tags:['charming'],chk:['acu',12],e:1.5,r:"She forgets her mother is in the room."},
     {t:'“I don’t know much about music.”',tags:['charming'],e:1,r:"“Honest. Rare.”"}]},
   giftStage('vivienne'),partStage('vivienne')];
  return [
   {learn:["dawn","At dawn, alone by the lake, she becomes someone else: laughing, gloves off, hair coming loose."],txt:"The lakefront at dawn, empty. Vivienne has taken off her gloves. Her hair is coming loose and she hasn't fixed it.",opts:[
     {t:'Say nothing. Just walk with her.',tags:['charming'],e:1.5,r:"After a long while she takes your hand. Neither of you mentions it."},
     {t:'“I hardly recognize you.”',tags:['charming'],e:1,r:"“Good. Don't tell anyone.”"},
     {t:'Skip a stone across the water.',tags:['funny'],chk:['mig',10],e:1,r:"Seven skips. She laughs, really laughs, and tries it herself."},
     {t:'Talk about her family’s money.',tags:['charming'],e:-1,r:"The old mask slides back into place."}]},
   ()=>hasNote(w,'failing')&&!S.flags.vivTold?{txt:"She stops walking. “It's our railroad stock. It's failing, and everyone will know soon. Mother wants me married to money before they do.”",opts:[
     {t:'“I’m not here for money. I never was.”',chk:['cha',12],e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.vivTold=1},r:"She searches your face for the lie. She doesn't find one."},
     {t:'“Then let me help.”',e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.vivTold=1},r:"“How?” But she doesn't let go of your hand."},
     {t:'“That changes things.”',e:-1,tags:['charming','lasting'],fx:()=>{S.flags.vivTold=1},r:"“Yes,” she says. “I thought it might.”"}]}:pickTopic('vivienne',V_TOPICS,'dawn'),
   giftStage('vivienne'),partStage('vivienne')];
}
