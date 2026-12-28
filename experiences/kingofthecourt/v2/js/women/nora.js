/* ---------- Nora ---------- */
function noraMeet(){
  const w=S.women.nora;w.met=true;addNote(w,'where',AWAY.nora.where());
  runScene('nora',[
   Math.random()<.5?{learn:["fine", "Loves fine things. Tried on the $8 gloves when no one was looking."],txt:"At the glove counter, a red-haired shopgirl has slipped on the most expensive pair in the case and is admiring her hands in the mirror. She sees you and freezes.",opts:[
     {line:'suit_you',t:'“They suit you.”',r:"She flushes, pleased. “Don't they? Eight dollars. Imagine.”"},
     {line:'didnt_see',t:'Pretend you didn’t see.',r:"She whips them off. “Thank you,” she whispers."},
     {line:'should_you',t:'“Should you be doing that?”',r:"Her chin comes up. “Testing the merchandise, sir.”"},
     {line:'testing_merch',t:'“I’ll tell the floorwalker you were testing the merchandise.”',chk:['hum',11],r:"She bursts out laughing. “That's exactly what I'd have said!”"}]}:{learn:["mimic", "Does wicked impressions of the customers."],txt:"At the glove counter, a red-haired shopgirl is in the middle of an impression of a departing customer — chin up, voice like a duchess with a head cold. She sees you and freezes.",opts:[
     {line:'laugh_mimic',t:'Laugh.',r:"Relief floods her face. “Oh, thank God. I thought you were the floorwalker.”"},
     {line:'secret_safe',t:'“Your secret’s safe with me.”',r:"“Is it now?” She looks you over. “We'll see.”"},
     {line:'unkind',t:'“That’s unkind. She’s a customer.”',r:"Her face goes stiff and polite. “Of course, sir.”"},
     {line:'mimic_her',t:'Do an impression of her doing the impression.',chk:['hum',11],r:"She has to duck under the counter to stop laughing."}]},
   {txt:"“Can I help you, sir? Gloves? We've a kid leather that would make you look like a railroad baron.”",opts:[
     {line:'railroad_baron',t:'“Do I look like a railroad baron?”',r:"“Not yet.” A dimple."},
     {line:'only_looking',t:'“I’m only looking.”',r:"“Everyone's only looking.”"},
     {line:'take_a_pair',t:`“I’ll take a pair.” (${fmt(giftPrice('gloves'))})`,needs:{money:giftPrice('gloves')},tags:['lasting'],fx:()=>{S.inv.gloves=(S.inv.gloves||0)+1},note:['spend','Lit up when I bought the expensive gloves.'],r:"She lights up and wraps them like a present."},
     {line:'what_part',t:'“What part of town are you from?”',note:['touchy','Touchy about where she comes from.'],r:"Her smile tightens. “The part that sells gloves.”"}]},
   {txt:"The floorwalker is drifting your way. She lowers her voice. “Quick, then. Anything else?”",opts:[
     {t:'“Would you let me take you to a show?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Saturday. Vaudeville. And I like a box seat, if you're asking.”":hasNote(w,'spend')?"“One pair of gloves doesn't buy you an evening,” she teases, and turns to the next customer.":"“Buy something first,” she teases, and turns to the next customer."},
     {t:'Tip your hat and go.',r:"She watches you to the door."}]}
  ],()=>afterCasual('nora'));
}
function noraRepeat(){
  runScene('nora',[pickTopic('nora',N_TOPICS),giftStage('nora'),{txt:"“Well?” she says. “Floorwalker's coming.”",opts:[
     {t:'“Let me take you out.”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“I thought you'd never ask.”":notSure('nora')},
     {line:'just_hello',t:'“Just saying hello.”',r:"“Hello, then.”"}]}
  ],()=>afterCasual('nora'));
}
const N_TOPICS=[
 {txt:"Nora is restacking gloves that don't need restacking. “Back again? People will talk.”",opts:[
   {line:'let_them',t:'“Let them.”',r:"“Ooh.” She likes that."},
   {line:'needed_gloves',t:'“I needed gloves.”',r:"“You have gloves on.”"},
   {line:'omnibus_gossip',t:'Tell her the gossip you overheard on the omnibus.',chk:['cha',11],r:"She leans right over the counter. “Tell me everything.”"},
   {line:'all_day_nobody',tags:['asks'],note:['bored','Gets bored at the counter. Passes the time marrying off the customers in her head.'],t:'“What do you do when nobody comes in?”',r:"“I marry them off,” she says. “The ones who do. That lady in brown's for the banker with the cane. She doesn't know it yet.”"}]},
 {txt:"She's reading a penny romance under the counter. She slaps it shut when she sees you.",opts:[
   {line:'novel_about',tags:['asks'],note:['novels','Reads penny romance novels under the counter.'],t:'“What’s it about?”',r:"“A governess and a duke. He's very rude. She's very brave.” She sighs happily."},
   {line:'caught_you',t:'“Caught you.”',r:"“You saw nothing.” She tucks it in her apron."},
   {line:'rot_brain',t:'“Those books rot your brain.”',r:"“Then mine's rotted. Good day.”"},
   {line:'guess_ending',t:'Guess the ending, perfectly.',chk:['acu',11],r:"“You've READ it?” She's scandalized and thrilled."}]},
 {txt:"A grand lady sweeps out after making Nora fetch eleven pairs of gloves. Nora's smile drops like a stone.",opts:[
   {line:'husbands_money',t:'“She’d be nothing without her husband’s money.”',r:"“Exactly!” Then, guiltily: “Don't tell anyone I said exactly.”"},
   {line:'dont_let_her',t:'“Don’t let her get to you.”',r:"“She doesn't. Much.”"},
   {line:'impress_lady',t:'Do your own impression of the lady.',chk:['cha',12],r:"Nora has to hide behind a display of muffs."},
   {line:'always_right',t:'“The customer’s always right.”',r:"“Spoken like a man who's never stood here for ten hours.”"},
   {line:'watch_them_for',tags:['asks'],note:['customers','Resents the rich ladies she serves, but studies them closely.'],t:'“What do you watch them for?”',r:"“How they stand. How they never look at the price.” She lifts her chin and looks straight past the gloves. It's perfect."}]},
 {out:"“You know the feathered hat in the front window at the store?” Nora says. “I'm saving for it. Don't laugh.”",txt:"She catches you looking at the front window. “The feathered hat? I'm saving for it. Don't laugh.”",opts:[
   {line:'made_for_you',t:'“It was made for you.”',r:"She glows. “Was it? I think so too.”"},
   {line:'how_long_saving',tags:['asks'],note:['hat','Saving for the feathered hat in the front window.'],t:'“How long have you been saving?”',r:"“Since Easter. Two more months, if Mam doesn't need it.”"},
   {line:'lot_of_feathers',t:'“That’s a lot of feathers.”',r:"“It's exactly the right amount of feathers.”"},
   {line:'bird_would',t:'“The bird would want you to have it.”',chk:['hum',11],r:"She laughs so hard that people look over."}]},
 {txt:"She's showing a new girl how to fold gloves, bossing her kindly but completely.",opts:[
   {line:'running_place',t:'“You’ll be running this place in a year.”',r:"She blinks. “...Do you think so?” She stands a little straighter."},
   {line:'teach_me',t:'“Teach me too.”',r:"She does. You are hopeless at it."},
   {line:'wait_quietly',t:'Wait quietly until she’s done.',r:"“Sorry. Training.” She seems pleased you waited."},
   {line:'bit_bossy',t:'“Bit bossy, aren’t you?”',r:"“Someone has to be.” Cold."},
   {line:'want_to_run',tags:['asks'],note:['ambition','Good at running things. Doesn’t want the counter. Wants the store.'],t:'“Would you want to run the place?”',r:"“The counter? No.” She looks up at the ceiling, and all the floors above it. “The store.”"}]},
 {txt:"The afternoon rush. She's run off her feet, three customers at once.",opts:[
   {line:'carry_boxes',t:'Carry a stack of boxes to the wrapping desk for her.',chk:['mig',10],r:"“My hero,” she says, mostly joking."},
   {line:'come_back',t:'“I’ll come back when it’s quieter.”',r:"She mouths <i>thank you</i> over a customer's shoulder."},
   {line:'keep_chatting',t:'Keep chatting anyway.',r:"The floorwalker glares. So does Nora."},
   {line:'buy_small',t:'Buy something small to help her sales count.',needs:{money:()=>todays(.5)},tags:['lasting'],r:"She rings it up with a wink. “Every sale counts.”"},
   {line:'last_sat_down',tags:['asks'],note:['works','Works ten-hour days on her feet, six days a week.'],t:'“When did you last sit down?”',r:"“Sunday,” says Nora over her shoulder. “In church.”"}]},
 {out:1,txt:"“Did you read about the Ashford ball?” she whispers. “In the paper this morning?”",opts:[
   {line:'tell_me',tags:['asks'],note:['society','Reads the society pages every day. Knows every rich family in Chicago.'],t:'“Tell me.”',r:"She does, in thrilling detail, down to the color of the punch."},
   {line:'detail_missed',t:'Mention a detail she missed.',chk:['acu',11],r:"“No! The SECOND daughter?” She grabs your sleeve."},
   {line:'dont_read',t:'“I don’t read the society pages.”',r:"“Then what DO you read?”"},
   {line:'waste_ink',t:'“Waste of good ink.”',r:"Her face closes. “Some of us like to dream, you know.”"}]},
 {txt:"“Forty dollars,” Nora murmurs as a woman in green sails by. “Boots, eleven. The coat alone is twenty.”",opts:[
   {line:'price_me',tags:['asks'],note:['counts','Adds up what every customer is wearing, to the dollar.'],t:'“And me? What do I come to?”',r:w=>S.clothes===2?"She looks you over, slowly. “Now you, I'd put in the window.”":S.clothes===1?"She looks you over. “Eleven dollars. But you wear it like fifteen.”":"She looks you over. “I'll not say it to your face.” But she's smiling."},
   {line:'sharp_eye',t:'“You should be buying for the store, not selling.”',r:"“That's what I told Mr. Pratt! He told me to dust the muffs.”"},
   {line:'you_wear_it',t:'“It would look better on you.”',chk:['cha',11],r:"“Everything in this store would look better on me,” she says. “It's my cross to bear.”"},
   {line:'not_polite',t:'“It isn’t polite to count.”',r:"“It isn't polite to flaunt it, either.”"}]},
 {txt:"“I rode the elevator on my break,” Nora says. “All the way up to the furs and back down. The operator thinks I'm cracked.”",opts:[
   {line:'whats_up_there',tags:['asks'],note:['elevator','Rides the store elevator on her break, just to see the top floor.'],t:'“What’s up there?”',r:"“Carpet you sink into. And quiet. You wouldn't believe how quiet it is where the money is.”"},
   {line:'going_up',t:'“Going up suits you.”',r:"She presses her lips together, very pleased."},
   {line:'ride_along',t:'“Next time, I’ll be your rich uncle and we’ll try on the furs.”',chk:['hum',11],r:"“You'd need a cigar.” She thinks about it. “And a cough.”"},
   {line:'stairs_free',t:'“The stairs do the same.”',r:"“You've no poetry in you at all.”"}]},
 {txt:"“You ask me plenty,” Nora says. “My turn. What is it you do all day, and does it lead anywhere?”",opts:[
   {line:'leads_up',t:'“Up. I just haven’t found all the stairs yet.”',r:"“Well, when you find them,” she says, “leave the door open behind you.”"},
   {line:'leads_supper',t:'“It leads to supper.”',chk:['hum',10],r:"“That's further than some of them get.”"},
   {line:'honest_work',t:'“It’s honest work, and I’m good at it.”',r:"She nods slowly. “Being good at it's half of it.” She doesn't say what the other half is."},
   {line:'why_ask',t:'“Why, are you hiring?”',r:"“Depends. Can you fold gloves?”"},
   {line:'none_of_yours',t:'“That’s my business.”',r:"“So it is.” She goes back to her gloves."},
   {line:'hoping_id_say',tags:['asks'],note:['asks','Wants to know where a person’s headed, not just where they are.'],t:'“What were you hoping I’d say?”',r:"“Something with a ‘next’ in it,” she says. She isn't joking."}]},
 {when:w=>hasNote(w,'novels'),txt:"“I finished it,” Nora says. “The governess and the duke. She marries him.” She doesn't sound satisfied.",opts:[
   {line:'not_happy',t:'“You don’t sound pleased.”',r:"“She never once asked what he owed! A house that size, with the roof going? I'd have asked.”"},
   {line:'you_duke',t:'“You’d have had that duke sorted by chapter three.”',chk:['cha',11],r:"“Chapter two,” says Nora. “And the roof by chapter four.”"},
   {line:'love_story',t:'“But she loves him.”',r:"“I know.” She sighs, and forgets to be practical for a moment. “I did cry a little.”"},
   {line:'only_a_book',t:'“It’s only a book.”',r:"“And that's only a hat you're wearing,” she says."},
   {line:'should_have_done',tags:['asks'],note:['duke','Thinks the governess should have asked the duke about his debts.'],t:'“What should she have done?”',r:"“Asked about his debts,” says Nora at once. “BEFORE the rose garden.”"}]}
];

/* ---------- Nora: going out ----------
   Every outing runs the same way: how the two of you set out, something that happens
   where you are, a gift if you have one, something closer to the heart, and goodbye.
   Each step takes a scene she hasn't had yet before repeating one. */
const NORA_AT={
 show:{rival:'the show',eve:1},ice:{rival:'the ice cream'},opera:{rival:'the soprano',eve:1},
 dance:{rival:'the band',eve:1},park:{rival:'the brass band'},dawn:{},lecture:{rival:'the lecture',eve:1},
 races:{rival:'the horses'},dig:{}
};
const noraDress=(v,grand,w=S.women.nora)=>({learn:["dress","Owns one good dress, and is very proud of it."],txt:grand?"She has on her best dress. You can tell it's her only good one.":"She has on her best dress, the one with the lace collar.",opts:[
     {line:'prairie_avenue',t:'“You look like you belong on Prairie Avenue.”',r:"She glows. “Do I? Really?”"},
     {line:'color_suits',t:'“That color suits you.”',r:"“It's called ashes of roses.”"},
     {line:'dress_last_time',t:'“Isn’t that the dress from last time?”',req:()=>w.dates>0,r:"Her face falls, then hardens. “It is.”"},
     {line:'every_head',t:`“Every head here just turned — and not for ${v.rival}.”`,chk:['cha',12],r:`She laughs and swats your arm, but she stands a little taller all ${v.eve?'night':'afternoon'}.`}]});
const noraGossip=where=>({txt:where,opts:[
     {line:'laugh_along',t:'Laugh along.',r:"“I knew you were wicked.”"},
     {line:'how_know',tags:['asks'],t:'“How do you know all that?”',note:['society','Reads the society pages every day. Knows every rich family in Chicago.'],r:"“The society pages, silly. Every single day.”"},
     {line:'beneath_you',t:'“Gossip is beneath you.”',r:"“Is it.” Flat."},
     {line:'add_scandal',t:'Add a scandal you read in the morning paper.',chk:['acu',12],r:"Her mouth falls open. “No! The Ashfords?”"}]});
/* How it starts. The first time, it's always the dress. */
const noraStart=(v,venue)=>{
  const w=S.women.nora,dress=v.rival&&noraDress(v,venue==='show');
  if(!w.dates&&dress)return dress;
  return pickTopic('nora',[...(dress?[dress]:[]),
   {txt:"She takes your arm before you offer it. “Walk slower,” she says. “I want Mrs. Dolan to get a good look at us.”",opts:[
     {line:'walk_slower',t:'Slow right down, and tip your hat to Mrs. Dolan.',r:"“Oh, you're good,” Nora says under her breath. The curtain across the street twitches."},
     {line:'give_her_wave',t:'“Shall we go round the block again?”',chk:['hum',10],r:"“Twice,” says Nora. “She was at the back of the house the first time.”"},
     {line:'who_dolan',t:'“Who’s Mrs. Dolan?”',r:"“She told Mam I'd end up a spinster with ideas.” Nora puts her chin up. “So. Slowly.”"},
     {line:'let_her_be',t:'“Does it matter what she thinks?”',r:"“It does when you live across from her.”"}]},
   {txt:"“Ten hours on my feet,” Nora says, “and not one of them mattered until now. Say something nice to me.”",opts:[
     {line:'worth_wait',t:'“I’ve been looking forward to this since the last time.”',r:"She looks at you sideways, to see if you mean it. She decides you do."},
     {line:'nice_boss',t:'“Any place you worked would be lucky to have you.”',r:"“Tell them that. In writing.” But she walks a little lighter."},
     {line:'nice_boots',t:'“Your boots look very... upright.”',chk:['hum',12],r:"She laughs so suddenly she has to hold on to you. “Upright!”"},
     {line:'tired_too',t:'“I’m tired too.”',r:"“That wasn't it,” she says."}]},
   {when:w=>w.dates>1,txt:"“I told the girls at the store about you,” Nora says, not quite casually. “They've questions.”",opts:[
     {line:'what_told',t:'“What did you tell them?”',r:"“That you've good manners and I'm keeping an eye on you.” She squeezes your arm. “Both true.”"},
     {line:'tell_rich',t:'“Tell them I’m a railroad baron in disguise.”',chk:['hum',11],r:"“I did. Bridget wants to know which railroad.”"},
     {line:'like_told',t:'“I like that you told them.”',r:"She goes a little pink. “Well. Don't let it go to your head.”"},
     {line:'girls_talk',t:'“I’d rather you didn’t talk about me.”',r:"Her hand loosens on your arm. “I'd nothing but good to say.”"}]}]);
};
/* What happens there. */
const NORA_THERE={
 show:()=>[noraGossip("At the intermission, she whispers gossip about the family in the box above you."),
  {txt:"A woman in spangles walks out, says nothing at all, and two thousand people go quiet. Nora grips your sleeve. “How does she DO that?”",opts:[
    {line:'you_do_that',t:'“You do it at the glove counter.”',r:"She turns all the way around in her seat to look at you. “Do I?”"},
    {line:'big_feathers',t:'“I think it’s the feathers.”',chk:['hum',11],r:"“It is NOT the feathers.” A pause. “It's partly the feathers.”"},
    {line:'watch_her',t:'Watch Nora watching.',r:"She has stopped blinking. Her chin has come up, exactly like the woman on the stage."},
    {line:'practice',t:'“Practice.”',r:"“That's what I thought,” she says seriously, and sits up straighter."},
    {line:'do_up_there',tags:['asks'],note:['stage','Watches how the performers hold a room, and practices it.'],t:'“What would you do up there?”',r:"“The walk,” says Nora. “Only the walk. They'd talk about it for a week.”"}]}],
 ice:()=>[noraGossip("Over strawberry ice, she whispers about a society family two tables over."),
  {txt:"Nora eats her ice in tiny spoonfuls, making it last. “When I was small we'd one dish between six,” she says, and then looks as if she'd like the words back.",opts:[
    {line:'second_dish',t:'“Then you’ve five more coming to you.”',r:"She puts the spoon down for a second. “That's the nicest thing anyone's said to me over ice cream.”"},
    {line:'race_melt',t:'“I’ll race you. Slowest wins.”',chk:['hum',10],r:"It takes forty minutes. Yours is soup. She is unbearable about it."},
    {line:'who_finished',tags:['asks'],note:['linger','One dish of ice between six, growing up. She makes good things last.'],t:'“Who got the last spoonful?”',r:"“Who do you think?” she says. The dimple's back."},
    {line:'poor_you',t:'“That’s sad.”',r:"“It wasn't sad. It was strawberry.”"}]}],
 opera:()=>[
  {txt:"Nora has forgotten the stage. She is reading the boxes from left to right like a page. “Palmers. Fields. Ashfords. That one's empty. Who leaves a box EMPTY?”",opts:[
    {line:'our_box',t:'“They’re keeping it for us.”',r:"She doesn't laugh. She looks at the empty box for a long time, and then at you."},
    {line:'who_sits',tags:['asks'],note:['boxes','Knows who owns every box at the opera, and which one she’d take.'],t:'“Which one would you take?”',r:"“Third from the left. You can see everybody, and everybody can see you.” She's clearly thought about it before."},
    {line:'opera_glass',t:'Hand her the opera glasses you rented.',needs:{money:()=>todays(.1)},tags:['lasting'],r:"“Oh,” she breathes, and you don't get them back all night."},
    {line:'watch_stage',t:'“The opera’s that way.”',r:"“I know where it is,” she says, and faces front."}]},
  {txt:"The soprano dies, at length. When the lamps come up, Nora's face is wet and she is furious about it.",opts:[
    {line:'handkerchief',t:'Pass her your handkerchief without looking.',r:"She takes it without looking either. “There's something in the air up here,” she says."},
    {line:'took_time',t:'“She took her time about it.”',chk:['hum',12],r:"A wet snort of laughter. “Four verses! With a knife in her!”"},
    {line:'moved_too',t:'“It got me too.”',r:"“Did it?” She tucks her hand in yours. “Don't tell the girls.”"},
    {line:'only_singing',t:'“You know she gets up again.”',r:"“You're a hard man to go out with,” she says, wiping her eyes."},
    {line:'what_got_you',tags:['asks'],note:['crying','Cries at the opera, and will deny it.'],t:'“What got you?”',r:"“She was singing to him and he'd already gone,” says Nora. “Nobody TOLD her.”"}]}],
 dance:()=>[
  {txt:"The band strikes up a polka. Nora is leading. She doesn't seem to have noticed.",opts:[
    {line:'let_lead',t:'Let her.',r:"By the second time round, you're both flying. “You're a lovely dancer!” she shouts, steering you past a brewer."},
    {line:'spin_her',t:'Spin her out to the middle, where everyone can see.',chk:['ref',11],r:"For eight bars the whole hall is watching her, and she knows it."},
    {line:'who_leads',tags:['asks'],note:['leads','Leads when she dances. Won’t admit it.'],t:'“Which of us is leading?”',r:"“You are,” she says firmly, and turns you left."},
    {line:'sit_out',t:'“Let’s sit this one out.”',r:"She sits. Her feet don't."}]},
  {txt:"Fanning herself by the wall, Nora looks around at the sawdust and the beer. “On Prairie Avenue they've a floor just for this,” she says. “Sprung. Imagine.”",opts:[
    {line:'better_here',t:'“They haven’t got you on it.”',chk:['cha',11],r:"“No,” she agrees. “It's their loss, the poor things.”"},
    {line:'sprung_floor',tags:['asks'],note:['hall','Wants to dance somewhere with a proper floor.'],t:'“What would you wear?”',r:"“Green silk.” No pause at all. “With a train. And I'd step on nobody.”"},
    {line:'fun_here',t:'“I bet nobody there is having this much fun.”',r:"She looks at the brewer, asleep on a tuba case. “You might be right.”"},
    {line:'floor_floor',t:'“A floor’s a floor.”',r:"“It is if you've only ever had the one,” she says."}]}],
 park:()=>[
  {txt:"The carriages go by along the drive. Nora names them under her breath, by the horses. “Those grays are the Prices'. That's new paint. They've had a good year.”",opts:[
    {line:'which_ours',t:'“And which is ours?”',r:"“The matched blacks,” she says at once. “We only walk because we like it.”"},
    {line:'grand_bow',t:'Bow gravely to the next carriage, as if you’d dined there.',chk:['cha',12],r:"The lady inside bows back, puzzled. Nora doesn't breathe until they're gone, and then she can't stop laughing."},
    {line:'how_tell',tags:['asks'],note:['carriages','Can tell you whose carriage it is by the horses.'],t:'“How can you tell it’s a good year?”',r:"“New paint, old driver. If it were a bad year it'd be the other way about.”"},
    {line:'walk_healthy',t:'“Walking’s better for you.”',r:"“You sound like Da when the streetcar fare went up.”"}]},
  {txt:"Nora drops onto a bench, shuts her eyes, and turns her face up to the sky. “Nobody's asked me for a size six in two hours.”",opts:[
    {line:'sit_quiet',t:'Sit beside her and say nothing.',r:"After a while her head tips onto your shoulder. She leaves it there, as if it were an accident."},
    {line:'size_six',t:'“Do you have this in a size six?”',chk:['hum',10],r:"She hits you with her handbag, laughing, without opening her eyes."},
    {line:'you_earned',t:'“You’ve earned it.”',r:"“I have,” she says. “Thank you for noticing.”"},
    {line:'lets_go',t:'“Come on, we’ve only seen half the park.”',r:"One eye opens. “The other half can wait,” she says."},
    {line:'most_in_a_day',tags:['asks'],note:['bench','Likes a day with nobody needing her.'],t:'“What’s the worst day you’ve had there?”',r:"“Sixty pairs shown, two sold, and a proposal from a man of eighty.” One eye opens. “He'd a lovely coat.”"}]}],
 dawn:()=>[
  {txt:"The sun isn't quite up. Nora is wrapped in everything she owns. “If you tell me this is romantic,” she says, “I'll push you in.”",opts:[
    {line:'it_is_though',t:'“It’s a little romantic.”',chk:['cha',11],r:"The light comes up over the water, all at once. “...Fine,” she says. “A little.”"},
    {line:'your_coat',t:'Put your coat around her.',r:"“You'll freeze.” She doesn't give it back."},
    {line:'rich_asleep',t:'“Every rich man in Chicago is asleep and missing this.”',r:"She looks at the whole gold lake with new interest. “Are they now.”"},
    {line:'good_for_you',t:'“The cold is good for you.”',r:"She takes one step toward you, and one look at the water."},
    {line:'up_what_time',tags:['asks'],note:['morning','Isn’t at her best before eight. She’s up at half past five, to be first at the basin.'],t:'“What time are you up, as a rule?”',r:"“Half past five. There's one basin and eight of us.” She says it to the lake."}]}],
 lecture:()=>[
  {txt:"An hour on electricity. Nora has counted the lamps, the exits and the bald heads. “Does he ever get to the part where somebody buys it?” she whispers.",opts:[
    {line:'invest',t:'“That man in front owns the company. He’s counting us.”',r:"She sits forward. “Which man?” She listens to the rest like a banker."},
    {line:'bald_heads',t:'“How many bald heads?”',chk:['hum',10],r:"“Forty-one. Forty-two if he takes off the wig.” You both have to look at the floor."},
    {line:'slip_out',t:'“Shall we slip out?”',r:"She has her coat on before you finish the sentence."},
    {line:'pay_attention',t:'“Hush. This is important.”',r:"“Is it,” she says, and starts on the lamps again."},
    {line:'buy_if_sold',tags:['asks'],note:['lecture','Bored by lectures. Would like a lamp in every room, and nobody minding the candle.'],t:'“What would you buy, if it was for sale?”',r:"“The lamps. One in every room,” she whispers. “So nobody'd ever say ‘mind the candle’ to me again.”"}]}],
 races:()=>[
  {txt:"Nora has no interest in the horses. “Which one belongs to the richest man?” she asks. “He'd not keep a slow one.”",opts:[
    {line:'sound_method',t:'“That’s as good a system as any.”',r:"Her horse comes in second. “He keeps a nearly fast one,” she says."},
    {line:'owners_box',t:'“Let’s go and stand where the owners stand.”',chk:['cha',12],r:"Nobody stops you. Nora stands there with her chin up as if she'd bred the winner."},
    {line:'pick_name',t:'“I always pick the silliest name.”',r:"“That's no way to treat money,” she says, scandalized."},
    {line:'tell_rich',tags:['asks'],note:['silks','Picks horses by who owns them.'],t:'“How do you know which one’s rich?”',r:"“He's the one not looking at the odds,” says Nora."}]}],
 dig:()=>[
  {txt:"Nora stands on the only dry stone for a hundred yards, holding her hem in both hands. “And people do this for PLEASURE?”",opts:[
    {line:'carry_her',t:'Offer to carry her back to the path.',chk:['mig',10],r:"“Quick, before I'm sensible,” she says, and puts her arms round your neck."},
    {line:'my_mistake',t:'“This was a mistake. Mine.”',r:"“It was,” she says, but she takes your hand to climb down."},
    {line:'just_mud',t:'“It’s only mud.”',r:"“It's only my one good hem.”"},
    {line:'worst_shoes',tags:['asks'],note:['mud','Hates mud. There’s enough of it on her own street.'],t:'“What’s the worst place your shoes have been?”',r:"“Home,” she says, “in March. The street's a river. I carried them.”"}]}]
};
/* Something closer to the heart. What she's looking for, and what she's come to like about
   you, come up by themselves as you get to know her. */
HEARTS.nora={
 looking:{learn:['lookingfor','Looking for a man who’s going somewhere, and who’d take her along instead of leaving her to wait at home.'],txt:"“The girls ask me what I'm holding out for,” Nora says. “They think it's a duke.” She turns her cuff over, where it's been mended. “It's not. I want somebody who's going somewhere. And I don't want to be waving him off. I want to be on the train.”",opts:[
     {line:'on_the_train',t:'“I’d want you on the train.”',r:"She doesn't answer right away. “You say things,” she says at last, “and I go home and think about them.”"},
     {line:'where_going',t:'“Where’s it going, this train?”',r:"“Up,” she says. Then, more quietly: “Somewhere Mam could put her feet on a cushion.”"},
     {line:'drive_it',t:'“You’d be driving it by the second stop.”',chk:['hum',11],r:"“First stop,” says Nora. “I'd have had words with the engineer.”"},
     {line:'and_love',t:'“And if you loved a man who wasn’t going anywhere?”',r:"“Then I'd have to push,” she says. She isn't entirely joking."},
     {line:'stay_put',t:'“What’s wrong with staying put?”',r:"“You've never shared a bed with three sisters,” says Nora."}]},
 h:{note:'She likes the look of me.',txt:"“I'll tell you what it is,” Nora says out of nowhere, looking straight ahead. “I like walking in somewhere with you. People look, and then they look at me to see how I managed it.”"},
 c:{note:'She likes the way I talk to her.',txt:"“I'll tell you what it is,” Nora says out of nowhere. “You talk to me as if I were already somebody. Do you know how few people do that?”"},
 f:{note:'She likes that I make her laugh.',txt:"“I'll tell you what it is,” Nora says out of nowhere. “I was laughing at something you said on Tuesday, with a customer standing right there. I had to pretend it was a cough.”"},
 answers:{more:"“That's all you're getting,” she says. “I've my pride.”",back:"You tell her. It takes until the next corner. She doesn't interrupt once, which is not like her.",head:"“Now?” says Nora.",shrug:"“It isn't nothing. I just said it out loud.”"}
};
function noraHeart(v){
  const w=S.women.nora;
  if(!hasNote(w,'family'))return {txt:"“Mam's taking in laundry again,” she says, then catches herself. “Never mind. That's nothing.”",opts:[
     {line:'your_family',tags:['asks'],t:'“Tell me about your family.”',note:['family','Irish family in Bridgeport, eight in three rooms. She sends half her wages home and is ashamed of it.'],r:"Slowly, it comes out: Bridgeport, eight in three rooms, half her wages sent home. She watches your face the whole time."},
     {line:'not_spoil',t:v.eve?'“Let’s not spoil the evening.”':'“Let’s not spoil the day.”',r:"“No. Let's not.” She's quieter after."},
     {line:'never_guess',t:'“You’d never guess it to look at you.”',r:"She hears the pity in it. Her chin comes up. “Wouldn't you.”"},
     {line:'grew_up_less',t:'“I grew up with less.”',r:"She studies you. “Truly?” Something in her shoulders lets go."}]};
  return heartScene('nora')||pickTopic('nora',[{txt:"“One day,” she says dreamily, “I'll live in a house with a ballroom.”",opts:[
     {line:'you_will',t:'“You will.”',r:"“You sound so sure.”"},
     {line:'drafty',t:'“Ballrooms are drafty.”',r:"“You have no romance in you at all.”"},
     {line:'build_you_one',t:'“I’ll build you one. Small — but with a chandelier.”',chk:['hum',11],r:"She laughs, but her eyes are shining."},
     {line:'money_isnt',t:'“Money isn’t everything.”',r:"“People only say that when they've got some.”"},
     {line:'rest_of_house',tags:['asks'],note:['ballroom','Dreams of a house with a ballroom, and a room for her mother with a door on it.'],t:'“What’s in the rest of the house?”',r:"“A room for Mam, with a door on it.” She thinks. “After that I've not decided.”"}]},
   {txt:"“Do you think it's wicked,” Nora asks, “to want things? Father Doyle does. He's a gold cup, mind you.”",opts:[
     {line:'not_wicked',t:'“I think it’s how anybody gets anywhere.”',r:"She lets out a breath. “That's what I think. I just never heard it from anyone else.”"},
     {line:'gold_cup',t:'“I’d ask him what the cup cost.”',chk:['hum',11],r:"“I'd be struck down.” She considers it. “It'd be worth it.”"},
     {line:'depends_things',tags:['asks'],note:['envy','Feels guilty for wanting more than her family has.'],t:'“What things?”',r:"“A door that shuts. A coat nobody wore before me. A bit more than enough.” She shrugs, as if it were nothing."},
     {line:'little_wicked',t:'“A little, maybe.”',r:"“Well,” she says, cooler. “Then I'll have company.”"}]},
   {txt:"“I'm teaching the little ones to talk like customers,” Nora says. “Kitty's got it. ‘I simply couldn't, it's far too dear.’ She's seven.”",opts:[
     {line:'kitty_job',t:'“She’ll own the store before you do.”',r:"“Over my dead body,” says Nora, glowing with pride."},
     {line:'say_it_too',t:'“I simply couldn’t. It’s far too dear.”',chk:['hum',10],r:"“Worse than Kitty,” she says, wiping her eyes. “Do it again.”"},
     {line:'good_sister',t:'“They’re lucky to have you.”',r:"She looks away. “Somebody has to show them there's a door.”"},
     {line:'why_teach',tags:['asks'],note:['sisters','Is teaching her little sisters to talk like the ladies at the store.'],t:'“What’s wrong with how they talk?”',r:"“Nothing,” she says. “That's not who decides, though, is it?”"}]},
   {txt:"“You've gone quiet,” Nora says. “What are you thinking? The truth. I'll know.”",opts:[
     {line:'think_you',t:'“That I’d like to do this for a long time.”',chk:['ner',11],r:"For once in her life, Nora Quinn can't think of a thing to say. She holds your arm with both hands."},
     {line:'think_money',t:'“How to get rich.”',r:"“Good,” she says. “Think out loud, then. Two heads.”"},
     {line:'think_supper',t:'“Supper.”',chk:['hum',9],r:"“God be praised, an honest man.”"},
     {line:'think_nothing',t:'“Nothing.”',r:"“I said I'd know,” says Nora."},
     {line:'thought_i_was',tags:['asks'],note:['noticed','Worries, now and then, that I’d sooner be somewhere else.'],t:'“What did you think I was thinking?”',r:"“That you'd like to be getting home,” says Nora. She looks relieved, and then cross about it."}]}]);
}
function noraOut(venue){
  const v=NORA_AT[venue];
  return [
   ()=>noraStart(v,venue),
   ()=>pickTopic('nora',NORA_THERE[venue]()),
   giftStage('nora'),
   ()=>noraHeart(v),
   partStage('nora')
  ];
}
SENT_AWAY.nora={txt:how=>how==='filthy'
  ?"Nora opens the door in her good dress, and the smile goes. She looks at your boots, your collar, your hands. Behind her a small voice says, “Is that him?” “No,” says Nora."
  :"Nora opens the door in her good dress. She looks at your collar, then your cuffs. She'd been ready an hour, you can tell. “You didn't wash,” she says.",
 sorry:"“I did,” she says. The door closes, but not hard.",work:"“So did I,” says Nora, and shuts the door.",
 more:[{line:'dirty_only',t:'“It’s only a bit of dirt.”',r:"“I've spent my whole life getting away from a bit of dirt,” she says. The bolt goes across."}],
 go:'She watches you to the corner. Across the street, a curtain twitches.'};

/* She isn't ready to say yes (notSure). */
NOT_YET.nora={
 h:["“You're very nice to look at,” Nora says, looking. “So's the window on State Street. I'd want to know what's inside.”","“Handsome's a start,” says Nora. “I've known handsome to be standing on the same corner ten years later.”"],
 c:["“You've lovely manners,” Nora says. “I just can't tell where you're headed. Do you know, yourself?”","“You say all the right things,” says Nora. “I say the right things all day long. I sell gloves.”"],
 f:["“You're a tonic,” says Nora, wiping her eyes. “But I can't tell if you're ever serious. I am, you know. About some things.”","“If laughing paid the rent I'd say yes this minute,” Nora says. She's only half joking."],
 none:["“And who'd I be going with?” says Nora. “I couldn't tell the girls the first thing about you.”"]
};
AWAY.nora={where:()=>'Works the glove counter at the State Street store, afternoons, Monday to Saturday.',
 learn:["mimic", "Does wicked impressions of the customers."],
 who:"“Nora Quinn,” she says, and then says it again through her nose, like a duchess being announced. “The glove counter on State Street. That was a customer of mine. She'd faint.”",
 end:"Nora looks round for her sisters. “They'll have eaten everything,” she says.",
 ask:"“Would you let me take you out?”",
 yes:"“I thought you'd never ask,” says Nora.",
 bye:"“Mind yourself,” says Nora, and goes off to rejoin the noise.",
 opts:[
  {line:'away_day_off',t:'“What does a shopgirl do with a day off?”',r:"“Nothing,” says Nora blissfully. “Not one thing. I've not said ‘sir’ since breakfast.”"},
  {line:'away_best_hat',t:'“That’s the best hat in the park.”',r:"“It's last year's,” she says. “I moved the ribbon. Don't tell anyone.” She's delighted."},
  {line:'away_big_family',t:'“Are all of those yours?”',r:"She follows your eye to a blanket covered in Quinns. “I've never seen them before in my life,” says Nora."}],
 spots:{
  "Independence Day":{see:'Find a spot for the fireworks',first:"Half the city's on the grass, waiting for the fireworks. The red-haired girl beside you is telling her sisters who everyone is, and she's giving each of them a voice.",
   again:"The whole park's waiting for the fireworks. Nora spots you, and moves over on the grass as if she'd been saving the place."},
  Thanksgiving:{see:'Walk with the crowd',first:"Everyone's walking off their dinner in their best coats. A red-haired girl is walking a little ahead of a large family, near enough to be polite and far enough to be alone.",
   again:"Nora's out walking off her dinner, some way ahead of the rest of the Quinns. She slows down when she sees you."}}
};
