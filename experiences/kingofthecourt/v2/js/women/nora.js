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
  runScene('nora',[...usualTalk('nora'),giftStage('nora'),{txt:"“Well?” she says. “Floorwalker's coming.”",opts:[
     {t:'“Let me take you out.”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“I thought you'd never ask.”":notSure('nora')},
     {line:'just_hello',t:'“Just saying hello.”',r:"“Hello, then.”"}]}
  ],()=>afterCasual('nora'));
}
const N_TOPICS=[
 {about:['store','you'],no:['away'],txt:"Nora is restacking gloves that don't need restacking. “Back again? People will talk.”",opts:[
   {line:'let_them',to:'a',t:'“Let them.”',r:"“Ooh.” She likes that."},
   {line:'needed_gloves',to:'b',t:'“I needed gloves.”',r:"“You have gloves on.”"},
   {line:'omnibus_gossip',to:'a',t:'Tell her the gossip you overheard on the omnibus.',chk:['cha',11],r:"She leans right over the counter. “Tell me everything.”"},
   {line:'all_day_nobody',to:'b',tags:['asks'],note:['bored','Gets bored at the counter. Passes the time marrying off the customers in her head.'],t:'“What do you do when nobody comes in?”',r:"“I marry them off,” she says. “The ones who do. That lady in brown's for the banker with the cane. She doesn't know it yet.”"}],
  tree:{
   a:{about:['you'],txt:"“They do talk, you know,” says Nora, lining up the boxes. “I've had two of them ask who you are. I said you were from the gas company.”",opts:[
     {line:'gas_meter',t:'“I’d better look at the meter, then.”',chk:['hum',10],r:"“It's behind the muffs,” she says, without a flicker."},
     {line:'gas_why',t:'“Why didn’t you tell them?”',r:"“Because then it's theirs,” says Nora. “I like having one thing they don't know.”"},
     {line:'gas_company',t:'“I’d have said a railroad.”',r:"“I'm saving that one,” she says."}]},
   b:{about:['store'],txt:"“Try one on,” says Nora. “Go on. If I'm seen to be selling, I'm allowed to talk.” She has your hand on the little cushion before you've answered.",opts:[
     {line:'tryon_let',t:'Let her.',r:"She does up each button as if it mattered. There are only two. It takes her a while."},
     {line:'tryon_price',t:'“What are they?”',r:"“Four dollars,” she says. “On you, five.”"},
     {line:'tryon_buy_more',t:'“You’re good at this.”',r:"“I'm VERY good at this,” says Nora."}]}}},
 {about:['dream'],no:['away'],txt:"She's reading a penny romance under the counter. She slaps it shut when she sees you.",opts:[
   {line:'novel_about',to:'a',tags:['asks'],note:['novels','Reads penny romance novels under the counter.'],t:'“What’s it about?”',r:"“A governess and a duke. He's very rude. She's very brave.” She sighs happily."},
   {line:'caught_you',to:'b',t:'“Caught you.”',r:"“You saw nothing.” She tucks it in her apron."},
   {line:'rot_brain',to:'b',t:'“Those books rot your brain.”',r:"“Then mine's rotted. Good day.”"},
   {line:'guess_ending',to:'a',t:'Guess the ending, perfectly.',chk:['acu',11],r:"“You've READ it?” She's scandalized and thrilled."}],
  tree:{
   a:{txt:"“I skip the bits about the weather,” Nora admits. “And I read the ending first. I can't bear not knowing if it's worth it.”",opts:[
     {line:'ending_first',t:'“What if it ends badly?”',r:"“Then I put it back,” she says. “I've enough of that for nothing.”"},
     {line:'ending_cheat',t:'“That’s cheating.”',r:"“It's shopping,” says Nora. “You look at the seams before you buy.”"},
     {line:'ending_life',t:'“You’d like to do that with people.”',chk:['acu',11],r:"She stops. “Wouldn't I just,” she says. She looks at you as if you might have a last page somewhere."}]},
   b:{txt:"The book's inside her apron now, and it has slid down. Nora has to stand rather straight. “If the floorwalker comes by,” she says, “I've a bad back.”",opts:[
     {line:'badback_cover',t:'Stand where the floorwalker can’t see her.',r:"She gets it out and under the counter in one go. “You've done this before,” says Nora."},
     {line:'badback_ask',t:'“How bad?”',chk:['hum',10],r:"“About two hundred pages,” she says."},
     {line:'badback_lend',t:'“You could lend it to me after.”',r:"“You'd read it?” says Nora. “You'd tell me what you thought? Honestly?”"}]}}},
 {about:['store','money'],no:['away'],txt:"A grand lady sweeps out after making Nora fetch eleven pairs of gloves. Nora's smile drops like a stone.",opts:[
   {line:'husbands_money',to:'a',t:'“She’d be nothing without her husband’s money.”',r:"“Exactly!” Then, guiltily: “Don't tell anyone I said exactly.”"},
   {line:'dont_let_her',to:'b',t:'“Don’t let her get to you.”',r:"“She doesn't. Much.”"},
   {line:'impress_lady',to:'a',t:'Do your own impression of the lady.',chk:['cha',12],r:"Nora has to hide behind a display of muffs."},
   {line:'always_right',to:'b',t:'“The customer’s always right.”',r:"“Spoken like a man who's never stood here for ten hours.”"},
   {line:'watch_them_for',to:'a',tags:['asks'],note:['customers','Resents the rich ladies she serves, but studies them closely.'],t:'“What do you watch them for?”',r:"“How they stand. How they never look at the price.” She lifts her chin and looks straight past the gloves. It's perfect."}],
  tree:{
   a:{txt:"“You know what she'd do,” says Nora, “if she'd to stand here for one morning? She'd ask for a chair. And they'd bring it.”",opts:[
     {line:'chair_nerve',t:'“You should try asking.”',r:"“They'd bring my coat,” she says."},
     {line:'chair_someday',t:'“You’ll have one. With arms.”',r:"“And a cushion,” says Nora. “If we're having one, we're having a cushion.”"},
     {line:'chair_difference',t:'“So what’s the difference between you?”',r:"“Eight dollars and her voice,” she says. Then: “I've got the voice.”"}]},
   b:{txt:"Nora puts the eleven pairs away one at a time. She strokes each one flat before she shuts the lid. “It's not their fault,” she says to the gloves.",opts:[
     {line:'eleven_help',t:'Hold the boxes for her.',r:"It goes quicker with two. “She'd a hole in her stocking,” Nora says, near the end. She feels a good deal better."},
     {line:'eleven_pair',t:'“Which are the best ones?”',r:"She shows you without having to look. “Feel that,” she says. “That's French.” She's forgotten the lady."},
     {line:'eleven_hurry',t:'“Somebody’s waiting, over there.”',r:"“They can wait,” says Nora. She goes, though."}]}}},
 {no:['watching','alone'],about:['dream'],txt:[{no:['away'],txt:"She catches you looking at the front window. “The feathered hat? I'm saving for it. Don't laugh.”"},
   {no:[],txt:"“You know the feathered hat in the front window at the store?” Nora says. “I'm saving for it. Don't laugh.”"}],opts:[
   {line:'made_for_you',to:'a',t:'“It was made for you.”',r:"She glows. “Was it? I think so too.”"},
   {line:'how_long_saving',to:'a',tags:['asks'],note:['hat','Saving for the feathered hat in the front window.'],t:'“How long have you been saving?”',r:"“Since Easter. Two more months, if Mam doesn't need it.”"},
   {line:'lot_of_feathers',to:'b',t:'“That’s a lot of feathers.”',r:"“It's exactly the right amount of feathers.”"},
   {line:'bird_would',to:'b',t:'“The bird would want you to have it.”',chk:['hum',11],r:"She laughs so hard that people look over."}],
  tree:{
   a:{txt:"“I tried it on,” says Nora, lowering her voice. “Once. They'd it off the stand for dusting. I looked like somebody.”",opts:[
     {line:'hat_who',t:'“Who did you look like?”',r:"“Me,” she says. “But with somewhere to be.”"},
     {line:'hat_already',t:'“You look like somebody now.”',chk:['cha',11],r:"“Get away,” says Nora. She has to look down for a moment."},
     {line:'hat_sold',t:'“What if somebody buys it?”',r:"“Don't,” she says. “Don't even say it. I say good night to that hat.”"}]},
   b:{txt:"“It'd be mad on me,” says Nora. “I know that. Where would I wear it? To the pump?”",opts:[
     {line:'pump_yes',t:'“Yes. Every morning.”',r:"She pictures it. She does the walk, with an invisible bucket. It's a wonderful walk."},
     {line:'pump_out',t:'“Out. With me.”',r:"“With a hat like that,” she says, “you'd have to walk behind.”"},
     {line:'pump_sense',t:'“You could buy something useful.”',r:"“I buy something useful every week of my life,” says Nora."}]}}},
 {about:['store'],no:['away'],txt:"She's showing a new girl how to fold gloves, bossing her kindly but completely.",opts:[
   {line:'running_place',to:'a',t:'“You’ll be running this place in a year.”',r:"She blinks. “...Do you think so?” She stands a little straighter."},
   {line:'teach_me',to:'a',t:'“Teach me too.”',r:"She does. You are hopeless at it."},
   {line:'wait_quietly',to:'b',t:'Wait quietly until she’s done.',r:"“Sorry. Training.” She seems pleased you waited."},
   {line:'bit_bossy',to:'b',t:'“Bit bossy, aren’t you?”',r:"“Someone has to be.” Cold."},
   {line:'want_to_run',to:'a',tags:['asks'],note:['ambition','Good at running things. Doesn’t want the counter. Wants the store.'],t:'“Would you want to run the place?”',r:"“The counter? No.” She looks up at the ceiling, and all the floors above it. “The store.”"}],
  tree:{
   a:{txt:"“They gave me nobody, when I started,” says Nora, watching the girl fold. “I cried in the stockroom. I'd not have her crying in the stockroom.”",opts:[
     {line:'stockroom_good',t:'“She’s lucky she got you.”',r:"“She thinks I'm a terror,” she says. “I am a terror. But I showed her where the biscuits are.”"},
     {line:'stockroom_long',t:'“How long did it take you?”',r:"“To stop crying? A week,” says Nora. “To be the best? A year.” She isn't boasting. She's just telling you."},
     {line:'stockroom_name',t:'“What’s her name?”',r:"“Agnes,” she says. “She's fifteen. She told them she was seventeen. So did I.”"}]},
   b:{txt:"The new girl has folded a pair inside out. She holds them up to Nora, very proud. Nora takes a breath.",opts:[
     {line:'agnes_gentle',t:'Catch Nora’s eye, and shake your head a little.',r:"“Nearly,” says Nora to the girl, quite gently. Later, to you: “Thank you. I was about to be Mr. Pratt.”"},
     {line:'agnes_clap',t:'“Beautiful.”',r:"The girl beams. Nora kicks you under the counter. “They're INSIDE OUT,” she hisses."},
     {line:'agnes_tell',t:'“They’re inside out.”',r:"The girl's lip trembles. “Thank you,” says Nora to you. “I'd have got to it.”"}]}}},
 {about:['store'],no:['away'],txt:"The afternoon rush. She's run off her feet, three customers at once.",opts:[
   {line:'carry_boxes',to:'a',t:'Carry a stack of boxes to the wrapping desk for her.',chk:['mig',10],r:"“My hero,” she says, mostly joking."},
   {line:'come_back',to:'a',t:'“I’ll come back when it’s quieter.”',r:"She mouths <i>thank you</i> over a customer's shoulder."},
   {line:'keep_chatting',to:'b',t:'Keep chatting anyway.',r:"The floorwalker glares. So does Nora."},
   {line:'buy_small',to:'a',t:'Buy something small to help her sales count.',needs:{money:()=>todays(.5)},tags:['lasting'],r:"She rings it up with a wink. “Every sale counts.”"},
   {line:'last_sat_down',to:'b',tags:['asks'],note:['works','Works ten-hour days on her feet, six days a week.'],t:'“When did you last sit down?”',r:"“Sunday,” says Nora over her shoulder. “In church.”"}],
  tree:{
   a:{txt:"It goes quiet all at once, the way it does. Nora leans on the counter and blows the hair out of her eyes. “Forty minutes,” she says. “What did I miss?”",opts:[
     {line:'missed_dog',t:'“A lady tried to bring in a pony.”',chk:['hum',10],r:"“She did NOT.” She looks at the door, in case. “What color?”"},
     {line:'missed_you',t:'“You sold gloves to a man with one arm.”',r:"“I sold him the pair,” says Nora. “I gave him half off. He laughed his head off.”"},
     {line:'missed_nothing',t:'“Nothing. I’ve kept your place.”',r:"“Have you,” she says. She puts her elbow down next to yours."}]},
   b:{txt:"Nora slips one foot out of its shoe behind the counter. She shuts her eyes for as long as it takes to say one Hail Mary. Then the shoe's back on.",opts:[
     {line:'shoe_lookout',t:'Stand in front, so she can do the other one.',r:"“You're a saint,” she says, eyes still shut. “I'll have you put in a window.”"},
     {line:'shoe_box',t:'Slide an empty box over for her to rest it on.',r:"Nobody can see it. She looks at you as if you'd handed her the store."},
     {line:'shoe_bear',t:'“Not long now.”',r:"“Three hours,” says Nora pleasantly."}]}}},
 {no:['dawn'],about:['money'],txt:"“Did you read about the Ashford ball?” she whispers. “In the paper this morning?”",opts:[
   {line:'tell_me',to:'a',tags:['asks'],note:['society','Reads the society pages every day. Knows every rich family in Chicago.'],t:'“Tell me.”',r:"She does, in thrilling detail, down to the color of the punch."},
   {line:'detail_missed',to:'a',t:'Mention a detail she missed.',chk:['acu',11],r:"“No! The SECOND daughter?” She grabs your sleeve."},
   {line:'dont_read',to:'b',t:'“I don’t read the society pages.”',r:"“Then what DO you read?”"},
   {line:'waste_ink',to:'b',t:'“Waste of good ink.”',r:"Her face closes. “Some of us like to dream, you know.”"}],
  tree:{
   a:{txt:"“They'd a fountain,” Nora whispers. “INSIDE. With goldfish. And somebody's nephew got into it with his shoes on.”",opts:[
     {line:'goldfish_shoes',t:'“What happened to the goldfish?”',chk:['hum',10],r:"She stares at you. “It doesn't SAY,” says Nora. “Nobody's thought about the goldfish.” It bothers her for the rest of the day."},
     {line:'goldfish_you',t:'“You’d have been the best-dressed one there.”',r:"“In what?” she says. She's already working it out."},
     {line:'goldfish_waste',t:'“What a lot of fuss.”',r:"“It IS,” says Nora happily."}]},
   b:{txt:"“I read them the way Da reads the ball scores,” says Nora. “I've my teams. I've people I'm hoping will lose.”",opts:[
     {line:'teams_who',t:'“Who are you hoping will lose?”',r:"“The Prices,” she says at once. “She sent back a pair of gloves with GRAVY on.”"},
     {line:'teams_see',t:'“I hadn’t thought of it like that.”',r:"“No,” says Nora. “They never do.” She's forgiven you, more or less."},
     {line:'teams_play',t:'“And when do you get to play?”',chk:['cha',11],r:"She opens her mouth, and doesn't say anything. “I'm in training,” she says, after a bit."}]}}},
 {about:['money','store'],no:['away'],txt:"“Forty dollars,” Nora murmurs as a woman in green sails by. “Boots, eleven. The coat alone is twenty.”",opts:[
   {line:'price_me',to:'a',tags:['asks'],note:['counts','Adds up what every customer is wearing, to the dollar.'],t:'“And me? What do I come to?”',r:w=>S.clothes===2?"She looks you over, slowly. “Now you, I'd put in the window.”":S.clothes===1?"She looks you over. “Eleven dollars. But you wear it like fifteen.”":"She looks you over. “I'll not say it to your face.” But she's smiling."},
   {line:'sharp_eye',to:'a',t:'“You should be buying for the store, not selling.”',r:"“That's what I told Mr. Pratt! He told me to dust the muffs.”"},
   {line:'you_wear_it',to:'b',t:'“It would look better on you.”',chk:['cha',11],r:"“Everything in this store would look better on me,” she says. “It's my cross to bear.”"},
   {line:'not_polite',to:'b',t:'“It isn’t polite to count.”',r:"“It isn't polite to flaunt it, either.”"}],
  tree:{
   a:{txt:"“Now do that one,” says Nora, tipping her chin at a man by the door. “Quick. Before he turns round.”",opts:[
     {line:'priceman_good',t:'“Good coat. Bad boots. The coat’s his brother’s.”',chk:['acu',12],r:"She turns and looks at you properly. “The coat's his BROTHER'S,” she says. “Oh, that's good.”"},
     {line:'priceman_rich',t:'“Rich.”',r:"“Look at the cuffs,” says Nora patiently. “Always look at the cuffs.”"},
     {line:'priceman_unfair',t:'“He might be a nice man.”',r:"“He might,” she says. “In a nine-dollar coat.”"}]},
   b:{txt:"The woman in green has left a glove on the counter. Nora picks it up. It would fit her. She looks at it for a second longer than she should.",opts:[
     {line:'green_run',t:'“I’ll catch her.”',r:"You do, at the corner. When you get back Nora says, “Did she say thank you?” She didn't. “No,” says Nora. “They never do.”"},
     {line:'green_one',t:'“One’s no use to anybody.”',r:"“That's what's wrong with being honest,” she says. “There's always only the one.” She calls the boy to take it down."},
     {line:'green_wait',t:'Say nothing.',r:"She folds it, writes a ticket and puts it in the drawer. “There,” says Nora, to nobody."}]}}},
 {about:['dream','money'],no:['away'],txt:"“I rode the elevator on my break,” Nora says. “All the way up to the furs and back down. The operator thinks I'm cracked.”",opts:[
   {line:'whats_up_there',to:'a',tags:['asks'],note:['elevator','Rides the store elevator on her break, just to see the top floor.'],t:'“What’s up there?”',r:"“Carpet you sink into. And quiet. You wouldn't believe how quiet it is where the money is.”"},
   {line:'going_up',to:'a',t:'“Going up suits you.”',r:"She presses her lips together, very pleased."},
   {line:'ride_along',to:'a',t:'“Next time, I’ll be your rich uncle and we’ll try on the furs.”',chk:['hum',11],r:"“You'd need a cigar.” She thinks about it. “And a cough.”"},
   {line:'stairs_free',to:'b',t:'“The stairs do the same.”',r:"“You've no poetry in you at all.”"}],
  tree:{
   a:{txt:"“There's a mirror up there with three sides,” says Nora. “You can see the back of yourself. I'd never seen the back of myself.”",opts:[
     {line:'mirror_how',t:'“And how was it?”',r:"“Very straight,” she says. “I was pleased.”"},
     {line:'mirror_could_tell',t:'“I could have told you.”',chk:['ner',11],r:"“Could you,” says Nora. She turns round to put something on a shelf that didn't need putting there."},
     {line:'mirror_never',t:'“You don’t have one at home?”',r:"“We've the bottom of a pan,” she says. She makes it sound like a joke."}]},
   b:{txt:"“It's not about getting there,” says Nora. “It's that a man in a hat asks you which floor. As if you might want any of them.”",opts:[
     {line:'whichfloor_ask',t:'Tip your hat. “Which floor, madam?”',r:"Nora draws herself up. “All of them,” she says."},
     {line:'whichfloor_see',t:'“I see what you mean now.”',r:"“Do you?” she says. “Good. I'd hate to have to explain it twice.”"},
     {line:'whichfloor_same',t:'“They all sell the same sort of thing.”',r:"“They do not,” says Nora."}]}}},
 {about:['you'],no:['away'],txt:"“You ask me plenty,” Nora says. “My turn. What is it you do all day, and does it lead anywhere?”",opts:[
   {line:'leads_up',to:'a',t:'“Up. I just haven’t found all the stairs yet.”',r:"“Well, when you find them,” she says, “leave the door open behind you.”"},
   {line:'leads_supper',to:'b',t:'“It leads to supper.”',chk:['hum',10],r:"“That's further than some of them get.”"},
   {line:'honest_work',to:'a',t:'“It’s honest work, and I’m good at it.”',r:"She nods slowly. “Being good at it's half of it.” She doesn't say what the other half is."},
   {line:'why_ask',to:'b',t:'“Why, are you hiring?”',r:"“Depends. Can you fold gloves?”"},
   {line:'none_of_yours',to:'b',t:'“That’s my business.”',r:"“So it is.” She goes back to her gloves."},
   {line:'hoping_id_say',to:'a',tags:['asks'],note:['asks','Wants to know where a person’s headed, not just where they are.'],t:'“What were you hoping I’d say?”',r:"“Something with a ‘next’ in it,” she says. She isn't joking."}],
  tree:{
   a:{txt:"“And if it doesn't work out?” says Nora. “What do you do then? Everyone's got a plan for when it does.”",opts:[
     {line:'ifnot_again',t:'“Start again. I’ve done it once.”',r:"“You have, haven't you,” she says. “I forget that. You got off a train and didn't know a soul.”"},
     {line:'ifnot_wont',t:'“It’ll work.”',r:"“That's not an answer,” says Nora. “That's a hymn.”"},
     {line:'ifnot_you',t:'“Ask you what to do.”',r:"“Now that,” she says, “is the first sensible thing I've heard all day.”"}]},
   b:{about:['family','you'],txt:"“I'm only asking what Mam'll ask me,” says Nora. “She'll start with your work and finish with your grandmother.”",opts:[
     {line:'mamask_grandmother',t:'“My grandmother kept bees.”',r:"“Bees!” she says. “She'll love bees. Were they good bees?”"},
     {line:'mamask_ready',t:'“Then give me the whole list.”',r:"She does. It takes some time. You're allowed to practice twice."},
     {line:'mamask_why',t:'“Does she need to know?”',r:"“She'll know by Sunday, whether she needs to or not,” says Nora."}]}}},
 {when:w=>hasNote(w,'novels'),about:['dream'],no:['away'],txt:"“I finished it,” Nora says. “The governess and the duke. She marries him.” She doesn't sound satisfied.",opts:[
   {line:'not_happy',to:'a',t:'“You don’t sound pleased.”',r:"“She never once asked what he owed! A house that size, with the roof going? I'd have asked.”"},
   {line:'you_duke',to:'a',t:'“You’d have had that duke sorted by chapter three.”',chk:['cha',11],r:"“Chapter two,” says Nora. “And the roof by chapter four.”"},
   {line:'love_story',to:'b',t:'“But she loves him.”',r:"“I know.” She sighs, and forgets to be practical for a moment. “I did cry a little.”"},
   {line:'only_a_book',to:'b',t:'“It’s only a book.”',r:"“And that's only a hat you're wearing,” she says."},
   {line:'should_have_done',to:'a',tags:['asks'],note:['duke','Thinks the governess should have asked the duke about his debts.'],t:'“What should she have done?”',r:"“Asked about his debts,” says Nora at once. “BEFORE the rose garden.”"}],
  tree:{
   a:{txt:"“I'd write a better one,” says Nora. “The governess would run the place. She'd have the duke doing the accounts by Christmas.”",opts:[
     {line:'write_title',t:'“What would you call it?”',r:"“‘The Duke's Accounts,’” she says. She hears it. “No. I'd need to work on that.”"},
     {line:'write_do',t:'“You should write it.”',r:"“When?” says Nora. But she's gone quiet, and her lips are moving a bit."},
     {line:'write_kiss',t:'“When does he get kissed?”',chk:['hum',11],r:"“When the books balance,” she says, very severely."}]},
   b:{txt:"“I know it's not like that,” says Nora. “I know nobody comes in out of the rain and says a thing like that. I just like to hear somebody say it.”",opts:[
     {line:'rain_say',t:'“What did he say?”',r:"She tells you, word for word. She doesn't do a voice. “Well,” says Nora. “It's better with the rain.”"},
     {line:'rain_would',t:'“Maybe they do. Maybe nobody writes it down.”',chk:['cha',11],r:"She thinks about that for a while. “That's nice,” she says. “That's better than the book.”"},
     {line:'rain_wet',t:'“He’d catch his death.”',r:"“They never do,” says Nora. “I've noticed that.”"}]}}},
 {no:[],about:['store','dream'],txt:"“Bridget from hats is getting married,” says Nora. “To a man with a coal yard. She's shown everybody the ring twice.”",opts:[
   {line:'ring_size',to:'a',t:'“Is it a good ring?”',r:"“It's a fair ring,” she says. “It's a very good coal yard.”"},
   {line:'ring_happy',to:'a',t:'“Is she happy?”',r:"“She's walking into doors,” says Nora. “So, yes.”"},
   {line:'ring_coal',to:'b',t:'“She’ll never be cold, at least.”',r:"“That's what I said to her!” says Nora. “She didn't laugh. You'd have thought I'd said it in church.”"},
   {line:'ring_you',to:'b',tags:['asks'],note:['coalyard','Would want to see a man’s books before she married him.'],t:'“Would you marry a coal yard?”',r:"“I'd want to see the books first,” she says. She's only half joking."}],
  tree:{
   a:{txt:"“She asked me to stand up with her,” says Nora. “I'd need a dress. Not this one. They've all seen this one.”",opts:[
     {line:'maid_borrow',to:'a2',t:'“Could you borrow one from the store?”',chk:['ner',11],r:"She stares at you. “Out on Saturday, back on Monday,” she says slowly. “With the ticket tucked in.”"},
     {line:'maid_this_one',to:'z',t:'“I like that one.”',r:"“You've good taste,” says Nora. “It's still the one they've all seen.”"},
     {line:'maid_make',to:'a2',t:'“Could you change it, so it looks new?”',chk:['acu',11],r:"She holds the skirt out and looks at it with her eyes narrowed. “New sleeves,” she says. “Nobody looks past sleeves.”"}]},
   b:{txt:"“They'll live over the yard,” says Nora. “Four rooms. She has the curtains picked.” She tries to say it lightly.",opts:[
     {line:'curtains_four',to:'b2',t:'“Four rooms is a good start.”',r:"“It is,” she says. “It's four more than I've got.”"},
     {line:'curtains_yours',to:'b2',t:'“What would yours be like?”',r:"“Yellow,” says Nora, before you've finished asking. “So it looks like the sun's out, even when it isn't.”"},
     {line:'curtains_dust',to:'z',t:'“They’ll be black by Easter.”',chk:['hum',10],r:"She laughs in spite of herself. “God forgive you,” she says. “They will.”"}]},
   a2:{txt:"“I'd want to do her proud,” says Nora. “She covered for me when I was late, the whole of February. She never told me until after.”",opts:[
     {line:'proud_you_will',to:'z',t:'“You will.”',r:"“I will,” she says. She's already moving the sleeves about in her head."},
     {line:'proud_late',to:'z',t:'“Why were you late?”',r:"“Kitty was sick,” says Nora. “My sister. I'd wait till the fever went down, and then I'd run.”"}]},
   b2:{txt:"“You know what I'd like best?” she says. “A key. My own front door, and a key that nobody else has a copy of.”",opts:[
     {line:'key_give',to:'z',t:'“Who would you give the second one to?”',chk:['cha',11],r:"She doesn't answer. She looks at you, and then she gets very interested in her glove."},
     {line:'key_eight',to:'z',t:'“Is it crowded at home?”',r:"“There's no lock at all, at home,” says Nora. “There's nobody left outside to lock out.”"}]},
   z:{txt:"“I'm glad for her,” says Nora. “I am. I just had to say all that first.”",opts:[
     {line:'glad_both',t:'“You can be both.”',r:"“Can I?” she says. “Good. Because I am.”"},
     {line:'glad_dance',t:'“Save me a dance at the wedding.”',r:"“You'll have to be asked first,” says Nora. She's smiling. “I'll see what I can do.”"},
     {line:'glad_no_harm',t:'“No harm in saying it.”',r:"“Not to you,” she says."}]}}},
 {no:[],about:['store','dream'],txt:"“Mr. Pratt stopped at my counter,” says Nora. “The buyer. He asked what the ladies are asking for. ME.”",opts:[
   {line:'pratt_what_said',to:'a',t:'“What did you tell him?”',r:"“Gray,” she says. “They all want gray, and we've eleven drawers of brown. He wrote it down.”"},
   {line:'pratt_about_time',to:'a',t:'“About time he did.”',r:"“That's what I said to Bridget,” says Nora. “I said ‘thank you, sir’ to him.”"},
   {line:'pratt_careful',to:'b',t:'“He’ll say it was his idea.”',r:"Her face changes. “He will,” she says. “Oh, he will, won't he.”"},
   {line:'pratt_want',to:'b',tags:['asks'],note:['buyer','Wants to be a buyer for the store one day.'],t:'“What do you want from him?”',r:"“His job,” says Nora. She claps a hand over her mouth."}],
  tree:{
   a:{txt:"“He's never spoken to a counter girl in his life,” says Nora. “He called me ‘young lady.’ I nearly curtsied.”",opts:[
     {line:'pratt_next',to:'a2',t:'“Have something ready for next time.”',r:"“Like what?” she says. You can see her starting a list."},
     {line:'pratt_young_lady',to:'z',t:'“Young lady! What does he call the old ones?”',chk:['hum',10],r:"“‘Madam,’” says Nora, in his voice. “To their faces.”"},
     {line:'pratt_just_manners',to:'z',t:'“Maybe he was only being polite.”',r:"“He's never been polite before,” she says. A little of the shine goes off it."}]},
   b:{txt:"“There's never been a woman buyer,” says Nora. “There's one in New York. I read about her. She goes to Paris twice a year.”",opts:[
     {line:'paris_you',to:'b2',t:'“You’d run Paris in a week.”',r:"“I'd want two,” she says. “It's a big place.”"},
     {line:'paris_how',to:'b2',t:'“How did she start?”',r:"“At a counter.” Nora leaves a little gap after it. “Ribbons.”"},
     {line:'paris_hard',to:'z',t:'“That’s a long way from gloves.”',r:"“It's four floors,” says Nora coldly."}]},
   a2:{txt:"“I could tell him about the veils,” says Nora. “We've three dozen the wrong length. Nobody's told him because nobody dares.”",opts:[
     {line:'veils_tell',to:'z',t:'“Tell him, and tell him how to sell them.”',chk:['acu',12],r:"“Cut them down,” she says at once. “For hats. Oh, that's good. That's very good.”"},
     {line:'veils_write',to:'z',t:'“Write it down, with your name on it.”',r:"“With my name on it,” says Nora. She likes how that sounds."}]},
   b2:{txt:"“I've been practicing,” says Nora. “I hold the cloth and shut my eyes and guess what it costs. I'm never out by more than a nickel.”",opts:[
     {line:'guess_mine',to:'z',t:'Hold out your sleeve.',chk:['ner',10],r:"She shuts her eyes and takes hold of it. She takes rather a long time. “I know what it cost,” she says. “I'm just being sure.”"},
     {line:'guess_teach',to:'z',t:'“How do you do it?”',r:"“It's the weight,” she says. “And how it falls. I'll show you.” She does. She's good at explaining."}]},
   z:{txt:"“Don't say anything to anyone,” says Nora. “I don't want it to be bad luck.”",opts:[
     {line:'luck_none',t:'“It wasn’t luck.”',r:"She looks at you quickly. “No,” she says. “It wasn't, was it?”"},
     {line:'luck_swear',t:'Swear on your hat.',r:"“It's not much of a hat,” says Nora. “Swear on mine.” You do."},
     {line:'luck_tell_mam',t:'“Not even your mother?”',r:"“She'd light a candle,” she says. “Then she'd ask what it pays.”"}]}}},
 {no:[],about:['you'],txt:"“I gave my seat on the omnibus to an old man,” says Nora, “and he sat on my lunch.”",opts:[
   {line:'lunch_what',to:'a',t:'“What was it?”',r:"“An egg,” she says. “It was the good egg.”"},
   {line:'lunch_kind',to:'b',t:'“That was kind of you.”',r:"“It was expensive of me,” says Nora."},
   {line:'lunch_he_knew',to:'a',t:'“Did he notice?”',r:"“Not a thing,” she says. “He took his hat off to me when he got down. It was all down the back of him.”"},
   {line:'lunch_hungry',to:'b',tags:['asks'],note:['lunches','The shopgirls share their lunches when one of them is short.'],t:'“Did you go hungry?”',r:"“Bridget gave me half of hers,” says Nora. “We do that. Somebody's always short.”"}],
  tree:{
   a:{txt:"“I'd had to stand opposite him for eleven stops,” says Nora, “not laughing.”",opts:[
     {line:'stops_face',to:'a2',t:'“Show me the face.”',r:"She shows you. It lasts about four seconds."},
     {line:'stops_tell_him',to:'z',t:'“You should have told him.”',r:"“And have him know it? The whole way home?” says Nora. “No. Let him find out from his wife.”"},
     {line:'stops_long',to:'a2',t:'“Eleven stops is a long time.”',r:"“I thought about my poor grandfather's funeral,” she says. “It made it worse.”"}]},
   b:{txt:"“There's a place by the store does a hot lunch,” says Nora. “Fifteen cents. The floorwalkers go. You can smell it from my counter.”",opts:[
     {line:'hot_take',to:'b2',t:'“Let me take you there.”',r:"“At noon?” she says. “With everyone looking?” She sounds as if that's the best part."},
     {line:'hot_smell',to:'b2',t:'“What does it smell of?”',r:"“Onions and money,” says Nora."},
     {line:'hot_egg',to:'z',t:'“An egg’s better for you.”',r:"“I'll remember that,” she says. She won't."}]},
   a2:{txt:"“I shouldn't laugh,” says Nora. “He'd a nice face. He told me I'd a kind heart.”",opts:[
     {line:'heart_he_right',to:'z',t:'“He was right.”',r:"“Don't you put it about,” she says. She's gone pink."},
     {line:'heart_egg',to:'z',t:'“He was sitting on it.”',chk:['hum',11],r:"It takes her a moment. Then she has to stop and hold on to something."}]},
   b2:{txt:"“I'd have the pie,” says Nora. “And I'd leave a bit. That's how you can tell people who eat there every day. They leave a bit.”",opts:[
     {line:'pie_leave',to:'z',t:'“I’d finish yours.”',r:"“You would not,” she says. “Not in front of the floorwalkers.” She thinks. “Wait till they've gone.”"},
     {line:'pie_all',to:'z',t:'“Eat all of it. Let them look.”',r:"“Would you think less of me?” says Nora. You say you wouldn't. She's quiet. “All of it, then.”"}]},
   z:{txt:"“Anyway,” says Nora. “That was my good deed. I'm not doing another one until Lent.”",opts:[
     {line:'deed_count',t:'“I’ll keep count for you.”',r:"“Do,” she says. “I'll want it in writing, for Father Doyle.”"},
     {line:'deed_do_it',t:'“You’ll do another tomorrow.”',r:"“I won't,” says Nora. You both know she will."},
     {line:'deed_me',t:'“You could do me one.”',r:"“I'm talking to you, aren't I?” she says."}]}}},
 {no:[],about:['store'],txt:"“There's a girl at the lace counter saying I've notions,” says Nora. “She said it so I'd hear.”",opts:[
   {line:'notions_have',to:'a',t:'“Have you?”',r:"“I've loads,” she says. “That's not the point. It's how she said it.”"},
   {line:'notions_jealous',to:'a',t:'“She’s jealous.”',r:"“Of what?” says Nora. She'd like you to tell her."},
   {line:'notions_forget',to:'a',t:'“Don’t mind her.”',r:"“I don't,” she says. She's minded it since Tuesday."},
   {line:'notions_what',to:'b',tags:['asks'],note:['voice','Has worked at changing how she talks, for the store.'],t:'“What did she mean by it?”',r:"“That I talk like I'm not from where I'm from,” says Nora. “I'd worked on it. I thought it was only me who could tell.”"}],
  tree:{
   a:{txt:"“She's lace, too,” says Nora. “You'd think lace would have more sense. We all go home on the same streetcar.”",opts:[
     {line:'lace_say',to:'a2',t:'“Say something back.”',r:"“I've thought of four things,” she says. “They all came to me on the stairs.”"},
     {line:'lace_kind',to:'a2',t:'“Be nice to her. It’ll drive her mad.”',chk:['hum',11],r:"A slow smile. “I'll admire her cuffs,” says Nora. “Every day. For a month.”"},
     {line:'lace_right',to:'z',t:'“Maybe she’s got a point.”',r:"“Has she,” says Nora. She moves a bit farther away from you."}]},
   b:{txt:"“Say ‘thirty-three,’” says Nora. “Go on. Now listen to me say it.” She does it twice, once each way. You can hear Bridgeport in the second one.",opts:[
     {line:'voice_second',to:'b2',t:'“I like the second one.”',r:"“That's my own one,” she says. She sounds surprised."},
     {line:'voice_first',to:'z',t:'“You’d never know, from the first one.”',r:"“That's two years' work, that ‘thirty-three,’” says Nora proudly."},
     {line:'voice_both',to:'b2',t:'“Can you do Mrs. Astor?”',r:"She can. She does thirty-three as if it were a sum of money she'd dropped and wasn't going to pick up."}]},
   a2:{txt:"“Here's the thing,” says Nora. “I'd have said it too. If it was somebody else, and I was tired. I'd have said it about her.”",opts:[
     {line:'said_honest',to:'z',t:'“That’s honest.”',r:"“It's awful,” she says. “But it is honest.”"},
     {line:'said_funnier',to:'z',t:'“You’d have said it better, though.”',r:"“I'd have done her voice,” says Nora."}]},
   b2:{txt:"“Mam laughs at me,” says Nora. “She says, ‘Who's that at the door? Oh, it's only Nora.’ She doesn't mean anything by it.”",opts:[
     {line:'mam_keep',to:'z',t:'“Keep both. One for each door.”',r:"“One for each door,” she says. She tries it out. She seems to like it."},
     {line:'mam_mean',to:'z',t:'“Do you mind?”',r:"“I do, a bit,” says Nora. “I'd never tell her.”"}]},
   z:{about:['you'],txt:"“Do you think I've notions?” says Nora. She's not looking at you. “You can say.”",opts:[
     {line:'think_yes',t:'“Yes. Good ones.”',r:"“Good ones,” she says. She gives your arm a squeeze."},
     {line:'think_expect',t:'“I’d be worried if you didn’t.”',r:"“So would I,” says Nora."},
     {line:'think_dodge',t:'“I’d better not say.”',r:"“That's a yes,” she says. She can't decide whether to be cross."}]}}},
 {no:[],about:['money'],txt:"“If I'd a hundred dollars,” says Nora, “I know what I'd do with every cent of it. Ask me.”",opts:[
   {line:'hundred_go',to:'a',t:'“Go on, then.”',r:"“Forty for Mam. Twenty for shoes, all round. Ten for a coat,” she says. She's counting on your fingers, not hers."},
   {line:'hundred_save',to:'b',t:'“I’d put it in the bank.”',r:"“All of it?” says Nora. “And just look at the little book?” She thinks about it. “I'd like the little book.”"},
   {line:'hundred_double',to:'b',t:'“I’d turn it into two hundred.”',chk:['acu',11],r:"“That's what Da said,” says Nora."},
   {line:'hundred_last',to:'a',tags:['asks'],note:['lastdollar','Would spend the last dollar of a hundred on something stupid.'],t:'“And the last one?”',r:"“Forty's for Mam, and shoes all round,” she says. “And the last dollar I'd spend on something stupid. Ice cream in January. I'd not even want it.”"}],
  tree:{
   a:{txt:"“Mam wouldn't take her share, you know,” says Nora. “I'd have to say it was wages.”",opts:[
     {line:'mam_hide',to:'a2',t:'“Pay the grocer. She’d never know.”',r:"“Oh, you're devious,” she says, full of admiration. “She'd think he'd made a mistake. She'd be on her knees.”"},
     {line:'mam_proud',to:'a2',t:'“Is she proud?”',r:"“She irons the dishrags,” says Nora."},
     {line:'mam_let_her',to:'z',t:'“She might surprise you.”',r:"“You haven't met Mam,” she says."}]},
   b:{txt:"“Da had a hundred dollars once,” says Nora. “All in one go. From his brother. We'd a goose. It was all gone by the Thursday.”",opts:[
     {line:'da_where',to:'b2',t:'“Where did it go?”',r:"“Everybody he'd ever met,” she says. “He'd have given you ten and he doesn't know you.”"},
     {line:'da_thursday',to:'b2',t:'“It must have been a good Wednesday.”',chk:['hum',10],r:"She laughs, and then she sighs. “It was,” says Nora. “It was a very good goose.”"},
     {line:'da_waste',to:'z',t:'“What a waste.”',r:"“It was his to waste,” she says. She'll say it about him. You shouldn't."}]},
   a2:{txt:"“When I was ten she sold her good coat,” says Nora. “So I'd have boots for school. She told me the moths had got it.”",opts:[
     {line:'coat_ten_dollars',to:'z',t:'“So you’d buy her a coat, with the hundred.”',r:"Nora stops. “I'd not thought of it like that,” she says. “I would, though. Wouldn't I?”"},
     {line:'coat_when_know',to:'z',t:'“When did you find out?”',r:"“I saw a woman wearing it,” says Nora. “On Halsted Street. I never said.”"}]},
   b2:{txt:"“I love him,” says Nora. “But I'm not going to marry him. If you see what I mean.”",opts:[
     {line:'notda_see',to:'z',t:'“I see what you mean.”',r:"She looks to see if you do. “All right,” she says."},
     {line:'notda_goose',to:'z',t:'“You’d miss the goose.”',r:"“One goose!” says Nora. “I'd want one every Sunday, and the rent paid.”"}]},
   z:{about:['you','money'],txt:"“Your turn,” says Nora. “A hundred dollars. And don't say you'd give it to me. I'd know.”",opts:[
     {line:'turn_door',t:'“A door of my own, and what goes behind it.”',r:"“That's not stupid at all,” she says. She was hoping you'd be stupid. She likes it better this way."},
     {line:'turn_give',t:'“I’d give it to you.”',r:"“I KNEW it,” says Nora. She's delighted, and she hits you."},
     {line:'turn_suit',t:'“A suit that fits.”',r:"She looks you up and down like a buyer. “Eighteen dollars,” she says. “I know a man.”"}]}}},
 {no:[],about:['family'],txt:"“My sister Kitty wants to know if you've got a horse,” says Nora. “She's asked me three times now.”",opts:[
   {line:'horse_no',to:'a',t:'“Tell her not yet.”',r:"“She'll want to know when,” she says."},
   {line:'horse_say_yes',to:'a',t:'“Tell her it’s at the tailor’s.”',chk:['hum',11],r:"“At the tailor's,” says Nora. “She'll believe that. She'll tell the whole street.”"},
   {line:'horse_told_her',to:'b',t:'“You’ve told her about me?”',r:"“She goes through my pockets,” she says. “I didn't have to tell her anything.” She won't quite look at you."},
   {line:'horse_what_else',to:'b',tags:['asks'],note:['kittyasks','Her sister Kitty wants to know if I’m the sort who shouts.'],t:'“What else does she ask?”',r:"“If you've all your teeth,” says Nora. “If you can whistle. There's a list.”"}],
  tree:{
   a:{txt:"“She draws them,” says Nora. “Horses. On the wall, by the bed, with a burnt match. Mam's given up washing it off.”",opts:[
     {line:'draws_paper',to:'a2',t:'Give her a few sheets of paper to take home.',r:"Nora folds them very carefully and puts them inside her glove. “She'll sleep with it,” she says."},
     {line:'draws_good',to:'a2',t:'“Are they any good?”',r:"“The first ones looked like tables,” she says. “You'd know them now.”"},
     {line:'draws_wall',to:'z',t:'“On the wall?”',r:"“It was that or the floor,” says Nora, a bit stiffly."}]},
   b:{txt:"“She wants to know if you'd shout,” says Nora. “You don't, do you?” She says it as if it doesn't matter.",opts:[
     {line:'shout_no',to:'b2',t:'“No.”',r:"“No,” says Nora. “I didn't think so.” Something in her face eases."},
     {line:'shout_at_dogs',to:'b2',t:'“Only at cable cars.”',r:"“Everyone shouts at the cable car,” she says. “That's allowed. I'll tell her.”"},
     {line:'shout_sometimes',to:'z',t:'“Everybody does sometimes.”',r:"“They do,” says Nora. She straightens her cuff."}]},
   a2:{txt:"“She'll be cleverer than me,” says Nora. “I've told the nuns. She's to stay on till she's fourteen. I'll pay for the books.”",opts:[
     {line:'nuns_you',to:'z',t:'“When did you leave?”',r:"“Twelve,” she says. “I'd have liked to stay. I liked the maps.”"},
     {line:'nuns_good',to:'z',t:'“She’s lucky in her sister.”',r:"“She'd better be grateful,” says Nora. “She won't. I wasn't.”"}]},
   b2:{txt:"“There's a man downstairs who shouts,” says Nora. “Through the floor. Kitty puts the pillow on her head. I tell her he's calling his dog.”",opts:[
     {line:'dog_name',to:'z',t:'“What’s the dog called?”',r:"She sees what you're doing. “Bernadette,” she says, very low. “It's a terrible dog.”"},
     {line:'dog_help',to:'z',t:'“Is there anything I can do?”',r:"“No,” says Nora. “But you're the first who's ever asked.”"}]},
   z:{about:['family','you'],txt:"“She'll ask what you said,” says Nora. “About all of it. What'll I tell her?”",opts:[
     {line:'tell_kitty_teeth',t:'“All my teeth, and a horse on order.”',r:"“She'll want to see the receipt,” she says."},
     {line:'tell_kitty_meet',t:'“Tell her I’d like to meet her.”',r:"“Would you?” says Nora. She looks away for a moment. “She'd like that. God help you.”"},
     {line:'tell_kitty_you',t:'“That her sister’s worth the walk.”',chk:['cha',11],r:"“I'm not telling her that,” she says. She's scarlet. “She'd never let me forget it.”"}]}}},
 {no:[],about:['store'],txt:"“They've put electric light in the store's front windows,” says Nora. “People were standing in the street. Just looking at it.”",opts:[
   {line:'light_you',to:'a',t:'“Were you?”',r:"“I was late home,” she says. “So, yes.”"},
   {line:'light_bright',to:'a',t:'“What’s it like?”',r:"“Like noon,” says Nora. “But at night, and on hats.”"},
   {line:'light_cost',to:'b',t:'“I wonder what it costs to run.”',r:"“I ASKED,” she says. “Nobody could tell me. You'd think somebody would want to know.”"},
   {line:'light_first',to:'b',tags:['asks'],note:['tickets','Noticed that the new electric light lets people read the prices from the street.'],t:'“What did you see first?”',r:"“The price tickets,” says Nora. “You can read every one of them from across the road. That's going to be trouble.”"}],
  tree:{
   a:{txt:"“There was a lamplighter there,” says Nora. “With his pole. He was looking at it the longest. Nobody said a word to him.”",opts:[
     {line:'lamp_poor',to:'a2',t:'“I’d have bought him a drink.”',r:"“I gave him an apple,” she says. “He said it was very bright, wasn't it. I said it was.”"},
     {line:'lamp_next',to:'a2',t:'“What’ll he do?”',r:"“That's what I thought,” says Nora. “I thought, that's somebody's Da.”"},
     {line:'lamp_progress',to:'z',t:'“That’s progress.”',r:"“It is,” she says. “I hope somebody tells his landlord.”"}]},
   b:{txt:"“People came in,” says Nora. “Twice as many. They'd walk in out of the light with their eyes all big, and buy the first thing they saw.”",opts:[
     {line:'window_put',to:'b2',t:'“What would you put in the window?”',chk:['acu',11],r:"“One thing,” she says. “One. With all that light on it, and nothing else. They'd break the door down.”"},
     {line:'window_gloves',to:'b2',t:'“Did they buy gloves?”',r:"“Nineteen pair,” says Nora. “My arm's falling off.” She holds it out so that you can see."},
     {line:'window_moths',to:'z',t:'“Like moths.”',r:"“Like moths with purses,” she says."}]},
   a2:{txt:"“I don't want to be left standing there with a pole,” says Nora. “That's all. When it changes, I want to be the one inside.”",opts:[
     {line:'inside_will',to:'z',t:'“You will be.”',r:"“You sound like you've seen it,” she says."},
     {line:'inside_both',to:'z',t:'“And let him in, when you are.”',r:"Nora thinks about that. “I would,” she says. “I'd give him the door. In a coat with buttons.”"}]},
   b2:{txt:"“I told Mr. Pratt's boy to put one thing in that window,” says Nora. “Just the one. He laughed. Then he stopped laughing, and went off somewhere, quite quickly.”",opts:[
     {line:'prattboy_watch',to:'z',t:'“Watch that window.”',r:"“I'm watching it,” she says. “Every night. If there's one thing in it by Friday I'll scream.”"},
     {line:'prattboy_name',to:'z',t:'“Next time, tell somebody who’ll say it was you.”',r:"“And who's that?” says Nora. She's looking at you. “Besides you.”"}]},
   z:{txt:"“Come and see it,” says Nora. “One night, after closing. It's better when there's nobody shopping.”",opts:[
     {line:'see_it_yes',t:'“When?”',r:"“You don't waste time,” she says, pleased."},
     {line:'see_it_you',t:'“I’ll be looking at the people looking.”',r:"“That's the best part,” says Nora. “How did you know that?”"},
     {line:'see_it_hats',t:'“To look at hats?”',r:"“To look at LIGHT,” she says. “And hats.”"}]}}},
 {no:['alone'],about:['family','you'],txt:"“Mam says never tell a man what you're thinking,” says Nora. “I'd be dead in a week.”",opts:[
   {line:'tellman_glad',to:'a',t:'“I’m glad you don’t listen to her.”',r:"“I listen,” she says. “I just can't do it.”"},
   {line:'tellman_now',to:'b',t:'“What are you thinking now?”',chk:['ner',10],r:"“That you've nice ears,” says Nora. She looks horrified. “You see? You see what happens?”"},
   {line:'tellman_mam_right',to:'a',t:'“She might be right, with some men.”',r:"“With most of them,” she says. “She wasn't talking about you. She's not met you.”"},
   {line:'tellman_da',to:'a',tags:['asks'],note:['mamadvice','Her mother gives her advice that she doesn’t follow herself.'],t:'“Did she never tell your father?”',r:"“She tells him all day long,” says Nora. “That's how I know she doesn't believe it.”"}],
  tree:{
   a:{txt:"“The girls say I should be mysterious,” says Nora. “I tried it on Monday. Bridget asked if I'd a toothache.”",opts:[
     {line:'mystery_try',to:'z',t:'“Try it on me.”',r:"She looks into the distance. She lasts until somebody goes by in a hat. “Did you SEE that?” says Nora."},
     {line:'mystery_dont',to:'a2',t:'“I like knowing where I stand.”',r:"“Do you?” she says. “Most of them say they do.”"},
     {line:'mystery_quiet',to:'z',t:'“It might be restful.”',r:"“Restful!” says Nora."}]},
   b:{txt:"“I say a thing,” says Nora, “and then I lie awake and hear myself saying it. All night. In order.”",opts:[
     {line:'awake_me_too',to:'b2',t:'“So do I.”',r:"“You don't,” she says. “What did you say?” You tell her the worst one. She's a good deal happier."},
     {line:'awake_forgot',to:'b2',t:'“I’ll bet nobody else remembers it.”',r:"“I'd remember it, if it was them,” says Nora. “That's the trouble.”"},
     {line:'awake_ears',to:'z',t:'“What’s wrong with it? I’ve got nice ears.”',chk:['hum',10],r:"She puts her face in her hands. You can hear her laughing."}]},
   a2:{txt:"“Here's where you stand, then,” says Nora. “I like you more on the days you turn up than on the days you say you will.”",opts:[
     {line:'stand_fair',to:'z',t:'“That’s fair.”',r:"“It is,” she says. “I thought you'd argue.”"},
     {line:'stand_today',to:'z',t:'“And today?”',r:"“You're here, aren't you?” says Nora. She bumps you with her elbow."}]},
   b2:{txt:"“I told a customer her husband had been in,” says Nora. “Buying gloves. Size six. She takes an eight.”",opts:[
     {line:'sixes_no',to:'z',t:'“You didn’t.”',r:"“I did,” she says. “I've not slept properly since Easter.”"},
     {line:'sixes_after',to:'z',t:'“What did she do?”',r:"“She thanked me,” says Nora. “And she bought four pair, on his account. The best ones.”"}]},
   z:{about:['you'],txt:"“You're easy to talk to,” says Nora. “I don't know if that's a good thing.”",opts:[
     {line:'easy_try_me',t:'“Give it a while and see.”',r:"“I'm giving it a while,” she says."},
     {line:'easy_secret',t:'“I’m very easy to say nothing to, as well.”',r:"“I've never tried that,” says Nora. She tries it. It lasts nearly half a minute."},
     {line:'easy_mam',t:'“Don’t tell your mother.”',r:"“She'd have the priest round,” she says."}]}}}
];

