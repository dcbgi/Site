/* ---------- registries for the new six ---------- */
Object.assign(WOMEN,{
 hannah:{name:'Hannah Lindqvist',first:'Hannah',hair:'#ead68f',dress:'#3b5a7a',bg:'#e4ecf2',slots:w=>w.called?outSlots():[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at her uncle’s house in Bridgeport'}],gift:{useful:2,book:1,western:5,fun:1,showy:-2,fashion:-1,science:1,pickles:1}},
 maggie:{name:'Maggie Doyle',first:'Maggie',hair:'#3a2a22',dress:'#5a4a6a',bg:'#ece2ea',slots:w=>w.called?outSlots():[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at the Keane house in Bridgeport'}],gift:{fun:3,useful:1,fashion:1,showy:-1,romance:0,book:0,pickles:1}},
 lillian:{name:'Lillian Shaw',first:'Lillian',hair:'#c48a4a',dress:'#7a3a6a',bg:'#f2e2d2',card:1,receive:()=>S.clothes>=1&&S.clean>=50,slots:w=>w.called?outSlots():[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at the Shaw house on Prairie Avenue'}],gift:{fashion:2,showy:2,book:1,science:2,fun:2,romance:1,useful:-1}},
 addie:{name:'Addie Monroe',first:'Addie',hair:'#1e1410',dress:'#5a6a3a',bg:'#e6e2d4',skin:'#8a5a3c',slots:w=>w.called?outSlots():[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at the Monroe house'}],gift:{book:2,science:3,fun:1,romance:1,poetry:1,fashion:0,showy:-2,useful:1}},
 jo:{name:'Jo Kessler',first:'Jo',hair:'#d9a03a',dress:'#2a2a3a',bg:'#e8e0d0',slots:w=>w.called?outSlots():[{days:[5],blks:[2],kind:'call',label:'Saturday evening — supper after the show'}],gift:{fun:2,pickles:5,book:1,poetry:1,useful:1,showy:-2,romance:-1}},
 isabel:{name:'Isabel Crane',first:'Isabel',hair:'#5a3a1e',dress:'#2a4a3a',bg:'#e2e6dc',hat:1,card:1,receive:()=>S.clothes>=1&&S.rep>2,slots:w=>w.called?outSlots():[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at the Crane house on Prairie Avenue'}],gift:{horse:5,useful:1,travel:2,showy:-3,fashion:-2,romance:-1}}
});
Object.assign(GIFTS,{pickles:{n:'A jar of good pickles',p:.3,tags:['pickles']},western:{n:'A dime-novel western',p:.1,tags:['western','book']},comb:{n:'A fine curry comb for a horse',p:.6,tags:['horse']}});
Object.assign(HOME,{hannah:'bridgeport',maggie:'bridgeport',addie:'nearnorth',lillian:'prairie',isabel:'prairie',jo:'theater'});
Object.assign(NATIVE,{hannah:['races'],maggie:['dance'],lillian:['lecture'],addie:['park'],jo:['show'],isabel:['park']});
Object.assign(PREF,{hannah:{races:3,dawn:2,park:2,show:2,dance:1,ice:1,dig:1,lecture:0,opera:-1},
 maggie:{dance:3,show:3,ice:2,park:1,races:-2,lecture:-1,opera:0,dawn:-1,dig:-2},
 lillian:{ice:2,opera:2,lecture:2,show:1,park:1,dance:1,races:1,dawn:-1,dig:-2},
 addie:{park:3,lecture:2,opera:2,show:1,ice:1,dance:1,races:-1,dawn:0,dig:0},
 jo:{show:1,park:2,dance:2,races:2,dawn:1,ice:0,dig:0,lecture:-1,opera:-2},
 isabel:{park:3,races:3,dawn:2,dig:1,lecture:0,ice:-1,show:-1,dance:-3,opera:-3}});
Object.assign(TOPICS,{hannah:()=>H_TOPICS,maggie:()=>M_TOPICS,lillian:()=>L_TOPICS,addie:()=>A_TOPICS,jo:()=>J_TOPICS,isabel:()=>I_TOPICS});
const ASKN={hannah:["“Sunday. He will glare. It is how he says hello.”","“Maybe. Later.”"],maggie:["“Sunday. Tommy will inspect you.”","“Another dance first.”"],lillian:["“Oh! Yes! Leave your card with Mother.”","“Perhaps... later?”"],addie:["“Sunday. Mother will feed you. You've been warned.”","“I'm still thinking about it.”"],jo:["“Saturday. After the show. Bring pickles.”","“Come to a few more shows first.”"],isabel:["“Leave a card. Father will be rude.”","“Not yet.”"]};
function repeatNew(id){const w=S.women[id];runScene(id,[pickTopic(id,TOPICS[id]().filter(t=>!t.when||t.when(w))),{txt:`${WOMEN[id].first} looks at you, waiting.`,opts:[
  {t:askLine(id,'“May I call on you?”'),e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?ASKN[id][0]:ASKN[id][1]},
  {t:'Say goodbye for now.',e:0,r:''}]}],()=>afterCasual(id))}
/* Every woman's scenes, the same four names for each, so shared code never asks who she is.
   meet: the first meeting · again: seeing her at her usual place · date: her own date scenes
   ready (optional): whether she can be met yet · opening (optional): how her outings begin */
const SCENES={
 greta:{meet:gretaMeet,again:gretaRepeat,date:d=>d.kind==='call'?gretaCall():gretaOut(d.venue),
  opening:V=>V.blks.includes(2)?{learn:["sleepy","Sleepy by evening. She’s up at four in the morning."],txt:"Greta stifles a yawn behind her hand. She's been up since four.",opts:sleepyOpts("“They're all long.”")}:null},
 nora:{meet:noraMeet,again:noraRepeat,date:d=>noraOut(d.venue)},
 clara:{meet:claraMeet,again:claraRepeat,date:claraDate},
 eleanor:{meet:eleanorMeet,again:eleanorRepeat,date:eleanorDate},
 vivienne:{meet:vivMeet,again:vivRepeat,date:vivDate,ready:vivGate},
 hannah:{meet:hannahMeet,again:()=>repeatNew('hannah'),date:hannahDate},
 maggie:{meet:maggieMeet,again:()=>repeatNew('maggie'),date:maggieDate},
 lillian:{meet:lillianMeet,again:()=>repeatNew('lillian'),date:lillianDate},
 addie:{meet:addieMeet,again:()=>repeatNew('addie'),date:addieDate},
 jo:{meet:joMeet,again:()=>repeatNew('jo'),date:joDate},
 isabel:{meet:isabelMeet,again:()=>repeatNew('isabel'),date:isabelDate}
};
/* Meet her, or talk to her again if you've met. */
const talkTo=id=>S.women[id].met?SCENES[id].again():SCENES[id].meet();
const hasDate=id=>S.dates.some(d=>d.who===id);
/* The woman here now who you could talk to, or undefined. */
const hereToTalk=place=>womanAt(place).find(id=>!hasDate(id));
Object.assign(PROP,{
 hannah:w=>[
  {txt:hasNote(w,'minnesota')?"Uncle Lars sits at the kitchen table, the Minnesota letter in front of him.":"Uncle Lars sits at the kitchen table, a letter in front of him. “Her father has promised her to a farmer in Minnesota,” he says. “By post.”",opts:[
    {t:'“She should choose for herself, sir.”',chk:['ner',12],e:1.5,tags:['charming','passing'],fx:()=>{S.flags.pCheck=true},r:"Lars looks at Hannah. Hannah looks at Lars. Something passes between them in Swedish without a word."},
    {t:'Say the one Swedish word you know that matters: “Gott.”',tags:['remembers'],req:()=>hasNote(w,'gott'),f:1,r:"Lars laughs out loud. You've never heard him laugh."},
    {t:`Show him your savings: ${fmt(worth())}.`,f:worth()>=25?1:-1,r:worth()>=25?"He nods slowly.":"He shakes his head."},
    {t:'“I’ll write to the farmer myself.”',tags:['funny','remembers'],req:()=>hasNote(w,'minnesota'),e:1,f:1,r:"Hannah snorts. Lars almost does."}]},
  {txt:"Hannah stands by the stove, arms folded, waiting.",opts:[
    {t:'Ask her plainly.',chk:['ner',12],e:1,tags:['charming','passing'],fx:()=>{S.flags.pCheck=true},r:"She hears you out without blinking."},
    {t:'Ask her in Swedish, as best you can.',tags:['charming','remembers'],req:()=>hasNote(w,'swedish1'),e:1.5,r:"Your Swedish is terrible. She has never looked so happy."},
    {t:'Let Lars decide for her.',tags:['charming'],e:-1,r:"Hannah's jaw tightens."}]}],
 maggie:w=>[
  {txt:"Mrs. Keane sends Tommy out to the yard. “She's buried one husband,” she says. “I'll not have her bury another man's debts.”",opts:[
    {t:`Show her your savings: ${fmt(worth())}.`,f:worth()>=30?1.5:-1,r:worth()>=30?"Mrs. Keane's eyebrows rise.":"“That's not much.”"},
    {t:'“I’ll settle with Shea. Today.”',req:()=>hasNote(w,'debts')&&worth()>=20,e:1.5,f:1.5,tags:['charming','remembers','lasting'],fx:()=>{if(S.money>=20)S.money-=20;else{S.bank-=20-S.money;S.money=0}},r:"Twenty dollars and a hard conversation later, Shea is gone for good. Mrs. Keane hugs you without warning."},
    {t:'“I don’t gamble.”',f:S.gamN===0?1:-1,r:S.gamN===0?"“Good.”":"“That's not what I hear.”"},
    {t:'Win her over.',chk:['cha',12],f:1,tags:['passing'],fx:()=>{S.flags.pCheck=true},r:"Mrs. Keane allows herself a small smile."}]},
  {txt:"Maggie, before you can say a word: “He comes with me. Tommy. Forever. Say it out loud.”",opts:[
    {t:'“He comes with you. Forever.”',tags:['funny'],e:1.5,r:"Her eyes fill, and she laughs at herself for it."},
    {t:'Go outside and ask Tommy’s permission first.',chk:['ner',12],e:1.5,tags:['charming','passing'],fx:()=>{S.flags.pCheck=true},r:"Tommy considers carefully, and gives you his best rock."},
    {t:'“Of course.”',tags:['charming'],e:1,r:"“Say it properly.”"}]}],
 lillian:w=>[
  {txt:"“I came up from nothing,” Big Ed says. “Pig blood to the elbows. I'll not have my girl marry down.”",opts:[
    {t:`Your savings: ${fmt(worth())}.`,f:worth()>=80?1.5:-1,r:worth()>=80?"“Huh. Not bad.”":"“That wouldn't buy a decent hog.”"},
    {t:'“She’ll run Shaw Packing one day. She already keeps your books.”',tags:['funny','remembers'],req:()=>hasNote(w,'books'),e:1.5,f:-1,r:"Big Ed goes very red, then very quiet. Lillian honks in terror from the doorway."},
    {t:'Talk refrigerated railcars until he grins.',chk:['acu',13],f:1.5,tags:['passing'],fx:()=>{S.flags.pCheck=true},r:"He slaps the table. “Now THAT'S a son-in-law.”"},
    {t:'“Old money won’t have her, sir. I will.”',tags:['charming'],e:1,f:1,r:"Big Ed looks at you a long while."}]},
  {txt:"Mrs. Shaw wrings her hands. “But what will the Ashfords say?”",opts:[
    {t:'“Who cares what the Ashfords say?”',chk:['ner',12],e:1.5,f:1,tags:['ask','passing'],fx:()=>{S.flags.pCheck=true},r:"Lillian honks. Mrs. Shaw gasps. Big Ed roars."},
    {t:'“Nothing we’ll be able to hear over our own happiness.”',tags:['charming'],e:1,r:"Mrs. Shaw dabs her eyes."},
    {t:'“They’ll approve.”',tags:['charming'],e:-1,r:"Everyone in the room knows that's a lie."}]}],
 addie:w=>[
  {txt:"Mr. Monroe sits across from you. “You know what this marriage will cost. Some doors will close for both of you. Tell me why it's worth it.”",opts:[
    {t:'Speak from the heart.',chk:['cha',13],f:1.5,tags:['passing'],fx:()=>{S.flags.pCheck=true},r:"He listens to every word, then takes off his spectacles and wipes them."},
    {t:'“Because she’s the best person I know.”',f:1,r:"“She is. I'm glad you know it.”"},
    {t:`Your savings: ${fmt(worth())}.`,f:worth()>=40?1:-1,r:"He waves it off. “Money's the easy part.”"},
    {t:'“Times are changing, sir.”',f:-1,r:"“Not as fast as you think, son.”"}]},
  {txt:hasNote(w,'foolsbook')?"Addie is in the doorway with her red book. “I'm deciding,” she says, “which book you go in.”":"Addie is in the doorway with a little red book. “I write down the foolish things men say to me,” she says. “I'm deciding which book you go in.”",opts:[
    {t:'“Write me in a new one.”',chk:['hum',12],e:1.5,tags:['funny','passing'],fx:()=>{S.flags.pCheck=true},r:"She closes the red book and doesn't open it again."},
    {t:'“Medical school first, or the wedding first? Or both at once?”',tags:['ask','remembers'],req:()=>hasNote(w,'medicine'),e:1.5,r:"She drops the book."},
    {t:'Ask her plainly.',chk:['ner',12],e:1,tags:['charming','passing'],fx:()=>{S.flags.pCheck=true},r:"She hears you out with a perfectly straight face, and then doesn't."}]}],
 jo:w=>[
  {txt:"Jo sits on her costume trunk. “Marry an actress,” she says, “and every respectable door in this city closes on you. Are you sure?”",opts:[
    {t:'“Let them close.”',chk:['ner',12],e:1.5,tags:['charming','lasting'],fx:()=>{repAdd(-2);S.flags.pCheck=true},r:"She stares at you. “You fool,” she says, tenderly."},
    {t:'“We’ll find new doors.”',tags:['charming'],e:1,r:"“Or make them.”"},
    {t:'“I’ll help with Liesl. Always.”',tags:['charming','remembers'],req:()=>hasNote(w,'liesl'),e:1.5,r:"She can't speak for a moment."},
    {t:'“Would you give up the stage?”',tags:['ask'],e:-1,r:"“No.” Instantly."}]},
  {txt:"She holds out the pickle jar. “Last chance to run.”",opts:[
    {t:'Take a pickle.',tags:['funny'],e:1.5,r:"She laughs and cries at once."},
    {t:'Ask her plainly.',chk:['cha',12],e:1,tags:['charming','passing'],fx:()=>{S.flags.pCheck=true},r:"For once, Jo Kessler has no line ready."},
    {t:'Laugh.',tags:['charming'],e:1,r:"“Well?”"}]}],
 isabel:w=>[
  {txt:"“My daughter has refused three men,” says Silas Crane. “Why should you be any different?”",opts:[
    {t:'Answer well.',chk:['cha',13],f:1,tags:['passing'],fx:()=>{S.flags.pCheck=true},r:"He grunts. From him, applause."},
    {t:`Your fortune: ${fmt(worth())}.`,f:worth()>=150?1.5:-1,r:worth()>=150?"He nods.":"He doesn't bother answering."},
    {t:'“Because I asked her what she wants.”',tags:['charming','remembers'],req:()=>hasNote(w,'kentucky'),e:1.5,f:-1,r:"Silas Crane looks at his daughter. She looks back at him, and doesn't look away."},
    {t:'“I talk less than they did.”',tags:['charming'],e:1,r:"Isabel, in the corner, nearly smiles."}]},
  {txt:"Isabel is at the window. She says nothing. She's waiting.",opts:[
    {t:'Say nothing. Offer your hand.',tags:['charming'],e:1.5,r:"She takes it."},
    {t:'“After your birthday. Kentucky. I’ll wait.”',tags:['charming','remembers'],req:()=>hasNote(w,'kentucky'),e:1.5,r:"She closes her eyes."},
    {t:'Ask her plainly.',chk:['ner',12],e:1,tags:['charming','passing'],fx:()=>{S.flags.pCheck=true},r:"She listens to every word."},
    {t:'Make a long speech.',tags:['charming'],e:-1,r:"Too many words. You see it on her face."}]}]
});
Object.assign(RES,{
 hannah:["Lars tears the Minnesota letter in half, slowly, and feeds it to the stove. Hannah laughs out loud.","Lars says one word. Hannah doesn't translate it, which tells you everything."],
 maggie:["Mrs. Keane crosses herself, then hugs you so hard your ribs creak. Tommy gives you his best rock.","“No,” says Mrs. Keane. Maggie walks you to the door and, for once, doesn't joke."],
 lillian:["Big Ed booms with laughter and sends for champagne. Lillian honks with joy and doesn't cover her mouth.","“No, son,” says Big Ed. “And that's final.” Lillian looks at the floor."],
 addie:["Mr. Monroe shakes your hand for a long time. “Then you'll stand by her. Every day.” Addie writes something in a brand-new book.","“No,” Mr. Monroe says, gently. Addie doesn't write anything down, which is worse."],
 jo:["Jo laughs, and cries, and eats a pickle, all at once. “Fine,” she says. “Fine. Yes.”","“No,” Jo says. “I've been left before. I can't do it twice.”"],
 isabel:["Isabel takes your hand. “Yes,” she says. One word. From her, it's a sonnet.","“No,” says Silas Crane, and goes back to his newspaper. Isabel looks at her gloves."]});
Object.assign(VOW,{
 hannah:{her:"“I promise to fix what breaks, and to tell you when it is you who broke it. I promise fika every Sunday, even when we are poor. And I promise I will never, ever go to Minnesota.”",mine:w=>[hasNote(w,'build')||hasNote(w,'stay')?'“…and one day we’ll build a house together, with our own hands.”':'“…and I’ll learn every Swedish word you teach me.”','“…and we’ll see a real cowboy together. I reckon.”','“…and you’ll never carry the coal alone.”'],wed:"A Lutheran wedding in Bridgeport. Uncle Lars wept through the whole thing and denied it after."},
 maggie:{her:"“I promise to make you laugh at every funeral we ever go to. I promise never to cook if I can help it. And I promise you'll never have to wonder if I'm glad. I'll tell you, loudly, in public, every chance I get.”",mine:w=>[hasNote(w,'tommyrocks')?'“…and Tommy will always have someone who looks at his rocks.”':'“…and Tommy will always have a father.”','“…and I’ll dance every dance with you until we’re ninety.”','“…and I’ll knock on wood whenever you tell me to.”'],wed:"A small wedding in Bridgeport. Tommy carried the ring and only tried to eat it once."},
 lillian:{her:"“I promise to stop quoting Plato. Mostly. I promise to laugh exactly as loud as I want. And I promise to always tell you the truth about money, since I'll be the one keeping the books.”",mine:w=>[hasNote(w,'books')?'“…and every ledger in this house is yours.”':'“…and I’ll always take you seriously.”','“…and Prairie Avenue will never make you small again.”','“…and your laugh will always be my favorite sound.”'],wed:"A wedding so lavish the Ashfords came only to disapprove. Lillian laughed through all of it."},
 addie:{her:"“I promise to argue with you in public and agree with you in private. I promise you'll never go hungry, because Mother will see to it. And I promise that when people stare, we'll stare back together, and then go and eat something wonderful.”",mine:w=>[hasNote(w,'medicine')?'“…and I’ll be in the front row the day you become Dr. Monroe.”':'“…and I’ll never once land in the Book of Fools. On purpose.”','“…and I’ll stand next to you, everywhere, every day.”','“…and I will never, ever let you win at croquet.”'],wed:"A wedding at her church, catered by Monroe Catering. People still talk about the cake."},
 jo:{her:"“I promise never to perform for you, unless you ask. I promise to sing you to sleep when the world's too loud. And I promise that whenever a door closes, I'll climb in through the window and drag you after me.”",mine:w=>[hasNote(w,'liesl')?'“…and Liesl will never want for anything.”':'“…and I’ll always be in the front row.”','“…and there will always be pickles in the house.”','“…and I will never, for one moment, be ashamed of you.”'],wed:"A wedding on the stage, the stagehands as witnesses. Half of polite society cut you dead afterward. You didn't notice."},
 isabel:{her:"“I promise to say little and mean all of it. I promise to write you letters, even when you are in the next room. And I promise you will always have a horse, a quiet morning, and me.”",mine:w=>[hasNote(w,'kentucky')?'“…and someday, Kentucky.”':'“…and I will never make you go to a ball.”','“…and Ezekiel will have the best stall in the country.”','“…and I will read every one of your letters twice.”'],wed:"A tiny wedding at dawn, by her insistence. Ezekiel attended."}});
Object.assign(SPECIAL,{
 hannah:w=>hasNote(w,'build')||hasNote(w,'stay')?['The house on Halsted Street','Hannah drew up the plans herself and swung the first hammer. It stood for a hundred years.']:['Fika','Every Sunday for fifty years: coffee, cardamom buns, and company.'],
 maggie:w=>['Tommy','Tommy grew up and took your name. Every anniversary, even as a grown man, he brought you a rock.'],
 lillian:w=>hasNote(w,'books')?['Shaw Packing','When Big Ed retired, Lillian took over the books at Shaw Packing, and then everything else.']:['Schopenhauer','Lillian finally finished Schopenhauer. She decided he needed to get out more.'],
 addie:w=>hasNote(w,'medicine')?['Dr. Monroe','Addie graduated from medical college. You cried harder than her mother did.']:['The Book of Fools','Addie’s Book of Fools filled six volumes. You appear in none of them.'],
 jo:w=>hasNote(w,'liesl')?['Liesl','Liesl came to live with you after school. Jo sang at her wedding and didn’t make a single joke.']:['The front row','Jo sang until she was sixty. The front-row seat was always yours.'],
 isabel:w=>hasNote(w,'kentucky')?['Kentucky','Two hundred acres, forty horses, no ballrooms. She talked more there than she ever had in Chicago.']:['Letters','Isabel’s letters to you filled a trunk. Your grandchildren still read them aloud.']});
