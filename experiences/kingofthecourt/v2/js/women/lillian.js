/* ---------- Lillian ---------- */
const L_TOPICS=[
 {out:1,learn:["quotes","Misquotes philosophers constantly. Means very well."],txt:"“As Plato said,” she announces, “‘the unexamined life is not worth... eating?’”",opts:[
   {t:'Correct her, gently.',tags:['charming'],e:1,r:"“Living! Of course. Thank you.” She writes it on her cuff."},
   {t:'Correct her, smugly.',tags:['charming'],e:-1,r:"She goes quiet for a long while."},
   {t:'Let it go.',e:0,r:"She sails on, mangling Aristotle next."},
   {t:'“Plato was famously hungry.”',tags:['funny'],chk:['hum',12],e:1.5,r:"She honks with laughter, then claps both hands over her mouth."}]},
 {out:"She's scribbling figures on a scrap of paper, fast. Freight rates. Hog prices. She sees you looking and crumples it.",when:w=>likes(w,'level6')&&!hasNote(w,'books'),learn:["numbers","Scribbles freight rates and hog prices on napkins when she thinks no one is looking."],txt:"She's scribbling figures on a napkin, fast. Freight rates. Hog prices. She sees you looking and crumples it.",opts:[
   {t:'“Those are your father’s books, aren’t they.”',tags:['charming'],chk:['acu',12],e:1.5,note:['books','Secretly does her father’s accounts at Shaw Packing. Brilliant with numbers. Thinks it makes her unmarriageable.'],r:"She goes white. “If Mother finds out I'll be sent to a finishing school in Switzerland.” Then, very quietly: “I'm better at it than he is.”"},
   {t:'Pretend you saw nothing.',e:0,r:"She seems relieved, and a little disappointed."},
   {t:'“A shopping list?”',tags:['ask'],e:-1,r:"“Yes. Exactly. Hats.”"},
   {t:'“You’re fast at that.”',tags:['charming'],e:1,r:"She looks at you like no one has ever said that to her."}]},
 {out:1,no:["dawn", "dig"],learn:["snubbed","Old-money girls snub her. She pretends not to mind."],txt:"Two Prairie Avenue girls walk past without a word. Lillian waves anyway, a beat too eagerly.",opts:[
   {t:'“Their loss.”',tags:['charming'],e:1,r:"“Do you really think so?”"},
   {t:'“Why do you keep trying?”',tags:['ask'],e:-1,r:"“Because Mother says I must.”"},
   {t:'Make a remark that makes her laugh at them.',tags:['charming'],chk:['cha',12],e:1.5,r:"A goose honk of laughter. The girls turn around. Lillian doesn't care, for once."},
   {t:'Say nothing.',e:0,r:"She pretends she didn't wave."}]},
 {out:1,no:["dawn", "dig"],learn:["laugh","Laughs like a goose and is mortified by it."],txt:"Something you say makes her laugh, a loud honk, and she claps both hands over her mouth, scarlet.",opts:[
   {t:'Laugh at the laugh.',tags:['charming'],e:-1,r:"She doesn't laugh again that day."},
   {t:'“That’s the best laugh in Chicago.”',tags:['funny'],e:1.5,r:"“It's a dreadful laugh.” She's beaming."},
   {t:'Pretend nothing happened.',tags:['charming'],e:1,r:"She's grateful, a little."},
   {t:'Honk back.',tags:['charming'],chk:['ner',11],e:1.5,r:"Now everyone is staring at both of you. She's delighted."}]},
 {out:1,learn:["stockyards","Loved going to the stockyards with her father as a child. Misses it."],txt:"“Everyone thinks the stockyards are disgusting,” she says quietly. “I loved it. Papa took me every Saturday.”",opts:[
   {t:'“Take me sometime.”',tags:['charming'],e:1.5,r:"“Truly? You'd go?” She looks about ten years old."},
   {t:'“They are disgusting.”',tags:['charming'],e:-1,r:"“Yes. Well.”"},
   {t:'“What did you love about it?”',tags:['ask'],e:1,r:"The noise, the trains, the numbers on the chalkboards. Especially the numbers."},
   {t:'Talk about the new refrigerated railcars.',tags:['charming'],chk:['acu',11],e:1.5,r:"She forgets to be ladylike for a whole ten minutes."}]}
];
function lillianMeet(){
  const w=S.women.lillian;w.met=true;addNote(w,'where','Comes to the ice cream parlor on Tuesday, Thursday and Saturday afternoons.');
  runScene('lillian',[
   {learn:["schopenhauer","Pretends to read philosophy in public. Held the book upside down."],txt:"At the ice cream parlor, a very well-dressed girl is reading Schopenhauer upside down, while two other society girls giggle at her behind their hands.",opts:[
     {t:'Quietly turn her book the right way up.',tags:['charming'],chk:['ner',11],e:1.5,r:"She stares at you, crimson, then whispers, “Thank you.”"},
     {t:'Laugh along with the giggling girls.',tags:['charming'],e:-1,r:"She sees you. She puts the book down and looks straight at you."},
     {t:'Ask what she’s reading.',tags:['charming'],e:1,r:"“Schopenhauer. He's very... bleak? I think?”"},
     {t:'Sit down at her table.',tags:['charming'],e:1,r:"She looks startled, then pleased."}]},
   {learn:["shaw","Her father runs Shaw Packing at the stockyards. New money, and old money won't let her forget it."],txt:"“Lillian Shaw,” she says, too loudly. “My father is Shaw. Of Shaw Packing. You've probably smelled us.” Then she goes scarlet at her own joke.",opts:[
     {t:'Laugh. It’s funny.',tags:['funny'],e:1.5,r:"She honks with relief."},
     {t:'Pretend you didn’t hear.',tags:['charming'],e:-1,r:"She wilts."},
     {t:'“I have, actually.”',tags:['funny'],chk:['acu',11],e:1,r:"She gasps, then laughs."},
     {t:'“Must be nice to be rich.”',tags:['charming'],e:-1,r:"“It's mostly being looked at.”"}]},
   {txt:"The two girls are leaving. She glances after them, then back at you.",opts:[
     {t:'“Might I call on you?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Oh! Yes! Prairie Avenue. The new house. The one the Ashfords pretend isn't there.”":"“Oh — I'm not sure Mother would — perhaps later?”"},
     {t:'Tip your hat.',e:0,r:"She waves, too eagerly, all the way out the door."}]}
  ],()=>afterCasual('lillian'));
}
function lillianDate(d){
  const w=S.women.lillian;
  if(d.kind==='call')return [
   {learn:["bigEd","Her father, Big Ed Shaw, is loud, proud of his money, and secretly terrified of old money."],txt:"The Shaw house is brand new, enormous, and smells of fresh paint. Big Ed Shaw pumps your hand. “Shaw! Of Shaw Packing!” As if you might not know.",opts:[
     {t:'Talk hog prices and freight with him.',chk:['acu',12],f:1.5,r:"He sits down, delighted. You've found the way in."},
     {t:'Match his volume.',f:1,r:"He likes that."},
     {t:'Be quietly, perfectly formal.',f:-1,r:"He goes stiff, as if you're judging him. You might be."},
     {t:'“What a magnificent house.”',f:1,r:"He gives you the full tour. All forty rooms."}]},
   {learn:["tutor","Her mother has hired a man to teach her conversation. Lillian hates him."],txt:"Mrs. Shaw has hired a conversation tutor for Lillian. He's sitting in the corner, taking notes on you.",opts:[
     {t:'Introduce yourself to the tutor, warmly.',tags:['charming'],e:1,r:"He's flustered. Lillian is fascinated."},
     {t:'Ask the tutor’s advice on conversation, out loud.',tags:['charming'],chk:['cha',12],e:1.5,r:"Lillian honks so loudly the tutor drops his pencil."},
     {t:'Ignore him entirely.',e:0,r:"He writes something unflattering."},
     {t:'Be stiff and careful the whole visit.',tags:['charming'],e:-1,r:"Lillian matches you, stiff and careful. It's awful for both of you."}]},
   giftStage('lillian'),partStage('lillian')];
  return [
   {learn:["naps","Insists on philosophy lectures. Falls asleep in them."],txt:"Lillian insisted on a philosophy lecture. Twenty minutes in, she's asleep on your shoulder, snoring faintly.",opts:[
     {t:'Let her sleep. Take notes for her.',tags:['charming'],e:1.5,r:"She wakes, horrified, and reads your notes with enormous gratitude."},
     {t:'Wake her.',tags:['charming'],e:-1,r:"“I was resting my eyes.” She wasn't."},
     {t:'Write her a summary she can pretend she followed.',tags:['charming'],chk:['acu',12],e:1.5,r:"She quotes it at dinner and gets it almost right."},
     {t:'Laugh.',tags:['charming'],e:-1,r:"She wakes to your laughter and is mortified."}]},
   ()=>hasNote(w,'books')&&!S.flags.lBooks?{txt:"“If I were a man,” she says suddenly, “Papa would make me partner. Instead he'll make me marry someone.”",opts:[
     {t:'“Then marry someone who’ll let you run it.”',e:1.5,tags:['funny','lasting'],fx:()=>{S.flags.lBooks=1},r:"She looks at you a long time. She doesn't laugh."},
     {t:'“Tell him you keep his books.”',e:1,tags:['charming','lasting'],fx:()=>{S.flags.lBooks=1},r:"“He'd die. Or he'd be proud. I don't know which frightens me more.”"},
     {t:'“Some things just aren’t done.”',e:-1,tags:['charming','lasting'],fx:()=>{S.flags.lBooks=1},r:"“I know,” she says. “I know.”"}]}:pickTopic('lillian',L_TOPICS,'lecture'),
   giftStage('lillian'),partStage('lillian')];
}
