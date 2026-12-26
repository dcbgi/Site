/* ---------- Nora ----------
   An option's `then` is what she says next if you pick it, so a question leads
   somewhere before the talk moves on. Openers that lead on are questions: they
   count toward how the talk went, not toward charm. */
const NORA_JOBS={telegraph:['“I work a telegraph key.”','“Then you hear every secret in Chicago,” she says. “And you\'ve been letting me talk about gloves?”'],
 clerk:['“I’m a clerk. Here, as it happens.”','“I know that, silly. I\'ve seen you give change.” She grins. “I meant when you\'re not.”'],
 bartend:['“I tend bar.”','“So you get them after I do,” she says. “Mine are ruder, I\'ll bet you.”'],
 dock:['“I load freight on the docks.”','“That explains the shoulders,” she says, and then looks as if she wishes she hadn\'t.'],
 smithy:['“I swing a hammer at the smithy.”','She turns your hand over to look at it. “So you do.”']};
/* What she's looking for. Comes up at the counter or out together, once. */
const NORA_LOOKING={out:1,when:w=>!hasNote(w,'looking'),txt:"A couple goes by, dressed to the nines. Nora watches them all the way past. “She was a shopgirl, you know. It was in the paper.”",opts:[
   {t:'“Is that what you’re looking for?”',e:1,note:['looking','Looking for a man on his way up, who will take her with him. She won\'t be poor again.'],r:"She gives you a sharp look, and then decides to answer.",
     then:{txt:"“I'll tell you the truth, since you asked. I've done poor. I'm good at it, and I'm finished with it. I want a man who's going somewhere, and who doesn't leave me on the step when he gets there.”",opts:[
       {t:'“And if he isn’t there yet?”',e:1,r:"“Then he'd better be able to tell me how he means to do it.” She waits a second. “I can count, you know. I'd be a help.”"},
       {t:'“Does he have to be handsome?”',e:1,r:"“He has to be clean,” she says. “Handsome would be nice.” She's trying not to smile. “And he has to make me laugh. It's a long life.”"},
       {t:'“I mean to be that man.”',chk:['cha',12],e:1.5,r:"She looks at you for a long moment. “We'll see,” she says. It isn't a no."},
       {t:'“So it’s only the money.”',e:-1,r:"“Only.” She laughs, not very kindly. “You've never washed other people's sheets.”"}]}},
   {t:'“Good for her.”',e:1,note:['looking','Looking for a man on his way up, who will take her with him. She won\'t be poor again.'],r:"“That's what I say. Mam says it's grasping.” She lifts her chin. “I want a man who's going up in the world, and I mean to go with him. I'm not ashamed of it.”"},
   {t:'“I wonder if they’re happy.”',e:0,r:"“In that coat?” says Nora."},
   {t:'“She married him for his money.”',e:-1,r:"“And what did he marry her for? Nobody ever asks that.”"}]};
/* What she likes about you, from how she really sees you, and what gives her
   pause. She says something new only when her favorite thing about you changes. */
const NORA_LIKES={
 looks:['Likes how I look.','“You\'re nice to look at,” she says. “I\'m only being honest. I watched two girls look at you just now, and I thought, well, he\'s with me.”'],
 charm:['Likes the way I talk to her.','“You talk to me as if I\'m somebody,” she says. “Most of them talk to the gloves.”'],
 funny:['Likes that I make her laugh.','“You make me laugh,” she says. “I was in a foul mood on Tuesday, and I thought of something you\'d said, and I had to go and stand in the stockroom.”']};
