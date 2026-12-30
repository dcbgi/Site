/* ASKING FOR HER HAND (designer, 2026-12-27). Nobody is asked on the spot:
     1. At the end of a date you say you mean to ask. She answers how she really feels
        (leaning): glad, wait, or not yet. Nothing is lost by hearing it.
     2. If she's glad you're invited (w.invited), and a dinner can be set like any other
        date, on a later day.
     3. You sit down with her family and talk (the first scenes in PROP), then choose
        whether to ask or just enjoy the evening. The last scene in PROP is the asking.
     4. Whoever says no says why.
   DINNERS, one row per woman, all in her world's own words:
     glad   she'd say yes: come to dinner
     wait   she's close, and hints, barely, at what is in the way (see inTheWay)
     far    not close: she steers you off it
     sit    sitting down at the table · again: the second time and after
     quiet  how the evening ends if you don't ask
     no     she says no, and why (same reasons as wait)
     family her family says no, and why (see familyCheck) */
const DINNERS={
 greta:{
  glad:[{no:['door'],txt:"She stops walking. “You'd say that to Papa? To his face?” She's trying to look stern and it isn't working. “Then you'd better come and eat with us first. He says no to everything before supper.”"},
   {no:[],txt:"She stands quite still. “You'd say that to Papa? To his face?” She's trying to look stern and it isn't working. “Then you'd better come and eat with us first. He says no to everything before supper.”"}],
  wait:{life:[{no:[],txt:"“Hm,” she says, and tucks her arm through yours. “Papa counts the flour sacks every night, you know. Twice. I used to think it was funny.”"}],
   trust:[{no:[],txt:"“Hm,” she says. She straightens your collar, though it's straight. “Bread's a simple thing. You show up for it or you don't.”"}],
   heart:[{no:[],txt:"“You can't hurry a dough,” says Greta. She bumps you with her shoulder. “Ask any baker.”"}]},
  far:[{no:[],txt:"She laughs, sees you mean it, and stops. “You haven't even beaten me at Skat yet,” she says, and asks if you saw the dog in the hat."}],
  sit:"The long table above the bakery. Fritz and Karl are already reaching. Heinrich says grace in German, and Greta passes you the potatoes before either brother can get them.",
  again:"Your chair is waiting at the Hoffmanns' table. Karl has stopped pretending not to know your name.",
  quiet:"You help carry the plates. Heinrich lights his pipe and talks about rye until the lamp burns low. At the stairs, Greta says, “You were quiet tonight,” and doesn't seem to mind.",
  no:{life:"Greta looks at the flour in the creases of her hands. “We'd be counting pennies till we were old,” she says. “I've watched that. No. I'm sorry.”",
   trust:"“I like you,” Greta says. “But I waited for you, and I'm up at four. No.”",
   heart:"“No,” says Greta, gently for her. “I like you. I don't think I love you. You'd want to know the difference.”"},
  family:{work:"“You have no work I can put a name to,” says Heinrich. “A man is his work.”",name:"“I hear your name,” says Heinrich. “In the shop, over the counter. I do not like how I hear it.”",cold:"“You have sat in my house,” says Heinrich, “and I do not know you any better than the first day.”"}},
 nora:{
  glad:[{no:[],txt:"For once she's got nothing ready. Then it all comes at once. “You'll have to come to dinner. Mam'll want the good plates out. We've four. Oh, Lord, you'll have to meet everybody.”"}],
  wait:{life:[{no:['morning','afternoon'],txt:"She's pleased. You can see it. Then she looks at a carriage going by, all the way to the corner. “It's a nice evening,” says Nora. “Let's not settle everything in it.”"},
   {no:['evening'],txt:"She's pleased. You can see it. Then she looks at a carriage going by, all the way to the corner. “It's a nice day,” says Nora. “Let's not settle everything in it.”"}],
   trust:[{no:[],txt:"She's pleased, and then she's careful. “I'd have to tell Mam what day,” she says. “She'd have the kettle on. She'd be looking at the clock.”"}],
   heart:[{no:[],txt:"“Listen to you,” she says, pink to the ears. She takes your arm. “Take me out again first. I'm enjoying it.”"}]},
  far:[{no:[],txt:"“Go on with you,” says Nora. She looks to see if you're joking, and is kind about it. “Tell me about something else. Did you see the hat on that woman?”"}],
  sit:"There are more Quinns than chairs. The good plates are out, all four of them, and one's in front of you. Nora has done her hair twice. Somebody small is under the table.",
  again:"The Quinns' kitchen again. You get a good plate and a place on the bench, and nobody stops talking when you come in.",
  quiet:"One of the little ones falls asleep on your boot. Mr. Quinn sings something with nine verses. Nora walks you to the step and looks up at you a second longer than she needs to.",
  no:{life:"Nora's eyes are very bright. “I'd be in a kitchen like this one,” she says. “With the same four plates. I can't. I'm sorry. I can't.”",
   trust:"“I sat in that window with my hat on,” says Nora. “I'm not going to do it for the rest of my life. No.”",
   heart:"“No,” says Nora. She says it quietly, for her. “You've been lovely to me. I kept waiting to be sure, and I'm not.”"},
  family:{work:"“And no trade in your hands,” says Mr. Quinn. “We've had enough of want in this house. She'll not marry into more of it.”",name:"“I asked about you,” says Mrs. Quinn. “In the parish. I didn't care for what I was told.”",cold:"“You're not easy in this house,” says Mrs. Quinn, “and we're not easy with you. She'd feel it every Sunday.”"}},
 clara:{
  glad:[{no:[],txt:"She takes her spectacles off, and puts them on again. “That is a serious question. It deserves a table, and a proper dinner.” Then, faster: “Mrs. Abernathy lets me have the dining room if I ask.”"}],
  wait:{life:[{no:[],txt:"“Interesting,” says Clara, which is what she says when she's moved. She looks down at the ink on her cuff. “I've grown fond of my evenings. The lamp, chiefly.”"}],
   trust:[{no:[],txt:"“Interesting,” says Clara. She takes out her watch, winds it, and puts it back. “I like a hypothesis that turns up when it says it will.”"}],
   heart:[{no:[],txt:"“Interesting,” says Clara. “You've left out a step.” She won't say which. She seems to be hoping you'll notice."}]},
  far:[{no:[],txt:"“On what evidence?” says Clara. She isn't being unkind. She'd really like to know. When you haven't got an answer, she tells you about a trilobite."}],
  sit:"Mrs. Abernathy has laid two places in the dining room, and left the door open exactly as wide as a chair. The mutton is grey. Clara has brought a book to the table and put it down again.",
  again:"The same two places, the same mutton. Mrs. Abernathy leaves the door open a little less wide than last time.",
  quiet:"You talk until the candle is a stump. Clara wins two arguments and starts a third on the doorstep, so that you'll have to come back and finish it.",
  no:{life:"“I'd lose the lamp, and the desk, and the hour after supper,” says Clara. “I've tried to work out what's left of me then. No.”",
   trust:"“I've kept a record,” says Clara. “I didn't mean to. You weren't there on some of the days you said you'd be. No.”",
   heart:"“No,” says Clara. “I can't prove it to you. There's something I'd need you to know about me, and you don't, and I don't think you noticed.”"}},
 eleanor:{
  glad:[{no:[],txt:"“You don't mean it. Do you mean it?” She has you by both sleeves. “You have to come to dinner. Father can't throw a man out during the fish. It isn't done.”"}],
  wait:{trust:[{no:[],txt:"“Oh!” says Eleanor. She's delighted for a moment. Then she smooths her gloves. “I do hate a parlor clock,” she says. “You've no idea how loud they are when one's dressed.”"}],
   heart:[{no:[],txt:"“Oh!” says Eleanor. She looks past you down the road, a long way down it. “Ask me something else first,” she says. “Ask me where I'd be, if I weren't here.”"}]},
  far:[{no:[],txt:"“Goodness, no,” says Eleanor cheerfully, and claps a hand over her mouth. “I mean, what a thing to say! Race you to the corner.”"}],
  sit:"Eleven pieces of silver at every place, and Mrs. Price watching which one you pick up. Across the candles, Eleanor touches the outside fork with one finger, looks at the ceiling, and hums.",
  again:"The Prices' dining room again. You know which fork now. Eleanor hums anyway.",
  quiet:"Mrs. Price has a headache, and Walter Price has a cigar. Eleanor sees you to the door and says, very fast, that it was the first dinner in that room she hasn't wanted to climb out of.",
  no:{trust:"“You'd have me sitting in a parlor waiting for you,” says Eleanor. “I've done nothing else my whole life. No.”",
   heart:"“No,” says Eleanor, and looks surprised at herself. “I thought I'd say yes to anyone who'd get me out of this house. It turns out I won't.”"},
  family:{work:"“You don't make in a year what she spends on hats,” says Walter Price. “I've done the sum.”",home:["“And where would she sleep?” says Walter Price. “In a boarding house? My daughter?”","“I walked past where you live,” says Walter Price. “It didn't take long.”"],name:"“I made inquiries,” says Walter Price. “I always make inquiries.” He turns a page over so you can't read it.",cold:"“You've eaten at my table,” says Walter Price, “and my wife still calls you ‘that young man.’”"}},
 vivienne:{
  glad:[{no:[],txt:"She's silent for so long that you think she hasn't heard. “Mother dines at seven,” says Vivienne. Her voice isn't quite steady. “You'd better come. I should like to see you in that room.”"}],
  wait:{life:[{no:[],txt:"“How simple you make it sound,” says Vivienne. She turns her cuff over, to hide where it's been mended. “I envy you that.”"}],
   trust:[{no:[],txt:"“How simple you make it sound,” says Vivienne. She draws on her gloves, one finger at a time. “I was taught that one is never late. I thought it was a rule for everybody.”"}],
   heart:[{no:[],txt:"“How simple you make it sound,” says Vivienne. She nearly says something more. You see her decide not to."}]},
  far:[{no:['morning','afternoon'],txt:"“People do say that to me,” says Vivienne. It's perfectly polite, and it closes like a door. She asks whether you found the evening warm."},
   {no:['evening'],txt:"“People do say that to me,” says Vivienne. It's perfectly polite, and it closes like a door. She asks whether you found the day warm."}],
  sit:"A table for twenty, laid for four. The fourth chair is empty, and nobody mentions it. One footman is doing the work of three. Vivienne sits so far away that you'd have to raise your voice to say good evening.",
  again:"The long table again. This time somebody has set your place one chair nearer to Vivienne. Mrs. Ashford looks at the footman. Vivienne looks at her soup.",
  quiet:"Coffee comes in cups you can see the light through. When you take your leave, Vivienne gives you her hand, and she has forgotten to put her glove back on.",
  no:{life:"“You don't know what it costs to be me,” says Vivienne. “I'm not boasting. I've seen the bills. No.”",
   trust:"“I have been kept waiting by better men,” says Vivienne, “and liked them less, and minded less. No.”",
   heart:"“No,” says Vivienne. “You've asked the person they all ask. I had hoped you'd met the other one.”"},
  family:{work:"“You have an occupation,” says Mrs. Ashford, as if it were a rash.",home:["“And you live, I understand, in a room,” says Mrs. Ashford.","“And one enters your home, I understand, directly from the street,” says Mrs. Ashford."],name:"“One hears things,” says Mrs. Ashford. “One would rather not have heard them about a guest.”",cold:"“You have been in this house several times,” says Mrs. Ashford, “and each time I have been glad when you left it.”"}},
 hannah:{
  glad:[{no:[],txt:"“Good,” says Hannah. Then she goes red all the way up to her hair. “Lars will want to feed you first. He does not trust a man until he has seen him eat fish.”"}],
  wait:{life:[{no:[],txt:"“Hm,” says Hannah. She turns your hand over and looks at the palm of it, and gives it back. “Winter is long here,” she says. “Longer than people think.”"}],
   trust:[{no:[],txt:"“Hm,” says Hannah. She tests the step with her boot, from habit. “A thing can look sound,” she says. “Then you put your weight on it.”"}],
   heart:[{no:[],txt:"“Hm,” says Hannah. There's a letter sticking out of her pocket, and she pushes it down. “You have not asked me why I am in a hurry,” she says. “Or why I am not.”"}]},
  far:[{no:[],txt:"“No,” says Hannah, not crossly, as if you'd offered her sugar. She points at a badly hung door across the street, and tells you what's wrong with it."}],
  sit:"Pickled herring, boiled potatoes, and Uncle Lars. He puts the largest fish on your plate and folds his arms to watch. Hannah made the table. She tells you which leg gave her trouble.",
  again:"Herring again. Lars gives you the largest one without looking up, which Hannah says is a great compliment.",
  quiet:"Lars falls asleep in his chair with his boots on. You and Hannah wash up without a word, and it's the best part of the evening.",
  no:{life:"“I can work,” says Hannah. “I can work for two. I will not work for two all my life. No.”",
   trust:"“I would build on you,” says Hannah, “and you are not always there. No.”",
   heart:"“No,” says Hannah. “I looked for it. I looked properly. It is not there, and I will not tell you it is.”"},
  family:{work:"Lars holds up his own two hands, scarred and enormous, and then points at yours. You don't need the Swedish.",name:"Lars says a great deal, quickly. “He has heard about you at the coal yard,” says Hannah. She doesn't tell you what.",cold:"Lars gets up and takes your plate away, though you haven't finished."}},
 maggie:{
  glad:[{no:[],txt:"“Say that again,” says Maggie, “I want to see if your ears go red.” They do. She has to turn round for a minute. “Come to dinner, then. I'll let Mam cook. I want you alive for it.”"}],
  wait:{life:[{no:[],txt:"She laughs, but it doesn't last. She counts something on her fingers, down where she thinks you can't see. “Boots,” says Maggie. “It's always boots. Four-year-olds, I tell you.”"}],
   trust:[{no:[],txt:"She laughs, but it doesn't last. “Tommy asked me on Sunday was it today you were coming,” she says. “He asks every day, mind. It's not you.”"}],
   own:[{no:[],txt:"She laughs, but it doesn't last. A man goes by whistling, slapping a pack of cards against his palm. She watches him all the way into the saloon. “What were we saying?” says Maggie."}],
   heart:[{no:[],txt:"“You're a desperate man,” says Maggie. She pats your cheek. “There's two of us, you know,” she says. “People forget to count.”"}]},
  far:[{no:[],txt:"“Ah, stop,” says Maggie. “You'll have me laughing in the street.” She squeezes your arm so it doesn't sting, and tells you what the priest said to the undertaker."}],
  sit:"Mrs. Keane has cooked, thank God. Tommy has saved you the seat beside his, and put a rock on it so nobody would take it. Everyone waits to see what you'll do about the rock.",
  again:"There's a different rock on your chair. “He's been choosing since breakfast,” says Maggie.",
  quiet:"Tommy goes to bed in stages. You're needed for two of them. When you come back down, Maggie's sitting on the stairs in the dark, and she says it's nothing, it's just the smoke.",
  no:{life:"“I've been poor with a man I loved,” says Maggie. “It ate him. I won't watch it twice. No.”",
   trust:"“If it was only me,” says Maggie. “But he sits on that step and waits for you. No.”",
   own:"“I buried a gambling man,” says Maggie. There isn't a joke anywhere in her face. “No. Not another. No.”",
   heart:"“No,” says Maggie. “I'd make you laugh and you'd make me laugh, and one day it'd be quiet, and then what? No, love.”"},
  family:{work:"“And what would the three of them eat?” says Mrs. Keane. “Your good intentions?”",name:"“They know you at Shea's,” says Mrs. Keane. “They know you a lot of places.”",cold:"“I've had one son-in-law I couldn't warm to,” says Mrs. Keane. “I was right about him, too.”"}},
 lillian:{
  glad:[{no:[],txt:"She honks. A pigeon takes off. “Oh! Oh, you'll have to come to dinner. Pa will talk about hogs, and Mama will faint, and I'll sit there and I'll know.” She claps both hands to her face. “I'll know the whole time!”"}],
  wait:{life:[{no:[],txt:"“Oh!” says Lillian. She goes quiet, and you can see her adding something up. She's very quick at it. “It's nothing,” she says. “I do it with everything. I did it with the soup.”"}],
   trust:[{no:[],txt:"“Oh!” says Lillian. She winds her glove button round and round. “I tell Mama you're only late,” she says. “She has such a way of looking at the clock.”"}],
   heart:[{no:[],txt:"“Oh!” says Lillian, and then, “As Plato says,” and then she can't think what he says. She looks at you as if you might help."}]},
  far:[{no:[],txt:"“How droll!” says Lillian, in the voice the tutor taught her. Then, in her own: “Oh, please don't. It's been so nice.”"}],
  sit:"There's a swan made of ice, and it's dripping into the salmon. Big Ed carves. Mrs. Shaw says “Prairie Avenue” four times before the soup is gone. Lillian catches your eye over the swan, and has to hide in her napkin.",
  again:"No swan this time. Big Ed says it cost more than a hog and did less. Lillian has saved you the chair where you can see her laugh.",
  quiet:"Big Ed shows you the telephone. He shouts into it, though there's nobody he knows to ring. Lillian laughs the whole way to the door and doesn't cover her mouth once.",
  no:{life:"“I did the sums,” says Lillian. “I didn't want to. I did them four times.” She wipes her nose on a lace glove. “No.”",
   trust:"“I told everybody you'd come,” says Lillian, very low. “And they were so kind to me about it. No.”",
   heart:"“No,” says Lillian. No Plato, no French. “I think you like the girl who's trying so hard. I'm tired of her.”"},
  family:{work:"“What do you turn over in a year?” says Big Ed. You tell him. He waits, as if there might be more of it.",home:["“You're in a boarding house, son,” says Big Ed. “I started in one. I didn't start with a wife in it.”","“It's a start, son, that place of yours,” says Big Ed. “Come back when it's a finish.”"],name:"“I buy a hog, I look at its teeth,” says Big Ed. “I looked at yours. I asked around.”",cold:"“I like a fella or I don't,” says Big Ed. “I keep waiting to, with you.”"}},
 addie:{
  glad:[{no:[],txt:"“Hm,” says Addie. She takes out the little red book, looks at you, and puts it away without writing anything. “Dinner first,” she says. “Father thinks better sitting down. So do I. Come hungry.”"}],
  wait:{life:[{no:['street'],txt:"“Hm,” says Addie. She squares the edge of a newspaper with one finger. “Father was twenty years getting that porch,” she says. “He still goes out and looks at it.”"},
   {no:[],txt:"“Hm,” says Addie. She smooths a crease out of her glove with one finger. “Father was twenty years getting that porch,” she says. “He still goes out and looks at it.”"}],
   trust:[{no:[],txt:"“Hm,” says Addie. Out comes the little red book. She writes something short, blows on the ink, and smiles at you very nicely. “Go on,” she says."}],
   heart:[{no:[],txt:"“Hm,” says Addie. “You're ahead of yourself.” But she's holding your arm more tightly than she was. “I'd like to see you a few more Sundays. In different weather.”"}]},
  far:[{no:[],txt:"Addie gives you a long, level look, and gets out the red book. “Spell your name for me,” she says. It takes you a moment to see she's teasing, and another to see she isn't changing the subject by accident."}],
  sit:"The Monroes' table has a white cloth and a second table beside it for the food that won't fit. Mr. Monroe says a grace that mentions you by name. Addie keeps her eyes shut a moment longer than everybody else.",
  again:"The Monroes' table. Mrs. Monroe has made the dish you had two helpings of last time. She says it's a coincidence.",
  quiet:"Mr. Monroe reads aloud from the newspaper, and argues with it. You and Addie end up on the porch. She doesn't say a word about the evening, which from her means it went well.",
  no:{life:"“They built all this so that I'd start from here,” says Addie. “Not from the bottom of the hill again. No. I'm sorry.”",
   trust:"She opens the red book and turns it round so that you can read it. The dates are all there. “No,” says Addie.",
   heart:"“No,” says Addie. “It'll cost us both a great deal, and I'd have to be certain. I'm nearly certain. That isn't enough for this.”"},
  family:{work:"“It'll be hard enough for the two of you,” says Mr. Monroe. “It can't be done on a wage that stops when the weather does.”",home:"“I'd want her under her own roof,” says Mr. Monroe. “Landladies have a way of finding there's no room.”",name:"“A good name is about all they can't take from us,” says Mr. Monroe. “I've asked about yours.”",cold:"“I can't find what you stand on,” says Mr. Monroe. “I've sat across from you, and looked for it.”"}},
 jo:{
  glad:[{no:[],txt:"For a second there's no actress there at all. Then she's back. “Well, you'd better buy me dinner,” says Jo. “Nobody asks Jo Kessler anything on an empty stomach.” Her hand's shaking. She puts it in your pocket."}],
  wait:{trust:[{no:[],txt:"“Pretty line,” says Jo. She lights a cigarette and lets it burn. “The stage door boy used to run and tell me who was waiting. He's stopped running.” She shrugs. “He's got bad knees.”"}],
   own:[{no:[],txt:"“Pretty line,” says Jo. She takes your lapel between two fingers, feels the cloth, and lets it go. “You look like the front row,” she says."}],
   heart:[{no:[],txt:"“Pretty line,” says Jo. “I've had it said better, and by men with trains to catch.” But she's looking at you sideways. “Stay for the late show sometime. The one after the show.”"}]},
  far:[{no:[],txt:"Jo laughs, a big one, straight to the balcony. “Oh, honey,” she says, and passes you a pickle."}],
  sit:"The cheap German place, after hours. They've pushed two tables together for just the two of you. Jo's still got paint behind one ear. She's ordered everything on the board, and she isn't eating it.",
  again:"The same table. The waiter brings two beers without asking and winks at Jo, and she tells him where he can put it.",
  quiet:"The band packs up around you. Jo sings the last one herself, under her breath, with her chin on her fist, to nobody but the pickle jar and you.",
  no:{trust:"“No,” says Jo. “I know what it looks like when they start not coming. I've seen that show.”",
   own:"“You came dressed for the boxes,” says Jo. “They come round after, those fellas. They've all got a ring in one pocket and a wife in the other. No.”",
   heart:"“No,” says Jo. “There's a piece of me you haven't met. She's got my nose. If you'd wanted to know, you'd know.”"}},
 isabel:{
  glad:[{no:[],txt:"Isabel nods. She doesn't say anything for a while. “Thursday,” she says, or you think she does; then she shakes her head and starts again. “Come to dinner. Any day.” From her, it's a speech."}],
  wait:{life:[{no:[],txt:"Isabel looks at you for some time. “Ezekiel eats a great deal,” she says."}],
   trust:[{no:[],txt:"Isabel looks at you. “Ezekiel hears the gate,” she says. “He puts his ears up. Then he puts them down.”"}],
   heart:[{no:[],txt:"Isabel looks south, for some time. There's nothing there to look at. “Not here,” she says. You aren't sure what she means by it, and she doesn't explain."}]},
  far:[{no:['door'],txt:"Isabel says nothing. She does up a glove button that wasn't undone, and walks on a little ahead."},
   {no:[],txt:"Isabel says nothing. She does up a glove button that wasn't undone, and looks out at the road."}],
  sit:"Silas Crane has the newspaper up between himself and the soup. Mrs. Crane does the talking for five. Isabel has moved her chair, you notice, about four inches toward yours. It must have made a dreadful noise.",
  again:"The newspaper, the soup, Mrs. Crane. Isabel's chair is already where it ought to be.",
  quiet:"After the coffee, Isabel gets up and walks out. She's waiting in the stable with a lantern. You stand there with her and the horses for a good half hour. Nobody says anything. It's lovely.",
  no:{life:"“I'd have to sell him,” says Isabel. You understand, after a moment, that she means the horse. “No.”",
   trust:"“You didn't come,” says Isabel. “I was at the gate.” She shakes her head.",
   heart:"“No,” says Isabel. She tries to go on, and can't find it. “You never asked where,” she says at last."},
  family:{work:"“Four grades of wheat,” says Silas Crane, from behind the paper. “I know which you are.”",home:"“She has a stable,” says Silas Crane. “It's bigger than where you live.”",name:"“Heard of you,” says Silas Crane. He turns the page. “Pity.”",cold:"“You talk to me,” says Silas Crane, “like a man selling something.”"}}
};
/* What's between you and a yes: how much more she'd have to like you, and why she doesn't.
     own    something about you puts her off for good reason (her mind row in TRAITS raises her bar)
     life   she likes you enough, but not for the life you could give her
     trust  you've left her waiting, turned up dirty, let her pay, or been seen with someone else
     heart  she just isn't there yet */
