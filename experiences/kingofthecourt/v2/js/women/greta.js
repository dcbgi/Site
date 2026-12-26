/* ---------- Greta ---------- */
function gretaMeet(){
  let chased;
  const w=S.women.greta;w.met=true;addNote(w,'where','Works her family\'s bakery on the North Side, mornings, Monday to Saturday.');
  runScene('greta',[
   (chased=Math.random()<.5)?{learn:["fritz", "Her little brother Fritz is always in trouble."],txt:"You step into the bakery just as a young woman chases a small boy out the back door with a broom. She turns, flour on her nose, broom still raised. “We're open. What do you want?”",opts:[
     {t:'“Whatever won’t get me chased out with a broom.”',tags:['charming'],e:1,r:"She lowers the broom. Her mouth twitches. “Rye, then.”"},
     {t:'“Rye, please.”',tags:['charming'],e:1,r:"“Rye.” She leans the broom against the wall. “Sensible.”"},
     {t:'Point out the flour on her nose.',tags:['funny'],chk:['ner',11],e:1,r:"She swipes at it, glaring — then laughs at herself."},
     {t:'“Is he all right?”',e:0,r:"“Fritz? He's always all right. That's the problem.”"}]}:{txt:"A young woman behind the counter, sleeves rolled, flour to the elbow, sizes you up. “You're not from this street. What'll it be?”",opts:[
     {t:'“Whatever you’d recommend.”',tags:['charming'],e:1,r:"“The rye. Everyone who asks gets the rye.” She almost smiles."},
     {t:'“The cheapest loaf you’ve got.”',e:0,r:"“Honest. That's the day-old.” She wraps it without comment."},
     {t:'“I came for the bread, but I’ll stay for the conversation.”',tags:['charming'],chk:['cha',11],e:1.5,r:"She snorts — but she's grinning. “Bold. Fine. Stay a minute.”"},
     {t:'“Do you bake all this yourself?”',tags:['ask'],e:1,note:['four','Bakes from four in the morning. Her father takes the credit.'],r:"“Since four this morning. My father takes the credit.”"}]},
   {learn:["fritz", "Her little brother Fritz is always in trouble."],txt:(chased?"The boy darts back in":"A boy darts in")+" and swipes a roll. She cuffs him without looking. “Fritz! Pay or work.” She turns back to you. “Brothers. You have any?”",opts:[
     {t:'“Three sisters. I know the feeling.”',tags:['charming'],e:1,r:"“Then you know they eat everything.”"},
     {t:'“No. Just me.”',e:0,r:"“Lucky. Or lonely.” She shrugs."},
     {t:'“Charge him interest.”',tags:['funny'],chk:['hum',12],e:1.5,r:"“Interest!” She points a floury finger at you. “You sound like a Board of Trade man.” She's laughing."},
     {t:'“He looks like he’s worth more than a roll a day.”',tags:['funny'],e:1,r:"She laughs out loud. “Don't tell him that.”",note:['fritz','Her little brother Fritz is a thief and a menace. She adores him.']}]},
   {txt:"“Well. Bread's paid for. Anything else?”",opts:[
     {t:'“Might I call on you sometime?”',e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Sunday. After church. Papa will be home — he'll want a look at you.”":"“You've bought one loaf. Buy a few more first.”"},
     {t:'“Just the bread. Good day, Miss.”',e:0,r:"“Good day.” You catch her watching you go."}]}
  ],()=>afterCasual('greta'));
}
const G_TOPICS=[
 {learn:["knead", "Kneads dough like she’s fighting it. No patience for flattery."],txt:"She's kneading dough with both fists. “Back again. Either you love rye or you've got no sense.”",opts:[
   {t:'“Both.”',tags:['charming'],e:1,r:"“Honest, at least.”"},
   {t:'“It’s the best bread in Chicago.”',tags:['charming'],e:-1,r:"“Mm. Flattery doesn't get you a discount.”"},
   {t:'“I’m surveying the city’s bakeries. You’re winning.”',tags:['funny'],chk:['hum',11],e:1,r:"“Winning! Write that on a sign for me.”"},
   {t:'“I came to see you.”',e:0,r:"She pauses mid-knead. “...Did you.” Back to the dough."}]},
 {learn:["brothers", "Two little brothers, Fritz and Karl. She’s half sister, half mother to them."],txt:"Fritz is sulking on a flour sack in the corner, little Karl beside him. Greta rolls her eyes. “Papa caught him stealing sugar. Again.”",opts:[
   {t:'Sit down next to Fritz and ask him about it.',tags:['charming'],e:1,note:['brothers','Softens when I’m kind to her little brothers.'],r:"Fritz tells you the whole tragic saga. Greta watches you over the counter, arms folded, almost smiling."},
   {t:'Make Fritz laugh until he forgets he’s sulking.',tags:['funny'],chk:['hum',11],e:1.5,note:['brothers','Softens when I’m kind to her little brothers.'],r:"Fritz is howling. Greta throws a dishrag at both of you."},
   {t:'“He’ll grow out of it.”',tags:['charming'],e:1,r:"“He'd better. Sugar costs money.”"},
   {t:'Pay no attention to the boy.',e:0,r:"Fritz sticks his tongue out at your back."}]},
 {learn:["flour", "Haggles hard over flour prices. Watches every cent."],txt:"She's arguing with a flour supplier. “Three cents more a sack? Since when?”",opts:[
   {t:'Back her up: “The lady asked you a question.”',tags:['charming'],e:1,r:"The supplier grumbles off. “I had him,” she says. “But — thank you.”"},
   {t:'Mention that wheat futures fell on the Board of Trade this week.',tags:['charming'],chk:['acu',12],e:1.5,note:['flour','Flour prices worry her. She watches every cent.'],r:"The supplier goes pale. Greta stares at you. “How did you know that?”"},
   {t:'Stay out of it.',e:0,r:"She wins anyway. She always does."},
   {t:'“Just pay him, it’s only three cents.”',tags:['charming'],e:-1,note:['flour','Flour prices worry her. She watches every cent.'],r:"“Only three cents.” She says it the way you'd repeat a swear word."}]},
 {learn:["waste", "Hates waste, and hates making mistakes even more."],txt:"A whole tray of rolls has come out black. She's glaring at it like it insulted her mother.",opts:[
   {t:'“I’ll take the burnt ones. Waste not.”',tags:['charming'],e:1,note:['waste','Hates waste.'],r:"“...You'd eat those?” She bags them up, oddly touched."},
   {t:'“It happens to everyone.”',tags:['charming'],e:1,r:"“Not to me.” But her shoulders drop a little."},
   {t:'“They don’t look so bad.”',tags:['charming'],e:-1,r:"“They're charcoal. Don't lie to me.”"},
   {t:'Tease her: “So the great Greta Hoffmann is human.”',tags:['funny'],chk:['ner',11],e:1.5,r:"She points a wooden spoon at you. Then she laughs, really laughs."}]},
 {out:"She's humming under her breath. Some old German song.",learn:["sings", "Hums old German songs while she works."],txt:"She's humming under her breath while she shapes loaves. Some old German song.",opts:[
   {t:'Hum along, badly.',tags:['funny'],e:1,r:"She winces, then grins. “Terrible. Keep going.”"},
   {t:'“What’s the song?”',tags:['ask'],e:1,note:['sings','Sings with the German singing society on Sundays.'],r:"“Ach, an old one. I sing with the society on Sundays.” She goes a little pink."},
   {t:'Name the song.',tags:['charming'],chk:['acu',12],e:1.5,note:['sings','Sings with the German singing society on Sundays.'],r:"She stops short. “You know it?” For a moment she looks at you completely differently."},
   {t:'“You sing?”',e:0,r:"“Everyone sings. Not everyone admits it.”"}]},
 {out:"She unwraps a heel of bread from her bag and hands it to you. “Caraway rye. New recipe. Honest opinion.”",learn:["honest", "Wants honest opinions on her baking. Hates flattery."],txt:"She slides a heel of bread across the counter. “Caraway rye. New recipe. Honest opinion.”",opts:[
   {t:'“Delicious.”',tags:['charming'],e:-1,r:"“That's not an opinion, that's a word.”"},
   {t:'“Good — but it could use more salt.”',tags:['charming'],e:1,note:['honest','Wants honest opinions on her baking. Hates flattery.'],r:"She tastes it. Frowns. “...You're right. Damn.”"},
   {t:'“Better than your father’s.”',tags:['funny'],chk:['ner',12],e:1.5,r:"She glances over her shoulder, then grins like a thief. “Don't you dare say that louder.”"},
   {t:'“I don’t really like caraway.”',tags:['charming'],e:-1,r:"“Then you have no taste. Next.”"}]}
];
const N_TOPICS=[
 {learn:["bored", "Gets bored at the counter. Lights up when someone interesting comes in."],txt:"Nora is restacking gloves that don't need restacking. “Back again? People will talk.”",opts:[
   {t:'“Let them.”',tags:['charming'],e:1,r:"“Ooh.” She likes that."},
   {t:'“I needed gloves.”',e:0,r:"“You have gloves on.”"},
   {t:'Tell her the gossip you overheard on the omnibus.',tags:['charming'],chk:['cha',11],e:1,note:['gossip','Loves gossip, especially about society families.'],r:"She leans right over the counter. “Tell me everything.”"}]},
 {learn:["novels", "Reads penny romance novels under the counter."],txt:"She's reading a penny romance under the counter. She slaps it shut when she sees you.",opts:[
   {t:'“What’s it about?”',tags:['ask'],e:1,note:['novels','Reads penny romance novels under the counter.'],r:"“A governess and a duke. He's very rude. She's very brave.” She sighs happily."},
   {t:'“Caught you.”',tags:['charming'],e:1,r:"“You saw nothing.” She tucks it in her apron."},
   {t:'“Those books rot your brain.”',tags:['charming'],e:-1,r:"“Then mine's rotted. Good day.”"},
   {t:'Guess the ending, perfectly.',tags:['charming'],chk:['acu',11],e:1.5,note:['novels','Reads penny romance novels under the counter.'],r:"“You've READ it?” She's scandalized and thrilled."}]},
 {learn:["customers", "Resents the rich ladies she serves, but studies them closely."],txt:"A grand lady sweeps out after making Nora fetch eleven pairs of gloves. Nora's smile drops like a stone.",opts:[
   {t:'“She’d be nothing without her husband’s money.”',tags:['charming'],e:1,r:"“Exactly!” Then, guiltily: “Don't tell anyone I said exactly.”"},
   {t:'“Don’t let her get to you.”',tags:['charming'],e:1,r:"“She doesn't. Much.”"},
   {t:'Do your own impression of the lady.',tags:['charming'],chk:['cha',12],e:1.5,r:"Nora has to hide behind a display of muffs."},
   {t:'“The customer’s always right.”',tags:['charming'],e:-1,r:"“Spoken like a man who's never stood here for ten hours.”"}]},
 {out:"“You know the feathered hat in the front window at the store?” Nora says. “I'm saving for it. Don't laugh.”",learn:["hat", "Saving for the feathered hat in the front window."],txt:"She catches you looking at the front window. “The feathered hat? I'm saving for it. Don't laugh.”",opts:[
   {t:'“It was made for you.”',tags:['charming'],e:1,note:['hat','Saving for the feathered hat in the front window.'],r:"She glows. “Was it? I think so too.”"},
   {t:'“How long have you been saving?”',tags:['ask'],e:1,note:['hat','Saving for the feathered hat in the front window.'],r:"“Since Easter. Two more months, if Mam doesn't need it.”"},
   {t:'“That’s a lot of feathers.”',tags:['charming'],e:-1,r:"“It's exactly the right amount of feathers.”"},
   {t:'“The bird would want you to have it.”',tags:['funny'],chk:['hum',11],e:1.5,note:['hat','Saving for the feathered hat in the front window.'],r:"She laughs so hard that people look over."}]},
 {learn:["ambition", "Good at running things. Wants more than the glove counter."],txt:"She's showing a new girl how to fold gloves, bossing her kindly but completely.",opts:[
   {t:'“You’ll be running this place in a year.”',tags:['charming'],e:1.5,note:['ambition','Wants to rise. Lit up when I said she could run the store.'],r:"She blinks. “...Do you think so?” She stands a little straighter."},
   {t:'“Teach me too.”',tags:['charming'],e:1,r:"She does. You are hopeless at it."},
   {t:'Wait quietly until she’s done.',e:0,r:"“Sorry. Training.” She seems pleased you waited."},
   {t:'“Bit bossy, aren’t you?”',tags:['ask'],e:-1,r:"“Someone has to be.” Cold."}]},
 {learn:["works", "Works ten-hour days on her feet, six days a week."],txt:"The afternoon rush. She's run off her feet, three customers at once.",opts:[
   {t:'Carry a stack of boxes to the wrapping desk for her.',tags:['charming'],chk:['mig',10],e:1,r:"“My hero,” she says, mostly joking."},
   {t:'“I’ll come back when it’s quieter.”',tags:['charming'],e:1,r:"She mouths <i>thank you</i> over a customer's shoulder."},
   {t:'Keep chatting anyway.',tags:['charming'],e:-1,r:"The floorwalker glares. So does Nora."},
   {t:'Buy something small to help her sales count.',req:()=>S.money>=.5,e:1,tags:['charming','lasting'],fx:()=>{S.money-=.5},r:"She rings it up with a wink. “Every sale counts.”"}]},
 {out:1,learn:["society", "Reads the society pages every day. Knows every rich family in Chicago."],txt:"“Did you read about the Ashford ball?” she whispers. “In the paper this morning?”",opts:[
   {t:'“Tell me.”',tags:['charming'],e:1,note:['society','Reads the society pages every day. Knows every rich family in Chicago.'],r:"She does, in thrilling detail, down to the color of the punch."},
   {t:'Mention a detail she missed.',tags:['charming'],chk:['acu',11],e:1.5,note:['society','Reads the society pages every day. Knows every rich family in Chicago.'],r:"“No! The SECOND daughter?” She grabs your sleeve."},
   {t:'“I don’t read the society pages.”',tags:['charming'],e:-1,r:"“Then what DO you read?”"},
   {t:'“Waste of good ink.”',tags:['charming'],e:-1,r:"Her face closes. “Some of us like to dream, you know.”"}]}
];
/* A topic is set where you usually meet her. It can also come up on an outing
   only if it's marked `out`: 1 if the opening works anywhere, or a string with
   the opening to use instead. `no` lists outings it doesn't fit; options marked
   `here` only make sense at the usual place. No fitting topic: the stage is skipped. */
function pickTopic(id,list,venue){
  S.seen=S.seen||{};const w=S.women[id],key=t=>t.txt.slice(0,60);
  const ok=list.filter(t=>(!t.when||t.when(w))&&(!venue||(t.out&&!(t.no||[]).includes(venue))));
  if(!ok.length)return null;
  let seen=S.seen[id]||[],free=ok.filter(t=>!seen.includes(key(t)));
  if(!free.length){const ks=ok.map(key);seen=seen.filter(k=>!ks.includes(k));free=ok}
  const t=free[Math.floor(Math.random()*free.length)];S.seen[id]=[...seen,key(t)];
  return venue?{...t,txt:typeof t.out==='string'?t.out:t.txt,opts:t.opts.filter(o=>!o.here)}:t;
}
/* Once you've called at her home, asking again means asking her out. */
const askLine=(id,t)=>S.women[id].called?'“Will you come out with me?”':t;
const askReply=w=>w.canAsk?'“Yes. When?”':'“Not just now.”';
function gretaRepeat(){
  runScene('greta',[pickTopic('greta',G_TOPICS),{txt:"“Papa's in the back. So — what are you after?”",opts:[
     {t:askLine('greta','“Might I call on you this Sunday?”'),e:0,tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"She wipes her hands. “Sunday afternoon. Don't be late. Papa hates late.”":"“Ask me again when I know your name properly.”"},
     {t:'“Just the rye.”',e:0,r:"“Just the rye.” She almost sounds disappointed."}]}
  ],()=>afterCasual('greta'));
}
function gretaCall(){
  const w=S.women.greta;
  return [
   {learn:["family", "Lives above the bakery with her father Heinrich and brothers Fritz and Karl. No mother at home."],txt:"Sunday afternoon, the Hoffmann home above the bakery. Fritz opens the door, still chewing. “Greta's busy. Who're you?”",opts:[
     {t:'“I’ve come to call on your sister, if your father permits.”',f:1,r:"Fritz rolls his eyes and yells up the stairs. Somewhere above, Greta snorts."},
     {t:'“Busy? Then I’ll wait. I’ve got all afternoon.”',tags:['charming'],e:1,r:"“Suit yourself.” He leaves the door open. From upstairs: “He's stubborn, Papa.”"},
     {t:'“You must be Fritz. She says you’re the troublemaker.”',tags:['charming'],chk:['cha',11],e:1,r:"Fritz grins, delighted with his reputation. “GRETA! Your fellow's here!”"},
     {t:'Step past him and call up the stairs for Greta.',tags:['funny'],chk:['ner',13],e:1.5,f:-1,r:"Greta appears on the landing, hands on hips — and bursts out laughing. In the parlor, a chair creaks."}]},
   ()=>({learn:["heinrich", "Her father Heinrich judges a man by his work and his hands."],txt:"In the parlor, Heinrich Hoffmann doesn't stand. He looks at your hands first, then your face. “What is your work?”",opts:[
     {t:'“I load freight at the river docks.”',req:()=>S.jobs.dock>0,f:1,r:"“Hard work. Honest.” He nods once."},
     {t:'“I’m at the forge, up the street.”',req:()=>S.jobs.smithy>0,f:1.5,r:"“A trade! Good.” He almost smiles."},
     {t:'“I trade on the Board of Trade.”',req:()=>S.jobs.trade>0,f:-1,r:"“Speculation.” He says it the way other men say 'cholera.'"},
     {t:'“I’m in shipping.”',tags:['charming'],req:()=>S.jobs.dock>0,e:-1,r:"From the doorway, Greta: “Shipping. He carries crates, Papa.” Her eyebrow is very high."},
     {t:'“Whatever pays honestly, until I find better.”',tags:['charming'],e:1,f:1,r:"“Hm. Better than most.”"},
     {t:'“I’m working on investments. I’ll be rich inside five years.”',f:-1,r:"Heinrich grunts the way a man grunts at bad weather."},
     {t:'Ask about the brick oven downstairs — it looks German-built.',chk:['acu',12],f:1.5,r:"For the first time, he leans forward. Twenty minutes on ovens follow. Greta looks astonished."}]}),
   {learn:["teases", "Teases to test you. Likes it when you tease back."],txt:"Greta comes in wiping flour from her sleeve. “You walked all the way here? I thought by now you'd at least own a horse.”",opts:[
     {t:'“I did. He couldn’t stand the smell of burnt bread.”',tags:['charming'],e:1,r:"“Burnt!” She throws the dish towel at you. She's smiling."},
     {t:'“Sorry. I know I’m not much to look at yet.”',tags:['charming'],e:-1,r:"“I didn't ask for an apology.” A small frown."},
     {t:'“A carriage, soon. Wait and see.”',tags:['charming'],e:-1,r:"“Mm.” She and her father share a look."},
     {t:'“You look lovely today.”',tags:['charming'],e:1,r:"“I look like a sack of flour.” But she's a little pleased."}]},
   {txt:"She sets a pastry in front of you. “Something new. Be honest.”",opts:[
     {t:'“It’s perfect.”',tags:['charming'],e:-1,r:"“Liar. The bottom's burnt.” She takes it back."},
     {t:'“The bottom’s a touch dark. The filling is wonderful.”',tags:['charming'],e:1.5,note:['honest','Wants honest opinions on her baking. Hates flattery.'],r:"“Ha! An honest man.” She scribbles on a scrap of paper."},
     {t:'“I don’t know a thing about baking.”',e:0,r:"“Then you're useless to me.” A wink, though."},
     {t:'“Cardamom? You’ve been holding out on your customers.”',tags:['funny'],chk:['hum',12],e:1.5,note:['cardamom','Experimenting with cardamom pastries. Thrilled that I could taste it.'],r:"Her eyes go wide. “You can taste it?” She looks at you as if seeing you for the first time."}]},
   {learn:["cards", "Loves cards (Skat). Plays to win."],txt:"Fritz and little Karl have a deck of cards out. “Skat,” Greta says. “You play, or do you watch like a lady?”",opts:[
     {t:'“Deal me in. I play to win.”',tags:['funny'],chk:['hum',11],e:1.5,r:"You take the last trick. Greta slaps the table. “Again. Right now.”"},
     {t:'“Deal me in — but go easy on me.”',tags:['charming'],e:1,r:"You lose cheerfully. “Next week I'll teach you properly,” she says."},
     {t:'Play, and quietly let her win.',tags:['charming'],e:-1,note:['letwin','Hates being let win. She notices.'],r:"She narrows her eyes at your discard. “Never do that again.”"},
     {t:'“I’ll watch.”',tags:['charming'],e:-1,r:"“Like a lady, then.” Fritz snickers."}]},
   {txt:"Tucked into the mirror frame is an old ticket stub. Faded ink: <i>Lohengrin</i>.",opts:[
     {t:'Ask her about it.',tags:['charming'],e:-1,note:['opera','She keeps an old Lohengrin opera ticket stub. Turned red when I asked.'],r:"She plucks it out and pockets it, red to the ears. “It's nothing.”"},
     {t:'Say nothing, but remember it.',e:0,note:['opera','There\'s an old Lohengrin opera ticket stub tucked in her mirror.'],r:"You let it be. She doesn't notice you noticed."},
     {t:'“I didn’t take you for an opera lover.”',tags:['charming'],e:-1,note:['opera','Says opera is "rich people pretending to cry." But she keeps a Lohengrin ticket stub.'],r:"“I'm not. Opera is rich people pretending to cry.”"}]},
   {txt:"“So,” she says. “What do you want out of life? And don't say ‘whatever makes you happy.’”",opts:[
     {t:'“Something of my own. A business. A home that’s mine.”',tags:['charming'],e:1,f:1,r:"She nods slowly, like you've passed something."},
     {t:'“Whatever makes you happy.”',tags:['charming'],e:-1,r:"“I said don't.” She's laughing, but it counts against you."},
     {t:'“To be rich.”',tags:['charming'],e:-1,f:-1,r:"“Everyone wants that. What else?”"},
     {t:'“You first.”',tags:['charming'],e:1,note:['bakery','Wants a bakery of her own. The family one goes to her brother.'],r:"“Fine. A bakery. Mine, not Fritz's.” She says it like a dare."}]},
   {txt:"Heinrich walks you down to the street. At the door he stops.",opts:[
     {t:'Thank him, and ask if you may call again.',tags:['charming'],e:1,f:1,r:"“Ja. Sunday.” A handshake like a vise."},
     {t:'Ask if you may take Greta to the Turner Hall dance.',tags:['charming'],chk:['cha',12],e:1,f:1,r:"“Home by ten.” Behind him, Greta mouths: <i>finally</i>."},
     {t:'Shake his hand and go.',e:0,r:"He watches you all the way to the corner."}]}
  ];
}
/* She's yawning: evenings out, wherever you go. */
const sleepyOpts=long=>[
  {t:'“Long day?”',e:0,r:long},
  {t:'Offer her your arm to lean on.',tags:['charming'],e:1,r:"She takes it, and leans harder than she'd admit."},
  {t:'“We can make it an early night.”',tags:['charming'],e:1,r:"“We can not. I put on the good shoes.”"},
  {t:'“You should have stayed home.”',tags:['charming'],e:-1,r:"“Then go home.” She doesn't lean on you after that."}];
function gretaOut(venue){
  const w=S.women.greta,ev=venue==='dance',win=season()===3;
  const st=[];
  if(ev)st.push({learn:["sleepy", "Sleepy by evening. She’s up at four in the morning."],txt:"Turner Hall is loud and bright. Greta stifles a yawn behind her hand — she's been up since four.",opts:sleepyOpts("“They're all long. Dance with me before I fall asleep standing.”")});
  st.push(ev?
   {learn:["dance", "Loves to dance, polkas especially."],txt:"The band strikes up a polka. “Can you dance, or do you just stand there looking handsome?”",opts:[
     {t:'Sweep her onto the floor.',tags:['funny'],chk:['mig',11],e:1.5,r:"You spin her until she's breathless and laughing. “Again!”"},
     {t:'“Teach me.”',tags:['charming'],e:1,r:"She does, mercilessly. Your feet will never recover."},
     {t:'“I just stand here looking handsome.”',tags:['charming'],e:1,r:"“Half right.” She drags you out anyway."},
     {t:'“I’d rather sit this one out.”',tags:['charming'],e:-1,r:"“Then I'll dance with Fritz.” She does."}]}
   :{learn:["compete","Competitive. She’ll race you for anything."],txt:win?"Lincoln Park pond is frozen solid. Greta laces her skates. “Race you across. Loser buys the cocoa.”":"In Lincoln Park, she spots an oak across the lawn. “Race you to that tree. Loser carries the basket.”",opts:[
     {t:'Run all out.',tags:['charming'],chk:['mig',11],e:1.5,r:"You win by a nose. She's furious and delighted. “Rematch. Next week.”"},
     {t:'Race honestly, and lose.',tags:['charming'],e:1,r:"She wins and crows about it for ten minutes."},
     {t:'Start early.',tags:['funny'],chk:['ner',12],e:1,r:"“CHEAT!” She's laughing too hard to catch you."},
     {t:'“In this collar? No.”',tags:['charming'],e:-1,r:"“Coward.” She runs anyway, alone."}]});
  st.push(giftStage('greta'));
  st.push(()=>{
    if(!hasNote(w,'bakery'))return {txt:"She's quiet for a moment. “Papa says the bakery goes to Fritz. Of course it does.”",opts:[
      {t:'“Then build your own.”',tags:['charming'],e:1.5,note:['bakery','Wants a bakery of her own. The family one goes to her brother.'],r:"She looks at you a long time. “You say that like it's easy.” But she's smiling."},
      {t:'“What would you call yours?”',tags:['ask'],e:1,note:['bakery','Wants a bakery of her own. The family one goes to her brother.'],r:"“Hoffmann's. No — Greta's.” She laughs at herself."},
      {t:'“Fritz is family. He’ll treat you right.”',tags:['charming'],e:-1,r:"“That's not the point.”"},
      {t:'“That’s how these things are done.”',tags:['charming'],e:-1,r:"“I know how things are done.” Cold."}]};
    if(hasNote(w,'opera')&&!S.flags.gOpera)return {txt:"You mention, carefully, that you saw a Lohengrin stub in her mirror.",opts:[
      {t:'“If you ever wanted to go again, I’d take you.”',chk:['cha',13],adv:'opera',e:1.5,tags:['charming','lasting'],fx:()=>{S.flags.gOpera=1},note:['operayes','Snuck into Lohengrin at sixteen. She cried the whole third act. Would love to go again.'],r:"Very quietly: “I snuck in. I was sixteen. I cried the whole third act.” She doesn't look at you. “Yes. I'd like that.”"},
      {t:'“What did you love about it?”',e:1,tags:['ask','lasting'],fx:w=>{S.flags.gOpera=1},r:w=>likes(w,'level8')?"“The swan. The music. All of it.” Then, embarrassed: “Don't tell Papa.”":"She changes the subject. Not yet."},
      {t:'Tease her about it.',tags:['charming'],e:-1,r:"Her face shuts like a door."}]};
    return {txt:"“Tell me something about your week,” she says. “And make it interesting.”",opts:[
      {t:'Tell her about the worst crate you ever lifted.',tags:['funny'],req:()=>S.jobs.dock>0,e:1,r:"She laughs at the right parts."},
      {t:'Tell her about a deal you won on the trading floor.',tags:['charming'],req:()=>S.jobs.trade>0,e:-1,r:"“Mm. Gambling with a necktie on.”"},
      {t:'Tell her a story about a faro table.',tags:['charming'],req:()=>S.gamN>0,e:-1,r:"“Papa would throw you down the stairs.” She doesn't sound like she'd stop him."},
      {t:'Ask about her week instead.',tags:['funny'],e:1,r:"Twenty minutes on a disastrous wedding cake. You laugh until you cry."},
      {t:'“Nothing much happened.”',tags:['charming'],e:-1,r:"“Then make something up.”"}]};
  });
  st.push(partStage('greta'));
  return st;
}