/* ---------- Nora: going out ----------
   Every outing runs the same way: how the two of you set out, something that happens where
   you are, talk, with something closer to the heart in the middle, something else that
   happens, a gift if you have one, and goodbye.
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
   {when:()=>v.eve,txt:"“Ten hours on my feet,” Nora says, “and not one of them mattered until now. Say something nice to me.”",opts:[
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
THERE.nora={
 show:[{late:1,about:['money'],txt:"At the intermission, she whispers gossip about the family in the box above you.",opts:[
     {line:'laugh_along',t:'Laugh along.',r:"“I knew you were wicked.”"},
     {line:'how_know',tags:['asks'],t:'“How do you know all that?”',note:['society','Reads the society pages every day. Knows every rich family in Chicago.'],r:"“The society pages, silly. Every single day.”"},
     {line:'beneath_you',t:'“Gossip is beneath you.”',r:"“Is it.” Flat."},
     {line:'add_scandal',t:'Add a scandal you read in the morning paper.',chk:['acu',12],r:"Her mouth falls open. “No! The Ashfords?”"}]},
  {about:['dream'],txt:"A woman in spangles walks out, says nothing at all, and two thousand people go quiet. Nora grips your sleeve. “How does she DO that?”",opts:[
    {line:'you_do_that',t:'“You do it at the glove counter.”',r:"She turns all the way around in her seat to look at you. “Do I?”"},
    {line:'big_feathers',t:'“I think it’s the feathers.”',chk:['hum',11],r:"“It is NOT the feathers.” A pause. “It's partly the feathers.”"},
    {line:'watch_her',t:'Watch Nora watching.',r:"She has stopped blinking. Her chin has come up, exactly like the woman on the stage."},
    {line:'practice',t:'“Practice.”',r:"“That's what I thought,” she says seriously, and sits up straighter."},
    {line:'do_up_there',tags:['asks'],note:['stage','Watches how the performers hold a room, and practices it.'],t:'“What would you do up there?”',r:"“The walk,” says Nora. “Only the walk. They'd talk about it for a week.”"}]},
  {txt:"There's a girl on the bill who sings one song and goes off. Nobody claps much. Nora claps until people turn round.",opts:[
    {line:'bill_clap',t:'Clap as well.',r:"The girl comes back out and bows, straight at the two of you. “There,” says Nora. “She'll sleep now.”"},
    {line:'bill_not_good',t:'“She wasn’t very good.”',r:"“She was terrified,” she says. “And she went on. You try it.”"},
    {line:'bill_know',tags:['asks'],note:['borrowedshoes','Can tell borrowed shoes when she sees them.'],t:'“Do you know her?”',r:"“No,” says Nora. “I know the shoes. They're borrowed. She's stuffed the toes.”"}]}],
 ice:[{about:['money'],txt:"Over strawberry ice, she whispers about a society family two tables over.",opts:[
     {line:'ice_family_look',t:'Turn around to look.',r:"“Not NOW,” she hisses. She waits until they've stopped staring. “Now.”"},
     {line:'ice_family_having',t:'“What are they having?”',r:"“Vanilla,” says Nora. “With all that money.”"},
     {line:'ice_family_laugh',t:'“Let’s give them something to whisper about.”',chk:['hum',11],r:"She puts her head back and laughs, beautifully, at nothing at all. The mother looks over first."},
     {line:'ice_family_order',tags:['asks'],note:['oneofeach','Would order one of everything on the board, and finish it.'],t:'“What would you order, if you were them?”',r:"“One of each,” she says at once. “And I'd finish them.”"}]},
  {about:['family'],txt:"Nora eats her ice in tiny spoonfuls, making it last. “When I was small we'd one dish between six,” she says, and then looks as if she'd like the words back.",opts:[
    {line:'second_dish',t:'“Then you’ve five more coming to you.”',r:"She puts the spoon down for a second. “That's the nicest thing anyone's said to me over ice cream.”"},
    {line:'race_melt',t:'“I’ll race you. Slowest wins.”',chk:['hum',10],r:"It takes forty minutes. Yours is soup. She is unbearable about it."},
    {line:'who_finished',tags:['asks'],note:['linger','One dish of ice between six, growing up. She makes good things last.'],t:'“Who got the last spoonful?”',r:"“Who do you think?” she says. The dimple's back."},
    {line:'poor_you',t:'“That’s sad.”',r:"“It wasn't sad. It was strawberry.”"}]},
  {about:['money'],txt:"A man at the counter leaves half his dish and walks out. Nora watches it being cleared away. “He didn't even look at it,” she says.",opts:[
    {line:'halfdish_order',t:'Order one more, with two spoons.',r:"“I wasn't hinting,” she says. She takes the bigger spoon."},
    {line:'halfdish_someday',t:'“One day you’ll leave half.”',r:"“I won't,” says Nora. “I'll have the money, and I'll finish it. That's what it's FOR.”"},
    {line:'halfdish_waste',tags:['asks'],note:['nowaste','Her mother would never let food go to waste, wherever they were.'],t:'“What would your mother say?”',r:"“She'd have been over that counter,” she says. “With a bowl.”"}]}],
 opera:[
  {about:['money','dream'],txt:"Nora has forgotten the stage. She is reading the boxes from left to right like a page. “Palmers. Fields. Ashfords. That one's empty. Who leaves a box EMPTY?”",opts:[
    {line:'our_box',t:'“They’re keeping it for us.”',r:"She doesn't laugh. She looks at the empty box for a long time, and then at you."},
    {line:'who_sits',tags:['asks'],note:['boxes','Knows who owns every box at the opera, and which one she’d take.'],t:'“Which one would you take?”',r:"“Third from the left. You can see everybody, and everybody can see you.” She's clearly thought about it before."},
    {line:'opera_glass',t:'Hand her the opera glasses you rented.',needs:{money:()=>todays(.1)},tags:['lasting'],r:"“Oh,” she breathes, and you don't get them back all night."},
    {line:'watch_stage',t:'“The opera’s that way.”',r:"“I know where it is,” she says, and faces front."}]},
  {late:1,txt:"The soprano dies, at length. When the lamps come up, Nora's face is wet and she is furious about it.",opts:[
    {line:'handkerchief',t:'Pass her your handkerchief without looking.',r:"She takes it without looking either. “There's something in the air up here,” she says."},
    {line:'took_time',t:'“She took her time about it.”',chk:['hum',12],r:"A wet snort of laughter. “Four verses! With a knife in her!”"},
    {line:'moved_too',t:'“It got me too.”',r:"“Did it?” She tucks her hand in yours. “Don't tell the girls.”"},
    {line:'only_singing',t:'“You know she gets up again.”',r:"“You're a hard man to go out with,” she says, wiping her eyes."},
    {line:'what_got_you',tags:['asks'],note:['crying','Cries at the opera, and will deny it.'],t:'“What got you?”',r:"“She was singing to him and he'd already gone,” says Nora. “Nobody TOLD her.”"}]},
  {early:1,about:['money'],txt:"A lady on the stairs drops her fan. Nora has picked it up and handed it back before she's thought. The lady says, “Thank you, girl,” and goes on up.",opts:[
    {line:'fan_curtsy',t:'Curtsy to Nora. “Thank you, girl.”',chk:['hum',11],r:"She hits you with the program. It's a good while before she can walk straight."},
    {line:'fan_manners',t:'“You’ve better manners than she has.”',r:"“I've better manners than all of them,” says Nora. “I've had to have.”"},
    {line:'fan_how_know',tags:['asks'],note:['waiting','Has noticed that rich people wait for somebody else to pick things up.'],t:'“How did she know?”',r:"“I picked it up,” she says. “They don't. They wait. I'll know next time.”"}]}],
 dance:[
  {txt:"The band strikes up a polka. Nora is leading. She doesn't seem to have noticed.",opts:[
    {line:'let_lead',t:'Let her.',r:"By the second time round, you're both flying. “You're a lovely dancer!” she shouts, steering you past a brewer."},
    {line:'spin_her',t:'Spin her out to the middle, where everyone can see.',chk:['ref',11],r:"For eight bars the whole hall is watching her, and she knows it."},
    {line:'who_leads',tags:['asks'],note:['leads','Leads when she dances. Won’t admit it.'],t:'“Which of us is leading?”',r:"“You are,” she says firmly, and turns you left."},
    {line:'sit_out',t:'“Let’s sit this one out.”',r:"She sits. Her feet don't."}]},
  {about:['dream','money'],txt:"Fanning herself by the wall, Nora looks around at the sawdust and the beer. “On Prairie Avenue they've a floor just for this,” she says. “Sprung. Imagine.”",opts:[
    {line:'better_here',t:'“They haven’t got you on it.”',chk:['cha',11],r:"“No,” she agrees. “It's their loss, the poor things.”"},
    {line:'sprung_floor',tags:['asks'],note:['hall','Wants to dance somewhere with a proper floor.'],t:'“What would you wear?”',r:"“Green silk.” No pause at all. “With a train. And I'd step on nobody.”"},
    {line:'fun_here',t:'“I bet nobody there is having this much fun.”',r:"She looks at the brewer, asleep on a tuba case. “You might be right.”"},
    {line:'floor_floor',t:'“A floor’s a floor.”',r:"“It is if you've only ever had the one,” she says."}]},
  {early:1,about:['family'],txt:"Half of Bridgeport seems to be here. Nora knows all of them, and they all want to know who you are. “Say as little as you can,” she says, out of the side of her mouth.",opts:[
    {line:'bport_little',t:'Shake every hand and say nothing but your name.',r:"“Perfect,” she says. “They'll be up all night guessing.”"},
    {line:'bport_her',t:'“I’m the one Nora came with.”',chk:['ner',11],r:"It goes round the hall in under a minute. She pretends to be annoyed. She has never stood straighter."},
    {line:'bport_who',tags:['asks'],note:['mrscasey','Mrs. Casey carries every bit of news home to her mother.'],t:'“Which of them do I need to worry about?”',r:"“The small one by the door,” says Nora. “Mrs. Casey. She'll have it at my mother's before we've our coats on.”"}]}],
 park:[
  {about:['money'],txt:"The carriages go by along the drive. Nora names them under her breath, by the horses. “Those grays are the Prices'. That's new paint. They've had a good year.”",opts:[
    {line:'which_ours',t:'“And which is ours?”',r:"“The matched blacks,” she says at once. “We only walk because we like it.”"},
    {line:'grand_bow',t:'Bow gravely to the next carriage, as if you’d dined there.',chk:['cha',12],r:"The lady inside bows back, puzzled. Nora doesn't breathe until they're gone, and then she can't stop laughing."},
    {line:'how_tell',tags:['asks'],note:['carriages','Can tell you whose carriage it is by the horses.'],t:'“How can you tell it’s a good year?”',r:"“New paint, old driver. If it were a bad year it'd be the other way about.”"},
    {line:'walk_healthy',t:'“Walking’s better for you.”',r:"“You sound like Da when the streetcar fare went up.”"}]},
  {about:['store'],txt:"Nora drops onto a bench, shuts her eyes, and turns her face up to the sky. “Nobody's asked me for a size six in two hours.”",opts:[
    {line:'sit_quiet',t:'Sit beside her and say nothing.',r:"After a while her head tips onto your shoulder. She leaves it there, as if it were an accident."},
    {line:'size_six',t:'“Do you have this in a size six?”',chk:['hum',10],r:"She hits you with her handbag, laughing, without opening her eyes."},
    {line:'you_earned',t:'“You’ve earned it.”',r:"“I have,” she says. “Thank you for noticing.”"},
    {line:'lets_go',t:'“Come on, we’ve only seen half the park.”',r:"One eye opens. “The other half can wait,” she says."},
    {line:'most_in_a_day',tags:['asks'],note:['bench','Likes a day with nobody needing her.'],t:'“What’s the worst day you’ve had there?”',r:"“Sixty pairs shown, two sold, and a proposal from a man of eighty.” One eye opens. “He'd a lovely coat.”"}]},
  {about:['store'],txt:"Two ladies go by, and one of them is wearing gloves from the store. Nora stands very still. “I sold her those,” she says. “She doesn't know me.”",opts:[
    {line:'soldher_choice',t:'“She’s wearing what you told her to.”',r:"Nora watches her all the way down the path. “She is,” she says. “Isn't she? I said the gray.”"},
    {line:'soldher_wave',t:'“Say hello.”',r:"“You can't,” says Nora. “Not first.” She sounds as if she's explaining the weather."},
    {line:'soldher_always',tags:['asks'],note:['herhands','Customers never know her outside the store. They only look at her hands.'],t:'“Does that happen a lot?”',r:"“All the time,” she says. “They look at my hands, you see. They'd know me by my hands.”"}]}],
 dawn:[
  {early:1,txt:"The sun isn't quite up. Nora is wrapped in everything she owns. “If you tell me this is romantic,” she says, “I'll push you in.”",opts:[
    {line:'it_is_though',t:'“It’s a little romantic.”',chk:['cha',11],r:"The light comes up over the water, all at once. “...Fine,” she says. “A little.”"},
    {line:'your_coat',t:'Put your coat around her.',r:"“You'll freeze.” She doesn't give it back."},
    {line:'rich_asleep',t:'“Every rich man in Chicago is asleep and missing this.”',r:"She looks at the whole gold lake with new interest. “Are they now.”"},
    {line:'good_for_you',t:'“The cold is good for you.”',r:"She takes one step toward you, and one look at the water."},
    {line:'up_what_time',tags:['asks'],note:['morning','Isn’t at her best before eight. She’s up at half past five, to be first at the basin.'],t:'“What time are you up, as a rule?”',r:"“Half past five. There's one basin and eight of us.” She says it to the lake."}]},
  {about:['dream'],txt:"A steamer is lit up from end to end, far out. Nora watches it until it's nearly gone. “Somebody's having their breakfast on that,” she says. “Off a tray.”",opts:[
    {line:'steamer_us',t:'“That’ll be us.”',r:"“You'd be sick,” she says. “I'd have yours.”"},
    {line:'steamer_roll',t:'Give her the roll from your pocket. “Your tray, madam.”',chk:['hum',10],r:"Nora eats it with her little finger out, looking at the lake. “The service is dreadful,” she says."},
    {line:'steamer_where',tags:['asks'],note:['unpack','Would like to go somewhere they’d unpack her bags for her.'],t:'“Where would you want it to go?”',r:"“Somewhere they'd unpack for me,” says Nora. “I don't mind where.”"}]},
  {about:['store'],txt:"A few gentlemen are out early, walking large dogs. Nora says good morning to every one of them, in her store voice. They all take off their hats.",opts:[
    {line:'hats_five',t:'“That’s five.”',r:"“Six,” she says. “The one with the pipe did it twice.”"},
    {line:'hats_mine',t:'Take yours off to her.',r:"“You're not on your way to a bank,” says Nora. She seems to like it best, all the same."},
    {line:'hats_why',tags:['asks'],note:['hattest','Men take off their hats to her store voice, and not to her own.'],t:'“Why the voice?”',r:"“In the store voice I get the hat,” she says. “In the other one I get a look.” She tries the other one on the seventh. She gets a look."}]}],
 lecture:[
  {on:'electricity',about:['money'],txt:"An hour on electricity. Nora has counted the lamps, the exits and the bald heads. “Does he ever get to the part where somebody buys it?” she whispers.",opts:[
    {line:'invest',t:'“That man in front owns the company. He’s counting us.”',r:"She sits forward. “Which man?” She listens to the rest like a banker."},
    {line:'bald_heads',t:'“How many bald heads?”',chk:['hum',10],r:"“Forty-one. Forty-two if he takes off the wig.” You both have to look at the floor."},
    {line:'slip_out',t:'“Shall we slip out?”',r:"She looks at the door, and at all the knees between you and it. “We'd never,” she whispers."},
    {line:'pay_attention',t:'“Hush. This is important.”',r:"“Is it,” she says, and starts on the lamps again."},
    {line:'buy_if_sold',tags:['asks'],note:['lecture','Bored by lectures. Would like a lamp in every room, and nobody minding the candle.'],t:'“What would you buy, if it was for sale?”',r:"“The lamps. One in every room,” she whispers. “So nobody'd ever say ‘mind the candle’ to me again.”"}]},
  {on:'electricity',about:['store'],txt:"The lecturer passes round a little glass bulb. When it gets to Nora she holds it up to her face like an earring.",opts:[
    {line:'bulb_suits',t:'“It suits you.”',r:"“Does it come in a pair?” she whispers. The man beside you coughs."},
    {line:'bulb_careful',t:'“Be careful with that.”',r:"“I handle eight-dollar gloves all day,” says Nora. She passes it on very gently, to make her point."},
    {line:'bulb_sell',tags:['asks'],note:['sellbulb','Could sell electric light better than the man who makes it.'],t:'“How would you sell it?”',r:"“I'd not say a word about how it works,” she says. “I'd say, ‘You'll never have to get out of bed to put it out.’”"}]},
  {txt:"There are four other women in the hall. Nora has found them all. “That one's a teacher,” she says. “That one's a widow. That one's lost.”",opts:[
    {line:'lost_one',t:'“Which one are you?”',r:"“I'm the one with the good seat,” says Nora."},
    {line:'lost_help',t:'Go and help the lost one.',r:"She'd wanted the sewing circle, next door. She pats your arm. “You're soft,” says Nora, when you sit down. She's pleased."},
    {line:'lost_how',tags:['asks'],note:['widow','Notices when people are lonely, and doesn’t joke about it.'],t:'“How do you know she’s a widow?”',r:"“She's put her bag on the seat beside her,” she says. “And then moved it. Twice.” She's stopped smiling."}]},
  {on:'fossils',about:['money'],txt:"An hour on fossils. “So a man goes out in a field,” whispers Nora, “and he finds an old bone, and somebody gives him MONEY for it?”",opts:[
    {line:'bonemoney_rich',t:'“Rich men collect them.”',r:"Nora sits up. “Which rich men?” she says. She's got a pencil from somewhere."},
    {line:'bonemoney_quarry',t:'“There’s a quarry full of them in Bridgeport.”',chk:['acu',11],r:"“There is NOT,” says Nora. Then she goes quiet. “The boys on our street throw those at the cat,” she says."},
    {line:'bonemoney_not',t:'“He doesn’t do it for the money.”',r:"“He's a gold watch on him,” she says."},
    {line:'bonemoney_sell',tags:['asks'],note:['boneduke','Could sell anything, if she’s let say who it belonged to.'],t:'“How would you sell one?”',r:"“I'd say it was a duke,” says Nora. “I'd get twice as much.”"}]},
  {on:'fossils',late:1,about:['store'],txt:"There's a skeleton up on the screen, forty feet long. It's mostly neck. Nora looks it up and down. “You'd never get a collar on that,” she says.",opts:[
    {line:'longneck_gloves',t:'“She’d want gloves to match.”',chk:['hum',10],r:"“Size ninety,” says Nora. “And she'd want them by Friday.”"},
    {line:'longneck_seat',t:'“She’d see over everybody at the opera.”',r:"“She'd BE the opera,” she whispers."},
    {line:'longneck_listen',t:'“Let’s listen.”',r:"“I was listening,” she says. “He said that its brain was the size of a walnut. I was being polite.”"},
    {line:'longneck_lady',tags:['asks'],note:['sendsback','Has a customer who sends everything back.'],t:'“Do you think it was a lady?”',r:"“She was, with that neck,” says Nora. “I've had her in the store. She sends everything back.”"}]},
  {on:'astronomy',about:['store'],txt:"He puts up a picture of Saturn, with the ring round it. A murmur goes through the hall. “That's the brim that they're all wearing in Paris,” whispers Nora.",opts:[
    {line:'paris_price',t:'“What would you charge for it?”',r:"“From Paris? Nine dollars,” she says at once. “Four, if it came from Ohio.”"},
    {line:'paris_miles',t:'“It’s nine hundred million miles away.”',chk:['acu',10],r:"“So's Paris,” says Nora."},
    {line:'paris_door',t:'“You’d never get it through a door.”',chk:['hum',10],r:"“You wouldn't need the door,” she says. “They'd come out to YOU.”"},
    {line:'paris_where',tags:['asks'],note:['pastdolans','Would like to go past Mrs. Dolan’s in a better hat than Mrs. Dolan’s got.'],t:'“Where would you wear it?”',r:"“Past Mrs. Dolan's,” says Nora. “Twice. Then I'd take it off, because of the neck.”"}]},
  {on:'astronomy',late:1,about:['family'],txt:"Outside, Nora's looking up. You don't see many of them, over the city. “Mam says there's more of them at home,” she says. “In Ireland. She says that you could read by them.”",opts:[
    {line:'readby_out',t:'“We could go out to where it’s dark, and look.”',r:"“In these shoes?” says Nora. Then she says: “How far?”"},
    {line:'readby_believe',t:'“Do you believe her?”',r:"“I don't,” she says. “But she gets a look when she says it.” She's got the same one."},
    {line:'readby_free',t:'“At least they’re free.”',r:"“Give them time,” says Nora."},
    {line:'readby_back',tags:['asks'],note:['towhat','Her mother talks about going home to Ireland, and doesn’t mean it.'],t:'“Would she go back?”',r:"“She says so every winter,” says Nora. “And every spring she says, ‘To what?’” She's still looking up."}]},
  {on:'telephone',about:['store'],txt:"He has a telephone on the stage. A man in the next building says “Good evening” out of it, and a woman in the front row screams. “I could sell gloves out of that,” whispers Nora. “And I'd be SITTING DOWN.”",opts:[
    {line:'sitdown_voice',t:'“You’ve got the voice for it.”',r:"“‘Good evening, madam,’” says Nora, very low. The man beside you turns round to see who's come in."},
    {line:'sitdown_see',t:'“They couldn’t see the gloves.”',r:"“That's the beauty of it,” she says. “They'd have to take my word.”"},
    {line:'sitdown_business',t:'“It’s meant for business.”',r:"“I AM business,” says Nora."},
    {line:'sitdown_who',tags:['asks'],note:['onlyoneleft','Says that the way to sell a thing is to say somebody else wants it.'],t:'“Who’d you ring first?”',r:"“Mrs. Potter Palmer,” she says. “I'd say, ‘We've only the one pair left, madam, and there's another lady asking.’ She'd have a carriage round in ten minutes.”"}]},
  {on:'telephone',late:1,about:['money'],txt:"“A hundred and twenty-five dollars a year,” says Nora, on the way out. “To have one in your hall. I asked him.” She's counting on her fingers. “That's near enough half of what I make.”",opts:[
    {line:'yearly_talk',t:'“You’d have nobody to ring, either.”',r:"“That's what I said to him,” she says. “You pay a hundred and twenty-five dollars, and then you've to wait for your friends to get rich.”"},
    {line:'yearly_one',t:'“Everybody’ll have one, one day.”',r:"“Mam won't,” says Nora. “She'd think that it was listening.”"},
    {line:'yearly_two',t:'“I’d have two.”',chk:['cha',11],r:"“TWO,” says Nora. She's got hold of your arm with both hands. “One UPSTAIRS.”"},
    {line:'yearly_who',tags:['asks'],note:['dentist','Keeps a list of who’s got a telephone. She can’t get over the dentist.'],t:'“So who’s got one?”',r:"“I've a list started,” she says. “Palmer. Field. Armour. And a dentist on State Street.” She can't get over the dentist."}]},
  {on:'arctic',about:['store'],txt:"The man on the stage has on what he wore in the Arctic. It's fur, from his chin to his boots. Nora hasn't looked at his face once. “What IS that?” she whispers.",opts:[
    {line:'allfur_deer',t:'“Reindeer, he says.”',r:"“It's cut all wrong,” says Nora. “You'd never get away with that shoulder.” She can't stop looking at it."},
    {line:'allfur_warm',t:'“It’s warm, whatever it is.”',r:"“I can SEE that it's warm,” she says. She gives you an elbow."},
    {line:'allfur_feel',t:'“Go up after, and ask to feel it.”',r:"She does. She turns back the cuff, very professionally. “Who did your seams?” she asks. It was a lady in Greenland called Ivalu, he says. “Tell her they're lovely,” says Nora."},
    {line:'allfur_wear',tags:['asks'],note:['sealskin','Tried on a two-hundred-dollar sealskin when nobody was about.'],t:'“Would you wear fur?”',r:"“I'd SLEEP in it,” she says. “I tried on a sealskin once, when there was nobody on the floor. Two hundred dollars. I said, ‘No, I don't think so,’ to the mirror, and I put it back.”"}]},
  {on:'arctic',late:1,txt:"“They ate their boots,” says Nora. She's said it twice since you came out. “There were men with MONEY behind that. There was a senator. And they ate their boots.”",opts:[
    {line:'ateboots_count',t:'“Somebody should’ve counted the food.”',r:"“I'd have counted it,” says Nora. “I'd have counted it twice, and then I'd have stayed at home.”"},
    {line:'ateboots_paper',t:'“They got their names in the paper.”',r:"“So did the boots,” she says."},
    {line:'ateboots_supper',t:'“Shall we get some supper?”',r:"“Please,” says Nora. “Something that was never a boot.”"},
    {line:'ateboots_hungry',tags:['asks'],note:['hatesbutter','Told Kitty she didn’t like butter, so that she wouldn’t miss it.'],t:'“Did you ever go hungry?”',r:"She looks to see why you're asking. “There was always bread,” says Nora. “There wasn't always anything on it.” She walks on a bit. “Kitty thinks that she hates butter. I told her that.”"}]}],
 races:[
  {about:['money'],txt:"Nora has no interest in the horses. “Which one belongs to the richest man?” she asks. “He'd not keep a slow one.”",opts:[
    {line:'sound_method',t:'“That’s as good a system as any.”',r:"Her horse comes in second. “He keeps a nearly fast one,” she says."},
    {line:'owners_box',t:'“Let’s go and stand where the owners stand.”',chk:['cha',12],r:"Nobody stops you. Nora stands there with her chin up as if she'd bred the winner."},
    {line:'pick_name',t:'“I always pick the silliest name.”',r:"“That's no way to treat money,” she says, scandalized."},
    {line:'tell_rich',tags:['asks'],note:['silks','Picks horses by who owns them.'],t:'“How do you know which one’s rich?”',r:"“He's the one not looking at the odds,” says Nora."}]},
  {about:['money'],txt:"They've roped off the lawn for members. Nora reads the sign, and then the faces of the men on the gate. “The left one's new,” she says.",opts:[
    {line:'gate_walk',t:'Offer her your arm, and walk straight in.',chk:['ner',12],r:"The left one touches his cap. Nora doesn't breathe out until the fountain. “We're IN,” she says, not moving her lips."},
    {line:'gate_view',t:'“You can see better from here.”',r:"“I can see horses better from here,” says Nora."},
    {line:'gate_caught',tags:['asks'],note:['charles','Knows what to say if she’s ever stopped at a door.'],t:'“What happens if they stop us?”',r:"“You look at your watch, and say you'll speak to Charles,” she says. “There's always a Charles.”"}]},
  {txt:"A man offers Nora a tip on the next race. She thanks him, and waits till he's gone. “If it was any good,” she says, “would he be wearing those trousers?”",opts:[
    {line:'trousers_no',t:'“He would not.”',r:"The horse comes last. Nora looks at the trousers from across the lawn with real satisfaction."},
    {line:'trousers_try',t:'“Put a dime on it anyway.”',r:"“A dime's a dime,” she says. You put one on. It comes last. She's very good about it, for nearly a minute."},
    {line:'trousers_ever',tags:['asks'],note:['nobets','Doesn’t bet. Her father did.'],t:'“Have you ever bet?”',r:"“Da did,” says Nora. “So I don't.” She says it quite cheerfully."}]}],
 dig:[
  {early:1,txt:"Nora stands on the only dry stone for a hundred yards, holding her hem in both hands. “And people do this for PLEASURE?”",opts:[
    {line:'carry_her',t:'Offer to carry her back to the path.',chk:['mig',10],r:"“Quick, before I'm sensible,” she says, and puts her arms round your neck."},
    {line:'my_mistake',t:'“This was a mistake. Mine.”',r:"“It was,” she says, but she takes your hand to climb down."},
    {line:'just_mud',t:'“It’s only mud.”',r:"“It's only my one good hem.”"},
    {line:'worst_shoes',tags:['asks'],note:['mud','Hates mud. There’s enough of it on her own street.'],t:'“What’s the worst place your shoes have been?”',r:"“Home,” she says, “in March. The street's a river. I carried them.”"}]},
  {txt:"You find a good one, with a shell in it as clear as print. Nora turns it over. “What's it worth?” she says.",opts:[
    {line:'shellworth_nothing',t:'“Nothing. It’s just old.”',r:"“So's the Ashfords' furniture,” she says. She keeps it."},
    {line:'shellworth_pin',t:'“Put a pin on the back, and call it Italian.”',chk:['acu',11],r:"She holds it against her collar. “Three dollars,” says Nora. “Four with a box.”"},
    {line:'shellworth_keep',tags:['asks'],note:['kittysea','Kitty thinks the lake is the sea, and Nora hasn’t told her.'],t:'“What would you do with it?”',r:"“Give it to my sister Kitty,” she says. “She thinks the lake's the sea. I've not told her.”"}]},
  {late:1,txt:"It starts to rain. Nora looks at the sky, and then at her hat, and puts the hat inside her coat.",opts:[
    {line:'rainhat_yours',t:'Give her yours.',r:"It comes down to her eyebrows. “How do I look?” she says. She looks like a mushroom. You tell her she looks very well."},
    {line:'rainhat_run',t:'“Run for it.”',r:"You both get soaked. The hat's bone dry. “That's all that matters,” says Nora, out of breath and very happy."},
    {line:'rainhat_hair',tags:['asks'],note:['hairisfree','Would rather get her hair wet than her hat.'],t:'“What about your hair?”',r:"“Hair's free,” she says."}]}]
};
/* Something closer to the heart. What she's looking for, and what she's come to like about
   you, come up by themselves as you get to know her. */
