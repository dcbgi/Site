/* ---------- Isabel ---------- */
const I_TOPICS=[
 {out:1,learn:["blunt","Asks startlingly blunt questions. Means nothing by it."],txt:"“How much do you weigh?” she asks, out of nowhere.",opts:[
   {t:'Answer honestly.',tags:['charming'],e:1,r:"She nods, as if filing it away."},
   {t:'“That’s a rude question.”',tags:['charming'],e:-1,r:"“Is it?” She genuinely wants to know."},
   {t:'“Less than Ezekiel.”',tags:['funny'],chk:['hum',11],e:1.5,r:"A smile. A real one. Rare as a comet."},
   {t:'Ask her the same.',tags:['charming'],e:1,r:"She tells you, exactly, without blinking."}]},
 {out:1,learn:["letters","Says ten words in person, then writes long, funny letters."],txt:"She hands you a folded note and looks the other way. Inside are two pages, sharp and very funny, about everyone she saw at a ball last night.",opts:[
   {t:'Write back, matching her wit.',tags:['funny'],chk:['hum',12],e:1.5,r:"You scribble it on the back. She reads it twice and puts it in her pocket."},
   {t:'Tell her how much you loved it.',tags:['charming'],e:1,r:"She goes faintly pink and studies her gloves."},
   {t:'Hand it back without a word.',tags:['charming'],e:-1,r:"“Oh,” she says, and puts it away."},
   {t:'“Why not just say it?”',e:0,r:"“Saying is hard. Writing is easy.”"}]},
 {out:1,when:w=>likes(w,'level6'),learn:["three","Has refused three proposals. Her father has given her one more season."],txt:"“Three men have proposed,” she says. “I said no to all three. Father gives me one more season.”",opts:[
   {t:'“Why no?”',tags:['ask'],e:1,r:"“They talked too much.”"},
   {t:'“I’m sure the fourth will be lucky.”',tags:['charming'],e:-1,r:"“I'm not.”"},
   {t:'“I’ll try not to talk too much.”',tags:['charming'],chk:['cha',12],e:1.5,r:"She looks at you. “You're doing well so far.”"},
   {t:'Say nothing.',tags:['charming'],e:1,r:"She seems to find this the best answer."}]},
 {out:1,learn:["stables","Hates ballrooms and crowds. Hides in the stables at her own parties."],txt:"“There's a ball tomorrow,” she says, as if announcing a funeral. “I will hide in the stables.”",opts:[
   {t:'“I’ll bring sandwiches.”',tags:['funny'],e:1.5,r:"She actually laughs. It startles both of you."},
   {t:'“Balls are fun.”',tags:['charming'],e:-1,r:"“For whom.”"},
   {t:'“Save me a stall.”',tags:['funny'],chk:['hum',11],e:1,r:"“The one next to Ezekiel. He snores.”"},
   {t:'“Why do you hate them?”',tags:['ask'],e:1,r:"“Everyone talks. No one says anything.”"}]},
 {out:1,when:w=>likes(w,'level10')&&!hasNote(w,'kentucky'),learn:["kentucky","Inherits her grandmother's money at twenty-five, but only if she's still unmarried. She wants a horse farm in Kentucky."],txt:"“Grandmother left me money,” she says suddenly. “At twenty-five. If I'm unmarried. Then: Kentucky. Horses. No balls.” She looks at you. “Twenty-five is in eight months.”",opts:[
   {t:'“Then wait.”',tags:['charming'],e:1.5,r:"Isabel looks at you as if you'd done something astonishing."},
   {t:'“Marry me and you won’t need it.”',tags:['charming'],e:-1,r:"She looks away, and doesn't say another word about it."},
   {t:'“Take me to Kentucky.”',tags:['charming'],chk:['ner',13],e:1.5,r:"A long silence. “Can you muck out a stall?”"},
   {t:'“That’s a long time.”',e:0,r:"“It is.”"}]}
];
function isabelMeet(){
  const w=S.women.isabel;w.met=true;addNote(w,'where','Rides the bridle path in Lincoln Park on Sunday mornings.');
  runScene('isabel',[
   {learn:["ezekiel","Her horse is an enormous gray named Ezekiel. She watches how he reacts to people."],txt:"On the bridle path, a tall woman on an enormous gray horse stops directly in front of you. The horse sniffs your hat. The woman watches the horse, not you.",opts:[
     {t:'Stand still and let the horse decide.',tags:['charming'],e:1.5,r:"The horse blows gently on your face. Something in the woman relaxes."},
     {t:'Pat the horse’s nose.',tags:['charming'],e:1,r:"The horse tolerates it. So does she."},
     {t:'Step back, nervous.',tags:['charming'],e:-1,r:"The horse snorts. So, nearly, does she."},
     {t:'Say something knowing about his conformation.',tags:['charming'],chk:['acu',11],e:1,r:"Her eyes flick to you for the first time."}]},
   {learn:["silence","Says very little. Doesn't mind silence at all."],txt:"“This is Ezekiel,” she says. Then nothing. The silence goes on.",opts:[
     {t:'Fill the silence with chatter.',tags:['charming'],e:-1,r:"She waits politely for you to finish."},
     {t:'Say nothing. Let the silence be.',tags:['charming'],e:1.5,r:"It's oddly comfortable. Ezekiel grazes."},
     {t:'“Does he like me?”',tags:['ask'],chk:['ner',12],e:1,r:"“He's undecided.” A pause. “So am I.”"},
     {t:'Introduce yourself.',tags:['charming'],e:1,r:"“Isabel Crane.” Nothing more."}]},
   {txt:"She gathers the reins.",opts:[
     {t:'“Might I call on you?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Prairie Avenue. The Crane house. Father will be rude. Come anyway.”":"“No.” A pause. “Not yet.”"},
     {t:'Step aside for Ezekiel.',e:0,r:"She nods. It might mean anything."}]}
  ],()=>afterCasual('isabel'));
}
function isabelDate(d){
  const w=S.women.isabel;
  if(d.kind==='call')return [
   {learn:["silas","Her father, the grain baron Silas Crane, is rude to everyone and fond of no one but her."],txt:"Silas Crane, the grain baron, does not look up from his newspaper. “Another one,” he says. “Speak.”",opts:[
     {t:`Tell him your worth: ${fmt(worth())}.`,f:worth()>=100?1.5:-1,r:worth()>=100?"He lowers the paper an inch.":"He raises it again."},
     {t:'Talk wheat futures with him.',chk:['acu',12],f:1.5,r:"He folds the newspaper. That's never happened, Isabel tells you later."},
     {t:'“I’m here for Isabel, sir, not for you.”',tags:['funny'],chk:['ner',12],e:1,f:1,r:"A grunt that might be a laugh."},
     {t:'Stammer.',tags:['charming'],e:-1,r:"“Next,” says Silas Crane."}]},
   {learn:["fourwords","Says almost nothing in her parents' parlor. Her mother kicks her under the table."],txt:"Isabel has said four words since you arrived. Her mother keeps kicking her under the table.",opts:[
     {t:'Ask Isabel about Ezekiel.',tags:['charming'],e:1.5,r:"She talks for two full minutes. Her mother looks stunned."},
     {t:'Carry the whole conversation yourself.',tags:['charming'],e:1,r:"She looks grateful, and slightly worn out by you."},
     {t:'Draw her mother off so Isabel can breathe.',tags:['charming'],chk:['cha',11],e:1.5,r:"Isabel slips out of the room. Later, a note: “Thank you.”"},
     {t:'Ignore Isabel and charm her mother.',tags:['charming'],e:-1,f:1,r:"Her mother is charmed. Isabel stares at the wall."}]},
   giftStage('isabel'),partStage('isabel')];
  return [
   {learn:["ride","Brought a second horse for me. It was very large."],txt:"She has brought a second horse for you. It's very large, and it's looking at you the way Silas Crane does.",opts:[
     {t:'Ride well.',tags:['charming'],chk:['mig',12],e:1.5,r:"You keep up. She doesn't say anything, but she rides beside you instead of ahead."},
     {t:'Walk beside her instead.',tags:['charming'],e:1,r:"She dismounts and walks with you. Ezekiel sighs."},
     {t:'Refuse the horse.',tags:['charming'],e:-1,r:"She rides alone."},
     {t:'Admit you can’t ride and ask her to teach you.',tags:['charming'],e:1,r:"She's a patient teacher. Shockingly patient. The horse less so."}]},
   ()=>hasNote(w,'kentucky')&&!S.flags.iKy?{txt:"“Seven months,” she says. Nothing else. You know what she means.",opts:[
     {t:'“I’ll still be here.”',e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.iKy=1},r:"She looks at you a long while, then holds out her gloved hand to be shaken, like a contract."},
     {t:'“Seven months is a long time.”',e:-1,tags:['charming','lasting'],fx:()=>{S.flags.iKy=1},r:"“Yes.”"},
     {t:'Say nothing, and ride on beside her.',e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.iKy=1},r:"The best conversation you've ever had with her."}]}:pickTopic('isabel',I_TOPICS),
   giftStage('isabel'),partStage('isabel')];
}