const LET_DOWN=/^(stood|dirty|broke|jealB?)\d/;
function inTheWay(id){
  const w=S.women[id];
  if(herBar(id)>TRAITS[id].yes)return 'own';
  if(liking(id)>=herBar(id))return 'life';
  return w.notes.some(n=>LET_DOWN.test(n.k))?'trust':'heart';
}
/* How she takes it when you say you mean to ask: 'glad' | 'wait' | 'far'. */
const leaning=id=>herYes(id)?'glad':likingNeeded(id)-liking(id)<=TUNING.herAnswer.close?'wait':'far';
const saysToAsking=id=>{const how=leaning(id),D=DINNERS[id];return how==='wait'?D.wait[inTheWay(id)]:D[how]};

/* Days she can have you to dinner, once you're invited. */
const dinnerSlots=id=>!S.women[id].invited?[]:[[6,1,'tea'],[3,2,'dinner']].map(([day,blk,meal])=>
  ({days:[day],blks:[blk],kind:'dinner',meal,later:1,label:`${WD[day]} ${BL[blk].toLowerCase()} — ${meal} with ${noFamily(id)?WOMEN[id].first:'her family'}`}));

/* The evening itself. */
function dinner(d,start){
  const id=d.who,w=S.women[id],D=DINNERS[id],first=WOMEN[id].first,scenes=PROP[id](w),asking=scenes.pop();
  let asked=false,answer=null;
  const evening=()=>runScene(id,[
    ...(w.dined?[]:scenes),   // her family only sounds you out once
    giftStage(id),
    ()=>({txt:noFamily(id)?`The plates are cleared. ${first} looks at you across the table.`:`The plates are cleared. For a moment nobody says anything, and ${first} is looking at you.`,opts:[
      {t:noFamily(id)?'Ask her to marry you.':'Ask for her hand.',tags:['lasting'],fx:()=>{asked=true},r:''},
      {t:'Just enjoy the evening.',r:D.quiet}]}),
    ()=>asked?asking:null,
    ()=>{if(!asked)return null;answer=decide(id);const said=answerText(id,answer);   // her reasons, before the answer changes anything
      settleAnswer(id,answer);
      return {txt:said,opts:[{t:accepted(answer)?'Take her hand.':'Leave with your hat in your hands.',r:''}]}}
  ],()=>{
    w.dined=true;
    if(accepted(answer))return vows(id);
    if(answer){closeOv();return aloneNow()}
    afterDate(id);
  },{quiet:()=>asked,start,at:'dinner'});
  choose(`${d.meal==='tea'?'Tea':'Dinner'} with ${noFamily(id)?first:`${first}’s family`}`,w.dined?D.again:D.sit,[{t:'Continue',f:evening}]);
}
const accepted=answer=>answer==='yes'||answer==='elope';
function answerText(id,answer){
  const D=DINNERS[id];
  if(answer==='yes')return RES[id][0];
  if(answer==='no')return D.no[inTheWay(id)];
  /* home: [while you're at the boarding house, once you've moved somewhere that still won't do] */
  const said=D.family[familyCheck(id).why],why=Array.isArray(said)?said[myHome()==='boarding'?0:1]:said;
  return answer==='veto'?`${why}<br><br>${RES[id][1]}`:`${why}<br><br>That's a no. ${WOMEN[id].first} takes your hand anyway. “Then we'll go without their blessing.”`;
}
