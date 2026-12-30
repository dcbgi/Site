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
 {about:['bread'],no:['away'],txt:"She's kneading dough with both fists. “Back again. Either you love rye or you've got no sense.”",opts:[
   {line:'both',to:'a',t:'“Both.”',r:"“Honest, at least.”"},
   {line:'its_the_best_bread_in',to:'b',t:'“It’s the best bread in Chicago.”',r:"“Mm. Flattery doesn't get you a discount.”"},
   {line:'im_surveying_the_citys_bakeries',to:'a',t:'“I’m surveying the city’s bakeries. You’re winning.”',chk:['hum',11],r:"“Winning! Write that on a sign for me.”"},
   {line:'i_came_to_see_you',to:'b',t:'“I came to see you.”',r:"She pauses mid-knead. “...Did you.” Back to the dough."},
   {line:'who_fighting',to:'a',tags:['asks'],note:['knead','Kneads dough like she’s fighting it. It’s cheaper than shouting.'],t:'“Who are you fighting?”',r:"“Today? The flour man.” The dough hits the table. “Yesterday, Papa.”"}],
  tree:{
   a:{txt:"She turns the dough over and presses it with her thumb. “This one's nearly done,” she says. “You can tell when it pushes back.”",opts:[
     {line:'dough_try',t:'“Can I try?”',r:"She moves over. You press it. “Harder,” she says. “It's not asleep.”"},
     {line:'dough_how_long',t:'“How long did it take you to learn that?”',r:"“I was seven,” she says. “I had to stand on a box.” She points. The box is still there."},
     {line:'dough_watch',t:'Watch her finish it.',r:"She works faster when she's being watched. She'd say she doesn't."}]},
   b:{txt:"She works the dough a little harder than it needs. “People say things over a counter,” says Greta. “I never know what to do with them.”",opts:[
     {line:'counter_true',t:'“I meant it.”',r:"“Hm,” she says. She looks up. “All right.”"},
     {line:'counter_nothing',t:'“You don’t have to do anything with them.”',r:"Her shoulders come down. “Good,” says Greta. “I'm busy.”"},
     {line:'counter_loaf',t:'“Wrap them up with the bread.”',chk:['hum',10],r:"“That's a cent extra,” she says."}]}}},
 {about:['brothers'],no:['away'],txt:"Fritz is sulking on a flour sack in the corner, little Karl beside him. Greta rolls her eyes. “Papa caught him stealing sugar. Again.”",opts:[
   {line:'sit_down_next_to_fritz',to:'a',tags:['asks'],note:['brothers','Two little brothers, Fritz and Karl. She’s half sister, half mother to them.'],t:'Sit down next to Fritz and ask him about it.',r:"Fritz tells you the whole tragic saga. Greta watches you over the counter, arms folded, almost smiling."},
   {line:'make_fritz_laugh_until_he',to:'a',t:'Make Fritz laugh until he forgets he’s sulking.',chk:['hum',11],r:"Fritz is howling. Greta throws a dishrag at both of you."},
   {line:'hell_grow_out_of_it',to:'b',t:'“He’ll grow out of it.”',r:"“He'd better. Sugar costs money.”"},
   {line:'pay_no_attention_to_the',to:'b',t:'Pay no attention to the boy.',r:"Fritz sticks his tongue out at your back."}],
  tree:{
   a:{txt:"Fritz slides off the sack and goes to wash trays without being asked. Greta watches him. “Now I feel bad,” she says.",opts:[
     {line:'trays_dont',t:'“Don’t. He did steal it.”',r:"“He did,” she says. “A whole cup.” She feels better."},
     {line:'trays_help',t:'Go and dry the trays for him.',r:"Fritz tells you the rest of the story. Greta puts a roll down next to each of you and says nothing."},
     {line:'trays_smart',t:'“That’s what he wants.”',chk:['acu',10],r:"She looks at Fritz again. Fritz is watching to see if it's working. “Oh, he's good,” says Greta."}]},
   b:{txt:"“He wasn't eating it,” says Greta, more quietly. “I found it in his coat. He was saving it for somebody at school.”",opts:[
     {line:'sugar_told_papa',t:'“Does your father know that?”',r:"“Not yet,” she says. “I'm waiting for him to calm down.”"},
     {line:'sugar_girl',t:'“A girl?”',r:"“Her name is Lotte,” says Greta. “He'd die if he knew I knew.”"},
     {line:'sugar_still',t:'“It’s still stealing.”',r:"“I know what it is,” she says. She isn't as sure as she sounds."}]}}},
 {about:['bread'],no:['away'],txt:"She's arguing with a flour supplier. “Three cents more a sack? Since when?”",opts:[
   {line:'back_her_up_the_lady',to:'a',t:'Back her up: “The lady asked you a question.”',r:"The supplier grumbles off. “I had him,” she says. “But — thank you.”"},
   {line:'mention_that_wheat_futures_fell',to:'a',t:'Mention that wheat futures fell on the Board of Trade this week.',chk:['acu',12],r:"The supplier goes pale. Greta stares at you. “How did you know that?”"},
   {line:'stay_out_of_it',to:'a',t:'Stay out of it.',r:"She wins anyway. She always does."},
   {line:'just_pay_him_its_only',to:'b',t:'“Just pay him, it’s only three cents.”',r:"“Only three cents.” She says it the way you'd repeat a swear word."},
   {line:'three_cents_a_year',to:'b',tags:['asks'],note:['flour','Haggles hard over flour prices. Three cents a sack is her brothers’ boots.'],t:'“What does three cents come to?”',r:"“Boots,” she says, without stopping to think. “Karl's and Fritz's, by Christmas.”"}],
  tree:{
   a:{txt:"The door closes behind the supplier. Greta writes the price down and underlines it. “He tries it every spring,” she says. “And every autumn.”",opts:[
     {line:'supplier_change',t:'“Is there anybody else you could buy from?”',r:"“One,” she says. “He's cheaper, and there are weevils in it.”"},
     {line:'supplier_like_it',t:'“You enjoy it, though.”',chk:['hum',10],r:"“I do not,” says Greta. She's in a very good mood."},
     {line:'supplier_tired',t:'“That sounds tiring.”',r:"“It's flour,” she says. “If I don't do it, Papa just pays him.”"}]},
   b:{txt:"“Come here,” says Greta. She turns the account book around on the counter so that you can read it. “Look. That's a month of three cents.”",opts:[
     {line:'book_look',t:'Read it properly.',chk:['acu',10],r:"You see it before she shows you. “That's most of the coal,” you say. “Yes,” says Greta. “That's most of the coal.”"},
     {line:'book_sorry',t:'“I didn’t realize.”',r:"“No,” she says. “People don't.” She isn't angry any more."},
     {line:'book_neat',t:'“That’s very neat writing.”',r:"“That's not what I'm showing you,” says Greta."}]}}},
 {about:['bread'],no:['away'],txt:"A whole tray of rolls has come out black. She's glaring at it like it insulted her mother.",opts:[
   {line:'ill_take_the_burnt_ones',to:'a',t:'“I’ll take the burnt ones. Waste not.”',r:"“...You'd eat those?” She bags them up, oddly touched."},
   {line:'it_happens_to_everyone',to:'a',t:'“It happens to everyone.”',r:"“Not to me.” But her shoulders drop a little."},
   {line:'they_dont_look_so_bad',to:'b',t:'“They don’t look so bad.”',r:"“They're charcoal. Don't lie to me.”"},
   {line:'tease_her_so_the_great',to:'a',t:'Tease her: “So the great Greta Hoffmann is human.”',chk:['ner',11],r:"She points a wooden spoon at you. Then she laughs, really laughs."},
   {line:'how_burn_happen',to:'b',tags:['asks'],note:['waste','Hates waste, and hates making mistakes even more.'],t:'“What happened?”',r:"“I was thinking about something else,” says Greta. “I don't do that.”"}],
  tree:{
   a:{txt:"She starts again, measuring flour into the bowl. “That's an hour,” she says. “I had something else to do with that hour.”",opts:[
     {line:'tray_help',t:'Roll up your sleeves.',r:"“Wash your hands,” she says at once. You shape rolls until the tray is full. Hers are all the same size. Yours aren't."},
     {line:'tray_what_else',t:'“What were you going to do?”',r:"“Sit down,” says Greta."},
     {line:'tray_leave_you',t:'“I’ll let you get on.”',r:"“You don't have to go,” she says, to the flour."}]},
   b:{txt:"“I was adding,” says Greta. “In my head. I got to the end of it and it still wasn't enough, so I did it again. And then I smelled them.”",opts:[
     {line:'adding_help',t:'“Show me the sum.”',chk:['acu',12],r:"You find six dollars somebody owes her. She stares at it. “He told me he'd paid,” says Greta."},
     {line:'adding_worry',t:'“Is it bad?”',r:"“It's tight,” she says. “It's always tight at the end of the month.” She looks better for having said it."},
     {line:'adding_stop',t:'“Don’t add near the oven.”',r:"“That,” says Greta, “is good advice.” She writes it on the wall."}]}}},
 {no:['watching'],about:['home'],txt:[{no:['away'],txt:"She's humming under her breath while she shapes loaves. Some old German song."},
   {no:[],txt:"She's humming under her breath. Some old German song."}],opts:[
   {line:'hum_along_badly',to:'b',t:'Hum along, badly.',r:"She winces, then grins. “Terrible. Keep going.”"},
   {line:'whats_the_song',to:'a',tags:['asks'],note:['sings','Sings with the German singing society on Sundays.'],t:'“What’s the song?”',r:"“Ach, an old one. I sing with the society on Sundays.” She goes a little pink."},
   {line:'name_the_song',to:'a',t:'Name the song.',chk:['acu',12],r:"She stops short. “You know it?” For a moment she looks at you completely differently."},
   {line:'you_sing',to:'b',t:'“You sing?”',r:"“Everyone sings. Not everyone admits it.”"}],
  tree:{
   a:{txt:"“Mama used to sing it,” says Greta. “I don't remember all the words. I put my own in.”",opts:[
     {line:'song_your_words',t:'“What are your words?”',r:"“They're about bread,” she says. She sings you one line, quietly. They are about bread."},
     {line:'song_find_words',t:'“Somebody must know the rest of it.”',r:"“Herr Vogel might,” she says. “At the singing society. I never thought of asking.”"},
     {line:'song_sorry',t:'“You must miss her.”',r:"“It's a long time ago,” says Greta. After a moment she says, “Yes.”"}]},
   b:{txt:"“Go on, then,” says Greta. “You do one. I've been singing at you for five minutes.”",opts:[
     {line:'yoursong_sing',t:'Sing her something from home.',chk:['ner',11],r:"It's short, and you forget the middle. She hums the part you've lost. She'd got it already."},
     {line:'yoursong_bad',t:'“I’ve been told not to.”',r:"“By who?” she says. “They were right, I'm sure. But by who?”"},
     {line:'yoursong_listen',t:'“I’d rather hear you.”',r:"“That's what people say when they can't sing,” says Greta. She does another verse, though."}]}}},
 {no:[],about:['bread'],txt:[{no:['away'],txt:"She slides a heel of bread across the counter. “Caraway rye. New recipe. Honest opinion.”"},
   {no:['indoors'],txt:"She unwraps a heel of bread from her bag and hands it to you. “Caraway rye. New recipe. Honest opinion.”"}],opts:[
   {line:'delicious',to:'b',t:'“Delicious.”',r:"“That's not an opinion, that's a word.”"},
   {line:'good_but_it_could_use',to:'a',t:'“Good — but it could use more salt.”',r:"She tastes it. Frowns. “...You're right. Damn.”"},
   {line:'better_than_your_fathers',to:'a',t:'“Better than your father’s.”',chk:['ner',12],r:"She glances over her shoulder, then grins like a thief. “Don't you dare say that louder.”"},
   {t:'“I don’t really like caraway.”',r:"“Then you have no taste. Next.”"},
   {line:'why_ask_me',to:'a',tags:['asks'],note:['honest','Wants honest opinions on her baking. Hates flattery.'],t:'“Why ask me?”',r:"“Papa says it's good. The customers say it's good.” She wipes the knife. “How do I get better on ‘good’?”"}],
  tree:{
   a:{txt:"She breaks off another corner and chews it slowly. “If I put it on the shelf,” she says, “what would you pay for it?”",opts:[
     {line:'price_six',t:'“Six cents.”',r:"“Six!” she says. “It costs me four.” She writes down six."},
     {line:'price_depends',t:'“What does it cost you?”',r:"“Four cents,” says Greta. “With the caraway.” She looks at you with some respect. “That's what I'd have asked.”"},
     {line:'price_anything',t:'“From you? Anything.”',r:"“That's not a price,” she says."}]},
   b:{txt:"“Try again,” says Greta. She folds her arms. “Say what's in it. Then say what's wrong with it.”",opts:[
     {line:'caraway_try',t:'Take another bite and think about it.',chk:['acu',11],r:"“Rye. Caraway. Something sweet at the end,” you say. “Molasses,” says Greta. “A spoon.” She unfolds her arms."},
     {line:'caraway_hungry',t:'“What’s wrong with it is that it’s gone.”',r:"She looks at your empty hand. “That's not an opinion either,” she says. She gives you another piece."},
     {line:'caraway_honest',t:'“I can’t tell. I just like it.”',r:"“That's honest,” says Greta. “It's no help. But it's honest.”"}]}}},
 {no:['dawn'],about:['brothers'],txt:"“Karl asked me today what a mortgage is,” says Greta. “He's eight.”",opts:[
   {line:'mortgage_told',to:'a',t:'“What did you tell him?”',r:"“That the bank lends you a house and you spend your life giving it back,” she says. “He said that sounded stupid.”"},
   {line:'mortgage_explain',to:'b',t:'Explain how one works.',chk:['acu',11],r:"She asks three questions, and they're all good ones. “I'll tell him,” she says. It wasn't Karl who wanted to know."},
   {line:'mortgage_play',to:'a',t:'“Eight-year-olds should be playing.”',r:"“He plays,” she says. “He asks things while he plays.”"},
   {line:'mortgage_have',to:'b',tags:['asks'],note:['mortgage','The bakery will be paid off in four years.'],t:'“Is there one on the bakery?”',r:"“Four more years,” says Greta. “Papa has the date written on the wall by the oven.”"}],
  tree:{
   a:{txt:"“He wants to know how everything works,” says Greta. “Last week it was the streetcar. I didn't know, so I told him to ask the driver. He did.”",opts:[
     {line:'karl_what_driver',to:'a2',t:'“What did the driver say?”',r:"“That it's a rope under the street,” she says. “Karl didn't believe him. I didn't either.”"},
     {line:'karl_like_you',to:'a2',t:'“He sounds like you.”',r:"“He's cleverer than me,” she says. She doesn't sound sorry about it."},
     {line:'karl_tiring',to:'z',t:'“That must get tiring.”',r:"“It does,” says Greta. “I'd miss it, though.”"}]},
   b:{about:['papa'],txt:"“Papa goes to the bank himself, every month, in his good coat,” says Greta. “He doesn't trust the mail with it.”",opts:[
     {line:'bank_polite',to:'z',t:'“I’d go myself too.”',r:"“He says a man should see who he's paying,” she says."},
     {line:'bank_nearly',to:'b2',t:'“He must be counting the days.”',r:"“The trips,” says Greta. “He says it's forty-eight more.”"},
     {line:'bank_ahead',to:'b2',t:'“Could you pay it off sooner?”',chk:['acu',10],r:"“If we sold more cakes,” she says. “I've worked it out. It'd be a year sooner.”"}]},
   a2:{txt:"“He took the shop lamp apart on Sunday,” says Greta. “All of it. He laid the pieces out in order on the floor.”",opts:[
     {line:'lamp_break',to:'z',t:'“Did he get it back together?”',r:"“Yes,” she says. “It works better. I didn't tell him that until he'd swept up.”"},
     {line:'lamp_buy',to:'z',t:'“Give him something he’s allowed to break.”',r:"She thinks. “There's an old clock upstairs,” she says. “That's a good idea.”"},
     {line:'lamp_you',to:'z',t:'“I’d have been furious.”',r:"“I was,” says Greta. “For about a minute.”"}]},
   b2:{about:['papa'],txt:"“When it's paid he wants to shut the shop for a day,” says Greta. “He's never shut for anything he didn't have to.”",opts:[
     {line:'last_party',to:'z',t:'“Have a party.”',r:"“For the whole street,” she says. “I'd have to do the baking, so it wouldn't be much of a day off.”"},
     {line:'last_after',to:'z',t:'“And the day after?”',r:"“Open at six,” says Greta. “Like always.” She looks a little sorry about it."}]},
   z:{about:['you'],txt:"“Karl will want to know something else tomorrow,” says Greta. “What did you want to know, when you were eight?”",opts:[
     {line:'nine_everything',t:'“Where the trains went.”',r:"“So you got on one,” she says. “And now you're here.”"},
     {line:'nine_supper',t:'“When supper was.”',r:"“Karl asks that too,” says Greta."},
     {line:'nine_forget',t:'“I don’t remember.”',r:"“You do,” she says. “You'll think of it later.”"}]}}},
 {no:[],about:['bread'],txt:"“A customer told me I should smile more,” says Greta. “I told him bread doesn't.”",opts:[
   {line:'smile_good',to:'a',t:'“What did he say to that?”',r:"“He bought the bread,” she says."},
   {line:'smile_dont',to:'a',t:'“I like it when you mean it.”',r:"She thinks that over. “That's all right, then,” she says."},
   {line:'smile_right',to:'b',t:'“He might have a point.”',r:"“He might have to buy his bread somewhere else,” says Greta."},
   {line:'smile_rude',to:'b',tags:['asks'],note:['shelf','Most customers look at the shelf and not at her.'],t:'“Are people often rude to you?”',r:"“Not often,” she says. “They're not anything. They look at the shelf.”"}],
  tree:{
   a:{txt:"“I do smile,” Greta says, a minute later. She's still thinking about it. “I'm just not going to do it for a man buying rolls.”",opts:[
     {line:'smile_seen_it',to:'z',t:'“I’ve seen it.”',r:"“You have,” she says. She does it again without meaning to."},
     {line:'smile_charge',to:'a2',t:'“Charge him extra for it.”',chk:['hum',10],r:"“A cent,” says Greta. “Two on Saturdays.”"},
     {line:'smile_forget_him',to:'z',t:'“I’d forget about him.”',r:"“I will,” she says. “Tomorrow.”"}]},
   b:{txt:"“I know what they all buy,” says Greta. “I don't know most of their names. They don't know mine either.”",opts:[
     {line:'shelf_names',to:'b2',t:'“Ask them.”',r:"“In the morning rush?” she says. Then she thinks. “I could ask one a day.”"},
     {line:'shelf_tired',to:'b2',t:'“They’re half asleep at that hour.”',r:"“So am I,” says Greta. “I still say good morning.”"},
     {line:'shelf_quit',to:'z',t:'“You don’t need them to like you.”',r:"“No,” she says. “It'd be nice, though.”"}]},
   a2:{about:['papa','bread'],txt:"“Papa smiles at everybody,” says Greta. “He's sold less than I have every week this year. I keep a list.”",opts:[
     {line:'sour_worst',to:'z',t:'“Does he know about the list?”',r:"“He knows,” she says. “He says I must be adding wrong.”"},
     {line:'sour_pickle',to:'z',t:'“So frown more.”',chk:['hum',11],r:"She gives you her worst face. It's very good. “That's four loaves,” she says."}]},
   b2:{txt:"“There's one lady,” says Greta. “Mrs. Obermeyer. She asks how my hands are. Every time.”",opts:[
     {line:'kind_who',to:'z',t:'“What do you tell her?”',r:"“‘Fine,’” she says. “But I like that she asks.”"},
     {line:'kind_enough',to:'z',t:'“How are your hands?”',r:"She looks down at them, and then at you. “Sore,” says Greta. “Thank you.”"}]},
   z:{about:['you'],txt:"“Does anybody tell you to smile?” asks Greta.",opts:[
     {line:'face_shave',t:'“Only my mother.”',r:"“Mothers are allowed,” she says."},
     {line:'face_you_could',t:'“You could.”',chk:['ner',11],r:"She looks for a while. “It's all right as it is,” says Greta. She looks away first."},
     {line:'face_never',t:'“I’d like to see them try.”',r:"“Hm,” she says. “That's what I should have said.”"}]}}},
 {no:[],about:['papa'],txt:"“Papa is trying to grow a beard,” says Greta. “We've all agreed not to say anything.”",opts:[
   {line:'beard_how_bad',to:'a',t:'“How bad is it?”',r:"“Karl asked if he was ill,” she says."},
   {line:'beard_should_i',to:'a',t:'“Should I try one?”',r:"She looks at your face for longer than she needs to. “No,” she says."},
   {line:'beard_leave',to:'b',t:'“Let the man have his beard.”',r:"“You haven't seen it,” says Greta."},
   {line:'beard_why',to:'b',tags:['asks'],note:['papafifty','Her father turns fifty this year, and she thinks it’s bothering him.'],t:'“Why now?”',r:"“He turns fifty this year,” she says. “I think he's worried about it.”"}],
  tree:{
   a:{txt:"“He asked me if it makes him look distinguished,” says Greta. “I said it makes him look warm.”",opts:[
     {line:'beard_kind',to:'z',t:'“That was kind.”',r:"“I thought so,” she says. “He's a good man. He's just got a bad beard.”"},
     {line:'beard_true',to:'a2',t:'“Is it true, at least?”',r:"“He says his chin itches,” says Greta. “So it's doing something.”"},
     {line:'beard_tell_him',to:'a2',t:'“Somebody should tell him.”',r:"“You're welcome to,” she says. You both know you won't."}]},
   b:{txt:"“He was looking at an old photograph last week,” says Greta. “He's got a beard in it. I think he's trying to get back to that one.”",opts:[
     {line:'fifty_party',to:'b2',t:'“Do something for his birthday.”',r:"“He'll say he doesn't want anything,” she says. “He'll mean it until he sees the cake.”"},
     {line:'fifty_young',to:'z',t:'“Fifty’s not old.”',r:"“It is if you've carried flour for thirty-five years of it,” says Greta."},
     {line:'fifty_slow',to:'b2',t:'“Is he slowing down?”',r:"“He sits on the stairs now, halfway,” she says. “He says he's thinking.”"}]},
   a2:{about:['brothers'],txt:"“Fritz and Karl have a bet,” says Greta. “Karl says he'll shave it off by Sunday. Fritz says it'll fall off.”",opts:[
     {line:'bet_when',to:'z',t:'“Put me down for Saturday.”',r:"“What are you betting?” she says. “They only take buttons.”"},
     {line:'bet_fair',to:'z',t:'“What did you bet?”',r:"“I'm holding the buttons,” says Greta. “I can't bet. It wouldn't be fair.”"}]},
   b2:{txt:"“I do the heavy trays now,” says Greta. “I move them before he gets up, so he thinks they were light.”",opts:[
     {line:'rest_make',to:'z',t:'“Does he know?”',r:"“He put a cushion on my stool,” she says. “He hasn't said anything about it. So, yes.”"},
     {line:'rest_ask',to:'z',t:'“Who moves them for you?”',r:"She opens her mouth and nothing comes out. “Nobody,” says Greta, after a while."}]},
   z:{txt:"“Don't tell him I told you any of this,” says Greta.",opts:[
     {line:'papa_secret',t:'“Told me what?”',r:"“Good,” she says."},
     {line:'papa_beard_fine',t:'“I’ll say it’s a fine beard.”',r:"“He'll never shave it off,” says Greta. “Don't you dare.”"},
     {line:'papa_lucky',t:'“He’s lucky to have you.”',r:"“He knows,” she says. “He'd never say so.” She's gone a bit pink."}]}}},
 {no:[],about:['you','away'],txt:"“If you had a whole day and nobody needed you,” says Greta, “what would you do?”",opts:[
   {line:'wholeday_sleep',to:'a',t:'“Sleep.”',r:"“Good answer,” she says."},
   {line:'wholeday_this',to:'a',t:'“This, more or less.”',r:"“You could do worse,” she says. She looks pleased."},
   {line:'wholeday_work',to:'a',t:'“Work. I’d get bored.”',r:"“You'd say that until you had one,” says Greta."},
   {line:'wholeday_you',to:'b',tags:['asks'],note:['train','Would like to take a train somewhere, just to go.'],t:'“What would you do?”',r:"“Take a train,” she says. “Any train. I've never been on one that was going somewhere I didn't have to be.”"}],
  tree:{
   a:{txt:"“I had one once,” Greta says. “A whole day. The oven cracked, and we couldn't open.”",opts:[
     {line:'oneday_what',to:'a2',t:'“What did you do with it?”',r:"“I cleaned the shop,” she says. “Then I sat on the step and didn't know what to do with my hands.”"},
     {line:'oneday_next',to:'z',t:'“Next time, come and find me.”',chk:['ner',10],r:"“The oven's new,” she says. Then, a moment later: “All right.”"},
     {line:'oneday_expensive',to:'a2',t:'“That must have been expensive.”',r:"“Eleven dollars,” says Greta. “And the day.”"}]},
   b:{txt:"“I looked at the board in the station once,” says Greta. “I was picking up a parcel. I read all the names.”",opts:[
     {line:'train_where',to:'b2',t:'“Which one did you like?”',r:"“Denver,” she says. “I don't know anything about it. I liked how it sounded.”"},
     {line:'train_alone',to:'b2',t:'“Would you go by yourself?”',r:"“I thought so,” says Greta. “Then I thought, who would I tell about it?”"},
     {line:'train_expensive',to:'z',t:'“It costs a lot, for a name.”',r:"“I only read it,” she says. “Reading's free.”"}]},
   a2:{txt:"“I sat on the front step the whole afternoon,” says Greta. “You'd be surprised how much goes past. I'm always at the back.”",opts:[
     {line:'step_again',to:'z',t:'“You should do it more often.”',r:"“When?” she says. But she looks as if she'd like to."},
     {line:'step_boring',to:'z',t:'“What went past?”',r:"“Two weddings and a goat,” says Greta. “The goat was with one of the weddings.”"}]},
   b2:{txt:"“I'd want to see mountains,” says Greta. “Karl has a picture of one. It doesn't look real.”",opts:[
     {line:'sea_together',to:'z',t:'“I’d like to see one too.”',r:"Neither of you says anything for a bit. “It'd be cold,” says Greta. “We'd want good boots.”"},
     {line:'sea_bread',to:'z',t:'“What would you do when you got there?”',r:"“Look at it,” she says. “Then I'd want to know who does the baking.”"}]},
   z:{txt:"“Well,” says Greta. “A whole day. It won't be this week.” She doesn't sound unhappy about it.",opts:[
     {line:'day_some_day',t:'“Some day, though.”',r:"“Some day,” she says. She says it like something she's put on a list."},
     {line:'day_today_good',t:'“Today’s not bad.”',r:"“No,” says Greta. “It isn't.”"},
     {line:'day_back_to_work',t:'“Back to work, then.”',r:"“Always,” she says."}]}}},
 {no:[],about:['brothers'],txt:"“Fritz got into a fight,” says Greta. “He won't say what about. He came home with one shoe.”",opts:[
   {line:'fight_other_shoe',to:'a',t:'“Where’s the other shoe?”',r:"“On the roof of the school,” she says. “So I know that much.”"},
   {line:'fight_talk_to_him',to:'a',t:'“I could talk to him.”',r:"She thinks about it. “He might tell you,” she says. “He won't tell me. I'd do something about it.”"},
   {line:'fight_boys',to:'a',t:'“Boys fight.”',r:"“They can do it with both shoes on,” says Greta. “Shoes are two dollars.”"},
   {line:'fight_think',to:'b',tags:['asks'],note:['fightsmama','Fritz fights when other boys say something about their mother.'],t:'“What do you think it was about?”',r:"“Somebody said something about Mama not being here,” she says. “It's always that.”"}],
  tree:{
   a:{txt:"“I told him to come and get me next time,” says Greta. “He said that would make it worse.”",opts:[
     {line:'fritz_would',to:'z',t:'“It might, at his age.”',r:"“I know,” she says. “I hate that he's right.”"},
     {line:'fritz_tough',to:'z',t:'“He’ll be all right. He’s your brother.”',r:"“That's what worries me,” says Greta. But she stops frowning."},
     {line:'fritz_get_shoe',to:'a2',t:'“Let’s get the shoe back.”',r:"“Off the school roof?” says Greta. She thinks about it. “The janitor has a ladder.”"}]},
   b:{about:['home','brothers'],txt:"“He was three when Mama died,” says Greta. “He says he remembers her. I don't think he does. I think he remembers me telling him.”",opts:[
     {line:'mama_him',to:'b2',t:'“That’s nearly the same thing.”',r:"“Is it?” she says. She'd like it to be."},
     {line:'mama_you',to:'b2',t:'“How old were you?”',r:"“Thirteen,” says Greta. “Old enough to run the oven.”"},
     {line:'mama_school',to:'z',t:'“You could speak to his teacher.”',r:"“I did,” she says. “She told me boys are boys.”"}]},
   a2:{txt:"“It was a good shoe,” says Greta. “Karl gets them next. If there's still two of them.”",opts:[
     {line:'shoe_dark',to:'z',t:'“We could go tonight, when it’s dark.”',chk:['ner',11],r:"“Like thieves,” she says. She's delighted. “For our own shoe.”"},
     {line:'shoe_ask',to:'z',t:'“I’ll ask the janitor in the morning.”',r:"“You'd do that?” says Greta. “Before work?”"}]},
   b2:{about:['home','brothers'],txt:"“I try to tell them small things,” says Greta. “That she burned the milk. That she couldn't whistle. So that she's a person.”",opts:[
     {line:'remember_tell',to:'z',t:'“That’s a good thing to do.”',r:"“I'm running out of them,” she says. “I tell some of them twice.”"},
     {line:'remember_smell',to:'z',t:'“Tell me one.”',r:"She thinks. “She put salt in her coffee,” says Greta. “By mistake, once. She liked it. She did it ever after.”"}]},
   z:{about:['you'],txt:"“Did you fight?” asks Greta. “When you were Fritz's age?”",opts:[
     {line:'fought_lost',t:'“I lost, mostly.”',r:"“Fritz too,” she says. “He won't admit it.”"},
     {line:'fought_for',t:'“Only when somebody deserved it.”',r:"“That's what he says,” says Greta."},
     {line:'fought_ran',t:'“I could run faster than I could fight.”',r:"“That's sense,” she says. “I'll tell him.”"}]}}},
 {no:[],about:['you'],txt:"“You've got ink on your chin,” says Greta. “It's been there the whole time.”",opts:[
   {line:'ink_why_now',to:'a',t:'“Why didn’t you say so before?”',r:"“I was enjoying it,” she says."},
   {line:'ink_leave_it',to:'a',t:'“I’ll leave it, then.”',r:"“Do,” says Greta. She keeps looking at it."},
   {line:'ink_embarrassed',to:'a',t:'Scrub at it with your sleeve.',r:"It gets worse. She takes your sleeve away."},
   {line:'ink_notice',to:'b',tags:['asks'],note:['notices','Notices everything. She learned it watching the counter.'],t:'“Do you notice everything?”',r:"“It's the counter,” she says. “You learn to see who's about to leave without paying.”"}],
  tree:{
   a:{txt:"She takes most of it off herself, with her thumb. “You looked like you'd been working,” says Greta. “It suited you, a bit.”",opts:[
     {line:'ink_put_it_back',to:'z',t:'“I’ll put it back, then.”',chk:['hum',10],r:"“On the other side,” she says. “So it matches.”"},
     {line:'ink_was_working',to:'a2',t:'“I had been working.”',r:"“I could tell,” she says. “I like that better than a clean collar.”"},
     {line:'ink_only_a_bit',to:'z',t:'“Only a bit?”',r:"“Don't push it,” says Greta."}]},
   b:{about:['bread'],txt:"“There's a thing I do,” says Greta. “When somebody comes in, I guess what they'll buy before they say it.”",opts:[
     {line:'spot_guess',to:'b2',t:'“How often are you right?”',r:"“Nine in ten,” she says. “The tenth one always buys rolls.”"},
     {line:'spot_me',to:'b2',t:'“What did you guess for me?”',chk:['cha',10],r:"“That you'd ask for something we don't have,” says Greta. “I was wrong. I don't like being wrong.”"},
     {line:'spot_thief',to:'z',t:'“And the ones who don’t pay?”',r:"“They look at the door first,” she says."}]},
   a2:{txt:"“Do you like it?” says Greta. “Your work. Not what it pays. The work.”",opts:[
     {line:'work_like',to:'z',t:'“Some days I do.”',r:"“That's about right,” she says. “If a man says every day, he's lying.”"},
     {line:'work_enough',to:'z',t:'“It’s a start.”',r:"“To what?” says Greta. She waits. She really wants to know."}]},
   b2:{txt:"“Tell me what you'd guess about me,” says Greta. “If you'd just walked in. Be honest.”",opts:[
     {line:'wrong_right',to:'z',t:'“That you run the place.”',r:"“Papa runs the place,” she says. She can't stop smiling. “But go on.”"},
     {line:'wrong_ask',to:'z',t:'“That I’d better not waste your time.”',r:"“That's a good guess,” says Greta. “Most people don't make it.”"}]},
   z:{txt:"She rubs at your chin with her thumb until it's all gone. “There,” says Greta. “I'll miss it.”",opts:[
     {line:'chin_more_ink',t:'“There’s more where that came from.”',r:"“I'm sure there is,” she says."},
     {line:'chin_thanks',t:'“Thank you for telling me.”',r:"“Eventually,” says Greta."},
     {line:'chin_you_flour',t:'“You’ve got flour on yours.”',r:"“I've always got flour on mine,” she says. She checks anyway."}]}}},
 {no:[],about:['papa'],txt:"“Papa and Herr Vogel aren't speaking,” says Greta. “It's about a chair.”",opts:[
   {line:'chair_whose',to:'a',t:'“Whose chair was it?”',r:"“That's what they're not speaking about,” she says."},
   {line:'chair_talk',to:'b',t:'“Somebody should make them talk.”',r:"“I've put them next to each other at the society on Sunday,” says Greta. “We'll see.”"},
   {line:'chair_silly',to:'a',t:'“Over a chair?”',r:"“It's a good chair,” she says, a little stiffly."},
   {line:'chair_long',to:'b',tags:['asks'],note:['vogel','Her father and Herr Vogel came over on the same boat from Bremen.'],t:'“How long have they been friends?”',r:"“Since the boat,” she says. “They shared a bunk for two weeks. They've been arguing since Bremen.”"}],
  tree:{
   a:{txt:"“Papa sold it, with the old tables,” says Greta. “He says Vogel gave it to him. Vogel says he only lent it. I can't tell which of them is right.”",opts:[
     {line:'chair_buy_one',to:'a2',t:'“Buy Herr Vogel another one.”',r:"“I thought of that,” she says. “He'd know. But he might like being asked.”"},
     {line:'chair_both',to:'a2',t:'“They’re probably both right.”',r:"“Don't say that to either of them,” says Greta."},
     {line:'chair_sides',to:'z',t:'“I’d believe your father.”',r:"“He's my father, and he's wrong a lot,” she says. “He's just loud.”"}]},
   b:{txt:"“They sat next to each other at the singing society last Sunday,” says Greta. “They sang a whole hour and never looked at each other. In harmony.”",opts:[
     {line:'sunday_sit',to:'b2',t:'“Then it’s nearly over.”',r:"“That's what I think,” she says. “You can't stay angry in harmony.”"},
     {line:'sunday_beer',to:'b2',t:'“Buy them each a beer and say it’s from the other one.”',chk:['hum',11],r:"Greta stops. “That's terrible,” she says. “I'm going to do it.”"},
     {line:'sunday_leave',to:'z',t:'“They’ll sort it out.”',r:"“They're both fifty,” says Greta. “If they were going to, they'd know how.”"}]},
   a2:{txt:"“It creaked,” says Greta. “That's the thing. Papa complained about that chair every night for ten years. Now it's the best chair in Chicago.”",opts:[
     {line:'wagon_where',to:'z',t:'“Could you find out who bought it?”',r:"“The junk man might know,” she says. “I could ask on Thursday.” She's working out the way there."},
     {line:'wagon_make',to:'z',t:'“Find another one that creaks.”',r:"She laughs. “He'd know,” she says. “It has to creak in the right place.”"}]},
   b2:{about:['home','papa'],txt:"“Vogel looked after us, the first year,” says Greta. “He had a cousin with a room. Seven of us were in it.”",opts:[
     {line:'boat_sick',to:'z',t:'“That’s a lot to owe someone.”',r:"“Papa's never forgotten it,” she says. “That's why it's so stupid about the chair.”"},
     {line:'boat_you',to:'z',t:'“What do you remember of it?”',r:"“Everybody's feet,” says Greta. “I slept under the table. I thought it was wonderful.”"}]},
   z:{about:['you'],txt:"“Have you ever not spoken to somebody?” says Greta. “For a long time?”",opts:[
     {line:'silent_yes',t:'“Once. I was wrong, too.”',r:"“Did you tell them?” she says. She thinks about it for longer than you'd expect."},
     {line:'silent_cant',t:'“I can’t keep it up.”',r:"“Me neither,” says Greta. “I always need to tell them why.”"},
     {line:'silent_no',t:'“I just walk away.”',r:"“That's worse,” she says."}]}}},
 {no:[],about:['bread'],txt:"“I had a man in on Tuesday who wanted a job,” says Greta. “He'd never baked. He said he learned fast.”",opts:[
   {line:'newman_did_he',to:'a',t:'“Did he?”',r:"“No,” she says. “But he kept trying, so he's coming back on Monday.”"},
   {line:'newman_good',to:'a',t:'“It was good of you to let him try.”',r:"“I needed the sacks moved,” says Greta. “He's coming back on Monday.” That's not all of it, and you both know it."},
   {line:'newman_careful',to:'b',t:'“You can’t hire everybody who asks.”',r:"“I hired one,” she says."},
   {line:'newman_look_for',to:'b',tags:['asks'],note:['sweeps','Judges people by whether they sweep up without being told.'],t:'“What do you look for in somebody?”',r:"“If they sweep up without being told,” she says. “You can teach the rest.”"}],
  tree:{
   a:{txt:"“He's got two little girls,” says Greta. “He didn't tell me that until the end. He didn't want me to feel sorry for him.”",opts:[
     {line:'newman_do_you',to:'a2',t:'“Do you?”',r:"“A bit,” she says. “It's not why I said Monday, though.” She thinks. “It's a bit why.”"},
     {line:'newman_give_bread',to:'z',t:'“Send him home with some bread.”',r:"“I did,” says Greta. “I told him it was yesterday's.”"},
     {line:'newman_proud',to:'a2',t:'“He should have said so first.”',r:"“Would you have?” she asks."}]},
   b:{txt:"“Papa left it to me,” says Greta. “Yes or no. He's never done that before.”",opts:[
     {line:'boss_papa',to:'b2',t:'“He trusts you.”',r:"“He was busy,” she says. But she'd thought of it as well."},
     {line:'boss_pay',to:'b2',t:'“What are you paying him?”',r:"“A dollar a day,” says Greta. “Papa started at sixty cents. I said nobody eats on sixty cents.”"},
     {line:'boss_risk',to:'z',t:'“What if he’s no good?”',r:"“Then I'll have been wrong,” she says. “I'll live.”"}]},
   a2:{txt:"“He walked,” says Greta. “From the yards. That's an hour each way. He never mentioned it. I saw his shoes.”",opts:[
     {line:'girls_work',to:'z',t:'“He’ll be a good worker.”',r:"“I think so,” she says. “He was here before I'd opened.”"},
     {line:'girls_coat',to:'z',t:'“Fritz might have an old pair that’d fit him.”',r:"“Papa has,” says Greta. “I'll leave them by the door. I won't say anything.”"}]},
   b2:{txt:"“I liked it,” says Greta. She sounds surprised. “Deciding. I didn't have to ask anyone.”",opts:[
     {line:'own_yes',to:'z',t:'“You’re good at it.”',r:"“You've not seen how he bakes yet,” she says. She's pleased, though."},
     {line:'own_say',to:'z',t:'“You could get used to that.”',r:"“I could,” says Greta. She looks as if she's already begun."}]},
   z:{about:['you'],txt:"“Who gave you your first job?” asks Greta.",opts:[
     {line:'firstjob_father',t:'“My father. He paid me in apples.”',r:"“That's more than I got,” she says."},
     {line:'firstjob_chance',t:'“Somebody who didn’t have to.”',r:"She nods slowly. “Did you thank them?” says Greta."},
     {line:'firstjob_myself',t:'“Nobody gave it to me. I took it.”',r:"“Somebody opened the door, though,” she says."}]}}},
 {no:['watching','dance'],about:['you'],txt:"“Tell me something you're bad at,” says Greta. “Everybody tells me what they're good at.”",opts:[
   {line:'badat_singing',to:'a',t:'“Singing. I was asked to leave a choir.”',chk:['hum',10],r:"“They asked you?” She's enjoying this. “Nicely?”"},
   {line:'badat_saving',to:'b',t:'“Saving money.”',r:"“That's fixed easily enough,” she says. “You stop buying things.”"},
   {line:'badat_nothing',to:'b',t:'“Nothing comes to mind.”',r:"“Modesty,” says Greta. “There's one.”"},
   {line:'badat_you',to:'a',tags:['asks'],note:['thankyou','Finds it hard to say thank you out loud.'],t:'“You first.”',r:"“Saying thank you,” she says, after a bit. “I think it, and then I don't say it.”"}],
  tree:{
   a:{txt:"“I can't draw,” says Greta. “I tried to draw a cake for a customer once, so she could see it. She asked me why I'd drawn a hat.”",opts:[
     {line:'draw_did_she_buy',to:'z',t:'“Did she still buy the cake?”',r:"“Yes,” she says. “She was relieved when she saw it.”"},
     {line:'draw_me',to:'a2',t:'“Draw me one.”',r:"She does it on the back of a bill. It does look like a hat. She's laughing too hard to defend it."},
     {line:'draw_practice',to:'z',t:'“You could practice.”',r:"“I could,” says Greta. “Or I could make the cake.”"}]},
   b:{txt:"“I'll ask it the other way, then,” says Greta. “What are you good at? One thing. Not three.”",opts:[
     {line:'good_at',to:'b2',t:'“I turn up.”',r:"“Do you?” she says. She seems to be going back over it. “Yes. You do.”"},
     {line:'good_none',to:'b2',t:'“I learn fast.”',r:"“Everybody says that,” says Greta. “I had a man say it on Tuesday.”"},
     {line:'good_you',to:'z',t:'“Making you laugh.”',chk:['ner',10],r:"“Sometimes,” she says, trying very hard not to."}]},
   a2:{txt:"“Now you,” says Greta. “Draw me a cat. I want to see how bad it is.”",opts:[
     {line:'hat_keep',to:'z',t:'Draw the best cat you can.',r:"It has five legs. She counts them twice. “What's that one?” You say it's the tail. She can't speak for a while."},
     {line:'hat_sell',to:'z',t:'Draw a hat and say it’s a cat.',chk:['hum',11],r:"“That's MY hat,” says Greta."}]},
   b2:{txt:"“Papa says I'm good at everything except being told,” says Greta.",opts:[
     {line:'try_try',to:'z',t:'“I’d noticed.”',r:"“Had you,” she says. She's not offended at all."},
     {line:'try_bread',to:'z',t:'“Who’d want to be told?”',r:"“Thank you,” says Greta. “That's what I said to him.”"}]},
   z:{txt:"“It's better like this,” says Greta. “I don't like it when people are good at everything. I never know what they want.”",opts:[
     {line:'better_same',t:'“I’m bad at plenty.”',r:"“I know,” she says. “It's a relief.”"},
     {line:'better_want',t:'“What do you think I want?”',r:"“Bread,” says Greta. Then, more quietly: “I haven't made up my mind.”"},
     {line:'better_teach',t:'“You could teach me a few things.”',r:"“I'd be strict,” she says."}]}}},
 {no:[],about:['bread'],txt:"“They want to put a second bakery on our street,” says Greta. “A big one, with a sign.”",opts:[
   {line:'rivalbakery_better',to:'a',t:'“Yours is better.”',r:"“It is,” she says. “But theirs will be a cent cheaper.”"},
   {line:'rivalbakery_plan',to:'b',t:'“What could you do that they can’t?”',chk:['acu',12],r:"You go through it together. She stops at delivering before breakfast. “They won't get up for that,” she says slowly."},
   {line:'rivalbakery_worry',to:'a',t:'“It might not happen.”',r:"“It might not,” says Greta. She doesn't sound as if that helps."},
   {line:'rivalbakery_papa',to:'b',tags:['asks'],note:['rivalbakery','Worried about a new bakery opening on her street.'],t:'“What does your father say?”',r:"“That we've always been here,” she says. “That isn't a plan. I keep telling him.”"}],
  tree:{
   a:{txt:"“Mrs. Lenz says she'll stay with us,” says Greta. “She's bought from us for nine years. Then she asked me what theirs would cost.”",opts:[
     {line:'lenz_ouch',to:'a2',t:'“That must have hurt.”',r:"“It did,” she says. “She's on a pension. I'd have asked too.”"},
     {line:'lenz_good_bread',to:'a2',t:'“People come back for good bread.”',r:"“Some do,” says Greta. “I need to know how many.”"},
     {line:'lenz_go_look',to:'z',t:'“When it opens, let’s go and try theirs.”',r:"“And see what they do wrong,” she says. She's a lot more cheerful. “Yes.”"}]},
   b:{txt:"“If we took the bread to people's doors,” says Greta. “Hot. Before they're up. Nobody big would bother.” She's talking fast now.",opts:[
     {line:'plan_boys',to:'b2',t:'“Fritz could carry it.”',r:"“Fritz would eat it,” she says. “Karl could carry it. Fritz could knock.”"},
     {line:'plan_cost',to:'b2',t:'“What would a cart cost?”',r:"“Fourteen dollars,” says Greta. “Eight, if nobody minds the wheel.” She'd already asked."},
     {line:'plan_papa_no',to:'z',t:'“What if your father says no?”',r:"“Then I'll do it for a week and tell him after,” she says."}]},
   a2:{txt:"“I've been counting,” says Greta. “Who says good morning, and who only looks at the price. I've got them in two columns.”",opts:[
     {line:'count_all',to:'z',t:'“How does it look?”',r:"“Not bad,” she says. “Better than I thought on Monday.”"},
     {line:'count_enough',to:'z',t:'“Which column am I in?”',chk:['cha',11],r:"“You've got your own page,” says Greta. Then she hears what that sounds like."}]},
   b2:{txt:"“I'd paint the name on the cart,” says Greta. “So they'd know who it was, before they'd opened the door.”",opts:[
     {line:'cart_name',to:'z',t:'“Which name?”',r:"She doesn't answer right away. “Hoffmann,” she says. “For now.”"},
     {line:'cart_who',to:'z',t:'“I’ll help you paint it.”',r:"“Can you do letters?” says Greta. “Straight ones?” She's completely serious."}]},
   z:{txt:"“I feel better,” says Greta. “I've been going around with that since Monday.”",opts:[
     {line:'better_tell_me',t:'“Next time, tell me on Monday.”',r:"“All right,” she says. “I will.”"},
     {line:'better_glad',t:'“Good.”',r:"“Good,” says Greta. She takes a big breath, as if she'd put something down."},
     {line:'better_you_did_it',t:'“You worked it out yourself.”',r:"“I did,” she says. “But I did it out loud. It's different.”"}]}}},
 {no:[],about:['you','home'],txt:"“You don't talk about your family much,” says Greta.",opts:[
   {line:'yourfamily_far',to:'a',t:'“They’re a long way off.”',r:"“So write to them,” she says. “It's two cents.”"},
   {line:'yourfamily_story',to:'a',t:'Tell her one good story about them.',chk:['cha',11],r:"She laughs, and then she wants to know what happened to everybody in it."},
   {line:'yourfamily_nothing',to:'b',t:'“There’s not much to tell.”',r:"“There's always something,” says Greta. She lets it go."},
   {line:'yourfamily_hers',to:'b',tags:['asks'],note:['loudhouse','Complains about the noise at home, and misses it when it stops.'],t:'“Tell me about yours first.”',r:"“Mine are loud,” she says. “There's always somebody on the stairs. I complain about it, and when they're out I can't stand it.”"}],
  tree:{
   a:{txt:"“Would they like it here?” she asks. “Your family. If they came to see you.”",opts:[
     {line:'visit_too_loud',to:'z',t:'“They’d say it’s too loud.”',r:"“It is,” says Greta. “You stop hearing it.”"},
     {line:'visit_feed_them',to:'a2',t:'“They’d like it if you fed them.”',r:"“Everybody would,” she says. She's already deciding what to make."},
     {line:'visit_never_asked',to:'a2',t:'“I’ve never asked them.”',r:"“You could,” says Greta. She doesn't say it twice."}]},
   b:{about:['home'],txt:"“When mine are all asleep I sit in the kitchen,” says Greta. “Ten minutes. I don't do anything. Then I go up.”",opts:[
     {line:'house_quiet',to:'b2',t:'“That sounds nice.”',r:"“It's the best part of the day,” she says. “I've never told them. They'd come and sit with me.”"},
     {line:'house_miss',to:'b2',t:'“It’s too quiet where I am.”',r:"“Is it?” says Greta. She looks at you differently. “You could borrow Karl.”"},
     {line:'house_mine',to:'z',t:'“You should ask them for some help.”',r:"“I do,” she says. “Then I do it again after them.”"}]},
   a2:{txt:"“If they came, I'd do the goose,” says Greta. “With the red cabbage. And dumplings. Does your mother like dumplings?”",opts:[
     {line:'menu_all',to:'z',t:'“She’d want to know how you make them.”',r:"“I'd show her,” she says. “I don't show just anybody.”"},
     {line:'menu_simple',to:'z',t:'“She’d be happy with bread and soup.”',r:"“Then she'll get bread and soup,” says Greta. “And then the goose.”"}]},
   b2:{about:['you'],txt:"“What do you do in the evenings?” says Greta. “When you go home, and there's nobody there?”",opts:[
     {line:'night_sleep',to:'z',t:'“Eat. Sleep. Not much.”',r:"“That's not good for a person,” she says, frowning."},
     {line:'night_talk',to:'z',t:'“Think about what I’ll tell you next time.”',chk:['ner',11],r:"Greta looks at her hands. “So do I,” she says. “A bit.”"}]},
   z:{txt:"“You should write to your family,” says Greta. “I'd want to know, if it was one of mine.”",opts:[
     {line:'write_tonight',t:'“I’ll do it tonight.”',r:"“Good,” she says. “I'll ask you.” She will, too."},
     {line:'write_what',t:'“What would I say?”',r:"“That you're eating,” says Greta. “It's all they want to know.”"},
     {line:'write_about_you',t:'“I’ll tell them about you.”',chk:['cha',10],r:"“What will you say?” she says, much too quickly."}]}}},
 {no:[],about:['home','away'],txt:"“I got a letter from my cousin in Milwaukee,” says Greta. “She's married a man with a brewery.”",opts:[
   {line:'cousin_good_for_her',to:'a',t:'“Good for her.”',r:"“She spells brewery wrong,” says Greta. “Twice. But yes.”"},
   {line:'cousin_free_beer',to:'a',t:'“When are we visiting?”',chk:['hum',10],r:"“I thought you'd say that,” she says. She's already looked up the train."},
   {line:'cousin_jealous',to:'b',t:'“Are you jealous?”',r:"“Of a brewery?” She takes a second too long. “No.”"},
   {line:'cousin_close',to:'b',tags:['asks'],note:['cousin','Has a cousin in Milwaukee she used to be close to.'],t:'“Are you close, you and her?”',r:"“We shared a bed until I was ten,” says Greta. “Now she writes about curtains.”"}],
  tree:{
   a:{txt:"“She wants me to come for a week,” says Greta. “I wrote back that I couldn't. I hadn't even asked Papa.”",opts:[
     {line:'cousin_ask_him',to:'a2',t:'“So ask him.”',r:"“He'd say yes,” she says slowly. “That's the trouble. Then I'd have to go and see if they managed.”"},
     {line:'cousin_who_bakes',to:'z',t:'“Who’d do the baking?”',r:"“That's what I said,” says Greta. She looks a little disappointed that you agree."},
     {line:'cousin_go',to:'a2',t:'“You should go. The boys would live.”',r:"“On sugar,” she says. But she's thinking about it."}]},
   b:{txt:"“She used to say we'd have a shop together,” says Greta. “She'd do the front, and I'd do the ovens. We had a name for it.”",opts:[
     {line:'curtain_same',to:'b2',t:'“What was the name?”',r:"“I'm not telling you,” she says. “We were eight. It had ‘Royal’ in it.”"},
     {line:'curtain_happy',to:'b2',t:'“Do you think she still thinks about it?”',r:"“No,” says Greta. “I think it's only me.”"},
     {line:'curtain_you',to:'z',t:'“You could still do it.”',r:"“She's got a brewery,” she says."}]},
   a2:{txt:"“A week,” says Greta. “I don't know what I'd do with a week. What do people do?”",opts:[
     {line:'week_do',to:'z',t:'“Sit in her kitchen and let her cook for you.”',r:"“She can't cook,” she says. “I'd be up and doing it by Tuesday.” She sounds almost happy about it."},
     {line:'week_oven',to:'z',t:'“Sleep until eight.”',r:"“EIGHT,” says Greta. She has to stop and think about that."}]},
   b2:{txt:"“She writes ‘you'll understand when you're married,’” says Greta. “I understand now. I just don't agree.”",opts:[
     {line:'bed_write',to:'z',t:'“Tell her that.”',r:"“I did,” she says. “I crossed it out. Then I wrote it again.”"},
     {line:'bed_secret',to:'z',t:'“What don’t you agree with?”',r:"“That you stop,” says Greta. “She used to have plans. Now he has plans, and she has curtains.”"}]},
   z:{txt:"“I'll write back on Sunday,” says Greta. “What should I tell her?”",opts:[
     {line:'reply_bread',t:'“That the bread’s better here.”',r:"“She knows,” she says. “I'll say it anyway.”"},
     {line:'reply_miss',t:'“That you miss her.”',r:"She doesn't say anything for a moment. “She'd cry on the letter,” says Greta. “All right.”"},
     {line:'reply_me',t:'“Tell her about me.”',chk:['ner',10],r:"“I did that already,” she says. She goes scarlet."}]}}},
 {no:[],about:['you'],txt:"“Tell me something about your week,” she says. “And make it interesting.”",opts:[
   {line:'tell_her_about_the_worst',to:'a',t:'Tell her about the worst crate you ever lifted.',req:()=>S.jobs.dock>0,r:"She laughs at the right parts."},
   {line:'tell_her_about_a_deal',to:'a',t:'Tell her about a deal you won on the trading floor.',req:()=>S.jobs.trade>0,r:"“Mm. Gambling with a necktie on.”"},
   {line:'tell_her_a_story_about',to:'a',t:'Tell her a story about a faro table.',req:()=>S.gamN>0,r:"“Papa would throw you down the stairs.” She doesn't sound like she'd stop him."},
   {line:'ask_about_her_week_instead',to:'b',tags:['asks'],note:['cakeweek','Had a wedding cake go badly wrong. She tells it well.'],t:'Ask about her week instead.',r:"Twenty minutes on a disastrous wedding cake. You laugh until you cry."},
   {line:'nothing_much_happened',to:'b',t:'“Nothing much happened.”',r:"“Then make something up.”"}],
  tree:{
   a:{txt:"“And then what?” says Greta. “You can't stop there. Papa stops there. It drives me up the wall.”",opts:[
     {line:'andthen_truth',t:'Tell her how it really ended.',r:"“That's not very good,” she says. “But it's true. I like true.”"},
     {line:'andthen_bigger',t:'Make the ending bigger.',chk:['hum',10],r:"“No,” says Greta, laughing. “No! Nobody has a horse that size.”"},
     {line:'andthen_nothing',t:'“And then I went to bed.”',r:"“I like that ending best of all,” she says, with feeling."}]},
   b:{about:['bread'],txt:"“The best thing in my week took one minute,” says Greta. “The rolls came out all the same size. Forty-eight. I called Fritz to look. He ate one, so then it was forty-seven.”",opts:[
     {line:'rolls_wish',t:'“I’d like to have seen that.”',r:"“Come at five,” she says. “In the morning. You'd have to mean it.”"},
     {line:'rolls_fritz',t:'“Was his the same size as well?”',r:"She thinks. “His was a little bigger,” says Greta. “He looked at them all first. He's not stupid.”"},
     {line:'rolls_small',t:'“That was the best thing?”',r:"“It was very good,” she says stiffly."}]}}}
];
/* Every topic says where it doesn't fit (no, see fitsAt in courting/outings.js): 'away' if it only goes on where you
   usually meet her, [] if it fits everywhere. Read all of it, every branch, before you decide.
   about: what you were just talking about, so one that follows on comes first (own-moments.js).
   No fitting topic: the stage is skipped. */
