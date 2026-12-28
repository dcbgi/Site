/* ---------- Lillian ---------- */
const L_TOPICS=[
 {out:1,txt:"“As Plato said,” she announces, “‘the unexamined life is not worth... eating?’”",opts:[
   {line:'correct_her_gently',t:'Correct her, gently.',r:"“Living! Of course. Thank you.” She writes it on her cuff."},
   {line:'correct_her_smugly',t:'Correct her, smugly.',r:"She goes quiet for a long while."},
   {line:'let_it_go',t:'Let it go.',r:"She sails on, mangling Aristotle next."},
   {line:'plato_was_famously_hungry',t:'“Plato was famously hungry.”',chk:['hum',12],r:"She honks with laughter, then claps both hands over her mouth."},
   {line:'like_about_plato',tags:['asks'],note:['quotes','Misquotes philosophers constantly. Likes that nobody laughs at Plato.'],t:'“What do you like about him?”',r:"“That nobody laughs at him,” says Lillian. Then she thinks about it. “Out loud.”"}]},
 {out:"She's scribbling figures on a scrap of paper, fast. Freight rates. Hog prices. She sees you looking and crumples it.",when:w=>likes(w,'level6')&&!hasNote(w,'books'),txt:"She's scribbling figures on a napkin, fast. Freight rates. Hog prices. She sees you looking and crumples it.",opts:[
   {line:'those_are_your_fathers_books',tags:['asks'],note:['books','Secretly does her father’s accounts at Shaw Packing. Brilliant with numbers. Thinks it makes her unmarriageable.'],t:'“Those are your father’s books, aren’t they.”',chk:['acu',12],r:"She goes white. “If Mother finds out I'll be sent to a finishing school in Switzerland.” Then, very quietly: “I'm better at it than he is.”"},
   {line:'pretend_you_saw_nothing',t:'Pretend you saw nothing.',r:"She seems relieved, and a little disappointed."},
   {line:'a_shopping_list',t:'“A shopping list?”',r:"“Yes. Exactly. Hats.”"},
   {line:'youre_fast_at_that',t:'“You’re fast at that.”',r:"She looks at you like no one has ever said that to her."}]},
 {out:1,no:["dawn", "dig"],txt:"Two Prairie Avenue girls walk past without a word. Lillian waves anyway, a beat too eagerly.",opts:[
   {line:'their_loss',t:'“Their loss.”',r:"“Do you really think so?”"},
   {line:'why_do_you_keep_trying',tags:['asks'],note:['snubbed','Old-money girls snub her. She keeps trying because her mother says she must.'],t:'“Why do you keep trying?”',r:"“Because Mother says I must.”"},
   {line:'make_a_remark_that_makes',t:'Make a remark that makes her laugh at them.',chk:['cha',12],r:"A goose honk of laughter. The girls turn around. Lillian doesn't care, for once."},
   {line:'say_nothing',t:'Say nothing.',r:"She pretends she didn't wave."}]},
 {out:1,no:["dawn", "dig"],txt:"Something you say makes her laugh, a loud honk, and she claps both hands over her mouth, scarlet.",opts:[
   {line:'laugh_at_the_laugh',t:'Laugh at the laugh.',r:"She doesn't laugh again that day."},
   {line:'thats_the_best_laugh_in',t:'“That’s the best laugh in Chicago.”',r:"“It's a dreadful laugh.” She's beaming."},
   {line:'pretend_nothing_happened',t:'Pretend nothing happened.',r:"She's grateful, a little."},
   {line:'honk_back',t:'Honk back.',chk:['ner',11],r:"Now everyone is staring at both of you. She's delighted."},
   {line:'why_cover',tags:['asks'],note:['laugh','Laughs like a goose. Her mother calls it a farmyard.'],t:'“Why do you cover it up?”',r:"“Mother says it's a farmyard,” says Lillian through her fingers."}]},
 {out:1,txt:"“Everyone thinks the stockyards are disgusting,” she says quietly. “I loved it. Papa took me every Saturday.”",opts:[
   {line:'take_me_sometime',t:'“Take me sometime.”',r:"“Truly? You'd go?” She looks about ten years old."},
   {line:'they_are_disgusting',t:'“They are disgusting.”',r:"“Yes. Well.”"},
   {line:'what_did_you_love_about',tags:['asks'],note:['stockyards','Loved going to the stockyards with her father as a child. Misses it.'],t:'“What did you love about it?”',r:"The noise, the trains, the numbers on the chalkboards. Especially the numbers."},
   {line:'talk_about_the_new_refrigerated',t:'Talk about the new refrigerated railcars.',chk:['acu',11],r:"She forgets to be ladylike for a whole ten minutes."}]}
];
function lillianMeet(){
  const w=S.women.lillian;w.met=true;addNote(w,'where',AWAY.lillian.where());
  runScene('lillian',[
   {learn:["schopenhauer","Pretends to read philosophy in public. Held the book upside down."],txt:"At the ice cream parlor, a very well-dressed girl is reading Schopenhauer upside down, while two other society girls giggle at her behind their hands.",opts:[
     {line:'quietly_turn_her_book_the',t:'Quietly turn her book the right way up.',chk:['ner',11],r:"She stares at you, crimson, then whispers, “Thank you.”"},
     {line:'laugh_along_with_the_giggling',t:'Laugh along with the giggling girls.',r:"She sees you. She puts the book down and looks straight at you."},
     {line:'ask_what_shes_reading',t:'Ask what she’s reading.',r:"“Schopenhauer. He's very... bleak? I think?”"},
     {line:'sit_down_at_her_table',t:'Sit down at her table.',r:"She looks startled, then pleased."}]},
   {learn:["shaw","Her father runs Shaw Packing at the stockyards. New money, and old money won't let her forget it."],txt:"“Lillian Shaw,” she says, too loudly. “My father is Shaw. Of Shaw Packing. You've probably smelled us.” Then she goes scarlet at her own joke.",opts:[
     {line:'laugh_its_funny',t:'Laugh. It’s funny.',r:"She honks with relief."},
     {line:'pretend_you_didnt_hear',t:'Pretend you didn’t hear.',r:"She wilts."},
     {line:'i_have_actually',t:'“I have, actually.”',chk:['acu',11],r:"She gasps, then laughs."},
     {line:'must_be_nice_to_be',t:'“Must be nice to be rich.”',r:"“It's mostly being looked at.”"}]},
   {txt:"The two girls are leaving. She glances after them, then back at you.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Oh! Yes! Prairie Avenue. The new house. The one the Ashfords pretend isn't there.”":"“Oh — I'm not sure Mother would — perhaps later?”"},
     {line:'tip_your_hat',t:'Tip your hat.',r:"She waves, too eagerly, all the way out the door."}]}
  ],()=>afterCasual('lillian'));
}
function lillianDate(d){
  const w=S.women.lillian;
  if(d.kind==='call')return [
   {learn:["bigEd","Her father, Big Ed Shaw, is loud, proud of his money, and secretly terrified of old money."],txt:"The Shaw house is brand new, enormous, and smells of fresh paint. Big Ed Shaw pumps your hand. “Shaw! Of Shaw Packing!” As if you might not know.",opts:[
     {t:'Talk hog prices and freight with him.',chk:['acu',12],fam:'talk_hog_prices_and_freight',r:"He sits down, delighted. You've found the way in."},
     {t:'Match his volume.',fam:'match_his_volume',r:"He likes that."},
     {t:'Be quietly, perfectly formal.',fam:'be_quietly_perfectly_formal',r:"He goes stiff, as if you're judging him. You might be."},
     {t:'“What a magnificent house.”',fam:'what_a_magnificent_house',r:"He gives you the full tour. All forty rooms."}]},
   {learn:["tutor","Her mother has hired a man to teach her conversation. Lillian hates him."],txt:"Mrs. Shaw has hired a conversation tutor for Lillian. He's sitting in the corner, taking notes on you.",opts:[
     {line:'introduce_yourself_to_the_tutor',t:'Introduce yourself to the tutor, warmly.',r:"He's flustered. Lillian is fascinated."},
     {line:'ask_the_tutors_advice_on',t:'Ask the tutor’s advice on conversation, out loud.',chk:['cha',12],r:"Lillian honks so loudly the tutor drops his pencil."},
     {line:'ignore_him_entirely',t:'Ignore him entirely.',r:"He writes something unflattering."},
     {line:'be_stiff_and_careful_the',t:'Be stiff and careful the whole visit.',r:"Lillian matches you, stiff and careful. It's awful for both of you."}]},
   giftStage('lillian'),partStage('lillian')];
  return [
   {learn:["naps","Insists on philosophy lectures. Falls asleep in them."],txt:"Lillian insisted on a philosophy lecture. Twenty minutes in, she's asleep on your shoulder, snoring faintly.",opts:[
     {line:'let_her_sleep_take_notes',t:'Let her sleep. Take notes for her.',r:"She wakes, horrified, and reads your notes with enormous gratitude."},
     {line:'wake_her',t:'Wake her.',r:"“I was resting my eyes.” She wasn't."},
     {line:'write_her_a_summary_she',t:'Write her a summary she can pretend she followed.',chk:['acu',12],r:"She quotes it at dinner and gets it almost right."},
     {line:'laugh',t:'Laugh.',r:"She wakes to your laughter and is mortified."}]},
   ()=>hasNote(w,'books')&&!S.flags.lBooks?{txt:"“If I were a man,” she says suddenly, “Papa would make me partner. Instead he'll make me marry someone.”",opts:[
     {line:'then_marry_someone_wholl_let',t:'“Then marry someone who’ll let you run it.”',tags:['lasting'],fx:()=>{S.flags.lBooks=1},r:"She looks at you a long time. She doesn't laugh."},
     {line:'tell_him_you_keep_his',t:'“Tell him you keep his books.”',tags:['lasting'],fx:()=>{S.flags.lBooks=1},r:"“He'd die. Or he'd be proud. I don't know which frightens me more.”"},
     {line:'some_things_just_arent_done',t:'“Some things just aren’t done.”',tags:['lasting'],fx:()=>{S.flags.lBooks=1},r:"“I know,” she says. “I know.”"}]}:pickTopic('lillian',L_TOPICS,'lecture'),
   giftStage('lillian'),()=>heartScene('lillian'),partStage('lillian')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.lillian={
 looking:{learn:['lookingfor',"Wants someone who’d be proud of her out loud, honk and all."],txt:"“Mother says I should want a name,” Lillian says. “Papa says I should want a railroad.” She's folding something very small. It's her program, or a napkin. “I'd only like it if somebody was glad when I came into a room. Before I'd done anything.”",opts:[
  {line:'look_i_am_every_time',t:"“I am. Every time.”",r:"She looks over her shoulder. There's nobody there. “Oh,” says Lillian. “Me.”"},
  {line:'look_you_could_do_both_come',t:"“You could do both. Come in, and buy the railroad.”",r:"“At today's price?” says Lillian, quite without thinking. Then she honks."},
  {line:'look_what_do_you_do_that',t:"“What do you do that people aren’t glad about?”",r:"“Oh, talk,” she says. “Laugh. Eat. Know things.” She ticks them off quite cheerfully. It's a terrible list."},
  {line:'look_a_railroads_nothing_to_sneeze',t:"“A railroad’s nothing to sneeze at.”",r:"“No,” she says. She puts the little folded thing away. “I expect you're right.”"}]},
 h:{note:"Thinks I’m handsome and can hardly look at me.",txt:"“I had to tell you,” Lillian says to her shoes, “or I'd have burst. I think you're the handsomest man in Illinois. I've been to most of it. There. You needn't say anything.”"},
 c:{note:"Likes that I never make her feel stupid.",txt:"“When I say something wrong,” Lillian says, “you wait. As if I might be about to say something right.” She takes a breath. “And then I sometimes do.”"},
 f:{note:"Likes that I laugh with her.",txt:"“I wasn't sorry,” Lillian says. “On Tuesday, when I laughed. I got home, and I went to be sorry about it, as I always do, and I wasn't.”"},
 answers:{more:"“I've got notes,” says Lillian. She has. They're on her cuff. “‘Hands,’” she reads. “‘Doesn't mind about the pigs.’ I can't read this one. I think it says ‘everything.’”",back:"You tell her. She asks you to say the second one again, more slowly, so that she can get it down.",head:"The goose gets out. Two people turn around. She doesn't cover it up.",shrug:"“Oh,” says Lillian. “No. Of course. I only thought —” She's pulling at a glove button."}
};
SENT_AWAY.lillian={txt:"Lillian opens the door before the butler can. Her face does three things at once. “It's only that there's a carpet,” she says desperately. “It's from Persia. She's got a man with a brush following people. It's not ME! I grew up in a stockyard! It's the carpet!”",
 sorry:"“You mustn't be sorry! I'm sorry!” says Lillian. “We'll both be sorry, and you'll come next week.” She's still waving when the butler shuts the door.",work:"“Did you?” says Lillian, wistful. “Papa used to come in like that. I used to run and —” Someone coughs in the hall. The door closes.",go:"“Was I rude?” you hear her asking the butler. “Was that rude? I was rude, wasn't I?”"};
VIEWS.lillian={
 park:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Lillian has told you the price of every carriage horse that's gone by. She's covered her mouth after each one.",
 ice:"Marble tables, strawberry ice, couples pretending not to look at each other. “I come here because no one can be grand with a spoon in their mouth,” Lillian says. She's having the large.",
 dawn:"The lakefront at dawn, empty and gray and enormous. There's nobody to be looked at by. Lillian lets out a honk, just to try it, and it goes all the way across the water.",
 dance:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Lillian knows every step. She's got them all off by heart, from the back stairs. It's only people she's not used to.",
 dig:"The gravel shore below Lincoln Park, wind off the lake, cold hands. There's a wet hem, and a wind, and then a very small crab. You both hear the noise she makes. So does Michigan.",
 races:"Washington Park on race day: silks, dust, ten thousand people shouting. Lillian has the whole card worked out in her head. “Number four is mispriced,” she says, and goes scarlet, and is right.",
 show:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Lillian sings all the choruses without any sound coming out. She's a word ahead of the tenor.",
 opera:"The opera house: two gallery seats, gilt and velvet far below you. “That one's the baritone, and he's her brother, only she doesn't KNOW,” Lillian whispers. She's been ready for this for years."
};

/* She isn't ready to say yes (notSure). */
NOT_YET.lillian={
 h:["“You're so handsome,” says Lillian, and claps a hand over her mouth. “I mean — I don't know if you'd — people who look like you don't usually mean me.”","“You're very nice to look at,” Lillian tells your collar. “I keep thinking somebody's put you up to it.”"],
 c:["“You're so kind,” says Lillian. “I can't tell if you're only being kind. People are. It's hard to know the difference.”","“I like talking to you,” she says, all in a rush. “I'm just not sure it's me you're talking to. And not Papa. Not Shaw Packing.”"],
 f:["She honks, and stops short. “I do laugh with you,” says Lillian. “I'd just like to be certain it's with.”","“You're so funny,” says Lillian. “Would you still like me on a day when I wasn't laughing?”"],
 none:["“Oh! I don't — we haven't — Mother would ask what you're like,” says Lillian, “and I wouldn't know what to say.”"]
};
AWAY.lillian={where:()=>'Comes to the ice cream parlor on Tuesday, Thursday and Saturday afternoons.',
 learn:["shaw", "Her father runs Shaw Packing at the stockyards. New money, and old money won't let her forget it."],
 who:"“Lillian Shaw,” she says. “Of the — yes. The packing Shaws. You can smell us from here if the wind's right.” She turns scarlet.",
 end:"A very large hat is coming toward you across the grass. “That's Mother,” says Lillian.",
 bye:"She waves. She goes on waving a little too long.",
 opts:[
  {line:'away_share_it',t:'“Are you going to eat all of that yourself?”',r:"She looks at the bag in her hand. “I was,” says Lillian bravely, and holds it out to you."},
  {line:'away_sit_with_you',t:'“Do you mind if I sit here?”',r:"She looks at all of the empty places. “Here?” says Lillian. “No! Yes. I mean do.”"},
  {line:'away_wheres_everyone',t:'“Where are your friends?”',r:"“Oh, about,” says Lillian. “They're about.”"}],
 spots:{
  "Independence Day":{see:'Look for some shade',first:"The society picnic's under the elms, all white linen. One very well-dressed girl is sitting just off the end of it, by herself, with a bag of peanuts she plainly bought from a cart.",
   again:"Lillian's sitting just off the end of the society picnic with a bag of peanuts. Her whole face goes up like a blind when she sees you."},
  Christmas:{see:'Stop at the chestnut cart',first:"A very well-dressed girl's standing by the chestnut cart in a fur too big for her. She's bought three bags, and seems to be trying to look like someone who's waiting for people.",
   again:"Lillian's by the chestnut cart, in a fur that's too big for her, with three bags of chestnuts. “I always buy too many,” she says. “It's in case.”"}}
};
