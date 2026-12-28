/* ---------- Greta ---------- */
function gretaMeet(){
  let chased;
  const w=S.women.greta;w.met=true;addNote(w,'where',AWAY.greta.where());
  runScene('greta',[
   (chased=Math.random()<.5)?{learn:["fritz", "Her little brother Fritz is always in trouble."],txt:"You step into the bakery just as a young woman chases a small boy out the back door with a broom. She turns, flour on her nose, broom still raised. “We're open. What do you want?”",opts:[
     {line:'whatever_wont_get_me_chased',t:'“Whatever won’t get me chased out with a broom.”',r:"She lowers the broom. Her mouth twitches. “Rye, then.”"},
     {line:'rye_please',t:'“Rye, please.”',r:"“Rye.” She leans the broom against the wall. “Sensible.”"},
     {line:'point_out_the_flour_on',t:'Point out the flour on her nose.',chk:['ner',11],r:"She swipes at it, glaring — then laughs at herself."},
     {line:'is_he_all_right',t:'“Is he all right?”',r:"“Fritz? He's always all right. That's the problem.”"}]}:{txt:"A young woman behind the counter, sleeves rolled, flour to the elbow, sizes you up. “You're not from this street. What'll it be?”",opts:[
     {line:'whatever_youd_recommend',t:'“Whatever you’d recommend.”',r:"“The rye. Everyone who asks gets the rye.” She almost smiles."},
     {line:'the_cheapest_loaf_youve_got',t:'“The cheapest loaf you’ve got.”',r:"“Honest. That's the day-old.” She wraps it without comment."},
     {line:'i_came_for_the_bread',t:'“I came for the bread, but I’ll stay for the conversation.”',chk:['cha',11],r:"She snorts — but she's grinning. “Bold. Fine. Stay a minute.”"},
     {line:'do_you_bake_all_this',t:'“Do you bake all this yourself?”',note:['four','Bakes from four in the morning. Her father takes the credit.'],r:"“Since four this morning. My father takes the credit.”"}]},
   {learn:["fritz", "Her little brother Fritz is always in trouble."],txt:(chased?"The boy darts back in":"A boy darts in")+" and swipes a roll. She cuffs him without looking. “Fritz! Pay or work.” She turns back to you. “Brothers. You have any?”",opts:[
     {line:'three_sisters_i_know_the',t:'“Three sisters. I know the feeling.”',r:"“Then you know they eat everything.”"},
     {line:'no_just_me',t:'“No. Just me.”',r:"“Lucky. Or lonely.” She shrugs."},
     {line:'charge_him_interest',t:'“Charge him interest.”',chk:['hum',12],r:"“Interest!” She points a floury finger at you. “You sound like a Board of Trade man.” She's laughing."},
     {line:'he_looks_like_hes_worth',t:'“He looks like he’s worth more than a roll a day.”',r:"She laughs out loud. “Don't tell him that.”",note:['fritz','Her little brother Fritz is a thief and a menace. She adores him.']}]},
   {txt:"“Well. Bread's paid for. Anything else?”",opts:[
     {t:'“Might I call on you sometime?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Sunday. After church. Papa will be home — he'll want a look at you.”":"“You've bought one loaf. Buy a few more first.”"},
     {line:'just_the_bread_good_day',t:'“Just the bread. Good day, Miss.”',r:"“Good day.” You catch her watching you go."}]}
  ],()=>afterCasual('greta'));
}
const G_TOPICS=[
 {txt:"She's kneading dough with both fists. “Back again. Either you love rye or you've got no sense.”",opts:[
   {line:'both',t:'“Both.”',r:"“Honest, at least.”"},
   {line:'its_the_best_bread_in',t:'“It’s the best bread in Chicago.”',r:"“Mm. Flattery doesn't get you a discount.”"},
   {line:'im_surveying_the_citys_bakeries',t:'“I’m surveying the city’s bakeries. You’re winning.”',chk:['hum',11],r:"“Winning! Write that on a sign for me.”"},
   {line:'i_came_to_see_you',t:'“I came to see you.”',r:"She pauses mid-knead. “...Did you.” Back to the dough."},
   {line:'who_fighting',tags:['asks'],note:['knead','Kneads dough like she’s fighting it. It’s cheaper than shouting.'],t:'“Who are you fighting?”',r:"“Today? The flour man.” The dough hits the table. “Yesterday, Papa.”"}]},
 {txt:"Fritz is sulking on a flour sack in the corner, little Karl beside him. Greta rolls her eyes. “Papa caught him stealing sugar. Again.”",opts:[
   {line:'sit_down_next_to_fritz',tags:['asks'],note:['brothers','Two little brothers, Fritz and Karl. She’s half sister, half mother to them.'],t:'Sit down next to Fritz and ask him about it.',r:"Fritz tells you the whole tragic saga. Greta watches you over the counter, arms folded, almost smiling."},
   {line:'make_fritz_laugh_until_he',t:'Make Fritz laugh until he forgets he’s sulking.',chk:['hum',11],r:"Fritz is howling. Greta throws a dishrag at both of you."},
   {line:'hell_grow_out_of_it',t:'“He’ll grow out of it.”',r:"“He'd better. Sugar costs money.”"},
   {line:'pay_no_attention_to_the',t:'Pay no attention to the boy.',r:"Fritz sticks his tongue out at your back."}]},
 {txt:"She's arguing with a flour supplier. “Three cents more a sack? Since when?”",opts:[
   {line:'back_her_up_the_lady',t:'Back her up: “The lady asked you a question.”',r:"The supplier grumbles off. “I had him,” she says. “But — thank you.”"},
   {line:'mention_that_wheat_futures_fell',t:'Mention that wheat futures fell on the Board of Trade this week.',chk:['acu',12],r:"The supplier goes pale. Greta stares at you. “How did you know that?”"},
   {line:'stay_out_of_it',t:'Stay out of it.',r:"She wins anyway. She always does."},
   {line:'just_pay_him_its_only',t:'“Just pay him, it’s only three cents.”',r:"“Only three cents.” She says it the way you'd repeat a swear word."},
   {line:'three_cents_a_year',tags:['asks'],note:['flour','Haggles hard over flour prices. Three cents a sack is her brothers’ boots.'],t:'“What does three cents come to?”',r:"“Boots,” she says, without stopping to think. “Karl's and Fritz's, by Christmas.”"}]},
 {txt:"A whole tray of rolls has come out black. She's glaring at it like it insulted her mother.",opts:[
   {line:'ill_take_the_burnt_ones',t:'“I’ll take the burnt ones. Waste not.”',r:"“...You'd eat those?” She bags them up, oddly touched."},
   {line:'it_happens_to_everyone',t:'“It happens to everyone.”',r:"“Not to me.” But her shoulders drop a little."},
   {line:'they_dont_look_so_bad',t:'“They don’t look so bad.”',r:"“They're charcoal. Don't lie to me.”"},
   {line:'tease_her_so_the_great',t:'Tease her: “So the great Greta Hoffmann is human.”',chk:['ner',11],r:"She points a wooden spoon at you. Then she laughs, really laughs."},
   {line:'how_burn_happen',tags:['asks'],note:['waste','Hates waste, and hates making mistakes even more.'],t:'“What happened?”',r:"“I was thinking about something else,” says Greta. “I don't do that.”"}]},
 {out:"She's humming under her breath. Some old German song.",txt:"She's humming under her breath while she shapes loaves. Some old German song.",opts:[
   {line:'hum_along_badly',t:'Hum along, badly.',r:"She winces, then grins. “Terrible. Keep going.”"},
   {line:'whats_the_song',tags:['asks'],note:['sings','Sings with the German singing society on Sundays.'],t:'“What’s the song?”',r:"“Ach, an old one. I sing with the society on Sundays.” She goes a little pink."},
   {line:'name_the_song',t:'Name the song.',chk:['acu',12],r:"She stops short. “You know it?” For a moment she looks at you completely differently."},
   {line:'you_sing',t:'“You sing?”',r:"“Everyone sings. Not everyone admits it.”"}]},
 {out:"She unwraps a heel of bread from her bag and hands it to you. “Caraway rye. New recipe. Honest opinion.”",txt:"She slides a heel of bread across the counter. “Caraway rye. New recipe. Honest opinion.”",opts:[
   {line:'delicious',t:'“Delicious.”',r:"“That's not an opinion, that's a word.”"},
   {line:'good_but_it_could_use',t:'“Good — but it could use more salt.”',r:"She tastes it. Frowns. “...You're right. Damn.”"},
   {line:'better_than_your_fathers',t:'“Better than your father’s.”',chk:['ner',12],r:"She glances over her shoulder, then grins like a thief. “Don't you dare say that louder.”"},
   {t:'“I don’t really like caraway.”',r:"“Then you have no taste. Next.”"},
   {line:'why_ask_me',tags:['asks'],note:['honest','Wants honest opinions on her baking. Hates flattery.'],t:'“Why ask me?”',r:"“Papa says it's good. The customers say it's good.” She wipes the knife. “How do I get better on ‘good’?”"}]}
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
const askReply=w=>w.canAsk?'“Yes. When?”':notSure(idOf(w));
function gretaRepeat(){
  runScene('greta',[pickTopic('greta',G_TOPICS),giftStage('greta'),{txt:"“Papa's in the back. So — what are you after?”",opts:[
     {t:askLine('greta','“Might I call on you this Sunday?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"She wipes her hands. “Sunday afternoon. Don't be late. Papa hates late.”":notSure('greta')},
     {line:'just_the_rye',t:'“Just the rye.”',r:"“Just the rye.” She almost sounds disappointed."}]}
  ],()=>afterCasual('greta'));
}
function gretaCall(){
  const w=S.women.greta;
  return [
   {learn:["family", "Lives above the bakery with her father Heinrich and brothers Fritz and Karl. No mother at home."],txt:"Sunday afternoon, the Hoffmann home above the bakery. Fritz opens the door, still chewing. “Greta's busy. Who're you?”",opts:[
     {t:'“I’ve come to call on your sister, if your father permits.”',fam:'ive_come_to_call_on',r:"Fritz rolls his eyes and yells up the stairs. Somewhere above, Greta snorts."},
     {line:'busy_then_ill_wait_ive',t:'“Busy? Then I’ll wait. I’ve got all afternoon.”',r:"“Suit yourself.” He leaves the door open. From upstairs: “He's stubborn, Papa.”"},
     {line:'you_must_be_fritz_she',t:'“You must be Fritz. She says you’re the troublemaker.”',chk:['cha',11],r:"Fritz grins, delighted with his reputation. “GRETA! Your fellow's here!”"},
     {line:'step_past_him_and_call',t:'Step past him and call up the stairs for Greta.',chk:['ner',13],fam:'step_past_him_and_call',r:"Greta appears on the landing, hands on hips — and bursts out laughing. In the parlor, a chair creaks."}]},
   ()=>({learn:["heinrich", "Her father Heinrich judges a man by his work and his hands."],txt:"In the parlor, Heinrich Hoffmann doesn't stand. He looks at your hands first, then your face. “What is your work?”",opts:[
     {t:'“I load freight at the river docks.”',req:()=>S.jobs.dock>0,fam:'i_load_freight_at_the',r:"“Hard work. Honest.” He nods once."},
     {t:'“I’m at the forge, up the street.”',req:()=>S.jobs.smithy>0,fam:'im_at_the_forge_up',r:"“A trade! Good.” He almost smiles."},
     {t:'“I trade on the Board of Trade.”',req:()=>S.jobs.trade>0,fam:'i_trade_on_the_board',r:"“Speculation.” He says it the way other men say 'cholera.'"},
     {line:'im_in_shipping',t:'“I’m in shipping.”',req:()=>S.jobs.dock>0,r:"From the doorway, Greta: “Shipping. He carries crates, Papa.” Her eyebrow is very high."},
     {line:'whatever_pays_honestly_until_i',t:'“Whatever pays honestly, until I find better.”',fam:'whatever_pays_honestly_until_i',r:"“Hm. Better than most.”"},
     {t:'“I’m working on investments. I’ll be rich inside five years.”',fam:'im_working_on_investments_ill',r:"Heinrich grunts the way a man grunts at bad weather."},
     {t:'Ask about the brick oven downstairs — it looks German-built.',chk:['acu',12],fam:'ask_about_the_brick_oven',r:"For the first time, he leans forward. Twenty minutes on ovens follow. Greta looks astonished."}]}),
   {learn:["teases", "Teases to test you. Likes it when you tease back."],txt:"Greta comes in wiping flour from her sleeve. “You walked all the way here? I thought by now you'd at least own a horse.”",opts:[
     {line:'i_did_he_couldnt_stand',t:'“I did. He couldn’t stand the smell of burnt bread.”',r:"“Burnt!” She throws the dish towel at you. She's smiling."},
     {line:'sorry_i_know_im_not',t:'“Sorry. I know I’m not much to look at yet.”',r:"“I didn't ask for an apology.” A small frown."},
     {line:'a_carriage_soon_wait_and',t:'“A carriage, soon. Wait and see.”',r:"“Mm.” She and her father share a look."},
     {line:'you_look_lovely_today',t:'“You look lovely today.”',r:"“I look like a sack of flour.” But she's a little pleased."}]},
   {txt:"She sets a pastry in front of you. “Something new. Be honest.”",opts:[
     {line:'its_perfect',t:'“It’s perfect.”',r:"“Liar. The bottom's burnt.” She takes it back."},
     {line:'the_bottoms_a_touch_dark',t:'“The bottom’s a touch dark. The filling is wonderful.”',note:['honest','Wants honest opinions on her baking. Hates flattery.'],r:"“Ha! An honest man.” She scribbles on a scrap of paper."},
     {line:'i_dont_know_a_thing',t:'“I don’t know a thing about baking.”',r:"“Then you're useless to me.” A wink, though."},
     {line:'cardamom_youve_been_holding_out',t:'“Cardamom? You’ve been holding out on your customers.”',chk:['hum',12],note:['cardamom','Experimenting with cardamom pastries. Thrilled that I could taste it.'],r:"Her eyes go wide. “You can taste it?” She looks at you as if seeing you for the first time."}]},
   {learn:["cards", "Loves cards (Skat). Plays to win."],txt:"Fritz and little Karl have a deck of cards out. “Skat,” Greta says. “You play, or do you watch like a lady?”",opts:[
     {line:'deal_me_in_i_play',t:'“Deal me in. I play to win.”',chk:['hum',11],r:"You take the last trick. Greta slaps the table. “Again. Right now.”"},
     {line:'deal_me_in_but_go',t:'“Deal me in — but go easy on me.”',r:"You lose cheerfully. “Next week I'll teach you properly,” she says."},
     {line:'play_and_quietly_let_her',t:'Play, and quietly let her win.',note:['letwin','Hates being let win. She notices.'],r:"She narrows her eyes at your discard. “Never do that again.”"},
     {line:'ill_watch',t:'“I’ll watch.”',r:"“Like a lady, then.” Fritz snickers."}]},
   {txt:"Tucked into the mirror frame is an old ticket stub. Faded ink: <i>Lohengrin</i>.",opts:[
     {line:'ask_her_about_it',t:'Ask her about it.',note:['opera','She keeps an old Lohengrin opera ticket stub. Turned red when I asked.'],r:"She plucks it out and pockets it, red to the ears. “It's nothing.”"},
     {line:'say_nothing_but_remember_it',t:'Say nothing, but remember it.',note:['opera','There\'s an old Lohengrin opera ticket stub tucked in her mirror.'],r:"You let it be. She doesn't notice you noticed."},
     {line:'i_didnt_take_you_for',t:'“I didn’t take you for an opera lover.”',note:['opera','Says opera is "rich people pretending to cry." But she keeps a Lohengrin ticket stub.'],r:"“I'm not. Opera is rich people pretending to cry.”"}]},
   {txt:"“So,” she says. “What do you want out of life? And don't say ‘whatever makes you happy.’”",opts:[
     {line:'something_of_my_own_a',t:'“Something of my own. A business. A home that’s mine.”',fam:'something_of_my_own_a',r:"She nods slowly, like you've passed something."},
     {line:'whatever_makes_you_happy',t:'“Whatever makes you happy.”',r:"“I said don't.” She's laughing, but it counts against you."},
     {line:'to_be_rich',t:'“To be rich.”',fam:'to_be_rich',r:"“Everyone wants that. What else?”"},
     {line:'you_first',t:'“You first.”',note:['bakery','Wants a bakery of her own. The family one goes to her brother.'],r:"“Fine. A bakery. Mine, not Fritz's.” She says it like a dare."}]},
   {txt:"Heinrich walks you down to the street. At the door he stops.",opts:[
     {line:'thank_him_and_ask_if',t:'Thank him, and ask if you may call again.',fam:'thank_him_and_ask_if',r:"“Ja. Sunday.” A handshake like a vise."},
     {line:'ask_if_you_may_take',t:'Ask if you may take Greta to the Turner Hall dance.',chk:['cha',12],fam:'ask_if_you_may_take',r:"“Home by ten.” Behind him, Greta mouths: <i>finally</i>."},
     {line:'shake_his_hand_and_go',t:'Shake his hand and go.',r:"He watches you all the way to the corner."}]}
  ];
}
/* She's yawning: evenings out, wherever you go. */
const sleepyOpts=long=>[
  {line:'long_day',t:'“Long day?”',r:long},
  {line:'offer_her_your_arm_to',t:'Offer her your arm to lean on.',r:"She takes it, and leans harder than she'd admit."},
  {line:'we_can_make_it_an',t:'“We can make it an early night.”',r:"“We can not. I put on the good shoes.”"},
  {line:'you_should_have_stayed_home',t:'“You should have stayed home.”',r:"“Then go home.” She doesn't lean on you after that."}];
function gretaOut(venue){
  const w=S.women.greta,ev=venue==='dance',win=season()===3;
  const st=[];
  if(ev)st.push({learn:["sleepy", "Sleepy by evening. She’s up at four in the morning."],txt:"Turner Hall is loud and bright. Greta stifles a yawn behind her hand — she's been up since four.",opts:sleepyOpts("“They're all long. Dance with me before I fall asleep standing.”")});
  st.push(ev?
   {learn:["dance", "Loves to dance, polkas especially."],txt:"The band strikes up a polka. “Can you dance, or do you just stand there looking handsome?”",opts:[
     {line:'sweep_her_onto_the_floor',t:'Sweep her onto the floor.',chk:['mig',11],r:"You spin her until she's breathless and laughing. “Again!”"},
     {line:'teach_me',t:'“Teach me.”',r:"She does, mercilessly. Your feet will never recover."},
     {line:'i_just_stand_here_looking',t:'“I just stand here looking handsome.”',r:"“Half right.” She drags you out anyway."},
     {line:'id_rather_sit_this_one',t:'“I’d rather sit this one out.”',r:"“Then I'll dance with Fritz.” She does."}]}
   :{learn:["compete","Competitive. She’ll race you for anything."],txt:win?"Lincoln Park pond is frozen solid. Greta laces her skates. “Race you across. Loser buys the cocoa.”":"In Lincoln Park, she spots an oak across the lawn. “Race you to that tree. Loser carries the basket.”",opts:[
     {line:'run_all_out',t:'Run all out.',chk:['mig',11],r:"You win by a nose. She's furious and delighted. “Rematch. Next week.”"},
     {line:'race_honestly_and_lose',t:'Race honestly, and lose.',r:"She wins and crows about it for ten minutes."},
     {line:'start_early',t:'Start early.',chk:['ner',12],r:"“CHEAT!” She's laughing too hard to catch you."},
     {line:'in_this_collar_no',t:'“In this collar? No.”',r:"“Coward.” She runs anyway, alone."}]});
  st.push(giftStage('greta'));
  st.push(()=>{
    if(!hasNote(w,'bakery'))return {txt:"She's quiet for a moment. “Papa says the bakery goes to Fritz. Of course it does.”",opts:[
      {line:'then_build_your_own',t:'“Then build your own.”',note:['bakery','Wants a bakery of her own. The family one goes to her brother.'],r:"She looks at you a long time. “You say that like it's easy.” But she's smiling."},
      {line:'what_would_you_call_yours',t:'“What would you call yours?”',note:['bakery','Wants a bakery of her own. The family one goes to her brother.'],r:"“Hoffmann's. No — Greta's.” She laughs at herself."},
      {line:'fritz_is_family_hell_treat',t:'“Fritz is family. He’ll treat you right.”',r:"“That's not the point.”"},
      {line:'thats_how_these_things_are',t:'“That’s how these things are done.”',r:"“I know how things are done.” Cold."}]};
    if(hasNote(w,'opera')&&!S.flags.gOpera)return {txt:"You mention, carefully, that you saw a Lohengrin stub in her mirror.",opts:[
      {line:'if_you_ever_wanted_to',t:'“If you ever wanted to go again, I’d take you.”',chk:['cha',13],adv:'opera',tags:['lasting'],fx:()=>{S.flags.gOpera=1},note:['operayes','Snuck into Lohengrin at sixteen. She cried the whole third act. Would love to go again.'],r:"Very quietly: “I snuck in. I was sixteen. I cried the whole third act.” She doesn't look at you. “Yes. I'd like that.”"},
      {line:'what_did_you_love_about',t:'“What did you love about it?”',tags:['lasting'],fx:w=>{S.flags.gOpera=1},r:w=>likes(w,'level8')?"“The swan. The music. All of it.” Then, embarrassed: “Don't tell Papa.”":"She changes the subject. Not yet."},
      {line:'tease_her_about_it',t:'Tease her about it.',r:"Her face shuts like a door."}]};
    return {txt:"“Tell me something about your week,” she says. “And make it interesting.”",opts:[
      {line:'tell_her_about_the_worst',t:'Tell her about the worst crate you ever lifted.',req:()=>S.jobs.dock>0,r:"She laughs at the right parts."},
      {line:'tell_her_about_a_deal',t:'Tell her about a deal you won on the trading floor.',req:()=>S.jobs.trade>0,r:"“Mm. Gambling with a necktie on.”"},
      {line:'tell_her_a_story_about',t:'Tell her a story about a faro table.',req:()=>S.gamN>0,r:"“Papa would throw you down the stairs.” She doesn't sound like she'd stop him."},
      {line:'ask_about_her_week_instead',t:'Ask about her week instead.',r:"Twenty minutes on a disastrous wedding cake. You laugh until you cry."},
      {line:'nothing_much_happened',t:'“Nothing much happened.”',r:"“Then make something up.”"}]};
  });
  st.push(()=>heartScene('greta'),partStage('greta'));
  return st;
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.greta={
 looking:{learn:['lookingfor',"Wants a man who works beside her, not one who tells her to sit down."],txt:"“Papa keeps asking what kind of man I want,” Greta says. “As if they come in kinds, like rolls.” She thinks about it anyway. “One who gets up,” she says. “That's all. One who gets up when I get up, and doesn't tell me to sit down.”",opts:[
  {line:'look_what_time',t:"“What time?”",r:"“Four,” she says, watching your face very closely. Whatever it does, she nods."},
  {line:'look_id_get_up_id_complain',t:"“I’d get up. I’d complain, but I’d get up.”",r:"“Complaining is allowed,” says Greta. “Complaining is half of it.”"},
  {line:'look_you_wouldnt_have_to_work',t:"“You wouldn’t have to work, with the right man.”",r:"“Then he's the wrong man,” she says."}]},
 h:{note:"Likes the way I look, and is cross about it.",txt:"“You've a good face,” Greta says, frowning at it. “I wasn't going to say. It's not useful, a good face. But I look at it anyway.”"},
 c:{note:"Likes that I say things straight to her.",txt:"“You talk to me like I've got sense,” Greta says abruptly. “Most of them talk to the bread.”"},
 f:{note:"Likes that I make her laugh when she’s tired.",txt:"“I laughed on the stairs last night,” Greta says, as if reporting a crime. “At a thing you said. Papa thought I was ill.”"},
 answers:{more:"“Don't be greedy,” says Greta.",back:"You tell her, in order, like a list. “Hm,” she says at each one. Her ears are scarlet.",head:"“Now?” says Greta. “NOW he says.”",shrug:"“Good,” she says. “Don't let it go to your head.”"}
};
SENT_AWAY.greta={txt:"Greta comes down in the good shoes. She looks you over from the hat down. “I work in flour from four in the morning,” she says, “and look at me.” She's spotless.",
 sorry:"“Yes,” she says. “I did.” She waits a second longer than she has to before she shuts the door.",work:"“And I came from where?” says Greta. The good shoes go back up the stairs.",go:"From the upstairs window, Fritz: “GRETA! He's LEAVING!” “Good,” says Greta."};
VIEWS.greta={
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. Greta finishes hers in four bites. “The cream's been stretched,” she says. She'd know.",
 dawn:"The lakefront at dawn, empty and gray and enormous. Greta is the only person in Chicago who isn't yawning. “This is late,” she says.",
 lecture:"A packed public lecture on electricity, gaslight hissing overhead. Greta is asleep before the second slide, bolt upright, with her eyes half open. She's plainly done this in church.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. “Rocks,” says Greta. She looks at one. She looks at you. “You wanted to show me rocks.”",
 races:"Washington Park on race day: silks, dust, ten thousand people shouting. Greta watches a man lose a week's pay in two minutes and shakes her head. But when they come round the turn she's on her toes.",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Greta doesn't clap for the tenor. She claps for the dog until her hands hurt.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. “I'm only here for the chairs,” Greta says. Then the music starts, and she takes hold of your sleeve and doesn't say another word until the curtain."
};

/* She isn't ready to say yes (notSure). */
NOT_YET.greta={
 h:["“You've a good face,” Greta says. “That's no reason. I've seen good crust on a raw loaf.”","“Don't stand there looking like that,” says Greta. “I'm trying to think. Papa would like your shoulders. I want to know what's behind them.”"],
 c:["“You talk sense,” Greta says. “Plenty of people talk sense. I want to see if you turn up.”","“I like talking to you,” she says, as if it were a bill come due. “I don't know yet what you're like when you're tired.”"],
 f:["“You make me laugh,” says Greta. “So does Fritz. I wouldn't have him call on me.”","“It's easy to be funny,” Greta says. “Is there somebody under it who gets up in the morning?”"],
 none:["“I don't know you,” says Greta. “I know what you order.”"]
};
AWAY.greta={where:()=>'Works her family\'s bakery on the North Side, mornings, Monday to Saturday.',
 learn:["fritz", "Her little brother Fritz is always in trouble."],
 who:"“Greta Hoffmann,” she says. “The bakery on the North Side. That was my brother Fritz who just went by in somebody else's hat.”",
 end:"Greta gets to her feet and picks up the basket. “I should find Fritz before somebody else does,” she says.",
 yes:"“Sunday, after church,” says Greta. “Papa will be home. Don't be late. Papa hates late.”",
 bye:"“Good day,” says Greta. She's already shouting for Fritz.",
 opts:[
  {line:'away_no_bread',t:'“A whole day with no bread.”',r:"“I baked until ten,” she says. “People eat on holidays. It's most of what they do.”"},
  {line:'away_carry_basket',t:'Offer to hold the basket.',r:"“It's empty,” says Greta. She lets you hold it anyway."},
  {line:'away_enjoy_yourself',t:'“You’re supposed to be enjoying yourself.”',r:"“I am,” she says. “This is what it looks like.”"}],
 spots:{
  "Independence Day":{see:'Sit at the long table',first:"A band is playing something loud and patriotic in the beer garden. At the end of a long table sits a fair-haired young woman with a basket on her lap and flour still on one cuff, as if nobody had told her she could stop.",
   again:"Greta's at the end of the long table with a basket on her lap. She's keeping time to the band with one finger and would deny it."},
  Christmas:{see:'Watch the skaters',first:"The pond is thick with skaters. At the edge stands a fair-haired young woman with a basket on her arm, watching one small boy the way you'd watch a pot.",
   again:"Greta's at the edge of the pond with a basket on her arm, watching Fritz skate the way you'd watch a pot."}}
};