const firstWords=t=>Array.isArray(t.txt)?t.txt[0].txt:t.txt;
function pickTopic(id,list,{about=[],at}={}){
  S.seen=S.seen||{};const w=S.women[id],key=t=>firstWords(t).slice(0,60);
  const ok=list.filter(t=>(!t.when||t.when(w))&&fitsAt(t,id,at));
  if(!ok.length)return null;
  let seen=S.seen[id]||[],free=ok.filter(t=>!seen.includes(key(t)));
  if(!free.length){const ks=ok.map(key);seen=seen.filter(k=>!ks.includes(k));free=ok}
  const near=free.filter(t=>isAbout(t,about)),from=near.length?near:free,t=from[Math.floor(Math.random()*from.length)];S.seen[id]=[...seen,key(t)];
  return t;
}
/* Once you've called at her home, asking again means asking her out. */
const askLine=(id,t)=>S.women[id].called?'“Will you come out with me?”':t;
const askReply=w=>w.canAsk?'“Yes. When?”':notSure(idOf(w));
function gretaRepeat(){
  runScene('greta',[...usualTalk('greta'),giftStage('greta'),{txt:"Somebody has come in behind you. “Papa's in the back. So — what are you after?”",opts:[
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
  if(ev&&!hasNote(w,'sleepy'))st.push({learn:["sleepy", "Sleepy by evening. She’s up at four in the morning."],txt:"Turner Hall is loud and bright. Greta stifles a yawn behind her hand — she's been up since four.",opts:sleepyOpts("“They're all long. Dance with me before I fall asleep standing.”")});
  const start=ev?
   {learn:["dance", "Loves to dance, polkas especially."],txt:"The band strikes up a polka. “Can you dance, or do you just stand there looking handsome?”",opts:[
     {line:'sweep_her_onto_the_floor',t:'Sweep her onto the floor.',chk:['mig',11],r:"You spin her until she's breathless and laughing. “Again!”"},
     {line:'teach_me',t:'“Teach me.”',r:"She does, mercilessly. Your feet will never recover."},
     {line:'i_just_stand_here_looking',t:'“I just stand here looking handsome.”',r:"“Half right.” She drags you out anyway."},
     {line:'id_rather_sit_this_one',t:'“I’d rather sit this one out.”',r:"“Then I'll dance with Fritz.” She does, and then she comes back to you."},
     {line:'polka_who_taught',tags:['asks'],note:['papadances','Her father taught her to dance.'],t:'“Who taught you?”',r:"“Papa,” says Greta. “You wouldn't think so to look at him.”"}]}
   :{learn:["compete","Competitive. She’ll race you for anything."],txt:win?"Lincoln Park pond is frozen solid. Greta laces her skates. “Race you across. Loser buys the cocoa.”":"In Lincoln Park, she spots an oak across the lawn. “Race you to that tree. Loser carries the basket.”",opts:[
     {line:'run_all_out',t:'Run all out.',chk:['mig',11],r:"You win by a nose. She's furious and delighted. “Rematch. Next week.”"},
     {line:'race_honestly_and_lose',t:'Race honestly, and lose.',r:"She wins and crows about it for ten minutes."},
     {line:'start_early',t:'Start early.',chk:['ner',12],r:"“CHEAT!” She's laughing too hard to catch you."},
     {line:'in_this_collar_no',t:'“In this collar? No.”',r:"“Coward.” She runs anyway, alone, and comes back out of breath."},
     {line:'race_always_win',tags:['asks'],note:['winning','Doesn’t mind losing, she says. It just doesn’t happen much.'],t:'“Do you always have to win?”',r:"“No,” she says. “I just always do.”"}]};
  const between=()=>{
    if(!hasNote(w,'bakery'))return {about:['bread'],leads:1,txt:"She's quiet for a moment. “Papa says the bakery goes to Fritz. Of course it does.”",opts:[
      {line:'then_build_your_own',t:'“Then build your own.”',note:['bakery','Wants a bakery of her own. The family one goes to her brother.'],r:"She looks at you a long time. “You say that like it's easy.” But she's smiling."},
      {line:'what_would_you_call_yours',t:'“What would you call yours?”',note:['bakery','Wants a bakery of her own. The family one goes to her brother.'],r:"“Hoffmann's. No — Greta's.” She laughs at herself."},
      {line:'fritz_is_family_hell_treat',t:'“Fritz is family. He’ll treat you right.”',r:"“That's not the point.”"},
      {line:'thats_how_these_things_are',t:'“That’s how these things are done.”',r:"“I know how things are done.” Cold."}]};
    if(hasNote(w,'opera')&&!S.flags.gOpera)return {txt:"You mention, carefully, that you saw a Lohengrin stub in her mirror.",opts:[
      {line:'if_you_ever_wanted_to',t:'“If you ever wanted to go again, I’d take you.”',chk:['cha',13],adv:'opera',tags:['lasting'],fx:()=>{S.flags.gOpera=1},note:['operayes','Snuck into Lohengrin at sixteen. She cried the whole third act. Would love to go again.'],r:"Very quietly: “I snuck in. I was sixteen. I cried the whole third act.” She doesn't look at you. “Yes. I'd like that.”"},
      {line:'what_did_you_love_about',t:'“What did you love about it?”',tags:['lasting'],fx:w=>{S.flags.gOpera=1},r:w=>likes(w,'level8')?"“The swan. The music. All of it.” Then, embarrassed: “Don't tell Papa.”":"She changes the subject. Not yet."},
      {line:'tease_her_about_it',t:'Tease her about it.',r:"Her face shuts like a door."}]};
    return null;
  };
  st.push(...outingTalk('greta',venue,start,{between}),giftStage('greta'),heartStage('greta'),partStage('greta'));
  return st;
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.greta={
 looking:{learn:['lookingfor',"Wants a man who works beside her, not one who tells her to sit down."],txt:[{no:[],txt:"“Papa keeps asking what kind of man I want,” Greta says. “As if they come in kinds, like rolls.” She thinks about it anyway. “One who gets up,” she says. “That's all. One who gets up when I get up, and doesn't tell me to sit down.”"}],opts:[
  {line:'look_what_time',t:"“What time?”",r:[{no:[],txt:"“Four,” she says, watching your face very closely. Whatever it does, she nods."}]},
  {line:'look_id_get_up_id_complain',t:"“I’d get up. I’d complain, but I’d get up.”",r:[{no:[],txt:"“Complaining is allowed,” says Greta. “Complaining is half of it.”"}]},
  {line:'look_you_wouldnt_have_to_work',t:"“You wouldn’t have to work, with the right man.”",r:[{no:[],txt:"“Then he's the wrong man,” she says."}]}]},
 h:{note:"Likes the way I look, and is cross about it.",txt:[{no:[],txt:"“You've a good face,” Greta says, frowning at it. “I wasn't going to say. It's not useful, a good face. But I look at it anyway.”"}]},
 c:{note:"Likes that I say things straight to her.",txt:[{no:[],txt:"“You talk to me like I've got sense,” Greta says abruptly. “Most of them talk to the bread.”"}]},
 f:{note:"Likes that I make her laugh when she’s tired.",txt:[{no:[],txt:"“I laughed on the stairs last night,” Greta says, as if reporting a crime. “At a thing you said. Papa thought I was ill.”"}]},
 answers:{more:[{no:[],txt:"“Don't be greedy,” says Greta."}],back:[{no:[],txt:"You tell her, in order, like a list. “Hm,” she says at each one. Her ears are scarlet."}],head:[{no:[],txt:"“Now?” says Greta. “NOW he says.”"}],shrug:[{no:[],txt:"“Good,” she says. “Don't let it go to your head.”"}]}
};
/* How she gets from one subject to the next. bread: the bakery and her work. brothers, papa,
   home: her family. you: you. away: getting out for once. */
FLOW.greta={
 links:{
  bread:[{no:[],txt:"She can't leave the bakery alone for long."},{no:[],txt:"She's still thinking about the bakery."}],
  brothers:[{no:[],txt:"She shakes her head over her brothers."},{no:[],txt:"She's still thinking about the boys."}],
  papa:[{no:[],txt:"She's still thinking about her father."},{no:[],txt:"She shakes her head over her father."}],
  home:[{no:[],txt:"She's quiet for a bit."},{no:[],txt:"She thinks about that for a while."}],
  you:[{no:[],txt:"She looks at you for a moment."},{no:[],txt:"She tilts her head and looks at you."}],
  away:[{no:[],txt:"She's still thinking about going somewhere."}]},
 pauses:[
  {no:['away'],txt:"She wipes down the counter while she thinks."},
  {no:['away'],txt:"She puts a tray in the oven and comes back."},
  {no:['away'],txt:"She brushes the flour off her hands."},
  {no:['here'],txt:"You don't say anything for a minute. It's comfortable."},
  {no:['here'],txt:"Greta looks over at you."},
  {no:['here'],txt:"She lets a minute go by."}],
 points:{
  books:{no:[],about:['you'],txt:"“I read for ten minutes, and then I'm asleep on it,” says Greta. You get to talking about books."},
  clothes:{no:[],about:['you'],txt:"Greta finds some flour on her sleeve and brushes at it. You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['bread'],txt:"“I bake all day, and I still think about supper,” says Greta. You get to talking about food."},
  home:{no:[],about:['home','you'],txt:"“There's always somebody in the kitchen at home,” says Greta. You get to talking about home."},
  evenings:{no:[],about:['you'],txt:"“Some people are only going out when I go to bed,” says Greta. You get to talking about evenings out."},
  parks:{no:[],about:['away'],txt:"“I don't get outdoors enough,” says Greta. You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.greta={
 park:[
  {about:['bread'],early:1,txt:"A boy is selling rolls from a basket by the gate. Greta buys one, breaks it open and smells it.",opts:[
    {line:'roll_any_good',t:'“Is it any good?”',r:"“Yesterday's,” she says. “He's charging today's price.”"},
    {line:'roll_day_off',t:'“You’re off today. Let it be a roll.”',r:"“It's my trade,” she says. “I don't take it off with the apron.”"},
    {line:'roll_too_much_yeast',t:'Try a piece, and say what’s wrong with it.',chk:['acu',11],r:"“Too much yeast,” you say. She stops chewing. “Yes,” says Greta. “That's exactly it.”"},
    {line:'roll_always_check',tags:['asks'],note:['checks','Tries every other baker’s bread, to see if hers is better.'],t:'“Do you always check?”',r:"“Everybody's,” she says. “How else would I know if ours is better?”"}]},
  {when:()=>season()!==3,txt:"There are rowing boats for hire on the pond. Greta is already looking at the oars.",opts:[
    {line:'boat_row_her',t:'Row her across.',chk:['mig',11],r:"You get her there and back without hitting anything. “Good,” she says."},
    {line:'boat_you_row',t:'“Do you want to row?”',r:"She does, all the way around and quickly. “Thank you for asking,” she says, a little out of breath."},
    {line:'boat_one_oar_each',t:'Take one oar each.',r:"You go in a circle twice before you find the same pace. After that it's easy."},
    {line:'boat_before',tags:['asks'],note:['rowing','Used to go rowing with her father on Sundays, before the bakery got busy.'],t:'“Have you done this before?”',r:"“With Papa, on Sundays,” she says. “Before the bakery got busy.”"}]},
  {when:()=>season()!==3,txt:"You find a bench in the sun. Greta sits down, and for once she doesn't get straight up again.",opts:[
    {line:'bench_quiet',t:'Sit with her and don’t say anything.',r:"Ten minutes go by. “That was nice,” she says."},
    {line:'bench_tired',t:'“Tired?”',r:"“A bit,” she says. “I don't mind it here.”"},
    {line:'bench_walk_on',t:'“Shall we keep walking?”',r:"“In a minute,” she says. She'd only just sat down."},
    {line:'bench_free_day',tags:['asks'],note:['sundays','Sleeps until seven on Sundays. Then it’s church and the singing society.'],t:'“What do you usually do with your Sunday?”',r:"“Sleep until seven,” she says. “Then church. Then the society. This is better.”"}]},
  {when:()=>season()!==3,about:['brothers'],txt:"A family has a blanket on the grass. The father is trying to sleep, and three children are climbing on him.",opts:[
    {line:'blanket_poor_man',t:'“That poor man.”',r:"“He's fine,” says Greta. “Look at him. He's not even trying to stop them.”"},
    {line:'blanket_throw_ball',t:'Their ball rolls over to you. Throw it back.',r:"The smallest one misses it, so you throw it again. Greta waits. She isn't in any hurry."},
    {line:'blanket_too_loud',t:'“I couldn’t live with that noise.”',r:"“You get used to it,” she says. “I did.”"},
    {line:'blanket_want_that',tags:['asks'],note:['children','Might want children one day. Not yet. She’s already bringing up two boys.'],t:'“Would you want that, one day?”',r:"“Some of it,” she says, after a while. “Not yet. I've been bringing up two boys already.”"}]},
  {when:()=>season()===3,txt:"There's a man selling cocoa by the pond. Greta holds the cup in both hands and doesn't drink it yet.",opts:[
    {line:'cocoa_cold_hands',t:'“Cold?”',r:"“Only my hands,” she says. “It's this or put them in the oven.”"},
    {line:'cocoa_gloves',t:'Give her your gloves.',r:"They're far too big. She puts them on. “I'll want these until we get home,” she says."},
    {line:'cocoa_home_cheaper',t:'“You could make it cheaper at home.”',r:"“I could,” she says. “I'd be at home, though.”"},
    {line:'cocoa_winter',tags:['asks'],note:['winter','Likes working by the ovens in winter. Can’t stand them in July.'],t:'“Do you like the winter?”',r:"“I like the ovens in the winter,” she says. “In July I'd give them away.”"}]},
  {when:()=>season()===3,txt:"A small girl falls over on the ice in front of you and sits there, deciding whether to cry.",opts:[
    {line:'ice_girl_help',t:'Help her up.',r:"She skates off without a word. “You're welcome,” Greta calls after her."},
    {line:'ice_girl_fall_too',t:'Fall over next to her.',chk:['ref',11],r:"The girl laughs so hard she forgets about it. So does Greta."},
    {line:'ice_girl_parents',t:'“Where are her parents?”',r:"“Over there,” says Greta. “She's all right.” She has already gone to help."},
    {line:'ice_girl_learn',tags:['asks'],note:['skating','Taught herself to skate by pushing a chair across the ice.'],t:'“Who taught you to skate?”',r:"“Nobody,” she says. “I held on to a chair and pushed it until I didn't need the chair.”"}]}],
 dance:[
  {txt:"The band slows down for a waltz. Greta looks at you, then at the floor.",opts:[
    {line:'waltz_hand',t:'Offer her your hand.',r:"She counts under her breath for the first few turns. Then she stops counting."},
    {line:'waltz_lead',t:'Lead her straight into the middle.',chk:['ref',12],r:"You don't step on her once. “You've been practicing,” she says."},
    {line:'waltz_sit',t:'“Shall we sit this one out?”',r:"“Please,” says Greta. “My feet hurt.” You find two chairs by the wall."},
    {line:'waltz_fast_ones',tags:['asks'],note:['fastdances','Likes the fast dances. She feels looked at in the slow ones.'],t:'“Do you like the fast ones better?”',r:"“Nobody looks at your face in the fast ones,” she says."}]},
  {txt:"A man with a waxed mustache asks Greta for the next dance. She looks at you to see what you'll do.",opts:[
    {line:'cut_in_ask_her',t:'“That’s up to her.”',r:"“It is,” says Greta. She turns to the man. “No, thank you.”"},
    {line:'cut_in_promised',t:'“She promised this one to me.”',chk:['ner',11],r:"“Did I?” says Greta. She takes your arm anyway."},
    {line:'cut_in_shes_with_me',t:'“She’s with me.”',r:"The man goes away. “I can say that myself,” says Greta."},
    {line:'cut_in_know_him',tags:['asks'],note:['regulars','Knows most of Turner Hall. They buy their bread from her.'],t:'“Do you know him?”',r:"“Two rye on Fridays,” she says. “I know everybody here. They all eat bread.”"}]},
  {txt:"You find a table between dances. Greta drinks half her beer at once and puts down the glass. “I needed that.”",opts:[
    {line:'beer_another',t:'“Another?”',r:"“One,” she says. “I'm up at four.”"},
    {line:'beer_race',t:'“I was going to say cheers.”',chk:['hum',11],r:"She laughs with her mouth full and has to turn away. “Cheers,” she says, when she can."},
    {line:'beer_early',t:'“Should you, if you’re up so early?”',r:"“I've managed so far,” says Greta."},
    {line:'beer_who_with',tags:['asks'],note:['comeswith','Usually comes to the dances with the singing society, and leaves at nine.'],t:'“Who do you usually come with?”',r:"“People from the singing society,” she says. “They all go home at nine.” She looks at the clock. It's past nine."}]},
  {late:1,txt:"It's getting late. The bandleader says there's time for one more.",opts:[
    {line:'last_one_more',t:'“One more.”',r:"“One more,” Greta agrees. She yawns through half of it and won't stop dancing."},
    {line:'last_take_home',t:'“You’re up at four. I’ll walk you home.”',r:"She looks at the band, then at you. “You remembered,” she says. She gets her coat."},
    {line:'last_ask_band',t:'Ask the band to play something from home.',chk:['cha',12],r:"It's an old song, and half the hall starts singing. Greta sings loudest."},
    {line:'last_which',tags:['asks'],note:['better','Always thinks she could do it better the second time.'],t:'“Which one would you pick?”',r:"“The first polka again,” she says. “I'd do it better this time.”"}]}],
 ice:[
  {txt:"You order one more dish, a very large one, with two spoons. Greta counts the scoops.",opts:[
    {line:'scoops_halves',t:'“Half each.”',r:"“There are five,” says Greta. She cuts the last one down the middle with the spoon, exactly."},
    {line:'scoops_you_have_it',t:'“You have the last one.”',r:"“You're sure?” She waits, to be polite, for about a second."},
    {line:'scoops_beat_you',t:'Start on the last one while she’s counting.',chk:['ner',10],r:"“Hey!” She gets most of it back."},
    {line:'scoops_flavor',tags:['asks'],note:['cherries','Would put less sugar in most things, and real fruit.'],t:'“What would you have made it?”',r:"“Less sugar,” she says at once. “And real cherries. These have been in a jar since Easter.”"}]},
  {about:['bread'],early:1,txt:"The prices are written on a board over the counter. Greta reads it twice. “Twenty cents,” she says. “For ice.”",opts:[
    {line:'prices_my_treat',t:'“It’s my treat.”',r:"“It's still twenty cents,” she says. But she sits down."},
    {line:'prices_what_cost',t:'Work out what it costs them to make.',chk:['acu',12],r:"You get to four cents. She checks your sum on a napkin. “Four and a half,” she says. “You forgot the ice.”"},
    {line:'prices_dont_look',t:'“Don’t think about the price.”',r:"“I can't not,” she says."},
    {line:'prices_bakery',tags:['asks'],note:['cakeprice','Thinks her father charges too little for the cakes.'],t:'“What does the bakery charge for a cake?”',r:"“Thirty cents,” she says. “It takes me two hours. Papa won't put it up.”"}]},
  {about:['brothers'],txt:"A little boy at the next table has dropped his ice on the floor. His mother says he can't have another.",opts:[
    {line:'dropped_buy',t:'Buy him another one.',r:"His mother thanks you. Greta doesn't say anything, but she moves her chair a little closer."},
    {line:'dropped_lesson',t:'“He’ll hold on to the next one.”',r:"“That's what Papa would say,” says Greta. She isn't sure which side she's on."},
    {line:'dropped_give_yours',t:'Give him the rest of yours.',r:"He takes it before his mother can stop him. “That was quick,” says Greta. “Fritz would like you.”"},
    {line:'dropped_boys',tags:['asks'],note:['birthdays','Takes her brothers for ice cream on their birthdays.'],t:'“Do your brothers get to come here?”',r:"“On birthdays,” she says. “They start asking in March.”"}]}],
 dawn:[
  {about:['bread'],early:1,txt:"The sun comes up over the lake. Greta watches it with her hands in her sleeves. “I'm always indoors for this,” she says.",opts:[
    {line:'sunrise_better',t:'“Is it better than the oven?”',r:"“It's colder,” she says. She doesn't look away from it."},
    {line:'sunrise_watch',t:'Watch it with her.',r:"Neither of you says anything until it's all the way up. “Well,” says Greta. “Now I've seen it.”"},
    {line:'sunrise_beautiful',t:'“It’s not the only thing worth looking at.”',r:"“Look at the sun,” says Greta. “You'll miss it.”"},
    {line:'sunrise_window',tags:['asks'],note:['window','Can’t see the sunrise from the bakery. Her window faces a wall.'],t:'“Can’t you see it from the bakery?”',r:"“The window faces the wall next door,” she says. “I know it's morning when the milk comes.”"}]},
  {txt:"There are fishing boats coming in already. Greta counts them. “Other people who get up,” she says.",opts:[
    {line:'boats_wave',t:'Wave to them.',r:"One of the men waves back. Greta looks pleased about it."},
    {line:'boats_hard_work',t:'“I wouldn’t want their job.”',r:"“They'd say that about mine,” she says."},
    {line:'boats_buy_fish',t:'Go and ask what they caught.',r:"You come back with two whitefish in newspaper. “That's supper,” says Greta. “Well done.”"},
    {line:'boats_mind_early',tags:['asks'],note:['quiet','Likes the early mornings. It’s the only time she has to herself.'],t:'“Do you ever mind it? Getting up at four?”',r:"“In January,” she says. “The rest of the year it's quiet, and it's mine.”"}]},
  {about:['bread'],txt:"She has brought breakfast in a cloth: two rolls, still warm. She gives you the bigger one.",opts:[
    {line:'breakfast_swap',t:'Swap them, so she has the bigger one.',r:"“I gave you that one on purpose,” she says. She eats it, though."},
    {line:'breakfast_when',t:'“You baked before you came?”',r:"“I couldn't sleep past four,” she says. “I might as well be useful.”"},
    {line:'breakfast_eat',t:'Eat it in three bites.',r:"“You didn't taste that,” says Greta. She's smiling."},
    {line:'breakfast_favorite',tags:['asks'],note:['rolls','Likes baking plain rolls best.'],t:'“What’s your favorite thing to bake?”',r:"“These,” she says. “Cakes are for customers. This is what I'd make if nobody was buying.”"}]}],
 lecture:[
  {on:'electricity',txt:"The lecturer has been talking for forty minutes. Greta's head drops, and she sits up fast. “I heard all of that,” she whispers.",opts:[
    {line:'nod_shoulder',t:'Offer her your shoulder.',r:"She's asleep before he turns the page. She snores a little. You decide not to mention it."},
    {line:'nod_quiz',t:'“What did he just say?”',chk:['hum',10],r:"“Electricity,” she says. “It was electricity last time I was awake.”"},
    {line:'nod_important',t:'“This part’s important.”',r:"“Then you listen to it,” says Greta."},
    {line:'nod_school',tags:['asks'],note:['school','Left school at thirteen to work in the bakery. Liked arithmetic.'],t:'“Did you like school?”',r:"“I liked arithmetic,” she says. “I left at thirteen. Papa needed me.”"}]},
  {on:'electricity',about:['bread'],txt:"The lecturer says that one day machines will make all our bread. Greta is suddenly wide awake.",opts:[
    {line:'machine_argue',t:'“Tell him.”',r:"She puts up her hand. “Who tastes it?” she asks. The lecturer doesn't have an answer."},
    {line:'machine_buy',t:'“You could buy one of those machines.”',r:"She opens her mouth to say no. Then she thinks about it. “How much are they?”"},
    {line:'machine_right',t:'“He’s probably right.”',r:"“He's never kneaded anything in his life,” she says."},
    {line:'machine_new_things',tags:['asks'],note:['washingup','Hates washing up more than any other work.'],t:'“Is there anything you’d want a machine for?”',r:"“Washing up,” says Greta at once. “All of it. Forever.”"}]},
  {late:1,txt:"On the way out, a woman is handing out leaflets about night classes. Greta takes one and reads it by the lamp.",opts:[
    {line:'classes_go',t:'“You should go.”',r:"“When?” says Greta. “I'd be asleep on the desk.” She folds it up and keeps it."},
    {line:'classes_what_for',t:'“What would you need that for?”',r:"“Bookkeeping,” she says. “If I had a shop.” She puts the leaflet in her pocket."},
    {line:'classes_teach_her',t:'“I could show you some bookkeeping.”',chk:['acu',12],r:"You draw two columns on the back of the leaflet. She gets it in five minutes and corrects your adding."},
    {line:'classes_which',tags:['asks'],note:['bookkeeping','Would like to learn bookkeeping. Her father keeps the accounts in his head.'],t:'“Which one would you take?”',r:"“Bookkeeping,” says Greta. “Papa keeps it all in his head. It doesn't all fit.”"}]},
  {on:'fossils',about:['brothers'],txt:"They're passing a tooth along the rows. It's as long as a bread knife. Greta holds it up to the light. “Karl would give both his shoes for this,” she says.",opts:[
    {line:'bigtooth_bring',t:'“Ask if he can come and see it.”',r:"She does it at the end, with her chin out. The professor says to bring him on Saturday. “He'll be sick,” says Greta. She means that it's good."},
    {line:'bigtooth_eat',t:'“What do you think it ate?”',r:"“Meat,” she says. She turns it over. “Look at that edge. It's better than my knife.”"},
    {line:'bigtooth_bag',t:'“It won’t fit in your bag.”',chk:['hum',10],r:"“I know,” says Greta. “I tried.”"},
    {line:'bigtooth_karl',tags:['asks'],note:['horseshoe','Her brother Karl takes the things he finds to bed with him.'],t:'“What would he do with it?”',r:"“Take it to bed,” she says. “He's got a horseshoe in there now. Fritz has to lie on the edge.”"}]},
  {on:'fossils',late:1,txt:"“Two professors,” says Greta on the steps. “They dig in the same place, and they hate each other. When one of them's finished he smashes what's left, so that the other one can't have it.” She's wide awake. “He SMASHES it!”",opts:[
    {line:'smashes_bill',t:'“What would you have done?”',r:"“Sent him a bill,” says Greta."},
    {line:'smashes_men',t:'“Men get like that.”',r:"“Papa won't lend out his ladder,” she says, thinking about it. “But he wouldn't break it.”"},
    {line:'smashes_only',t:'“It’s only old bones.”',r:"“They weigh a ton,” says Greta. “Somebody had to dig for them.”"},
    {line:'smashes_bakers',tags:['asks'],note:['herrroth','Won’t say good morning to a baker who ruined his flour sooner than give it away.'],t:'“Do bakers do that?”',r:"“Herr Roth poured lye on his old flour, so that no one would get it for nothing,” she says. “We don't say good morning to Herr Roth.”"}]},
  {on:'astronomy',txt:"He puts the moon up on the screen, as big as a house. Greta sits up. “I see that every morning,” she whispers. “It's never that close.”",opts:[
    {line:'bigmoon_more',t:'“You see it more than he does.”',r:"She thinks about that. “I do,” says Greta. “He's never up at four. Look at him.”"},
    {line:'bigmoon_seas',t:'Show her which parts they call the seas.',chk:['acu',11],r:"“Seas,” she says. “With no water in them.” She shakes her head. “Who's in charge of the names?”"},
    {line:'bigmoon_sleep',t:'“You can sleep. It’s dark.”',r:"“I'm awake,” says Greta. She's asleep before the next slide."},
    {line:'bigmoon_four',tags:['asks'],note:['atfour','Sees the lamplighter, the milk and a cat before anyone else is up.'],t:'“What else do you see at four?”',r:"“The lamplighter,” she says. “The milk. A cat who thinks he works for us.” She nods at the screen. “And that.”"}]},
  {on:'astronomy',late:1,txt:"“He says the light left that star before I was born,” says Greta. She's stopped outside with her head back. “So it's old. We're looking at old light.”",opts:[
    {line:'oldlight_price',t:'“Yesterday’s light, at today’s price.”',chk:['hum',11],r:"She laughs so hard that she has to hold on to the railing. “I'm telling Papa that one,” says Greta."},
    {line:'oldlight_pick',t:'“Find one that’s as old as you are.”',r:"“And next year I'd need a new one,” she says. But she looks for one."},
    {line:'oldlight_up',t:'“You’re up in five hours.”',r:"“I know,” says Greta. She gives it one more minute."},
    {line:'oldlight_shown',tags:['asks'],note:['onestar','Her father only knows one star. He showed it to them every night on the boat.'],t:'“Did anybody ever teach you them?”',r:"“Papa, on the boat,” she says. “He only knew one. He showed it to us every night.”"}]},
  {on:'telephone',about:['bread'],txt:"He has a telephone at each end of the stage, with a wire between them. Greta leans forward. “Could a customer order bread on that?” she whispers.",opts:[
    {line:'orderbread_ask',t:'“Stand up and ask him.”',r:"“Could a customer order bread on that?” says Greta, so that the whole hall hears it. He says that yes, madam, they could. She sits down and starts adding up."},
    {line:'orderbread_four',t:'“They’d ring you at four in the morning.”',chk:['hum',10],r:"“No,” she says. “No. Nobody talks to me at four.”"},
    {line:'orderbread_cost',t:'“It’s a hundred and twenty-five dollars a year.”',r:"Greta closes her eyes for a moment. “How many rolls is that?” she says. She works it out. She doesn't tell you."},
    {line:'orderbread_first',tags:['asks'],note:['ovenon','Her father asks her every night if the oven’s been seen to.'],t:'“Who’d ring you first?”',r:"“Papa,” says Greta. “From upstairs. He'd want to know if I'd seen to the oven.”"}]},
  {on:'telephone',late:1,about:['brothers'],txt:"“They had boys to join up the wires, at first,” says Greta, outside. “But the boys were rude to people. So now it's girls.” She nods. “Fritz would have lasted an hour.”",opts:[
    {line:'ruderboys_karl',t:'“How long would Karl last?”',r:"“He'd ask everybody who they were, and why they wanted to know,” she says. “Nobody would ever get through.”"},
    {line:'ruderboys_you',t:'“Would you do it?”',r:"“Sitting down?” says Greta. She thinks about it for half the street. “No. I'd want to join in.”"},
    {line:'ruderboys_fritz',t:'Do Fritz, answering a telephone.',chk:['hum',11],r:"She has to stop walking. “Don't,” she says. “He'll hear about it, and he'll want one.”"},
    {line:'ruderboys_worst',tags:['asks'],note:['sermonlong','Fritz told the pastor that his sermons were too long.'],t:'“What’s the rudest he’s ever been?”',r:"“He told the pastor that the sermon was longer than the bread line,” says Greta. “The pastor laughed. That made it worse.”"}]},
  {on:'arctic',about:['bread'],txt:"He's been to the Arctic. He says that they lived on hard biscuit for two winters. Greta's wide awake. “Who baked it?” she whispers.",opts:[
    {line:'hardbiscuit_hand',t:'Put your hand up, and point at her.',r:"“Who baked the biscuit?” says Greta. He has to think. “A firm in Baltimore, madam,” he says. “It broke two of my teeth.” She writes down the name."},
    {line:'hardbiscuit_yours',t:'“They should have taken yours.”',r:"“Mine would have been gone by Greenland,” she says. She's pleased."},
    {line:'hardbiscuit_cook',t:'“They could’ve used you.”',chk:['cha',10],r:"“As what?” says Greta. “As the cook,” you say. She looks at the picture of the tent for a long time. “They'd have come home fatter,” she says."},
    {line:'hardbiscuit_keep',tags:['asks'],note:['ryekeeps','Says that a good rye keeps for two weeks.'],t:'“How long does yours keep?”',r:"“The rye? Two weeks,” she says. “Three, if you've got a saw.”"}]},
  {on:'arctic',late:1,about:['you'],txt:"“The sun goes down in October, and it doesn't come up till February,” says Greta on the steps. “I'd get so much done.”",opts:[
    {line:'nosun_sleep',t:'“You’d sleep.”',r:"“For a week,” she says. “And THEN I'd get so much done.”"},
    {line:'nosun_when',t:'“How would you know when to get up?”',r:"“I'd know,” says Greta. “I've been up at four for ten years. I don't need the sun for it.”"},
    {line:'nosun_with',t:'“I’d come with you.”',r:"“You'd want a lamp,” she says. “And you'd want to talk.” She takes your arm. “All right.”"},
    {line:'nosun_first',tags:['asks'],note:['behindovens','Hasn’t been able to clean behind the ovens since they moved in. It bothers her.'],t:'“What would you do first?”',r:"“Clean behind the ovens,” says Greta. She doesn't have to think. “Nobody's seen it since we moved in.”"}]}],
 dig:[
  {txt:"You find a stone with a shell pressed into it. Greta turns it over. “How old?” she asks.",opts:[
    {line:'fossil_explain',t:'Explain how it got there.',chk:['acu',12],r:"“So this was all under the sea,” she says. “And now it's Chicago.”"},
    {line:'fossil_older_than_bread',t:'“Older than bread.”',r:"“Nothing's older than bread,” says Greta. Then she thinks about it."},
    {line:'fossil_dont_know',t:'“I’ve no idea.”',r:"“Good,” she says. “I thought it was only me.”"},
    {line:'fossil_keep',tags:['asks'],note:['karlstones','Her brother Karl collects stones.'],t:'“What will you do with it?”',r:"“Karl collects them,” she says. She puts it in her pocket. “He'll say he found it.”"}]},
  {late:1,txt:"The wind comes off the lake. Greta has stopped looking at the stones and is stamping her feet.",opts:[
    {line:'wind_go',t:'“Let’s go and get warm.”',r:"“Yes,” says Greta. She's ten steps ahead of you before you finish saying it."},
    {line:'wind_coat',t:'Put your coat around her.',r:"“You'll freeze,” she says. She keeps it, and walks faster so that you won't."},
    {line:'wind_five_minutes',t:'“Five more minutes.”',r:"“You said that ten minutes ago,” says Greta."},
    {line:'wind_where',tags:['asks'],note:['warmth','Would rather be somewhere warm.'],t:'“Where would you rather be?”',r:"“Next to an oven,” she says. “I never thought I'd say it on a day off.”"}]},
  {txt:"An old man farther along the shore is filling a sack with coal washed up from the boats. Greta watches him.",opts:[
    {line:'coal_help',t:'Go and help him.',r:"It takes a quarter of an hour. He gives Greta the biggest piece to say thank you."},
    {line:'coal_clever',t:'“That’s clever.”',r:"“It's cold, that's what it is,” she says. “But yes.”"},
    {line:'coal_allowed',t:'“Is that allowed?”',r:"“Who's going to stop him?” says Greta."},
    {line:'coal_ever',tags:['asks'],note:['firstwinter','Gathered coal by the lake with her father, their first winter here.'],t:'“Did you ever have to do that?”',r:"“The first winter,” she says. “Papa carried it, and I found it.”"}]}],
 races:[
  {txt:"The man next to you has bet a month's pay on a horse called Sure Thing. It's coming last.",opts:[
    {line:'surething_sorry',t:'“Somebody should have warned him.”',r:"“About the name?” says Greta. “Yes.”"},
    {line:'surething_bad_luck',t:'“Bad luck.”',r:"“That's not luck,” she says. “That's what he does with money.”"},
    {line:'surething_cheer',t:'Cheer for it anyway.',chk:['ner',10],r:"You shout until it finishes. It still comes last. Greta is shouting too."},
    {line:'surething_ever_bet',tags:['asks'],note:['matchsticks','Only ever plays for matchsticks. She has four hundred.'],t:'“Have you ever bet on anything?”',r:"“Matchsticks,” she says. “At Skat. I've got four hundred.”"}]},
  {txt:"They're leading the horses out. Greta looks at them the way she looks at flour, slowly and from both sides.",opts:[
    {line:'paddock_pick',t:'“Which one?”',r:"“That one,” she says. “She's the only one who's paying attention.” The horse comes second."},
    {line:'paddock_favorite',t:'“The papers like the gray.”',r:"“The papers don't have to feed it,” says Greta."},
    {line:'paddock_know',t:'Tell her what to look for in a horse.',chk:['acu',12],r:"You show her the legs and the shoulders. She nods. “It's the same as hiring somebody,” she says."},
    {line:'paddock_horse',tags:['asks'],note:['otto','Had a delivery horse called Otto. He bit everybody but her.'],t:'“Did you ever have a horse?”',r:"“For the delivery cart,” she says. “Otto. He knew every street, and he bit everybody but me.”"}]},
  {txt:"A woman goes by in a hat with a whole bird on it. Greta watches it go. “How does she get through a door?” she says.",opts:[
    {line:'bird_sideways',t:'“Sideways.”',chk:['hum',11],r:"Greta laughs out loud, and the woman turns around. The bird turns with her."},
    {line:'bird_expensive',t:'“That must have cost something.”',r:"“More than the bird did,” says Greta."},
    {line:'bird_would_suit',t:'“It would suit you.”',r:"“It would not,” says Greta firmly."},
    {line:'bird_wear',tags:['asks'],note:['shoes','Has never had a pair of new shoes.'],t:'“What would you wear, if you could have anything?”',r:"“Shoes,” she says. “Good ones. That nobody else had first.”"}]}],
 show:[
  {txt:"A juggler drops a plate, and it breaks. The whole theater groans. Greta doesn't.",opts:[
    {line:'juggler_clap',t:'Clap for him.',r:"Greta joins in, and then a few more people do. The juggler bows to your row."},
    {line:'juggler_plates',t:'“That’s one less to wash.”',chk:['hum',11],r:"She laughs before she can stop herself. “That's what I was thinking,” she says."},
    {line:'juggler_practice',t:'“He should have practiced.”',r:"“He did,” she says. “You can practice all year and still drop one.”"},
    {line:'juggler_drop',tags:['asks'],note:['dropped','Dropped a wedding cake down the front steps when she was fifteen.'],t:'“What’s the worst thing you ever dropped?”',r:"“A wedding cake,” says Greta. “Down the front steps. I was fifteen.” She's able to laugh about it now."}]},
  {txt:"The comic is doing a German baker, with a big stomach and a bad accent. People are laughing. Greta has gone quiet.",opts:[
    {line:'comic_leave',t:'“Do you want to go?”',r:"“No,” she says. “I paid attention to him. He can look at me.” She stares until he moves on to the Irish."},
    {line:'comic_heckle',t:'Shout that you’ve met a better baker.',chk:['ner',12],r:"People turn around. The comic loses his place. Greta slides down in her seat, delighted."},
    {line:'comic_joke',t:'“It’s only a joke.”',r:"“I know what it is,” she says."},
    {line:'comic_happen',tags:['asks'],note:['accent','Customers make fun of the family’s German accent sometimes.'],t:'“Do people do that to you?”',r:"“At the counter, sometimes,” she says. “I give them the end of the loaf.”"}]},
  {txt:"In the interval, half the audience goes outside for air. Greta stays in her seat. “I'll lose it if I get up,” she says.",opts:[
    {line:'interval_stay',t:'Stay with her.',r:"You talk about nothing much until the lights go down. She has forgotten to be tired."},
    {line:'interval_lemonade',t:'Fetch her a lemonade.',r:"You're back before the curtain. She drinks it in one go. “You're quick,” she says."},
    {line:'interval_air',t:'“I’m going out for some air.”',r:"When you get back she has your seat covered with her coat. “Three people asked for it,” she says."},
    {line:'interval_favorite',tags:['asks'],note:['thedog','Liked the trained dog best of the whole show.'],t:'“Which was the best so far?”',r:"“The dog,” says Greta. “He's the only one who's enjoying himself.”"}]}],
 opera:[
  {txt:"The soprano holds a note for so long that people start looking at each other. Greta has stopped breathing.",opts:[
    {line:'note_watch',t:'Don’t say a word.',r:"It ends. Greta lets out her breath. “Nobody coughed,” she says. “Not one person.”"},
    {line:'note_count',t:'“I counted twenty seconds.”',r:"“Twenty-two,” says Greta. She was counting as well."},
    {line:'note_loud',t:'“She’s very loud.”',r:"Greta doesn't answer. She doesn't look at you for some time."},
    {line:'note_could_you',tags:['asks'],note:['cellar','Sings opera in the bakery cellar with the door shut.'],t:'“Could you do that?”',r:"“Half of it,” she says. “In the cellar, with the door shut.”"}]},
  {txt:"In the interval a woman in diamonds looks at Greta's hands, and then away. Greta puts them behind her back.",opts:[
    {line:'hands_take',t:'Take her hand, where the woman can see it.',r:"Greta lets you. She holds on quite hard until the bell goes."},
    {line:'hands_ignore',t:'“Never mind her.”',r:"“I don't,” says Greta. She does, a little."},
    {line:'hands_gloves',t:'“You could wear gloves.”',r:"“They're clean,” she says. She doesn't say anything else until the curtain."},
    {line:'hands_burns',tags:['asks'],note:['burns','Can say how she got every burn on her hands.'],t:'“How did you get that one?”',r:"“Christmas,” she says, bringing her hand out again. “Forty stollen and one bad cloth.” She shows you two more."}]},
  {late:1,txt:"The hero has been dying for ten minutes, and he's still singing. Greta wipes her eyes, quickly, with the back of her hand.",opts:[
    {line:'dying_handkerchief',t:'Give her your handkerchief and keep looking at the stage.',r:"She takes it. You both watch the hero. “It's hot in here,” she says."},
    {line:'dying_still',t:'“He’s taking his time.”',chk:['hum',12],r:"She laughs and cries at once and hits you on the arm. “Shh,” she says."},
    {line:'dying_crying',t:'“Are you crying?”',r:"“No,” says Greta. She turns so you can't see."},
    {line:'dying_why',tags:['asks'],note:['germanopera','Understands all the words when the opera is in German.'],t:'“What’s he singing about?”',r:"“He's telling her not to wait for him,” she says. “She will, though. You can hear it.”"}]}]
};
SENT_AWAY.greta={txt:"Greta comes down in the good shoes. She looks you over from the hat down. “I work in flour from four in the morning,” she says, “and look at me.” She's spotless.",
 sorry:"“Yes,” she says. “I did.” She waits a second longer than she has to before she shuts the door.",work:"“And I came from where?” says Greta. The good shoes go back up the stairs.",go:"From the upstairs window, Fritz: “GRETA! He's LEAVING!” “Good,” says Greta."};
VIEWS.greta={
 ice:{about:['bread'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. Greta finishes hers in four bites. “The cream's been stretched,” she says. She'd know.",opts:[
   {line:'at_ice_stretched',t:'Taste yours again. “You’re right. It’s mostly ice.”',r:"“It is ALL ice,” says Greta. “And they charge for it!” She's enjoying herself."},
   {line:'at_ice_how',t:'“How do you stretch cream?”',r:"“Milk,” she says. “And a straight face.”"},
   {line:'at_ice_same',t:'“I can’t taste any difference.”',r:"She looks at you sadly, and finishes yours as well."}]},
 dawn:{about:['bread'],txt:"The lakefront at dawn, empty and gray and enormous. Greta is the only person in Chicago who isn't yawning. “This is late,” she says.",opts:[
   {line:'at_dawn_missed',t:'“What have I missed?”',r:"“The rye,” says Greta. “The first rolls. A fight about the yeast.”"},
   {line:'at_dawn_three',t:'“I got up at three, so as not to be last.”',chk:['hum',11],r:"“Liar,” she says. She has a look at your eyes, to see if it's true."},
   {line:'at_dawn_yawn',t:'Yawn.',r:"It gets her too, in the end. She's furious about it."}]},
 lecture:{
  electricity:{about:['you'],txt:"A packed public lecture on electricity, gaslight hissing overhead. Greta is asleep before the second slide, bolt upright, with her eyes half open. She's plainly done this in church.",opts:[
    {line:'at_elec_let',t:'Let her sleep.',r:"She wakes when they clap. “Good,” she says. “Very clear.”"},
    {line:'at_elec_coat',t:'Put your coat round her.',r:"She pulls it up to her chin. When she wakes up she doesn't give it back."},
    {line:'at_elec_nudge',t:'Nudge her awake.',r:"“I was listening,” says Greta. She was not."}]},
  fossils:{about:['you'],txt:"A packed public lecture on fossils, gaslight hissing overhead. There's a leg bone on the table that's taller than Greta. She looks at it with interest. Then she's asleep, sitting up.",opts:[
    {line:'at_foss_good',t:'Wake her for the good part.',r:"She looks at the good part. “It's another leg,” says Greta."},
    {line:'at_foss_rest',t:'Let her sleep through the rest.',r:"She wakes up when the chairs scrape. “What did it die of?” she says."},
    {line:'at_foss_whisper',t:'Whisper the whole lecture to her anyway.',r:"“Stop buzzing,” says Greta, with her eyes shut."}]},
  astronomy:{about:['you'],txt:"A packed public lecture on the stars. They've put the lamps out, so that he can show his slides. “It's dark,” says Greta happily. It's the last thing she says for half an hour.",opts:[
    {line:'at_stars_hat',t:'Hold her hat for her.',r:"She wakes up with a start, and feels for it, and finds your hand."},
    {line:'at_stars_moon',t:'Wake her for the moon.',r:"“I've seen it,” she says. “I see it every day, on the way down to the ovens.”"},
    {line:'at_stars_missing',t:'“You’re missing it!”',r:"Somebody shushes you. Greta sits up. “I'm awake,” she tells them."}]},
  telephone:{about:['bread'],txt:"A packed public lecture on the telephone, gaslight hissing overhead. Greta's asleep before he's got the lid off. Then the bell goes, and she's on her feet. “The rolls,” she says, to four hundred people.",opts:[
    {line:'at_phone_burning',t:'“They’re not burning. Sit down.”',r:"She sits down. “They'd better not be,” says Greta."},
    {line:'at_phone_kind',t:'Stand up too. “What kind?”',chk:['hum',11],r:"“Rye,” she says. Four hundred people laugh. So does she, a second later."},
    {line:'at_phone_stranger',t:'Pretend you don’t know her.',r:"She sits down by herself. “I saw that,” says Greta."}]},
  arctic:{about:['you'],txt:"A packed public lecture on the Arctic, gaslight hissing overhead. He says how cold it was, for a long time. Greta has put your coat on over hers. She's awake, but only just.",opts:[
    {line:'at_arctic_keep',t:'“Keep it.”',r:"“I was going to,” she says."},
    {line:'at_arctic_shiver',t:'Shiver, as loudly as you can.',chk:['hum',11],r:"She holds one side of the coat open. “Come on, then,” says Greta."},
    {line:'at_arctic_cold',t:'“I’m cold too, you know.”',r:"“You should have brought two,” she says."}]}},
 dig:{about:['you'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. “Rocks,” says Greta. She looks at one. She looks at you. “You wanted to show me rocks.”",opts:[
   {line:'at_dig_watch',t:'“I wanted you to see me dig.”',r:"“Dig, then,” she says. She sits down to watch."},
   {line:'at_dig_shell',t:'“There’s a shell in that one.”',r:"She turns it over. “Hm,” says Greta. “So there is.” She puts it in her pocket."},
   {line:'at_dig_dislike',t:'“You don’t like rocks?”',r:"“I like them under a house,” says Greta."}]},
 races:{about:['you'],txt:"Washington Park on race day: silks, dust, ten thousand people shouting. Greta watches a man lose a week's pay in two minutes and shakes her head. But when they come round the turn she's on her toes.",opts:[
   {line:'at_races_which',t:'“Which one are you shouting for?”',r:"“I'm not shouting,” says Greta. She was. “The brown one.”"},
   {line:'at_races_lift',t:'Lift her up, so that she can see.',chk:['mig',11],r:"“Put me DOWN,” she says. Not until they're past the post, though."},
   {line:'at_races_bet',t:'“You’d like to bet. Admit it.”',r:"“A week's pay?” she says. “I know how many loaves that is.”"}]},
 show:{about:['you'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Greta doesn't clap for the tenor. She claps for the dog until her hands hurt.",opts:[
   {line:'at_show_clap',t:'Clap for the dog too.',r:"“He WORKS,” says Greta. “Did you see? He never stopped.”"},
   {line:'at_show_tenor',t:'“What was wrong with the tenor?”',r:"“He only stood there,” she says."},
   {line:'at_show_only',t:'“It’s only a dog.”',r:"“It's the only one up there that's trying,” says Greta."}]},
 opera:{about:['you'],txt:"The opera house: two gallery seats, gilt and velvet far below you. “I'm only here for the chairs,” Greta says. Then the music starts, and she takes hold of your sleeve and doesn't say another word until the curtain.",opts:[
   {line:'at_opera_quiet',t:'Don’t say a word either.',r:"At the curtain she looks down, and sees that she's still got your sleeve. She lets it go, and smooths it flat."},
   {line:'at_opera_chairs',t:'“How were the chairs?”',r:"She has to think what you mean. “Hard,” says Greta. She wipes her eyes with her wrist."},
   {line:'at_opera_story',t:'Whisper what’s happening in the story.',r:"“Shh,” she says. “I can hear it.”"}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.greta={
 h:[{no:[],txt:"“You've a good face,” Greta says. “That's no reason. I've seen good crust on a raw loaf.”"},{no:[],txt:"“Don't stand there looking like that,” says Greta. “I'm trying to think. Papa would like your shoulders. I want to know what's behind them.”"}],
 c:[{no:[],txt:"“You talk sense,” Greta says. “Plenty of people talk sense. I want to see if you turn up.”"},{no:[],txt:"“I like talking to you,” she admits. “I don't know yet what you're like when you're tired.”"}],
 f:[{no:[],txt:"“You make me laugh,” says Greta. “So does Fritz. I wouldn't have him call on me.”"},{no:[],txt:"“It's easy to be funny,” Greta says. “Is there somebody under it who gets up in the morning?”"}],
 none:[{no:[],txt:"“I don't know you,” says Greta. “I know what you order.”"}]
};
AWAY.greta={where:()=>'Works her family\'s bakery on the North Side, mornings, Monday to Saturday.',
 learn:["fritz", "Her little brother Fritz is always in trouble."],
 who:"“Greta Hoffmann,” she says. “The bakery on the North Side. That was my brother Fritz who just went by in somebody else's hat.”",
 end:"Greta gets to her feet and picks up the basket. “I should find Fritz before somebody else does,” she says.",
 yes:"“Sunday, after church,” says Greta. “Papa will be home. Don't be late. Papa hates late.”",
 bye:"“Good day,” says Greta. She's already shouting for Fritz.",
 hello:[
   {line:'hello_whose_hat',t:'“Whose hat was it?”',r:"“The pastor's,” says Greta. She shuts her eyes for a second. “I'd know it anywhere.”"},
   {line:'hello_catch_him',t:'“Shall I catch him?”',r:"“You'd never,” she says. “But thank you. Nobody offers.”"},
   {line:'hello_firm_hand',t:'“He wants a firm hand.”',r:"“He's got mine,” says Greta."}],
 spots:{
  "Independence Day":{corner:'longtable',first:"A band is playing something loud and patriotic in the beer garden. At the end of a long table sits a fair-haired young woman with a basket on her lap and flour still on one cuff, as if nobody had told her she could stop.",
   again:"Greta's at the end of the long table with a basket on her lap. She's keeping time to the band with one finger and would deny it.",
   opts:[
     {line:'away_no_bread',t:'“You’ve still got flour on your cuff.”',r:"She looks. “I baked until ten,” she says. “People eat on holidays. It's most of what they do.”"},
     {line:'away_carry_basket',t:'Offer to hold the basket.',r:"“It's empty,” says Greta. She lets you hold it anyway."},
     {line:'away_enjoy_yourself',t:'“You’re supposed to be enjoying yourself.”',r:"“I am,” she says. “This is what it looks like.”"}]},
  Christmas:{corner:'skaters',look:'The fair-haired woman at the edge, with a basket',first:"The pond is thick with skaters. At the edge stands a fair-haired young woman with a basket on her arm, watching one small boy the way you'd watch a pot.",
   again:"Greta's at the edge of the pond with a basket on her arm, watching Fritz skate the way you'd watch a pot.",
   opts:[
     {line:'away_you_skate',t:'“I’ll hold the basket. You go and skate.”',r:"She looks at the ice for rather a long time. “Ten minutes,” says Greta. She takes twenty."},
     {line:'away_any_good',t:'“Is he any good?”',r:"“He thinks so,” says Greta. You both watch. He falls down. He gets up as if he'd meant to."},
     {line:'away_boys_bounce',t:'“He’ll be all right. Boys bounce.”',r:"“That one doesn't,” she says. “I've seen him land.”"}],
   end:"Greta puts the basket back on her arm. “I should get Fritz home before he goes through,” she says."}}
};
