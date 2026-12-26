/* ---------- Clara ---------- */
const C_TOPICS=[
 {learn:["notebook","Writes everything down in a little notebook. Her handwriting is tiny."],txt:"She's on her knees by the water again, arguing with herself over a shell fragment, notebook open on a rock.",opts:[
   {t:'“What do you think it is?”',tags:['ask'],e:1,r:"Ten minutes later you know more about Devonian seas than you ever expected to."},
   {t:'Hold her notebook out of the spray.',tags:['charming'],e:1,r:"“Thank you.” She doesn't look up, but she means it."},
   {t:'Identify it before she does.',tags:['charming'],chk:['acu',12],e:1.5,r:"She stares at you. “That's... correct. Annoyingly.”"},
   {t:'“Isn’t this all a bit dull?”',tags:['ask'],e:-1,r:"She turns back to her rock. The conversation is over."}]},
 {out:"“There was a professor in the paper this morning,” Clara says, frowning. “He says women's brains are too small for mathematics.”",learn:["debate","Loves a good argument. Cannot stand being told what women can do."],txt:"She's reading a newspaper, frowning. “Listen to this. A professor says women's brains are too small for mathematics.”",opts:[
   {t:'“He’s an idiot.”',tags:['charming'],e:1,r:"“A tenured idiot. The worst kind.”"},
   {t:'“So prove him wrong.”',tags:['charming'],e:1,r:"“I intend to.” Her chin goes up."},
   {t:'Argue the professor’s side, just to see what she does.',tags:['funny'],chk:['acu',12],e:1.5,note:['devil','Loves it when I argue the other side just for sport. She wins, but she loves it.'],r:"She demolishes you in four sentences, and she's grinning the whole time."},
   {t:'“Well — he is a professor.”',tags:['charming'],e:-1,r:"“And you are a fool.”"}]},
 {out:1,when:w=>!hasNote(w,'secret'),learn:["hale","Talked very knowledgeably about a newspaper article by someone called C. W. Hale."],txt:"She mentions an article in the morning paper on the new electric lights, by a C. W. Hale. She knows it nearly word for word.",opts:[
   {t:'“You wrote that, didn’t you.”',tags:['charming'],chk:['acu',13],e:1.5,note:['secret','She writes newspaper articles under the pen name C. W. Hale. I must keep it secret.'],r:"She goes white, then pink. “If you tell a soul, I will drown you in the lake.” She is almost smiling."},
   {t:'“Sounds like a clever man.”',tags:['charming'],e:1,r:"Her mouth twitches strangely. “Yes. Very clever.”"},
   {t:'“I skip the science pages.”',tags:['charming'],e:-1,r:"“Of course you do.”"},
   {t:'“You should write for the papers yourself.”',tags:['charming'],e:1,r:"She looks at you sharply. “...Perhaps I should.”"}]},
 {learn:["practical","Practical to the bone. Would rather wade in after her own hat than be rescued."],txt:"A gust takes her hat clean off and drops it in the shallows.",opts:[
   {t:'Wade in after it.',tags:['funny'],chk:['mig',10],e:1,r:"You come back soaked to the knee. She laughs, then thanks you properly."},
   {t:'Laugh.',tags:['charming'],e:-1,r:"“Thank you. Very helpful.” She's already wading in."},
   {t:'Hold her notebook while she fetches it.',tags:['charming'],e:1,r:"She hands it to you without hesitation. That seems to mean something."},
   {t:'“Let me get that for you, miss.”',e:0,r:"She's already in the water. “I am perfectly capable.”"}]},
 {out:1,learn:["dismiss","Married women can't teach. Even courting puts her position at risk."],txt:"She's quiet today. “Mrs. Abernathy says a teacher who keeps company with a man is courting dismissal.”",opts:[
   {t:'“Then I’ll be discreet.”',tags:['charming'],e:1,r:"“Discreet.” She considers you. “Yes. All right.”"},
   {t:'“Would losing it be so bad?”',tags:['ask'],e:-1,r:"“It's everything I have.” Ice."},
   {t:'“What would you do, if you couldn’t teach?”',tags:['ask'],e:1,r:"A long pause. “Write,” she says at last, as if confessing."},
   {t:'Promise she’d never have to give up her work for you.',tags:['charming'],chk:['cha',12],e:1.5,r:"She looks away for a long time. “People promise that.” But she doesn't say she disbelieves you."}]}
];
function claraMeet(){
  const w=S.women.clara;w.met=true;addNote(w,'where','Hunts fossils on the Lincoln Park lakeshore, Saturday afternoons.');
  runScene('clara',[
   {learn:["fossils","Hunts fossils on the lakeshore. Doesn't care what it does to her dress."],txt:"Down by the water, a woman in a sensible gray dress is on her knees in the gravel, skirts muddied, peering at a rock through a magnifying glass.",opts:[
     {t:'“Lost something?”',e:0,r:"“Found something. Three hundred million years old.” She doesn't look up."},
     {t:'“Is that a fossil?”',tags:['ask'],e:1,r:"She looks up, surprised. “A crinoid. A sea lily. Most people just walk past.”"},
     {t:'“A crinoid, isn’t it? From when all this was sea.”',tags:['charming'],chk:['acu',12],e:1.5,note:['crinoid','Thrilled that I knew what a crinoid was.'],r:"She sits back on her heels and stares at you. “Who ARE you?”"},
     {t:'“You’ll ruin that dress down there.”',tags:['charming'],e:-1,r:"“It's a dress. It's for wearing.” Frosty."}]},
   {learn:["teacher","Teaches at a school on Wells Street. Came west alone from New England."],txt:"She stands and brushes off her knees. “Clara Whitfield. I teach at the Wells Street school. Came out from Massachusetts on my own.” She looks at you frankly. “And you are?”",opts:[
     {t:'Introduce yourself plainly.',tags:['charming'],e:1,r:"“Well. How do you do.” A firm handshake."},
     {t:'“A man who knows nothing about rocks, but would like to.”',tags:['charming'],e:1,r:"“That's the correct order of things. Ignorance, then curiosity.”"},
     {t:'Make your work sound grander than it is.',tags:['charming'],e:-1,r:"Her eyebrow climbs. She doesn't believe a word, and lets you see it."},
     {t:'“Someone who’ll be back next Saturday to see what you dig up.”',tags:['funny'],chk:['hum',12],e:1,r:"“Bring a trowel, then.”"}]},
   {txt:"She tucks the magnifying glass away. “I should get back before Mrs. Abernathy sends out a search party.”",opts:[
     {t:'“Might I call on you?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"She considers. “Sunday afternoon. Mrs. Abernathy will be watching. She always is.”":"“I don't know you yet. Come and dig sometime.”"},
     {t:'Wish her good hunting and go.',e:0,r:"“Good afternoon.” She's already back on her knees."}]}
  ],()=>afterCasual('clara'));
}
function claraRepeat(){runScene('clara',[pickTopic('clara',C_TOPICS),{txt:"She closes her notebook. “Well?”",opts:[
  {t:askLine('clara','“May I call on you?”'),e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Sunday afternoon. Mrs. Abernathy will be watching.”":"“Not yet. I'm still deciding about you.”"},
  {t:'“Same time next Saturday?”',e:0,r:"“The rocks aren't going anywhere.”"}]}],()=>afterCasual('clara'))}
function claraDate(d){
  const w=S.women.clara;
  if(d.kind==='call')return [
   {learn:["abernathy","Her landlady Mrs. Abernathy watches every caller. The parlor door stays open."],txt:"Mrs. Abernathy opens the door and looks you up and down like a suspicious hen. “Miss Whitfield receives callers in the front parlor. The door stays open.”",opts:[
     {t:'“Of course, ma’am.”',f:1,r:"She sniffs, which seems to be approval."},
     {t:'Compliment her parlor, sincerely and specifically.',tags:['charming'],chk:['cha',11],e:1,f:1,r:"Mrs. Abernathy thaws by several degrees. Behind her, Clara is trying not to laugh."},
     {t:'“Is that really necessary?”',tags:['ask'],e:-1,f:-1,r:"“In my house, it is.”"},
     {t:'Tip your hat and say nothing.',e:0,r:"She lets you in. Barely."}]},
   {learn:["chess","Plays chess. Ruthlessly."],txt:"Clara has a chessboard set up by the window. “Do you play?”",opts:[
     {t:'Play to win.',tags:['charming'],chk:['acu',12],e:1.5,r:"It takes her forty minutes to beat you. She looks delighted that it took that long."},
     {t:'“Teach me.”',tags:['charming'],e:1,r:"She's a patient teacher and a merciless opponent."},
     {t:'Play badly on purpose so she wins.',tags:['charming'],e:-1,r:"She sees it on the third move. “Don't you dare.”"},
     {t:'“Chess is for old men.”',tags:['charming'],e:-1,r:"“Then I'm an old man.” She plays alone."}]},
   {learn:["work","Believes a married woman should be allowed to keep working."],txt:"Between moves, without looking up: “Do you think a married woman should keep working?”",opts:[
     {t:'“If she wants to, yes.”',tags:['charming'],e:1.5,r:"She looks up. Something in her face goes very still."},
     {t:'“A wife’s place is at home.”',tags:['charming'],e:-1,r:"“Then I'll never be anyone's wife.” She means it."},
     {t:'“That depends on her husband.”',tags:['charming'],e:-1,r:"“Does it.”"},
     {t:'“What do you think?”',tags:['ask'],e:1,r:"She tells you, at length, and with footnotes."}]},
   giftStage('clara'),partStage('clara')];
  const lec=d.venue==='lecture';
  return [
   lec?{learn:["lectures","Never misses a public lecture. Takes notes faster than anyone."],txt:"The lecture hall is packed for a talk on electricity. Clara takes notes as if her life depends on it.",opts:[
     {t:'Ask the speaker a sharp question at the end.',tags:['charming'],chk:['acu',12],e:1.5,r:"The speaker fumbles. Clara squeezes your arm in triumph."},
     {t:'Take notes for her when her pencil breaks.',tags:['charming'],e:1,r:"She reads your notes later and corrects two of them. Fondly."},
     {t:'Whisper jokes about the speaker’s mustache.',tags:['charming'],e:-1,r:"“Hush.” But her shoulders shake."},
     {t:'Doze off.',tags:['charming'],e:-1,r:"You wake to her cold stare."}]}
   :{learn:["dig","Digs with a proper trowel and a field notebook, like a real geologist."],txt:"Back on the lakeshore. She hands you a trowel. “Make yourself useful.”",opts:[
     {t:'Dig carefully where she points.',tags:['charming'],e:1,r:"You find nothing. She finds three things. You're having a wonderful time."},
     {t:'Spot something she missed.',tags:['charming'],chk:['acu',12],e:1.5,r:"“A trilobite! You absolute— give it here.” She's beaming."},
     {t:'Complain about the cold.',tags:['charming'],e:-1,r:"“Then go home.”"},
     {t:'Ask her how she learned all this.',tags:['charming'],e:1,r:"Library books, alone, by lamplight, in a boarding house in Worcester. She tells it without self-pity."}]},
   ()=>!hasNote(w,'secret')?C_TOPICS[2]:{txt:"“Do you know what C. W. Hale earns for an article?” she says. “Half what a man would. And no one knows she exists.”",opts:[
     {t:'“One day, sign them with your own name.”',tags:['charming'],e:1.5,r:"“One day.” She says it like trying a word in a foreign language."},
     {t:'“Isn’t the pen name enough?”',tags:['ask'],e:-1,r:"“Would it be enough for you?”"},
     {t:'“I know she exists.”',tags:['charming'],chk:['cha',12],e:1.5,r:"She doesn't answer. She just takes your arm, and keeps it."},
     {t:'Change the subject.',tags:['charming'],e:-1,r:"She lets you. She notices."}]},
   giftStage('clara'),partStage('clara')];
}