const noraBest=w=>{firstImpression(w);const v={looks:handsome('nora'),charm:w.charm,funny:w.funny};return Object.keys(v).sort((a,b)=>v[b]-v[a])[0]};
function noraView(w){
  const k=noraBest(w),rich=worth()>=40;addNote(w,'likes_'+k,NORA_LIKES[k][0]);
  return {txt:"She's been quiet for a minute, looking at you sideways. “I was trying to work out what it is about you,” she says.",opts:[
    {t:'“And what is it?”',e:1,r:NORA_LIKES[k][1],then:{
      txt:rich?"“And you've put something by,” she adds. “You didn't boast of it. I noticed that, too.”":"“I'll tell you what worries me, as well,” she says. “You're not a rich man. I'm not saying it to be cruel. I'm saying I think about it.”",
      opts:rich?[
        {t:'“I’ve plans for it.”',e:1,r:"“Have you?” She moves her chair closer. “Tell me. All of it. With numbers.”"},
        {t:'“I’d sooner spend it on you.”',e:0,r:"“Don't you dare,” she says. “Not all of it.”"},
        {t:'“Is that why you like me?”',e:-1,r:"“I just told you why I like you.” She sounds a little hurt."}]:[
        {t:'“I’m not finished yet.”',e:1,r:"“No,” she says slowly. “I don't think you are.”"},
        {t:'Tell her exactly how you mean to get ahead.',chk:['acu',12],e:1.5,r:"She asks three questions, all of them good ones. By the end she's planning it with you."},
        {t:'“Then find a rich one.”',e:-1,r:"“I might,” she says. She doesn't take your arm on the way out."}]}},
    {t:'“I’ve been wondering the same about you.”',e:1,r:`She laughs. “That's easy. I'm marvelous.” Then: ${NORA_LIKES[k][1]}`},
    {t:'“Don’t strain yourself.”',e:0,r:`“Hush. I'm paying you a compliment.” She takes a breath. ${NORA_LIKES[k][1]}`}]};
}
/* Her own answer to each gift, and what she says after. */
const noraGift=(g,v)=>({
 hat:hasNote(S.women.nora,'hat')?"She lifts the lid and stops breathing. “It isn't the one in the window?” It isn't. “Good,” she says. “That one I'm buying myself.” Then she puts yours on, and won't take it off.":"She lifts the lid and stops breathing. She puts it on, finds herself in the nearest window, and stands there. “Who's that?” she says softly.",
 gloves:"She doesn't open them like a present. She checks the seams first. Then she looks up. “These are the good ones. I've sold a hundred pairs of these.” She draws one on, slowly. “Nobody's ever sold them to me.”",
 perfume:"“French,” she reads. She touches the stopper to one wrist, and then holds that hand a little away from herself, as if it belonged to someone richer. “I'm never washing this arm.”",
 opera:"She reads the tickets twice. “The opera. The Ashfords have a box there.” She puts them inside her glove, against her palm. “I'll need to do something about my hair.”",
 novel:"She turns it over to see how it starts. “Oh, he's a baron, this one.” She's three lines in before she remembers you. “Sorry. Thank you. Sorry.”",
 dance:"“Dancing!” She does a turn on the spot. “My sisters will be sick with envy. I'm going to tell them at supper.”",
 poetry:"She opens it with clean fingers. “Is it worth a lot?” she asks, and goes red. “I didn't mean that. It's beautiful. But is it?”",
 pin:"“A rolling pin.” She holds it a moment. “Mam will be glad of it,” she says. You have the feeling it won't be mentioned again.",
 cook:"“A cookbook.” She turns a page. “One day I mean to have someone to give this to,” she says. “A cook, I mean.”",
 sci:"“Rocks,” she says. She looks inside, in case there's something else in it. “Is it the expensive kind of rock?”",
 compass:"“What's it for?” You tell her. “So I'd know which way I was going.” She considers that. “I know which way I'm going. But it's a nice bit of brass.”"
}[g]);
const noraGiftThen=(g,v)=>v>=1?{txt:"She keeps touching it, to be sure it's still there. “What made you think of me?”",opts:[
   {t:'“You should have fine things.”',e:1,r:"“I should,” she agrees. Then her voice goes a bit strange. “You're the only one who's ever said so.”"},
   {t:'“I listen when you talk.”',e:1,r:"She hasn't got a joke ready for that. “I'd noticed,” she says."},
   {t:'“It was on sale.”',chk:['hum',11],e:1.5,r:"“It was NOT.” She shoves you. “I know what everything on that street costs.”"},
   {t:'“You owe me one now.”',e:-1,r:"Her hand comes away from it. “I see,” she says."}]}:null;