HEARTS.nora={
 looking:{learn:['lookingfor','Looking for a man who’s going somewhere, and who’d take her along instead of leaving her to wait at home.'],about:['dream','you'],txt:[{no:[],txt:"“The girls ask me what I'm holding out for,” Nora says. “They think it's a duke.” She turns her cuff over, where it's been mended. “It's not. I want somebody who's going somewhere. And I don't want to be waving him off. I want to be on the train.”"}],opts:[
     {line:'on_the_train',t:'“I’d want you on the train.”',r:[{no:[],txt:"She doesn't answer right away. “You say things,” she says at last, “and I go home and think about them.”"}]},
     {line:'where_going',t:'“Where’s it going, this train?”',r:[{no:[],txt:"“Up,” she says. Then, more quietly: “Somewhere Mam could put her feet on a cushion.”"}]},
     {line:'drive_it',t:'“You’d be driving it by the second stop.”',chk:['hum',11],r:[{no:[],txt:"“First stop,” says Nora. “I'd have had words with the engineer.”"}]},
     {line:'and_love',t:'“And if you loved a man who wasn’t going anywhere?”',r:[{no:[],txt:"“Then I'd have to push,” she says. She isn't entirely joking."}]},
     {line:'stay_put',t:'“What’s wrong with staying put?”',r:[{no:[],txt:"“You've never shared a bed with three sisters,” says Nora."}]}]},
 h:{note:'She likes the look of me.',about:['you'],txt:[{no:[],txt:"“I'll tell you what it is,” Nora says out of nowhere, looking straight ahead. “I like walking in somewhere with you. People look, and then they look at me to see how I managed it.”"}]},
 c:{note:'She likes the way I talk to her.',about:['you'],txt:[{no:[],txt:"“I'll tell you what it is,” Nora says out of nowhere. “You talk to me as if I were already somebody. Do you know how few people do that?”"}]},
 f:{note:'She likes that I make her laugh.',about:['you'],txt:[{no:[],txt:"“I'll tell you what it is,” Nora says out of nowhere. “I was laughing at something you said on Tuesday, with a customer standing right there. I had to pretend it was a cough.”"}]},
 answers:{more:[{no:[],txt:"“That's all you're getting,” she says. “I've my pride.”"}],back:[{no:['seated','dance','races','dawn','dig'],txt:"You tell her. It takes until the next corner. She doesn't interrupt once, which is not like her."},
   {no:[],txt:"You tell her. It takes a while. She doesn't interrupt once, which is not like her."}],head:[{no:[],txt:"“Now?” says Nora."}],shrug:[{no:[],txt:"“It isn't nothing. I just said it out loud.”"}]}
};
function noraHeart(v,before){
  const w=S.women.nora;
  if(!hasNote(w,'family'))return {about:['family'],txt:"“Mam's taking in laundry again,” she says, then catches herself. “Never mind. That's nothing.”",opts:[
     {line:'your_family',tags:['asks'],t:'“Tell me about your family.”',note:['family','Irish family in Bridgeport, eight in three rooms. She sends half her wages home and is ashamed of it.'],r:"Slowly, it comes out: Bridgeport, eight in three rooms, half her wages sent home. She watches your face the whole time."},
     {line:'not_spoil',t:v.eve?'“Let’s not spoil the evening.”':'“Let’s not spoil the day.”',r:"“No. Let's not.” She's quieter after."},
     {line:'never_guess',t:'“You’d never guess it to look at you.”',r:"She hears the pity in it. Her chin comes up. “Wouldn't you.”"},
     {line:'grew_up_less',t:'“I grew up with less.”',r:"She studies you. “Truly?” Something in her shoulders lets go."}]};
  return heartScene('nora')||pickTopic('nora',[{no:[],about:['dream'],txt:"“One day,” she says dreamily, “I'll live in a house with a ballroom.”",opts:[
     {line:'you_will',t:'“You will.”',r:"“You sound so sure.”"},
     {line:'drafty',t:'“Ballrooms are drafty.”',r:"“You have no romance in you at all.”"},
     {line:'build_you_one',t:'“I’ll build you one. Small — but with a chandelier.”',chk:['hum',11],r:"She laughs, but her eyes are shining."},
     {line:'money_isnt',t:'“Money isn’t everything.”',r:"“People only say that when they've got some.”"},
     {line:'rest_of_house',tags:['asks'],note:['ballroom','Dreams of a house with a ballroom, and a room for her mother with a door on it.'],t:'“What’s in the rest of the house?”',r:"“A room for Mam, with a door on it.” She thinks. “After that I've not decided.”"}]},
   {no:[],about:['dream','money'],txt:"“Do you think it's wicked,” Nora asks, “to want things? Father Doyle does. He's a gold cup, mind you.”",opts:[
     {line:'not_wicked',t:'“I think it’s how anybody gets anywhere.”',r:"She lets out a breath. “That's what I think. I just never heard it from anyone else.”"},
     {line:'gold_cup',t:'“I’d ask him what the cup cost.”',chk:['hum',11],r:"“I'd be struck down.” She considers it. “It'd be worth it.”"},
     {line:'depends_things',tags:['asks'],note:['envy','Feels guilty for wanting more than her family has.'],t:'“What things?”',r:"“A door that shuts. A coat nobody wore before me. A bit more than enough.” She shrugs, as if it were nothing."},
     {line:'little_wicked',t:'“A little, maybe.”',r:"“Well,” she says, cooler. “Then I'll have company.”"}]},
   {no:[],about:['family'],txt:"“I'm teaching the little ones to talk like customers,” Nora says. “Kitty's got it. ‘I simply couldn't, it's far too dear.’ She's seven.”",opts:[
     {line:'kitty_job',t:'“She’ll own the store before you do.”',r:"“Over my dead body,” says Nora, glowing with pride."},
     {line:'say_it_too',t:'“I simply couldn’t. It’s far too dear.”',chk:['hum',10],r:"“Worse than Kitty,” she says, wiping her eyes. “Do it again.”"},
     {line:'good_sister',t:'“They’re lucky to have you.”',r:"She looks away. “Somebody has to show them there's a door.”"},
     {line:'why_teach',tags:['asks'],note:['sisters','Is teaching her little sisters to talk like the ladies at the store.'],t:'“What’s wrong with how they talk?”',r:"“Nothing,” she says. “That's not who decides, though, is it?”"}]},
   {no:[],about:['you'],txt:"“You've gone quiet,” Nora says. “What are you thinking? The truth. I'll know.”",opts:[
     {line:'think_you',t:'“That I’d like to do this for a long time.”',chk:['ner',11],r:"For once in her life, Nora Quinn can't think of a thing to say. She holds your arm with both hands."},
     {line:'think_money',t:'“How to get rich.”',r:"“Good,” she says. “Think out loud, then. Two heads.”"},
     {line:'think_supper',t:'“Supper.”',chk:['hum',9],r:"“God be praised, an honest man.”"},
     {line:'think_nothing',t:'“Nothing.”',r:"“I said I'd know,” says Nora."},
     {line:'thought_i_was',tags:['asks'],note:['noticed','Worries, now and then, that I’d sooner be somewhere else.'],t:'“What did you think I was thinking?”',r:"“That you'd like to be getting home,” says Nora. She looks relieved, and then cross about it."}]}],before);
}
/* How her talk gets from one subject to the next (courting/own-moments.js). */
FLOW.nora={
 links:{
  store:[{no:[],txt:"She's still thinking about the store."},{no:[],txt:"Her mind's still on the counter."}],
  money:[{no:[],txt:"She's still thinking about money."},{no:[],txt:"She's adding something up. You can see her lips move."}],
  dream:[{no:[],txt:"She's looking at something a long way off."},{no:[],txt:"She's gone a bit dreamy."}],
  family:[{no:[],txt:"She's still thinking about home."},{no:[],txt:"She's quiet for a second."}],
  you:[{no:[],txt:"She tips her head and looks at you."},{no:[],txt:"She looks at you sideways."}]},
 pauses:[
  {no:['away'],txt:"She squares up a stack of boxes."},
  {no:['away'],txt:"She looks to see where the floorwalker is."},
  {no:['away'],txt:"She shuts a drawer with her hip."},
  {no:['here'],txt:"Neither of you says anything for a bit. Nora doesn't last long at it."},
  {no:['here'],txt:"She fixes a hatpin."},
  {no:['here'],txt:"She takes a breath and lets it out."}],
 points:{
  books:{no:[],about:['dream'],txt:"“I've nothing to read after tonight,” says Nora. You get to talking about books."},
  clothes:{no:[],about:['store','money'],txt:"Nora looks at your cuffs. She can't help it. You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['family'],txt:"“Mam'll have kept me a plate,” says Nora. You get to talking about food."},
  home:{no:[],about:['family','you'],txt:"“There's eight of us at home, and the one looking glass,” says Nora. You get to talking about home."},
  evenings:{no:[],about:['dream'],txt:"“I hate going straight home,” says Nora. You get to talking about evenings out."},
  parks:{no:[],about:['you'],txt:"“I'm never out of doors,” says Nora. You get to talking about the city’s parks."}}
};
function noraOut(venue){
  const v=NORA_AT[venue];
  return [
   ()=>shareOf(noraStart(v,venue)),
   ...outingTalk('nora',venue,null,{between:(sofar,before)=>noraHeart(v,before)}),
   giftStage('nora'),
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
 h:[{no:[],txt:"“You're very nice to look at,” Nora says, looking. “So's the window on State Street. I'd want to know what's inside.”"},{no:[],txt:"“Handsome's a start,” says Nora. “I've known handsome to be standing on the same corner ten years later.”"}],
 c:[{no:[],txt:"“You've lovely manners,” Nora says. “I just can't tell where you're headed. Do you know, yourself?”"},{no:[],txt:"“You say all the right things,” says Nora. “I say the right things all day long. I sell gloves.”"}],
 f:[{no:[],txt:"“You're a tonic,” says Nora, wiping her eyes. “But I can't tell if you're ever serious. I am, you know. About some things.”"},{no:[],txt:"“If laughing paid the rent I'd say yes this minute,” Nora says. She's only half joking."}],
 none:[{no:[],txt:"“And who'd I be going with?” says Nora. “I couldn't tell the girls the first thing about you.”"}]
};
AWAY.nora={where:()=>'Works the glove counter at the State Street store, afternoons, Monday to Saturday.',
 learn:["mimic", "Does wicked impressions of the customers."],
 who:"“Nora Quinn,” she says, and then says it again through her nose, like a duchess being announced. “The glove counter on State Street. That was a customer of mine. She'd faint.”",
 end:"Nora looks round for her sisters. “They'll have eaten everything,” she says.",
 ask:"“Would you let me take you out?”",
 yes:"“I thought you'd never ask,” says Nora.",
 bye:"“Mind yourself,” says Nora, and goes off to rejoin the noise.",
 hello:[
   {line:'hello_another',t:'“Do another one.”',r:"She does you. She's only just met you. It's uncanny."},
   {line:'hello_like_that',t:'“Is she really like that?”',r:"“She's worse,” says Nora. “I leave out the dog.”"},
   {line:'hello_not_kind',t:'“That’s not very kind.”',r:"“No,” says Nora. “She isn't.”"}],
 spots:{
  "Independence Day":{corner:'fireworks',look:'The red-haired woman, talking to her sisters',first:"Half the city's on the grass, waiting for the fireworks. The red-haired girl beside you is telling her sisters who everyone is, and she's giving each of them a voice.",
   again:"The whole park's waiting for the fireworks. Nora spots you, and moves over on the grass as if she'd been saving the place.",
   opts:[
     {line:'away_best_hat',t:'“That’s the best hat in the park.”',r:"“It's last year's,” she says. “I moved the ribbon. Don't tell anyone.” She's delighted."},
     {line:'away_big_family',t:'“Are all of those with you?”',r:"She follows your eye to a blanket covered in sisters. “I've never seen them before in my life,” says Nora."},
     {line:'away_see_much',t:'“You can’t see much from down here.”',r:"“You can see who's at the front,” says Nora. “That's half of it.”"}],
   bye:"“Mind yourself,” says Nora, and goes back to being a duchess."},
  Thanksgiving:{corner:'crowd',first:"Everyone's walking off their dinner in their best coats. A red-haired girl is walking a little ahead of a large family, near enough to be polite and far enough to be alone.",
   again:"Nora's out walking off her dinner, some way ahead of the rest of the Quinns. She slows down when she sees you.",
   opts:[
     {line:'away_walk_faster',t:'“Let’s walk a bit faster.”',r:"She looks back, once. She picks up her skirt, and you do. In a minute you can't hear them at all. “Oh, that's lovely,” says Nora."},
     {line:'away_with_them',t:'“Are you with them, or aren’t you?”',r:"“I haven't decided,” says Nora. Behind her somebody's started singing. “No,” she says."},
     {line:'away_family_walk',t:'“Shouldn’t you be walking with your family?”',r:"“I am,” she says. “They're just there.” She points a long way behind her."}],
   end:"Nora looks back over her shoulder. “They're catching up,” she says."}}
};
