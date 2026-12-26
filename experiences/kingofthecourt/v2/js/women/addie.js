/* ---------- Addie ---------- */
const A_TOPICS=[
 {out:1,no:["dawn"],learn:["foolsbook","Keeps a little red book of foolish things men say to her. Reads from it aloud."],txt:"She's writing in a small red book, smiling grimly. “The Book of Fools,” she says. “Today's entry: a man told me I was ‘very well-spoken.’ He meant it as a compliment.”",opts:[
   {t:'Laugh.',tags:['charming'],e:1,r:"“It's the only way to survive them.”"},
   {t:'“What’s wrong with that?”',tags:['ask'],e:-1,r:"She writes something down. You suspect it's you."},
   {t:'“Please tell me I’m not in there.”',tags:['funny'],chk:['hum',12],e:1.5,r:"“Not yet,” she says sweetly. “The day is young.”"},
   {t:'Ask to hear more entries.',tags:['funny'],e:1,r:"She reads you six. You can't breathe for laughing."}]},
 {out:"A child trips and splits her lip. Addie is there before anyone else, calm and quick, pressing a handkerchief.",no:["dawn"],when:w=>likes(w,'level6')&&!hasNote(w,'medicine'),learn:["calm","Calm and quick when someone's hurt. Knows exactly what to do."],txt:"A child falls on the bank steps and splits her lip. Addie is there before anyone else, calm and quick, pressing a handkerchief.",opts:[
   {t:'Help hold the child still.',tags:['charming'],e:1,r:"“Good. Gentle. Just like that.”"},
   {t:'“You’ve done that before.”',tags:['charming'],e:1,r:"“Once or twice.” She doesn't look up."},
   {t:'Ask where she learned that.',tags:['funny'],chk:['acu',12],e:1.5,note:['medicine','Wants to be a doctor. Reads her late brother’s anatomy books at night. Her father doesn’t know.'],r:"A pause. “My brother's old anatomy books. I want to be a doctor.” She looks at you like she's daring you to laugh."},
   {t:'Stand back out of the way.',e:0,r:"She manages perfectly well without you."}]},
 {out:1,when:w=>!hasNote(w,'croquetdate'),learn:["croquet","Plays croquet ferociously. Has broken a mallet."],txt:"“Do you play croquet?” she asks. “Be honest. I've broken a mallet.”",opts:[
   {t:'“I’m unbeatable.”',tags:['charming'],chk:['ner',11],e:1,r:"“We'll see about that.” A dangerous smile."},
   {t:'“Never played.”',tags:['charming'],e:1,r:"“Good. You'll lose with dignity.”"},
   {t:'“Croquet is for children.”',tags:['charming'],e:-1,r:"“Then you'll have no trouble beating me.”"},
   {t:'“I’d let you win.”',tags:['charming'],e:-1,r:w=>hasNote(w,'foolsbook')?"“If you ever do that, you go in the book.”":"“I keep a book of foolish things men say. If you ever do that, you go in it.”"}]},
 {out:"She's humming something intricate under her breath without noticing. Church music, maybe.",learn:["music","Sings in her church choir. Hums constantly without noticing."],txt:"She's humming something intricate under her breath while she waits. Church music, maybe.",opts:[
   {t:'Hum along.',tags:['charming'],e:1,r:"She glances at you, amused, and harmonizes."},
   {t:'Ask what it is.',tags:['charming'],e:1,r:"“Bach. We're doing it on Sunday. Our tenors are a disgrace.”"},
   {t:'Name the piece.',tags:['charming'],chk:['acu',12],e:1.5,r:"She stops. “Well. Aren't you full of surprises.”"},
   {t:'“You’re humming rather loudly.”',tags:['charming'],e:-1,r:"“Am I?” She stops, and doesn't start again."}]},
 {out:"As the two of you walk, a man on the sidewalk stares and mutters something ugly.",no:["dawn", "dig"],when:w=>likes(w,'level5'),learn:["stares","People stare when we walk together. She watches how I handle it."],txt:"As you walk her to the corner, a man on the sidewalk stares at the two of you and mutters something ugly.",opts:[
   {t:'Say something back to him.',tags:['charming'],chk:['ner',12],e:1,r:"She puts a hand on your arm. “Not worth it. But thank you.”"},
   {t:'Keep walking. Keep talking to her.',tags:['charming'],e:1.5,r:"She lets out a breath. “Good. That's exactly right.”"},
   {t:'Let go of her arm.',tags:['charming'],e:-1,r:"She notices. She says nothing at all."},
   {t:'Ask her if she’s all right.',tags:['charming'],e:1,r:"“I've had worse. I'll have worse again. Walk.”"}]}
];
function addieMeet(){
  const w=S.women.addie;w.met=true;addNote(w,'where','Does her father’s banking on Monday and Wednesday mornings.');
  runScene('addie',[
   {learn:["ledger","Keeps the books for her father's catering business. Never wrong about a number."],txt:"At the bank, a young Black woman in a smart gray suit is politely, relentlessly explaining to a teller why he has added up her father's deposit wrong. She's right. He doesn't want her to be.",opts:[
     {t:'Back her up to the teller.',tags:['charming'],chk:['ner',11],e:1,r:"The teller rechecks, sullen. She's right, of course."},
     {t:'Point out the exact error.',tags:['charming'],chk:['acu',12],e:1.5,r:"The teller flushes. She gives you a long, measuring look."},
     {t:'Stay out of it.',e:0,r:"She wins without you."},
     {t:'“Ma’am, let the man do his job.”',tags:['charming'],e:-1,r:"She doesn't even look at you."}]},
   {learn:["monroe","Her father runs Monroe Catering, one of the finest in the city."],txt:"She gathers her receipts and turns to you. “Adelaide Monroe. Addie. Monroe Catering, if you've eaten anything good at a wedding this year.”",opts:[
     {t:'Praise the best wedding food you ever ate.',tags:['charming'],chk:['cha',11],e:1,r:"“That was ours. The duck. Father will be insufferable.”"},
     {t:'“I’ve never been to a wedding.”',tags:['charming'],e:1,r:"“Then you've never lived.”"},
     {t:'Ask how long she’s kept the books.',tags:['charming'],e:1,r:"“Since I was fourteen. Father's brilliant with food. Less so with arithmetic.”"},
     {t:'“Your father must be proud.”',e:0,r:"“He's mostly busy.”"}]},
   {txt:"“I'd better get back before Father sends a search party.”",opts:[
     {t:'“Might I call on you?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Sunday. Mother will feed you until you can't stand. Consider yourself warned.”":"“I'll think about it. I think about everything.”"},
     {t:'“Good day, Miss Monroe.”',e:0,r:"“Good day.” She's already reading her receipts."}]}
  ],()=>afterCasual('addie'));
}
function addieDate(d){
  const w=S.women.addie;
  if(d.kind==='call')return [
   {learn:["mothermonroe","Her mother feeds every visitor until they can't stand."],txt:"Mrs. Monroe opens the door and immediately hands you a plate.",opts:[
     {t:'Eat everything.',tags:['charming'],e:1,f:1,r:"Mrs. Monroe refills the plate before it's empty."},
     {t:'Compliment the food, specifically.',chk:['cha',11],f:1.5,r:"Mrs. Monroe beams and tells you the secret is the butter."},
     {t:'Refuse politely.',tags:['charming'],e:-1,f:-1,r:"A terrible silence."},
     {t:'Ask for the recipe.',tags:['charming'],e:1,f:1,r:"“Absolutely not,” says Mrs. Monroe, delighted."}]},
   {learn:["fathertalk","Her father worries what courting me will cost her. He isn't wrong to."],txt:"Mr. Monroe, dignified in a crisp waistcoat, studies you a long while. “I'll be plain. People will make things hard for her if she's seen with you. And for you. Have you thought about that?”",opts:[
     {t:'“I have, sir. I’m not going anywhere.”',chk:['ner',12],f:1.5,r:"He holds your gaze, then nods once."},
     {t:'“People should mind their business.”',f:0,r:"“They won't.”"},
     {t:'“Honestly? I hadn’t.”',tags:['charming'],e:1,f:1,r:"“Honest. Think on it.”"},
     {t:'“It doesn’t matter to me.”',f:-1,r:"“It matters to her.”"}]},
   {learn:["porch","Likes a debrief on the porch after anything difficult."],txt:"Addie walks you out to the porch. “So. Was that dreadful?”",opts:[
     {t:'“I’ve been interrogated by worse. Never fed so well during it.”',tags:['funny'],chk:['hum',12],e:1.5,r:"She laughs, a real one, head back."},
     {t:'“Your father’s terrifying.”',tags:['charming'],e:1,r:"“He's a lamb. Wait till you meet my aunt.”"},
     {t:'“Not at all.”',e:0,r:"“Liar.” Fondly."},
     {t:'“Yes. And I’d do it again.”',tags:['charming'],e:1,r:"She goes quiet, and smiles at the street."}]},
   giftStage('addie'),partStage('addie')];
  return [
   {learn:["croquetdate","Brought croquet mallets to Lincoln Park. Plays to destroy."],txt:"She has brought croquet mallets to Lincoln Park. Of course she has.",opts:[
     {t:'Play to win.',tags:['charming'],chk:['acu',11],e:1.5,r:"You lose narrowly. She's thrilled you made her work for it."},
     {t:'Let her win.',tags:['charming'],e:-1,note:['letwin','Hates being let win. Threatened to put me in the Book of Fools.'],r:w=>hasNote(w,'foolsbook')?"“The book,” she says darkly. “You're going in the book.”":"“I keep a Book of Fools,” she says darkly. “You're going in it.”"},
     {t:'Cheat, obviously.',tags:['funny'],chk:['ner',12],e:1,r:"She catches you, and laughs so hard she has to lean on her mallet."},
     {t:'Complain about the rules.',tags:['charming'],e:-1,r:"She explains them again, slower, with relish."}]},
   ()=>hasNote(w,'medicine')&&!S.flags.aMed?{txt:"“There's a women's medical college in the city,” she says. “They'd take me. I'd need money, and Father's blessing, and courage. I have one of the three.”",opts:[
     {t:'“Which one?”',e:1,tags:['ask','lasting'],fx:()=>{S.flags.aMed=1},r:"“Courage,” she says. “Obviously.”"},
     {t:'“I’ll help you with the money.”',e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.aMed=1},r:"“I didn't ask you for that.” But she's smiling."},
     {t:'“Doctoring is hard work for a wife.”',e:-1,tags:['charming','lasting'],fx:()=>{S.flags.aMed=1},r:w=>hasNote(w,'foolsbook')?"She takes out the red book. She doesn't even pretend to hide it.":"She takes out a little red book and writes that down. “I collect foolish remarks,” she says."},
     {t:'“Talk to your father. I’ll stand with you.”',chk:['cha',12],e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.aMed=1},r:"She takes your hand on a public path, and doesn't care who sees."}]}:pickTopic('addie',A_TOPICS,'park'),
   giftStage('addie'),partStage('addie')];
}