const N_TOPICS=[
 {learn:["bored", "Gets bored at the counter. Lights up when someone interesting comes in."],txt:"Nora is restacking gloves that don't need restacking. “Back again? People will talk.”",opts:[
   {t:'“Let them.”',e:1,r:"“Ooh.” She likes that."},
   {t:'“Slow afternoon?”',e:1,r:"“There are nineteen buttons on that coat. I've counted them three times.”",
     then:{txt:"She leans on the counter. “Talk to me about something. Anything that isn't gloves.”",opts:[
       {t:'“What would you be doing if you weren’t here?”',e:1,r:"“Sitting down.” Then she thinks about it properly. “Shopping here. On your side of the counter.”"},
       {t:'“Nineteen? I make it eighteen.”',chk:['hum',10],e:1.5,r:"She actually turns around to check. Then she swats you with a glove, laughing."},
       {t:'Tell her the strangest thing you saw this week.',chk:['cha',11],e:1,r:"She props her chin on her hand and makes you tell it twice."},
       {t:'“At least it’s honest work.”',e:-1,r:"“So is digging a ditch.”"}]}},
   {t:'“I needed gloves.”',e:0,r:"“You have gloves on.”"},
   {t:'Tell her the gossip you overheard on the omnibus.',chk:['cha',11],e:1,note:['gossip','Loves gossip, especially about society families.'],r:"She leans right over the counter. “Tell me everything.”"}]},
 {learn:["novels", "Reads penny romance novels under the counter."],txt:"She's reading a penny romance under the counter. She slaps it shut when she sees you.",opts:[
   {t:'“What’s it about?”',e:1,r:"“A governess and a duke. He's very rude. She's very brave.” She sighs happily.",
     then:{txt:"“My sister says nobody talks like that. ‘Unhand me, sir.’” She finds her page again. “I say somebody should.”",opts:[
       {t:'“Why do you like the rude one?”',e:1,r:"She has to think. “Because he listens to her. Nobody else in the book does.”"},
       {t:'Read the duke’s next line aloud, very badly.',chk:['hum',11],e:1.5,r:"“Stop. Stop! He'll hear!” She's laughing too hard to take the book back."},
       {t:'“Does she get him in the end?”',e:1,r:"“I'm on page ninety. If you know, and you tell me, I'll never speak to you again.”"},
       {t:'“Real life isn’t like that.”',e:-1,r:"“I sell gloves for a living,” she says. “I'm aware.”"}]}},
   {t:'“Caught you.”',e:1,r:"“You saw nothing.” She tucks it in her apron."},
   {t:'“Those books rot your brain.”',e:-1,r:"“Then mine's rotted. Good day.”"},
   {t:'Guess the ending, perfectly.',chk:['acu',11],e:1.5,r:"“You've READ it?” She's scandalized and thrilled."}]},
 {learn:["customers", "Resents the rich ladies she serves, but studies them closely."],txt:"A grand lady sweeps out after making Nora fetch eleven pairs of gloves. Nora's smile drops like a stone.",opts:[
   {t:'“Are you all right?”',e:1,r:"“Oh, I'm grand.” She starts putting eleven pairs of gloves away.",
     then:{txt:"“She asked my name,” Nora says to the drawer. “Then she called me Mary. They all do. It's easier for them.”",opts:[
       {t:'“Well, it’s Nora.”',e:1,r:"“It is.” The smile that comes back is the real one."},
       {t:'“What do you do when they do that?”',e:1,r:"“I watch how she holds her parasol. How she says ‘charge it.’” She shuts the drawer. “She thinks I'm only standing there.”"},
       {t:'“Next time, call her Mary.”',chk:['hum',11],e:1.5,r:"She claps a hand over her mouth. “Oh, don't. Now I'll want to.”"},
       {t:'“I’d have said something.”',e:-1,r:"“And I'd have been out on State Street by supper.” She isn't angry. Just tired."}]}},
   {t:'“She’d be nothing without her husband’s money.”',e:1,r:"“Exactly!” Then, guiltily: “Don't tell anyone I said exactly.”"},
   {t:'Do your own impression of the lady.',chk:['cha',12],e:1.5,r:"Nora has to hide behind a display of muffs."},
   {t:'“The customer’s always right.”',e:-1,r:"“Spoken like a man who's never stood here for ten hours.”"}]},
 {out:"“You know the feathered hat in the front window at the store?” Nora says. “I'm saving for it. Don't laugh.”",learn:["hat", "Saving for the feathered hat in the front window."],txt:"She catches you looking at the front window. “The feathered hat? I'm saving for it. Don't laugh.”",opts:[
   {t:'“It was made for you.”',e:1,r:"She glows. “Was it? I think so too.”"},
   {t:'“How long have you been saving?”',e:1,r:"“Months. And a couple more, if Mam doesn't need it for something.”",
     then:{txt:"“It's silly,” she adds quickly. “It's only a hat.”",opts:[
       {t:'“Where will you wear it first?”',e:1,r:"She has clearly thought about this. “Down State Street. Right past the store window. Slowly.”"},
       {t:'“It isn’t silly if you want it.”',e:1,r:"She looks at you a moment longer than she needs to."},
       {t:'“I could buy it for you.”',e:-1,r:"“No.” It comes out sharp, and she softens it. “I want to have bought it.”"},
       {t:'“It is a little silly.”',e:-1,r:"“Well, I can say it.”"}]}},
   {t:'“That’s a lot of feathers.”',e:-1,r:"“It's exactly the right amount of feathers.”"},
   {t:'“The bird would want you to have it.”',chk:['hum',11],e:1.5,r:"She laughs so hard that people look over."}]},
 {learn:["ambition", "Good at running things. Wants more than the glove counter."],txt:"She's showing a new girl how to fold gloves, bossing her kindly but completely.",opts:[
   {t:'“You’ll be running this place in a year.”',e:1.5,r:"She blinks. “...Do you think so?” She stands a little straighter."},
   {t:'“Who taught you all that?”',e:1,r:"“Nobody. That's how I know what to tell her.”",
     then:{txt:"She watches the new girl go. “There's a woman on the third floor who does the buying,” she says, quieter. “A woman! She goes to New York twice a year and picks what everybody wears.”",opts:[
       {t:'“You’d be good at that.”',e:1,r:"“I would,” she says, surprised, as if nobody had ever agreed with her before."},
       {t:'“What would you pick?”',e:1,r:"“Color. Everything up there is brown.” It's a good five minutes before she remembers she's at work."},
       {t:'“New York’s a long way.”',e:0,r:"“That's rather the point of it.”"},
       {t:'“You’ll be married long before that.”',e:-1,r:"“And then what?” she says. “I stop wanting things?”"}]}},
   {t:'Wait quietly until she’s done.',e:0,r:"“Sorry. Training.” She seems pleased you waited."},
   {t:'“Bit bossy, aren’t you?”',e:-1,r:"“Someone has to be.” Cold."}]},
 {learn:["works", "Works ten-hour days on her feet, six days a week."],txt:"The afternoon rush. She's run off her feet, three customers at once.",opts:[
   {t:'Wait, and ask how she’s holding up when it’s over.',k:'know',e:1,r:"It takes a while. She spots you still standing there, and shakes her head.",
     then:{txt:"She leans on the counter and eases one foot out of its shoe. “Ten hours a day, six days a week. Don't look at my stockings.”",opts:[
       {t:'“What do you do with the seventh?”',e:1,r:"“Mass. Then the washing. Then I lie on the floor with my feet up the wall, and my sisters step over me.”"},
       {t:'Stand where the floorwalker can’t see her feet.',e:1,r:"She notices. She doesn't say so, but she notices."},
       {t:'Study the ceiling with enormous interest.',chk:['hum',10],e:1.5,r:"“You're ridiculous,” she says, giggling. The shoe stays off."},
       {t:'“You could find something easier.”',e:-1,r:"“Could I? Where? I'll get my coat.”"}]}},
   {t:'Carry a stack of boxes to the wrapping desk for her.',chk:['mig',10],e:1,r:"“My hero,” she says, mostly joking."},
   {t:'Buy something small to help her sales count. (50¢)',req:()=>S.money>=.5,e:1,fx:()=>{S.money-=.5},r:"She rings it up with a wink. “Every sale counts.”"},
   {t:'Keep talking to her through it.',e:-1,r:"The floorwalker glares. So does Nora."}]},
 {out:1,learn:["society", "Reads the society pages every day. Knows every rich family in Chicago."],txt:"“Did you read about the Ashford ball?” she whispers. “It was in the paper.”",opts:[
   {t:'“No. Tell me.”',k:'know',e:1,r:"She does, in thrilling detail, down to the color of the punch.",
     then:{txt:"“I know who every one of them is,” she finishes. “And not one of them knows who I am. Isn't that funny?”",opts:[
       {t:'“I’d sooner know you.”',e:1,r:"“Flatterer.” But she's gone pink."},
       {t:'“Which of them would you want to be?”',e:1,r:"She doesn't even have to think. “The eldest. She has the house, the carriage and her own account at the store.”"},
       {t:'“Does it bother you?”',e:1,r:"“Not today,” she says. “Ask me on a Monday.”"},
       {t:'“It’s a little sad.”',e:-1,r:"“I said funny.”"}]}},
   {t:'Mention a detail she missed.',chk:['acu',11],e:1.5,r:"“No! The SECOND daughter?” She grabs your sleeve."},
   {t:'“I don’t read the society pages.”',e:0,r:"“Then I'll have to read them for you.”"},
   {t:'“Waste of good ink.”',e:-1,r:"Her face closes. “Some of us like to dream, you know.”"}]},
 {out:1,txt:"“You ask a lot of questions,” Nora says. “My turn. What do you do with yourself all day?”",get opts(){
   const jobs=Object.keys(NORA_JOBS).filter(k=>S.hired[k]).slice(0,2);
   return [...(jobs.length?jobs.map(k=>({t:NORA_JOBS[k][0],e:1,r:NORA_JOBS[k][1]})):[{t:'“I’m looking for work.”',e:0,r:"“So is half of Bridgeport.” She doesn't say it unkindly."}]),
     {t:'“What would you guess?”',e:1,r:"She looks you up and down. “Something where they don't let you talk,” she decides. “You've been saving it up.”"},
     {t:'“Mostly I wait to see you again.”',chk:['cha',12],e:1.5,r:"“That's a terrible line,” she says. She's smiling, though."},
     {t:'“Nothing worth telling.”',e:-1,r:"“Well,” she says, a bit let down. “I asked.”"}]}},
 {out:1,learn:["thousand","Has already planned how she'd spend a thousand dollars, down to the cent."],txt:"“If somebody handed you a thousand dollars,” Nora says, “what's the first thing you'd do?”",opts:[
   {t:'“You first. You’ve thought about it.”',e:1,r:"“A house for Mam, with a laundry room she never has to set foot in. Then a coat with a fur collar. Then I'd come into the store and make him fetch me gloves.” She means the floorwalker.",
     then:{txt:"“That leaves four hundred and twelve,” she adds. She has done the sum.",opts:[
       {t:'“What’s the four hundred for?”',e:1,r:"“To have,” she says. “Just to have it, and not need it. Can you imagine?”"},
       {t:'“Eleven pairs, I hope.”',chk:['hum',10],e:1.5,r:"“Twelve,” she says, with great satisfaction. “And I'd buy none.”"},
       {t:'“I’d like to see that.”',e:1,r:"“You could hold my coat.”"},
       {t:'“Money doesn’t make you happy.”',e:-1,r:"“People only say that when they've got some.”"}]}},
   {t:'“Put it to work, and make it two thousand.”',e:1.5,r:"She stops and looks at you as though you'd just come into focus. “Go on,” she says."},
   {t:'“Spend it all on you.”',e:1,r:"“Now you're talking.” She laughs, but she's pleased."},
   {t:'“Give it away.”',e:-1,r:"“To who?” she says. “I'm right here.”"}]},
 NORA_LOOKING
];
const noraAsk=w=>{if(likes(w,'call'))w.canAsk=true};
function noraMeet(){
  const w=S.women.nora;w.met=true;addNote(w,'where','Works the glove counter at the State Street store, afternoons, Monday to Saturday.');
  runScene('nora',[
   Math.random()<.5?{learn:["fine", "Loves fine things. Tried on the $8 gloves when no one was looking."],txt:"At the glove counter, a red-haired shopgirl has slipped on the most expensive pair in the case and is admiring her hands in the mirror. She sees you and freezes.",opts:[
     {t:'“They suit you.”',e:1,r:"She flushes, pleased. “Don't they? Eight dollars. Imagine.”"},
     {t:'Pretend you didn’t see.',e:1,r:"She whips them off. “Thank you,” she whispers."},
     {t:'“Should you be doing that?”',e:-1,r:"Her chin comes up. “Testing the merchandise, sir.”"},
     {t:'“I’ll tell the floorwalker you were testing the merchandise.”',chk:['hum',11],e:1.5,r:"She bursts out laughing. “That's exactly what I'd have said!”"}]}:{learn:["mimic", "Does wicked impressions of the customers."],txt:"At the glove counter, a red-haired shopgirl is in the middle of an impression of a departing customer: chin up, voice like a duchess with a head cold. She sees you and freezes.",opts:[
     {t:'Laugh.',e:1,r:"Relief floods her face. “Oh, thank God. I thought you were the floorwalker.”"},
     {t:'“Your secret’s safe with me.”',e:1,r:"“Is it now?” She looks you over. “We'll see.”"},
     {t:'“That’s unkind. She’s a customer.”',e:-1,r:"Her face goes stiff and polite. “Of course, sir.”"},
     {t:'Do an impression of her doing the impression.',chk:['hum',11],e:1.5,r:"She has to duck under the counter to stop laughing."}]},
   {txt:"She remembers herself and straightens up. “Can I help you, sir? Gloves? We've a kid leather that would make you look like a railroad baron.”",opts:[
     {t:'“Don’t I already?”',e:1,r:"She looks you over with real care. “Not yet.” A dimple."},
     {t:'“What’s your name?”',e:1,r:"“Miss Quinn.” She glances at the floorwalker. “Nora, when he isn't listening.”"},
     {t:'“I’ll take a pair.” ($2.50)',req:()=>S.money>=2.5,e:1,fx:()=>{S.money-=2.5},note:['spend','Lit up when I bought the expensive gloves.'],r:"She lights up and wraps them like a present."},
     {t:'“What part of town are you from?”',e:-1,note:['touchy','Touchy about where she comes from.'],r:"Her smile tightens. “The part that sells gloves.”"}]},
   {txt:"The floorwalker is drifting your way. She picks up a box and looks busy with it. “Quick, then,” she says under her breath. “Anything else?”",opts:[
     {t:'“May I come back and talk to you?”',e:0,r:"“It's a shop,” she says. “Anybody can walk in.” But she's smiling at the box."},
     {t:'“Would you let me take you to a show?”',e:0,fx:noraAsk,r:w=>w.canAsk?"“I might,” she says, very quickly. “I like vaudeville. When?”":"“I've known you five minutes!” She doesn't seem offended. “Come and talk to me again first.”"},
     {t:'Tip your hat and go.',e:0,r:"She watches you to the door."}]}
  ],()=>afterCasual('nora'));
}
function noraRepeat(){
  runScene('nora',[()=>pickTopic('nora',N_TOPICS),{txt:"She looks past your shoulder. “He's watching. I'll have to look busy in a minute.”",opts:[
     {t:'“Let me take you out.”',e:0,fx:noraAsk,r:w=>w.canAsk?"“I thought you'd never ask.”":"“Not yet,” she says. “I hardly know you. Come and talk to me again.”"},
     {t:'“I like talking to you.”',e:0,r:"“Well.” She straightens a box that's already straight. “You know where I am.”"},
     {t:'“I’ll let you get on.”',e:0,r:"“Come back,” she says. “And not for gloves.”"}]}
  ],()=>afterCasual('nora'));
}
/* An outing to her favorites: vaudeville or the ice cream parlor. */
function noraOut(venue){
  const w=S.women.nora,show=venue==='show',first=w.dates===0,where=show?'outside the theater':'at the ice cream parlor';
  const hello=first?{learn:["dress","Owns one good dress, and is very proud of it."],txt:`She meets you ${where} in a wine-colored dress with a lace collar. You can tell it's her best one. She waits to see if you'll say anything.`,opts:[
     {t:'“You look like you belong on Prairie Avenue.”',e:1,r:"She glows. “Do I? Really?”"},
     {t:'“That color suits you.”',e:1,r:"“Mam says it's too dark for me. I'll tell her you said so.”"},
     {t:'“Every head just turned. Did you see?”',chk:['cha',12],e:1.5,r:"She laughs and swats your arm, but she stands a little taller after that."},
     {t:'“Shall we go in?”',e:0,r:"“Yes. Fine.” She smooths the collar down herself."}]}
   :w.dates===1?{txt:`She's waiting ${where}. It's the same good dress, with a new ribbon at the collar. She watches to see if you notice.`,opts:[
     {t:'“That ribbon’s new.”',e:1.5,r:"“You noticed!” She's delighted. “Four cents. I sewed it on last night.”"},
     {t:'“I’ve been looking forward to this.”',e:1,r:"“Have you?” She takes your arm. “So have I, a bit.”"},
     {t:'“Shall we go in?”',e:0,r:"She touches the ribbon and says nothing about it."},
     {t:'“Isn’t that the dress from last time?”',e:-1,r:"Her face falls, then hardens. “It is.”"}]}
   :{txt:`She's ${where} before you are. She is never early. “Don't say a word,” she says.`,opts:[
     {t:'“How was your day?”',e:1,r:"“Long. A woman returned a glove. One glove.” She takes your arm. “It's better now.”"},
     {t:'Say nothing, very loudly.',chk:['hum',10],e:1.5,r:"She holds out for about four seconds before she starts laughing."},
     {t:'“I’m glad you’re here.”',e:1,r:"“Well,” she says. “Good.”"},
     {t:'“You’re early.”',e:0,r:"“I said not a word.”"}]};
  const gossip={learn:["society","Reads the society pages every day. Knows every rich family in Chicago."],txt:show?"At the intermission, she leans in and tells you, in a whisper, everything about the family in the box above you.":"Over strawberry ice, she leans in and tells you, in a whisper, everything about the family two tables over.",opts:[
     {t:'“How do you know all that?”',e:1,r:"“The society pages, silly. Every single day.”",
       then:{txt:"“It started as a game,” she says. “Then I thought, if I know how they do everything, I won't look a fool when...” She stops.",opts:[
         {t:'“When what?”',e:1,r:"“When it's my turn,” she says. She looks at you to see if you'll laugh."},
         {t:'“You’d do it better than they do.”',e:1,r:"“I'd tip better,” she says. But she's pleased."},
         {t:'“You want to be one of them?”',e:1,r:"“Yes,” she says, just like that. “Wouldn't you?”"},
         {t:'“People like us don’t get up there.”',e:-1,r:"“Speak for yourself,” she says, and goes back to watching them."}]}},
     {t:'Laugh along.',e:1,r:"“I knew you were wicked.”"},
     {t:'Add a scandal you read in the paper.',chk:['acu',12],e:1,r:"Her mouth falls open. “No! The Ashfords?”"},
     {t:'“Gossip is beneath you.”',e:-1,r:"“Is it.” Flat."}]};
  const family={txt:"“Mam's taking in laundry again,” she says, and then catches herself. “Never mind. That's nothing.”",opts:[
     {t:'“Tell me about your family.”',e:1,note:['family','Irish family in Bridgeport, eight in three rooms. She sends half her wages home and is ashamed of it.'],r:"Slowly, it comes out: Bridgeport, eight in three rooms, half her wages sent home. She watches your face the whole time.",
       then:{txt:"“Go on, then,” she says. “Say what you think.”",opts:[
         {t:'“I think they’re lucky to have you.”',e:1,r:"She doesn't answer right away. “Somebody should tell Mam that.”"},
         {t:'“What are your sisters like?”',e:1,r:"“Loud. Nosy. They can all dance, except the one who thinks she can.” She's smiling before she's finished."},
         {t:'“I’d like to meet them.”',e:1,r:"“Would you?” She gives you a sidelong look. “Wear something you don't mind getting jam on.”"},
         {t:'“I’m sorry.”',e:-1,r:"“Don't be sorry,” she says. “We eat.”"}]}},
     {t:'“I grew up with less.”',e:1,note:['family','Irish family in Bridgeport, eight in three rooms. She sends half her wages home and is ashamed of it.'],r:"She studies you. “Truly?” Something in her shoulders lets go, and she tells you: Bridgeport, eight of them in three rooms, half her wages sent home."},
     {t:'“You’d never guess it to look at you.”',e:-1,r:"She hears the pity in it. Her chin comes up. “Wouldn't you.”"},
     {t:'“Let’s not spoil the day.”',e:-1,r:"“No. Let's not.” She's quieter after."}]};
  const ballroom={learn:["ballroom","Dreams of a house with a ballroom someday."],txt:"“One day,” she says dreamily, “I'll live in a house with a ballroom.”",opts:[
     {t:'“What’s it like?”',e:1,r:"She shuts her eyes to look at it. “Yellow. With a floor you can see your face in.”",
       then:{txt:"“And a chair in every corner,” she goes on, “so nobody has to stand unless they like.”",opts:[
         {t:'“Who’s dancing?”',e:1,r:"“Everyone. Mam. The girls from the counter.” She opens one eye. “You, if you've learned how.”"},
         {t:'“You’d think of the chairs.”',e:1,r:"“Ten hours a day, I think about chairs,” she says, and laughs."},
         {t:'“And who sweeps it?”',e:-1,r:"She opens her eyes. “You do,” she says, “for asking.”"}]}},
     {t:'“You will.”',e:1,r:"“You sound so sure.”"},
     {t:'“I’ll build you one. Small, but with a chandelier.”',chk:['hum',11],e:1.5,r:"She laughs, but her eyes are shining."},
     {t:'“Ballrooms are drafty.”',e:-1,r:"“You have no romance in you at all.”"}]};
  const wants={txt:"“You know all about me now,” she says. “What do you want? Out of all of it, I mean.”",opts:[
     {t:'“I still think about that ballroom of yours.”',req:()=>hasNote(w,'ballroom'),e:1.5,r:"“You remembered that?” She's quiet for a second. “It's yellow,” she says. “In case you forgot.”"},
     {t:'“A home. People in it.”',e:1,r:"“Not eight of them in three rooms,” she says. “But yes.”"},
     {t:'“Enough money to stop counting it.”',e:1,r:"“Oh, that,” she says, with feeling. “Yes. That.”"},
     {t:'“I haven’t worked it out.”',e:0,r:"“Well, hurry up,” she says, not unkindly. “I have.”"}]};
  return [hello,
   ()=>first?gossip:pickTopic('nora',N_TOPICS,venue),
   giftStage('nora'),
   ()=>{if(!hasNote(w,'family'))return family;if(!hasNote(w,'looking'))return NORA_LOOKING;if(!hasNote(w,'ballroom'))return ballroom;if(!hasNote(w,'likes_'+noraBest(w)))return noraView(w);if(!hasNote(w,'wants')){addNote(w,'wants','Asked me what I want out of life.',true);return wants}return pickTopic('nora',N_TOPICS,venue)},
   ()=>{const p=partStage('nora')();return {...p,txt:"You walk her to the cable car. Neither of you hurries.",opts:[p.opts[0],{t:'“The best part was talking to you.”',e:1,r:show?"“Better than the show?” She thinks it over. “All right. Me too.”":"“Better than strawberry?” She thinks it over. “All right. Me too.”"},...p.opts.slice(1)]}}
  ];
}
