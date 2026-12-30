/* ---------- Eleanor ---------- */
const E_TOPICS=[
 {no:['watching','dance'],about:['away'],txt:[{no:['away'],txt:"She's on a bench with a dog-eared travel book."},
   {no:[],txt:"A dog-eared travel book is sticking out of Eleanor's bag. She sees you looking. “I was up half the night with it.”"}],opts:[
   {line:'where_would_you_go_first',to:'a',tags:['asks'],note:['travel','Reads travel books constantly. Cairo first, then Constantinople, then everywhere.'],t:'“Where would you go first?”',r:"“Cairo. Then Constantinople. Then everywhere.”"},
   {line:'talk_about_the_pyramids_as',to:'a',t:'Talk about the pyramids as if you’d read everything.',chk:['acu',12],r:"She forgets the book entirely. “Go on.”"},
   {line:'travels_dangerous_for_a_woman',to:'b',t:'“Travel’s dangerous for a woman.”',r:"“So is boredom.” She turns away."},
   {line:'ive_never_left_illinois',to:'b',t:'“I’ve never left Illinois.”',r:"“Then we're both prisoners.”"}],
  tree:{
   a:{txt:"She finds you the page with the map. There's a pencil line across it. It goes over two mountain ranges and a bit of the sea. “It's quicker,” says Eleanor.",opts:[
     {line:'maproute_how',t:'“How do you get over the mountains?”',r:"“On something with a BELL,” she says."},
     {line:'maproute_follow',t:'Follow the line with your finger, all the way.',r:"She does it with you. She tells you what you'd be eating. Your hands get to Constantinople at the same time."},
     {line:'maproute_wrong',t:'“That’s a river.”',r:"“Then we'll be WET,” says Eleanor."}]},
   b:{txt:"“The man who wrote this was dreadfully dull,” says Eleanor. “He's in the middle of Persia, and he's worrying about his collars. I'd have done it so much better.”",opts:[
     {line:'collars_write',t:'“Write your own.”',r:"“With no collars in it at all,” she says. She's stopped being cross."},
     {line:'collars_fair',t:'“They might have been good collars.”',r:"“He mentions them on forty-one PAGES,” says Eleanor."},
     {line:'collars_sense',t:'“You’d need to plan, going that far.”',r:"“That's what HE thought,” she says."}]}}},
 {when:w=>season()!==3,about:['dares'],no:['away'],txt:"She's wrestling a slipped chain back onto her bicycle, grease to the wrists.",opts:[
   {line:'help_her_get_it_back',to:'a',t:'Help her get it back on.',chk:['mig',10],r:"It goes on with a clank. She high-fives you with a greasy hand."},
   {line:'take_it_from_her_and',to:'b',t:'Take it from her and fix it yourself.',r:"“I was doing that.” She takes it back, and gets it on herself."},
   {line:'hand_her_your_handkerchief',to:'a',t:'Hand her your handkerchief.',r:"She gets the chain on, and ruins the handkerchief cheerfully."},
   {line:'youre_getting_grease_everywhere',to:'b',t:'“You’re getting grease everywhere.”',r:"“That's what it's for,” she says, and gets it on."},
   {line:'who_taught_chain',to:'a',tags:['asks'],note:['handy','Not afraid of grease. Taught herself to fix the bicycle by taking it apart.'],t:'“Who taught you to do that?”',r:"“Nobody. I took it apart to see how it went, and then I had to get home.” The chain goes on with a clank."}],
  tree:{
   a:{txt:"Eleanor spins the pedal and listens to it, with her head on one side. “Hear that? She's happy,” she says. There's a black stripe right across her nose.",opts:[
     {line:'stripe_tell',t:'“You’ve got a stripe.”',r:"“Is it a good one?” says Eleanor. She looks at herself in the bell. She leaves it on."},
     {line:'stripe_match',t:'Put one on your own nose.',r:"She stares at you. It's the first time you've ever seen her with nothing to say. “We're a REGIMENT,” says Eleanor."},
     {line:'stripe_listen',t:'“What does she sound like when she’s not happy?”',r:"“Like Father,” she says."}]},
   b:{txt:"The chain comes off again as soon as she sits on it. Eleanor looks up at the sky for a moment. “One more time,” she says, between her teeth.",opts:[
     {line:'onemore_hold',t:'Hold the back wheel, and let her do it.',r:"It goes on. It stays on. “WE did it,” says Eleanor. She says it with great emphasis."},
     {line:'onemore_cheer',t:'“Three cheers for the chain.”',r:"“It's not getting any cheers from ME,” she says. But she's grinning."},
     {line:'onemore_shop',t:'“There’s a man on Clark Street who fixes these.”',r:"“He charges me double, and he calls me ‘missy,’” says Eleanor."}]}}},
 {no:['seated'],about:['mother'],txt:"“Mother's planning another dinner,” she groans. “Six courses and a banker's son.”",opts:[
   {line:'sounds_dreadful',to:'a',t:'“Sounds dreadful.”',r:"“You have no idea.”"},
   {line:'a_bankers_son_sounds_like',to:'b',t:'“A banker’s son sounds like a good catch.”',r:"“Then you marry him.”"},
   {line:'ill_send_a_telegram_bankers',to:'a',t:'“I’ll send a telegram: banker’s son fallen in a hedge.”',chk:['hum',11],r:"She laughs so hard she has to sit down."},
   {line:'could_i_come',to:'b',t:'“Could I come?”',r:"“Mother would have you shot.”"},
   {line:'how_many_dinners',to:'b',tags:['asks'],note:['mother','Her mother wants her married to old money. Eleven dinners so far. She’s keeping the place cards to burn.'],t:'“How many of these have there been?”',r:"“Eleven. I've kept the place cards.” She brightens. “I'm going to burn them.”"}],
  tree:{
   a:{txt:"“They put me next to the salt,” says Eleanor. “So that I'll have to talk to everybody. I've started giving them all different names. I'm Beatrice, down one side.”",opts:[
     {line:'beatrice_like',t:'“What’s Beatrice like?”',r:"“Very devout,” she says. “She's thinking of taking the veil. It puts them off their fish.”"},
     {line:'beatrice_meet',t:'“Good evening, Beatrice.”',chk:['hum',10],r:"“Bless you, my son,” says Eleanor. You can't either of you keep it up."},
     {line:'beatrice_lonely',t:'“It sounds lonely.”',r:"“It IS,” she says, and looks amazed. “With eighteen people. Isn't that funny?”"}]},
   b:{txt:"“The worst of it is the gloves,” says Eleanor. “They go up to HERE. You can't pick anything up. You're not meant to. That's what they're for.”",opts:[
     {line:'longgloves_off',t:'“Take them off.”',r:"“At TABLE?” she says. She looks down at her bare hands and wiggles them. “I might. I just might.”"},
     {line:'longgloves_pea',t:'“How do you eat a pea?”',r:"“You don't,” says Eleanor. “You admire it.”"},
     {line:'longgloves_nice',t:'“I’ll bet you look very fine in them.”',r:"“I look like a CANDLE,” she says."}]}}},
 {when:w=>!hasNote(w,'bold'),no:['watching','dance','races','alone'],about:['dares'],txt:"“Have you ever been to the races at Washington Park?” Her eyes are very bright.",opts:[
   {line:'never_take_me',to:'a',t:'“Never. Take me.”',r:"“I might.”"},
   {line:'ive_a_tip_on_a',to:'a',t:'“I’ve a tip on a horse for Saturday.”',chk:['ner',11],r:"“Tell me EVERYTHING.”"},
   {line:'gamblings_a_fools_game',to:'b',t:'“Gambling’s a fool’s game.”',r:"“Then I'm a fool. A happy one.”"},
   {line:'ive_played_the_faro_tables',to:'a',t:'“I’ve played the faro tables.”',req:()=>S.gamN>0,r:"“Scandalous.” She sounds thrilled."},
   {line:'what_like_races',to:'b',tags:['asks'],note:['races','Loves the races at Washington Park, because nobody knows how they’ll end.'],t:'“What do you like about them?”',r:"“That nobody KNOWS,” says Eleanor. “Everything else in my life is decided by lunch.”"}],
  tree:{
   a:{txt:"“At the races you have to go down to the rail,” says Eleanor. “Right down. You get mud in your teeth. You can hear them BREATHE.”",opts:[
     {line:'rail_mud',t:'“I’ll bring a toothbrush.”',r:"“You're PERFECT,” she says. Then she hears it, and drops her bag."},
     {line:'rail_want',t:'“I can hear them now.”',r:"Eleanor's gone quiet, listening. You can both hear them. It's a delivery van."},
     {line:'rail_seats',t:'“Aren’t there seats?”',r:"“There are SEATS,” says Eleanor, “for people who want to have been.”"}]},
   b:{txt:"“I lost four dollars there once,” she says. “All on one horse. I'd never been so happy in my life. I'd CHOSEN it, you see.”",opts:[
     {line:'chosen_see',t:'“I do see.”',r:"“I thought you might,” says Eleanor. She sounds quite shy about it."},
     {line:'chosen_horse',t:'“What was the horse called?”',r:"“Prudence,” she says."},
     {line:'chosen_four',t:'“Four dollars is four dollars.”',r:"“It isn't, though,” says Eleanor. “Not when it's the first four.”"}]}}},
 {when:()=>liking('eleanor')>=TUNING.unlock.level8&&S.roster.includes('vivienne')&&!S.women.vivienne.met&&!S.flags.vivIntro,about:['mother'],no:['away'],txt:"“You'd hate my friend Vivienne Ashford,” she says. “Or she'd hate you. She hates everyone. Prairie Avenue royalty. Sits in the family box at the opera every Wednesday and Saturday like a marble statue.”",opts:[
   {line:'introduce_me_sometime',to:'a',t:'“Introduce me sometime.”',tags:['lasting'],fx:()=>{S.flags.vivIntro=1},r:"“If you're brave. I'll tell her you're harmless.”"},
   {line:'she_sounds_lonely',to:'b',t:'“She sounds lonely.”',tags:['lasting'],fx:()=>{S.flags.vivIntro=1},r:"Eleanor looks at you, surprised. “...She is, rather. I'll introduce you. Mention my name at the opera.”"},
   {line:'im_only_interested_in_you',to:'a',t:'“I’m only interested in you.”',chk:['cha',12],r:"She goes pink and looks away."},
   {line:'never_heard_of_her',to:'a',t:'“Never heard of her.”',r:"“You will.”"},
   {line:'how_friends',to:'b',tags:['asks'],note:['vivienne','Knows Vivienne Ashford of Prairie Avenue. They were sent out of the same dancing class.'],t:'“How did you two get to be friends?”',r:"“We were both sent out of the same dancing class. I was laughing. She wasn't.”"}],
  tree:{
   a:{txt:"“Vivienne's the only person I know who can be rude with just her eyebrows,” says Eleanor. “I've tried it. Mother asked if I'd got something in my eye.”",opts:[
     {line:'eyebrows_show',t:'“Show me.”',r:"It's terrible. It uses her whole face. “Was that rude?” she says. You tell her you were cut to the quick."},
     {line:'eyebrows_no',t:'“You haven’t got it in you.”',r:"“I HAVEN'T,” says Eleanor. “I've tried and tried. I just end up liking them.”"},
     {line:'eyebrows_friend',t:'“You’re fond of her.”',r:"“I'd fight a bear for her,” she says. “She'd tell me I was holding it wrong.”"}]},
   b:{about:['dares'],txt:"“When we were ten she fell in our pond,” says Eleanor. “In white. She got up and said, ‘How tiresome,’ and then she laughed for an hour. I've been trying to get her back in a pond ever since.”",opts:[
     {line:'pond_her',t:'“You’re good for her.”',r:"“Do you think so?” she says. “I always think I must be exhausting.”"},
     {line:'pond_push',t:'“Push her.”',r:"“I've THOUGHT of it,” says Eleanor. “There's one at the opera house. With a nymph.”"},
     {line:'pond_grown',t:'“People grow up.”',r:"“That's what's the matter with them,” she says."}]}}},
 {no:[],about:['dares'],txt:"“I climbed out of the window last night,” says Eleanor. “And then I couldn't get back in. I sat in the pear tree till six.”",opts:[
   {line:'pear_why',to:'a',t:'“What did you go out for?”',r:"“A cat was singing,” she says. “I wanted to see who to.”"},
   {line:'pear_view',to:'a',t:'“How was the view?”',r:"“SPLENDID,” says Eleanor. “I could see into the Hendersons'. He sleeps in a hat.”"},
   {line:'pear_cold',to:'b',t:'“You must have frozen.”',r:"“I put my feet up my own sleeves,” she says. “You wouldn't think they'd fit.”"},
   {line:'pear_often',to:'b',tags:['asks'],note:['window','Climbs out of her window at night when she can’t sleep.'],t:'“Do you do that often?”',r:"“When I can't sleep,” says Eleanor. “It's the ceiling. It's got the same rose on it as when I was four.”"}],
  tree:{
   a:{txt:"“The milkman found me,” she says. “I said good morning. He said good morning. He passed me up a pint and went on. I think he sees a good deal.”",opts:[
     {line:'milkman_friend',to:'a2',t:'“He sounds like a good man to know.”',r:"“I'm going to give him a present,” says Eleanor. “What would you give a man who's never told?”"},
     {line:'milkman_drink',to:'a2',t:'“What did you do with the milk?”',r:"“I DRANK it,” she says. “In a TREE.” It was plainly the high point of her year."},
     {line:'milkman_talk',to:'z',t:'“He’ll tell the whole street.”',r:"“Then the whole street will have a nice breakfast,” says Eleanor. She doesn't tell you the rest of it."}]},
   b:{txt:"“It's so QUIET out there,” she says. “In the house it's quiet too, but it's a different kind. It's the kind where someone's about to say something.”",opts:[
     {line:'quiet_know',to:'b2',t:'“I know that kind.”',r:"Eleanor looks at you, and for once she doesn't rush on. “Do you?” she says. “It's horrid, isn't it?”"},
     {line:'quiet_break',to:'b2',t:'“Drop a tray.”',chk:['hum',10],r:"“I HAVE dropped a tray,” she says. “It only works for a minute.”"},
     {line:'quiet_door',to:'z',t:'“There’s a front door, you know.”',r:"“That's got Father in it,” says Eleanor."}]},
   a2:{txt:"“I nearly fell asleep up there,” says Eleanor. “I tied myself on with my sash. I thought that was rather sensible.”",opts:[
     {line:'sash_sensible',to:'z',t:'“It’s the most sensible thing I’ve ever heard you say.”',r:"“Don't tell anyone,” she says. “They'd start expecting it.”"},
     {line:'sash_next',to:'z',t:'“Throw a stone at my window next time.”',chk:['ner',11],r:"She stops dead. “Would you come?” says Eleanor. You say you would. “In your nightshirt?” In your nightshirt."}]},
   b2:{txt:"“I think I'd have been all right if I'd had a brother,” she says. “Father could have been disappointed in both of us. We could have taken turns.”",opts:[
     {line:'turns_mine',to:'z',t:'“You can have a turn off. I’ll be disappointing for a while.”',r:"She laughs so hard that she gets the hiccups. “Oh, would you? You're so KIND,” says Eleanor."},
     {line:'turns_his',to:'z',t:'“It’s his loss.”',r:"“It is rather, isn't it?” says Eleanor. She doesn't sound sure. She sounds as if she'd like to be."}]},
   z:{about:['dares','you'],txt:"“Anyway, it's a very good tree,” says Eleanor. “I do recommend it. You can see Mr. Henderson asleep in his hat.”",opts:[
     {line:'goodtree_room',t:'“Is there room for two?”',r:"“If you don't mind being tied on,” she says. “I've got a sash.”"},
     {line:'goodtree_hat',t:'“I’ll wear a hat. So Mr. Henderson won’t feel odd.”',r:"“He'd never know!” says Eleanor. “We'd know, though.”"},
     {line:'goodtree_ladder',t:'“I’ll bring a ladder.”',r:"“You could leave it there,” she says. She's thinking about it hard."}]}}},
 {no:[],about:['away','mother'],txt:"“We've a great-aunt nobody mentions,” says Eleanor. “Great-Aunt Hester. There's a gap on the wall where her picture used to be. It's in the attic, behind the bath. I've been asking the cook.”",opts:[
   {line:'hester_do',to:'a',t:'“What did she do?”',r:"“She went to Egypt,” she says. “With a GEOLOGIST. She wasn't even married to him.”"},
   {line:'hester_alive',to:'b',t:'“Is she still alive?”',r:"“That's just it!” says Eleanor. “I think she MUST be. They stop talking when I come in.”"},
   {line:'hester_you',to:'a',t:'“You take after her.”',r:"“That's what the cook said,” she says. “She said it as if she'd burned something.”"},
   {line:'hester_picture',to:'b',tags:['asks'],note:['hester','Has a great-aunt Hester who went to Egypt. The family won’t speak of her.'],t:'“What’s she like, in the picture?”',r:"“She's got my chin,” says Eleanor. “I've been up to look. She looks as if someone had just told her not to go to Egypt.”"}],
  tree:{
   a:{txt:"“Hester sent a stuffed crocodile home from Egypt,” she says. “Father was nine. He CRIED when they threw it out. The cook remembers it. Father!”",opts:[
     {line:'croc_father',to:'a2',t:'“So he wasn’t always against everything.”',chk:['cha',10],r:"Eleanor hadn't thought of that. You watch her think of it. “No,” she says. “I suppose he had a crocodile once.”"},
     {line:'croc_name',to:'a2',t:'“What was it called?”',r:"“Gladstone,” says Eleanor. She has to hold on to you."},
     {line:'croc_right',to:'z',t:'“I’d have thrown it out.”',r:"“You would NOT,” she says, shocked."}]},
   b:{txt:"“If she's alive she's seventy,” says Eleanor. “She might be anywhere. She might be on a CAMEL.”",opts:[
     {line:'camel_write',to:'b2',t:'“Write to her.”',r:"“Where to?” she says. “‘Miss Hester Price, the World’?” Then: “Do you think it'd get there?”"},
     {line:'camel_find',to:'b2',t:'“Ask the bank. Somebody’s sending her money.”',chk:['acu',11],r:"Eleanor stares at you. “You're a GENIUS,” she says. “Father keeps all the stubs.”"},
     {line:'camel_leave',to:'z',t:'“Perhaps she wants to be let alone.”',r:"“Nobody wants to be let alone behind a bath,” says Eleanor."}]},
   a2:{txt:"“I don't think anybody stops wanting a crocodile,” says Eleanor. “I think they put it behind the bath.”",opts:[
     {line:'behindbath_you',to:'z',t:'“You won’t.”',r:"“You'd better hold me to that,” says Eleanor. She isn't laughing at all."},
     {line:'behindbath_mine',to:'z',t:'“I’ve got one or two things back there.”',r:"“TELL me,” she says. You tell her one. She's quite silent. “You've got to get that out,” says Eleanor."}]},
   b2:{txt:"“I'd only ask her one thing,” says Eleanor. “If it was worth it. I'd know by her face. I'm good at faces.”",opts:[
     {line:'worthit_yes',to:'z',t:'“She’s never come back. I’d say it was.”',r:"“She HASN'T, has she?” she says, lighting up. “You'd come back, if you were sorry.”"},
     {line:'worthit_if_not',to:'z',t:'“And if she says no?”',r:"She thinks about it for longer than she's ever thought about anything. “I'd go anyway,” says Eleanor. “But I'd take more socks.”"}]},
   z:{txt:"“I've hung her back up,” says Eleanor. “In my room. Inside the wardrobe. We have talks.”",opts:[
     {line:'hangup_regards',t:'“Give her my regards.”',r:"“I've told her about you already,” she says. “She approved. She raised an eyebrow. It's paint, so it's always up.”"},
     {line:'hangup_wall',t:'“One day you’ll put her back in the hall.”',r:"“On a day when there's a dinner,” says Eleanor. She shuts her eyes to see it better."},
     {line:'hangup_say',t:'“What does she say?”',r:"“‘Go on, then,’” says Eleanor."}]}}},
 {no:['watching','alone'],about:['dares'],txt:"“I got a job for a day,” says Eleanor. “At Father's own store! In a cap! He walked right by me and asked me to straighten the thread.”",opts:[
   {line:'cap_did',to:'a',t:'“Did you straighten it?”',r:"“BEAUTIFULLY,” she says. “He said, ‘That's better.’ He's never said that to me at home.”"},
   {line:'cap_why',to:'b',tags:['asks'],note:['capday','Worked a day in her father’s store in disguise. He didn’t know her.'],t:'“What made you do it?”',r:"“I wanted to know what he looks at all day,” says Eleanor. “It isn't us.”"},
   {line:'cap_fired',to:'a',t:'“Were you any good?”',r:"“I sold a man eleven yards of ticking,” she says. “He'd come in for a button.”"},
   {line:'cap_risky',to:'b',t:'“What if he’d recognized you?”',r:"“I'd have said he was mistaken,” says Eleanor. “He hates that.”"}],
  tree:{
   a:{txt:"“They gave me a dollar ten,” she says. She gets it out. It's wrapped in a handkerchief. “I EARNED it. I've got dresses that cost sixty. I've never had a dollar ten.”",opts:[
     {line:'dollarten_keep',to:'a2',t:'“Don’t ever spend it.”',r:"“I'm not going to,” says Eleanor. “I'm going to have it when I'm ninety.”"},
     {line:'dollarten_spend',to:'a2',t:'“Let’s spend it on something terrible.”',r:"“OH,” she says. It's a dreadful struggle. She puts it back in the handkerchief, and then she gets it out again."},
     {line:'dollarten_little',to:'z',t:'“That’s what most girls there live on.”',r:"“I know,” says Eleanor. She folds up the handkerchief. “I do know that. Now.”"}]},
   b:{txt:"“The girls were so nice to me,” she says. “They thought I was poor. They told me where to get soup.” She's gone rather red. “I didn't know what to do. I had the soup.”",opts:[
     {line:'soup_how',to:'b2',t:'“How was the soup?”',r:"“It was the best soup I've ever had in my life,” says Eleanor. “I cried in it. They thought I was hungry.”"},
     {line:'soup_payback',to:'b2',t:'“You could do something for them.”',r:"“I've been lying awake over it,” she says. “A chair. They haven't got a CHAIR.”"},
     {line:'soup_trick',to:'z',t:'“That wasn’t very fair on them.”',r:"“No,” says Eleanor in a small voice. “It wasn't, was it?”"}]},
   a2:{txt:"“If Father had looked,” says Eleanor. “If he'd just once looked at the face under the cap. I'd got a whole speech.”",opts:[
     {line:'speech_hear',to:'z',t:'“I’d like to hear it.”',r:"She gives you the whole speech, with gestures. It takes some time. An old lady claps."},
     {line:'speech_tell',to:'z',t:'“Tell him at dinner. ‘I straightened your thread.’”',chk:['ner',10],r:"“Between the fish and the banker!” she says. She's breathing fast. “I could, you know. I really could.”"}]},
   b2:{txt:"“There's twenty of them, and they all know each other's birthdays,” she says. “I've got two hundred people coming to my ball in June, and I don't think any of them know mine.”",opts:[
     {line:'birthday_when',to:'z',t:'“When is it?”',r:"“The ninth of March,” says Eleanor. She watches you write it down. She doesn't say anything funny."},
     {line:'birthday_mine',to:'z',t:'“They will when you come down in the cap.”',r:"“In JUNE!” she says. “With the ORCHESTRA!” It's a very happy thought."}]},
   z:{txt:"“I'm on again Thursday,” says Eleanor. “I've told Mother it's French.”",opts:[
     {line:'thurs_buy',t:'“I’ll come in for a button.”',r:"“You'll leave with a MATTRESS,” she says."},
     {line:'thurs_proud',t:'“I’m proud of you.”',r:"“Oh,” says Eleanor. She stops with her mouth open. “Nobody's — oh. Thank you.”"},
     {line:'thurs_french',t:'“How’s your French?”',r:"“Getting worse,” she says. “I only know the word for thread.”"}]}}},
 {no:['watching','dance','alone'],about:['away'],txt:"“Say something to me in Arabic,” says Eleanor. “No, all right, I'll go first. I've got a phrase book. I can say ‘Where is my camel?’”",opts:[
   {line:'arabic_say',to:'a',t:'“Go on, then.”',r:"She says it. A man behind you turns round. “He KNOWS,” whispers Eleanor."},
   {line:'arabic_answer',to:'a',t:'“It’s behind you.”',chk:['hum',10],r:"She looks. She does, she looks. Then she hits you with the phrase book."},
   {line:'arabic_else',to:'b',tags:['asks'],note:['arabic','Is learning Arabic from a phrase book.'],t:'“What else can you say?”',r:"“‘These eggs are not fresh,’” she says, turning pages. “‘I am the cousin of the consul.’ ‘Do not shoot.’”"},
   {line:'arabic_use',to:'b',t:'“When will you use it?”',r:"“When there's a CAMEL,” says Eleanor. “Honestly.”"}],
  tree:{
   a:{txt:"“I practice on the coal man,” she says. “He's from Poland. He says things back. I don't think either of us knows what we've said, but we're very fond of each other.”",opts:[
     {line:'coalman_tell',to:'a2',t:'“Maybe you’re engaged.”',r:"“I've WONDERED,” says Eleanor. “He did take his cap off.”"},
     {line:'coalman_learn',to:'a2',t:'“Learn some Polish for him.”',r:"“Oh!” she says. “OH. Wouldn't he be pleased!” She's looking for a pencil. She's already forgotten about Arabic."},
     {line:'coalman_proper',to:'z',t:'“You could take real lessons.”',r:"“They don't let you say ‘Do not shoot’ in real lessons,” says Eleanor."}]},
   b:{txt:"“You could be anybody, in another language,” she says. “Nobody'd know I was a Price. I'd just be a person at breakfast, who's worried about her eggs.”",opts:[
     {line:'anybody_who',to:'b2',t:'“Who would you be?”',r:"“Somebody with a hat with a hole in it,” says Eleanor. “And a knife. For cheese.”"},
     {line:'anybody_like',to:'b2',t:'“I like the Price one.”',r:"“Do you?” she says. “She's not done anything yet.”"},
     {line:'anybody_eggs',to:'z',t:'“You’d miss clean sheets.”',r:"“For a WEEK,” says Eleanor."}]},
   a2:{txt:"“The words are so small,” says Eleanor. “In the book. And then you say one out loud, and there's a whole street in it, and it's hot.”",opts:[
     {line:'hotstreet_see',to:'z',t:'“Say one I can see.”',r:"She says it slowly. You don't know what it means. It does get warmer. “It's ‘Thursday,’” says Eleanor."},
     {line:'hotstreet_more',to:'z',t:'“Teach me one.”',r:"She teaches you ‘Do not shoot.’ She says that it's the one she'd want you to have."}]},
   b2:{txt:"“Mother says travel would make me sick with nerves,” she says. “She thinks if I left the state I'd simply fall over.”",opts:[
     {line:'fallover_test',to:'z',t:'“Have you tried?”',r:"“I've been to INDIANA,” says Eleanor. “I was perfectly upright.”"},
     {line:'fallover_you',to:'z',t:'“You’d be running the place by Tuesday.”',r:"“By MONDAY,” she says. “If the eggs were fresh.”"}]},
   z:{about:['away','you'],txt:"Eleanor puts the phrase book back in her pocket, and pats it. “Ask me again next week,” she says. “I'm doing Trains.”",opts:[
     {line:'trains_us',t:'“Learn ‘two tickets.’”',chk:['ner',11],r:"She gets the book straight back out. “T,” says Eleanor. “T, T, T...” She has gone very pink."},
     {line:'trains_late',t:'“‘The train is late.’ You’ll need that one.”',r:"“Oh, you've TRAVELED,” she says."},
     {line:'trains_test',t:'“I’ll test you.”',r:"“Will you be strict?” says Eleanor. “Be strict. No one ever is.”"}]}}},
 {no:['indoors'],about:['you','dares'],txt:"“What are you afraid of?” says Eleanor. “Not spiders. A real one. I'll do it if you will.”",opts:[
   {line:'afraid_go_home',to:'a',t:'“Having to go home with nothing.”',r:"She doesn't make a joke. “No,” says Eleanor. “That's a real one. All right.”"},
   {line:'afraid_you_first',to:'a',tags:['asks'],note:['greenchair','Is afraid of ending up like her mother, in the same chair for thirty years.'],t:'“You first.”',r:"“A chair,” she says at once. “Don't laugh. It's a real one.”"},
   {line:'afraid_spiders',to:'b',t:'“It’s spiders, actually.”',r:"“Oh, no!” says Eleanor. “I've put my foot in it. I won't say the word again.”"},
   {line:'afraid_nothing',to:'b',t:'“Nothing.”',r:"“That's what the banker said,” she says, disappointed. “Then a moth got in.”"}],
  tree:{
   a:{txt:"“Mine's the green chair in the parlor,” says Eleanor. “Mother sat down in it when she was twenty-two, and she's still in it. I tried it once, to see. It's terribly comfortable. That's what's so awful. You could just stay.”",opts:[
     {line:'comfy_up',to:'a2',t:'“But you got up.”',r:"“I jumped up,” she says. “I knocked over a fern.” She looks a bit better."},
     {line:'comfy_burn',to:'a2',t:'“Burn the chair.”',r:"“She'd get another one,” says Eleanor. “It isn't the CHAIR.” But she'd like to burn it."},
     {line:'comfy_nice',to:'z',t:'“There are worse things than a comfortable chair.”',r:"“That's what it SAYS,” says Eleanor. “That's exactly what it says to you.”"}]},
   b:{txt:"“I used to be afraid of the dark,” she says. “So I went and stood in it. In the coal cellar. I sang. After an hour the cook came, and she screamed, and then I wasn't.”",opts:[
     {line:'cellar_sang',to:'b2',t:'“What did you sing?”',r:"“‘Onward, Christian Soldiers,’” says Eleanor. “All of it. It's no wonder she screamed.”"},
     {line:'cellar_brave',to:'b2',t:'“How old were you?”',r:"“Six,” she says. “I took a biscuit.”"},
     {line:'cellar_silly',to:'z',t:'“You could have lit a lamp.”',r:"“Then I'd still be afraid of it,” says Eleanor."}]},
   a2:{txt:"“I think that's why I go so fast,” she says. She's walking quite slowly. “I've never said that. Is it stupid?”",opts:[
     {line:'sofast_no',to:'z',t:'“No.”',r:"That's all you say. She lets out a long breath, and puts her hand through your arm."},
     {line:'sofast_keepup',to:'z',t:'“I’d wondered. I’m out of breath most of the time.”',r:"“Oh, you POOR thing,” says Eleanor. She's laughing, and wiping her eyes. “You never said!”"}]},
   b2:{txt:"“It does work,” says Eleanor. “You go and stand in it. I've done heights, and geese. I haven't done Mother.”",opts:[
     {line:'geese_hard',to:'z',t:'“Were the geese hard?”',r:"“They're only hard at the beginning,” she says. “I expect Mother's the same.”"},
     {line:'geese_with',to:'z',t:'“I’ll come and stand in it with you.”',chk:['ner',10],r:"“With MOTHER?” says Eleanor. She looks at you with real respect."}]},
   z:{txt:"“There,” says Eleanor. “I feel about a stone lighter. Do you? Let's run.”",opts:[
     {line:'letsrun_run',t:'Run.',r:"You run. Neither of you wins, because she won't stop holding on to your sleeve."},
     {line:'letsrun_where',t:'“Where to?”',r:"“I don't KNOW,” she says, already ten yards off."},
     {line:'letsrun_walk',t:'“Let’s walk. I like it like this.”',r:"“Do you?” says Eleanor. She thinks about it with her head on one side. “All right. It's quite nice.”"}]}}},
 {no:['indoors','alone','races'],about:['dares','you'],txt:"“I've a list,” says Eleanor. She shows you a page with a great many blots. “Things I've never done. We could do one. We could do one NOW.”",opts:[
   {line:'list_top',to:'a',t:'“What’s at the top?”',r:"“‘Eat something from a cart with my hands,’” she reads. “Mother says you die.”"},
   {line:'list_any',to:'a',t:'“Shut your eyes and point.”',r:"She does it. She opens one eye. “‘Eat something from a cart,’” she says. “It's FATE.” She may have looked."},
   {line:'list_hard',to:'b',tags:['asks'],note:['nevlist','Keeps a list of things she’s never done. The hardest is saying no at dinner.'],t:'“What’s the hardest one?”',r:"“This one,” says Eleanor. She puts her finger on it. It says ‘Say no at dinner.’"},
   {line:'list_long',to:'b',t:'“How long is it?”',r:"“A hundred and six,” she says. “I did two last week, but I thought of nine. The worst one's ‘Say no at dinner.’”"}],
  tree:{
   a:{txt:"There's a man on the corner with a cart. He sells you two potatoes, hot out of the coals, in newspaper. Eleanor holds hers up in both hands. “How do you START?” she says.",opts:[
     {line:'potato_show',to:'a2',t:'Show her.',r:"She gets it on her chin, her cuffs and the newspaper. “Why does nobody TELL you?” says Eleanor. She means about potatoes."},
     {line:'potato_die',to:'a2',t:'Clutch your throat.',chk:['hum',11],r:"She screams. Then she sees your face, and throws a bit of skin at you. The potato man laughs till he coughs."},
     {line:'potato_fork',to:'z',t:'“I’ll see if he has a fork.”',r:"“That's not on the LIST,” says Eleanor. She's let down."}]},
   b:{txt:"“You just say it,” she says. “No. No, thank you. I say it beautifully in the bath. And then there's a man with a mustache asking if I'm fond of whist, and I hear myself say I ADORE it.”",opts:[
     {line:'sayno_practice',to:'b2',t:'“Miss Price, are you fond of whist?”',r:"“I ad—” says Eleanor. She stamps her foot. “No. NO! I can't bear it!” Two people cross the road."},
     {line:'sayno_small',to:'b2',t:'“Start with something small. The soup.”',r:"“‘No soup,’” she says. She tries it again, with her chin up. “‘No soup.’ Oh, that's strong.”"},
     {line:'sayno_just',to:'z',t:'“It’s only a word.”',r:"“Then YOU say it to Father,” says Eleanor."}]},
   a2:{txt:"She gets out a stub of pencil and crosses it off so hard that the paper tears. “ONE,” says Eleanor. There's potato on the list.",opts:[
     {line:'crossoff_next',to:'z',t:'“What’s next?”',r:"“‘Whistle at a policeman,’” she says. You both look down the street. There's a policeman. You have to hold her by the coat."},
     {line:'crossoff_date',to:'z',t:'“Put the date on it. And who with.”',r:"She writes it very carefully, with her tongue between her teeth. She doesn't let you see how she's spelled you."}]},
   b2:{txt:"“I did say no once,” says Eleanor. “To a dentist. He was so surprised that he let me go.”",opts:[
     {line:'dentist_all',to:'z',t:'“They’re all only dentists.”',r:"“They're all only DENTISTS,” she says. She stands up a little straighter."},
     {line:'dentist_tooth',to:'z',t:'“What about the tooth?”',r:"“Oh, it fell out,” says Eleanor. “That's not the POINT.”"}]},
   z:{txt:"“Have you got a list?” says Eleanor. “You MUST have. What's on it?”",opts:[
     {line:'mylist_you',t:'“I did one just now.”',r:"“Which?” she says. You won't tell her. She guesses for ten minutes. She doesn't guess it."},
     {line:'mylist_start',t:'“I’ll start one tonight.”',r:"“I'll give you nine of mine,” says Eleanor generously."},
     {line:'mylist_sea',t:'“I’ve never seen the sea.”',r:"“NEITHER HAVE I!” she says. She writes it down for both of you, with a ring round it."}]}}},
 {no:['seated','dawn'],about:['mother'],txt:"“I've done something dreadful,” says Eleanor. “I broke Mother's Chinese vase. I said it was the cat.”",opts:[
   {line:'vase_cat',to:'a',t:'“That was quick thinking.”',r:"“We haven't got a cat,” she says."},
   {line:'vase_how',to:'b',tags:['asks'],note:['vase','Got her head stuck in her mother’s Chinese vase.'],t:'“How did it break?”',r:"“I was seeing if I could get my head in,” says Eleanor. “I could.”"},
   {line:'vase_worth',to:'a',t:'“Was it worth a lot?”',r:"“It was worth a HORSE,” she says. “I looked it up. I've never felt so ill.”"},
   {line:'vase_tell',to:'b',t:'“You’ll have to tell her.”',r:"“I know I will,” says Eleanor. “Don't be right yet. I'm enjoying being out.”"}],
  tree:{
   a:{txt:"“So now they're looking for it,” she says. “The cat. Father's had the cellar searched. The cook's put down a saucer. There's a REWARD.”",opts:[
     {line:'reward_find',to:'a2',t:'“I could find you a cat.”',chk:['hum',10],r:"Eleanor claps both hands over her mouth. “With a guilty face,” she says, through her fingers."},
     {line:'reward_how_much',to:'a2',t:'“How much is the reward?”',r:"“Five dollars,” says Eleanor. “I did think about it.”"},
     {line:'reward_stop',to:'z',t:'“This has gone too far.”',r:"“It went too far on TUESDAY,” she says. She's stopped laughing."}]},
   b:{txt:"“It isn't the shouting I'm afraid of,” says Eleanor. “Mother won't shout. She'll say, ‘Never mind, dear,’ and go and lie down. I'd so much rather be shouted at.”",opts:[
     {line:'nevermind_hard',to:'b2',t:'“That’s worse.”',r:"“It's MUCH worse,” she says. “I didn't think anyone knew that.”"},
     {line:'nevermind_love',to:'b2',t:'“Did she love that vase?”',r:"Eleanor has to think. “It came from her mother,” she says. She sits down. “Oh, dear.”"},
     {line:'nevermind_easy',to:'z',t:'“Then you’ve got nothing to worry about.”',r:"“You've never seen her lie down,” says Eleanor."}]},
   a2:{txt:"“The saucer was empty this morning,” she says. “I didn't touch it. I SWEAR I didn't.” You look at each other.",opts:[
     {line:'saucer_real',to:'z',t:'“There’s a cat.”',r:"“There's a CAT,” breathes Eleanor. “There was a cat all along. Oh, the poor thing! It's INNOCENT!”"},
     {line:'saucer_father',to:'z',t:'“Your father.”',r:"She shrieks. You have to sit her down. “In his NIGHTSHIRT,” she keeps saying."}]},
   b2:{txt:"“I could mend it,” she says. “It's only in nine pieces. I kept them. They're in my hatbox, in a stocking.”",opts:[
     {line:'mendit_help',to:'z',t:'“Bring them. I’ve got glue.”',r:"“It'll take HOURS,” says Eleanor, delighted. It does. One bit goes in upside down. She likes it better that way."},
     {line:'mendit_show',to:'z',t:'“Tell her, and give her the stocking.”',r:"“And say I'm sorry, and mean it,” she says. She shuts her eyes. “All right. All RIGHT.”"}]},
   z:{about:['mother','you'],txt:"“You won't think I'm awful, will you?” says Eleanor. “I do things. And then afterward I find out I've done them.”",opts:[
     {line:'notawful_no',t:'“I think you’re the least awful person I know.”',chk:['cha',10],r:"“I've got a dead vase in my hatbox,” she says. But she's holding on to your hand."},
     {line:'notawful_cat',t:'“I blame the cat.”',r:"“So do I,” says Eleanor gratefully."},
     {line:'notawful_after',t:'“Everybody finds out afterward.”',r:"“Do they?” she says. “Father says he knew beforehand.”"}]}}},
 {no:[],about:['mother'],txt:"“The banker's son came again,” says Eleanor. “Percy. I was all ready to be horrid. And he was NICE. It's put me out completely.”",opts:[
   {line:'percy_how',to:'a',t:'“How nice?”',r:"“He didn't want to be there EITHER,” she says. “He told me so. Over the soup.”"},
   {line:'percy_worry',to:'b',t:'“Should I worry?”',r:"“About PERCY?” says Eleanor. She looks at you very closely. “Are you worrying? Oh, do a bit more.”"},
   {line:'percy_wants',to:'b',tags:['asks'],note:['percy','The banker’s son is called Percy. He doesn’t want to marry her either. He wants bees.'],t:'“What does he want, if it isn’t you?”',r:"“Nobody had ever asked him,” she says. “I did. He went pink to the ears.”"},
   {line:'percy_good',to:'a',t:'“Maybe he’s the one, then.”',r:"“Don't,” says Eleanor. She really means it. “He wants it even less than I do.”"}],
  tree:{
   a:{txt:"“He asked if I'd pretend to have a headache, so that he could go home,” she says. “So we had one each. We had to go and lie down in different rooms. I heard him go out of the window.”",opts:[
     {line:'headache_race',to:'a2',t:'“Who got out first?”',r:"“We met on the TRELLIS,” says Eleanor. She can hardly speak."},
     {line:'headache_mother',to:'a2',t:'“What did your mother say?”',r:"“That we've so much in common,” she says. She stares into the distance. “She's ordered a cake.”"},
     {line:'headache_truth',to:'z',t:'“You could both just tell them.”',r:"“Just TELL them,” says Eleanor. “You've never met them.”"}]},
   b:{txt:"“He wants to keep BEES,” she says. “His father won't have it. And I've been so rude about them all. Eleven of them. I never asked a single one what he wanted. What if they were all Percys?”",opts:[
     {line:'percys_ask',to:'b2',t:'“Ask the next one.”',r:"“I SHALL,” says Eleanor. “Before the soup. ‘What is it you'd really like?’ I'll frighten the life out of him.”"},
     {line:'percys_some',to:'b2',t:'“They weren’t all Percys.”',r:"“One of them sold my own umbrella to me,” she says. “No. You're right. That wasn't a Percy.”"},
     {line:'percys_done',to:'z',t:'“It’s too late now.”',r:"“I suppose so,” says Eleanor. She's quite cast down."}]},
   a2:{txt:"“He's written to me,” says Eleanor. “We're going to be a terrible couple. He's going to spill things. By May they'll be BEGGING us not to.”",opts:[
     {line:'terrible_spill',to:'z',t:'“What are you going to do?”',r:"“Talk about my operation,” she says. “I haven't had one. I'm going to have it during the pudding.”"},
     {line:'terrible_me',to:'z',t:'“And after May?”',chk:['ner',10],r:"She'd been going to say something quite different. “After May I'll be free on Saturdays,” says Eleanor."}]},
   b2:{txt:"“I'm going to help Percy get his bees,” she says. “I've thought it all out. Somebody ought to get what they want, in that house, even if it's insects.”",opts:[
     {line:'getbees_you',to:'z',t:'“And what you want?”',r:"“I'm working up to it,” says Eleanor. “I'm starting with bees.”"},
     {line:'getbees_help',to:'z',t:'“How do you hide a beehive?”',r:"“In the CONSERVATORY,” she says. “They'll never notice. It's full of people already.”"}]},
   z:{about:['you'],txt:"“Do you know, I think that's the first time I ever liked one,” says Eleanor. “When I found out he didn't want me. Isn't that odd?”",opts:[
     {line:'liked_not_odd',t:'“It’s not odd. He’d stopped trying to sell you something.”',r:"“THAT'S what it is,” she says. “You're so clever. It's like finding out a shop's a house.”"},
     {line:'liked_trouble',t:'“Then I’m in trouble.”',chk:['cha',11],r:"It takes a moment. Then she goes crimson from the collar up. “You're DIFFERENT,” says Eleanor."},
     {line:'liked_bees',t:'“I like Percy.”',r:"“So do I,” says Eleanor. “It's such a relief.”"}]}}}
];
function eleanorMeet(){
  const w=S.women.eleanor;w.met=true;addNote(w,'where',AWAY.eleanor.where());
  runScene('eleanor',[
   {learn:season()===3?["skates","Skates far too fast. Laughs at her own crashes."]:["bicycle","Rides a safety bicycle, far too fast. Laughs at her own crashes."],txt:season()===3?"A young woman comes flying across the frozen pond on skates, far too fast, misses a child, and crashes straight into you. You both go down in the snow.":"A young woman on a safety bicycle comes tearing down the path far too fast, swerves to miss a dog, and goes straight into the hedge beside you.",opts:[
     {line:'help_her_up',t:'Help her up.',r:"“Thank you. I'm fine. Mostly.”"},
     {line:'pick_her_up_and_check',t:season()===3?'Pick her up and check her skates.':'Lift the bicycle out and check the chain.',chk:['mig',10],r:"“Oh, you're useful,” she says, delighted."},
     {line:'laugh',t:'Laugh.',r:"“It's not funny!” She's laughing harder than you are."},
     {line:'should_a_lady_be_doing',t:'“Should a lady be doing that?”',r:"“Should a gentleman be that dull?”"}]},
   {learn:["father","Her father Walter Price owns a dry-goods business and disapproves of everything fun."],txt:"“Eleanor Price.” She shakes your hand like a man. “My father would die if he saw me. He thinks this is for clerks and lunatics.”",opts:[
     {line:'which_are_you',t:'“Which are you?”',r:"“Lunatic. Obviously.”"},
     {line:'your_father_may_be_right',t:'“Your father may be right.”',r:"“He usually thinks so.”"},
     {line:'race_you_next_time',t:'“Race you next time.”',chk:['ner',11],r:"“Monday. Seven sharp. Don't be slow.”"},
     {line:'price_as_in_price_dry',t:'“Price — as in Price Dry Goods?”',r:"“The very same. Please don't be impressed.”"}]},
   {txt:"She brushes off her skirt. “Well. I'd better go before someone recognizes me.”",opts:[
     {t:'“Might I call on you properly?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Properly! Leave your card with Mother, then. Good luck.”":"“Let's see if you survive another crash first.”"},
     {t:'“Until next time.”',r:season()===3?"She's already skating off.":"She's already pedaling off."}]}
  ],()=>afterCasual('eleanor'));
}
function eleanorRepeat(){
  runScene('eleanor',[...usualTalk('eleanor'),giftStage('eleanor'),{txt:"She checks her watch. “I'm due home before Mother notices.”",opts:[
    {t:askLine('eleanor','“May I call on you?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Leave your card. Mother decides.”":notSure('eleanor')},
    {t:'“Go — I’ll see you here.”',r:"She waves without looking back."}]}],()=>afterCasual('eleanor'));
}
function eleanorDate(d){
  const w=S.women.eleanor;
  if(d.kind==='call')return [
   {learn:["parlor","Her mother judges callers by their clothes and their prospects."],txt:"Mrs. Price receives you in a parlor so full of furniture you can barely move. Her eyes go straight to your suit.",opts:[
     {t:'Compliment the room, carefully.',chk:['cha',11],fam:'compliment_the_room_carefully',r:"Mrs. Price warms, as far as she can."},
     {line:'talk_honestly_about_your_work',t:'Talk honestly about your work.',f:S.hired.dock||S.hired.bartend?-1:0,r:"Mrs. Price's smile becomes very fixed."},
     {t:'Mention your savings at the bank.',needs:{banked:20},fam:'mention_your_savings_at_the',r:"“How prudent,” Mrs. Price says, meaning it."},
     {t:'Ask after her health.',fam:'ask_after_her_health',r:"Forty minutes on her nerves follow."}]},
   {learn:["walter","Walter Price measures men by their bank accounts."],txt:"Walter Price arrives, still in his coat. “And what is it you do, young man?” He says 'young man' the way other men say 'pickpocket.'",opts:[
     {t:`Tell him plainly. You have ${fmt(worth())} to your name.`,shows:{has_saved:50},enough:{fam:'savings_enough',r:"He grunts. “Not nothing.”"},short:{shows:{has_saved:20},enough:{fam:'savings_some',r:"He doesn't bother to hide his opinion."},short:{fam:'savings_short',r:"He doesn't bother to hide his opinion."}}},
     {t:'Talk shop: wholesale prices, freight rates, the spring trade.',chk:['acu',12],fam:'talk_shop_wholesale_prices_freight',r:"He sits down. You've found the only thing he loves."},
     {t:'“I mean to rise, sir.”',fam:'i_mean_to_rise_sir',r:"“Everyone means to.”"},
     {line:'joke_about_it',t:'Joke about it.',fam:'joke_about_it',r:"Eleanor snorts. Her father does not."}]},
   {learn:["rescue","Desperate to escape her parents' parlor."],txt:"Behind her father's back, Eleanor catches your eye and mouths: <i>save me</i>.",opts:[
     {line:'invent_a_reason_for_a',t:'Invent a reason for a turn around the garden.',chk:['cha',12],r:"Thirty glorious minutes among the rosebushes. She talks the whole time."},
     {line:'stay_perfectly_polite',t:'Stay perfectly polite.',fam:'stay_perfectly_polite',r:"She sighs, very quietly."},
     {line:'wink_at_her',t:'Wink at her.',r:"Her mother sees. So does she. Only one of them is pleased."},
     {line:'pretend_not_to_see',t:'Pretend not to see.',r:"She looks away, disappointed."}]},
   giftStage('eleanor'),partStage('eleanor')];
  const first={learn:["bold","Bets big and laughs when she loses."],about:['dares'],txt:"Washington Park on race day: silk colors, dust, ten thousand people shouting. Eleanor grips your arm. “Who do we back?”",opts:[
     {line:'back_the_long_shot_with',t:'Back the long shot, with a dollar of yours.',chk:['ner',12],needs:{money:1},tags:['lasting'],fx:()=>{if(rnd()<.35){S.money+=4;toast('The long shot came in! You won $4.')}},r:"You both scream yourselves hoarse."},
     {line:'back_the_favorite_safely',t:'Back the favorite, safely.',r:"“Coward,” she says fondly."},
     {line:'refuse_to_bet',t:'Refuse to bet.',r:"“Then why did you come?”"},
     {line:'let_her_pick_the_horse',t:'Let her pick the horse.',r:"Her horse comes in last. She's thrilled anyway."}]};
  return [
   ...outingTalk('eleanor','races',first,{between:()=>!hasNote(w,'runaway')&&likes(w,'level10')?{learn:["runaway","She's secretly saving to run away and see the world."],about:['away'],txt:"She lowers her voice. “I've been saving. Two hundred dollars. One day I'm getting on a ship, and I'm not coming back.”",opts:[
     {line:'take_me_with_you',t:'“Take me with you.”',r:"She stares at you. Then she laughs, and doesn't say no."},
     {line:'your_father_would_be_furious',t:'“Your father would be furious.”',r:"“That's rather the point.”"},
     {line:'dont_go',t:'“Don’t go.”',r:"“Give me a reason.”"},
     {line:'thats_wonderful',t:'“That’s wonderful.”',r:"“You don't think I'm mad?”"}]}:null}),
   giftStage('eleanor'),heartStage('eleanor'),partStage('eleanor')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.eleanor={
 looking:{learn:['lookingfor',"Wants someone to run away with, not someone to be kept safe by."],txt:[{no:[],txt:"“Mother's got a list,” Eleanor says. “For my husband. Income, church, teeth. I told her I'd got one too.” She counts on her fingers. “He has to laugh when it goes wrong. That's the first. I haven't needed a second.”"}],opts:[
  {line:'look_whats_going_to_go_wrong',t:"“What’s going to go wrong?”",r:[{no:[],txt:"“Everything!” says Eleanor radiantly. “Boats! Camels! I can't WAIT.”"}]},
  {line:'look_im_excellent_when_it_goes',t:"“I’m excellent when it goes wrong. I’ve had practice.”",r:[{no:[],txt:"She looks delighted. “Then you'll be very useful,” she says."}]},
  {line:'look_how_are_your_mothers_views',t:"“How are your mother’s views on teeth?”",r:[{no:[],txt:"“Firm,” says Eleanor. “Like the teeth.”"}]},
  {line:'look_youll_want_someone_steady',t:"“You’ll want someone steady.”",r:[{no:[],txt:"“I've had steady,” she says. “It came with a banker.”"}]}]},
 h:{note:"Likes the look of me, and says so.",txt:[{no:[],txt:"“I may as well tell you,” Eleanor says. “When you come round a corner I think, oh GOOD. Before you've said a word. It's a very satisfactory face.”"}]},
 c:{note:"Likes that I never talk down to her or tell her no.",txt:[{no:[],txt:"“Do you know you've never once told me to be careful?” Eleanor says. “I noticed on Tuesday. I nearly fell off.”"}]},
 f:{note:"Likes that we laugh at the same things.",txt:[{no:[],txt:"“I got the giggles at Mother's dinner,” Eleanor says. “Over the fish. It was what you said about — well. I had to be excused. It was heaven.”"}]},
 answers:{more:[{no:[],txt:"“Your ears,” says Eleanor. “No, truly! Your ears are ridiculous. I'm very fond of them.”"}],back:[{no:['seated','alone'],txt:"You tell her. She walks backwards in front of you the whole time so that she won't miss any, and backs into somebody's aunt."},
   {no:[],txt:"You tell her. She turns all the way round to face you so that she won't miss any, and says “Go ON” whenever you stop."}],head:[{no:[],txt:"“Then we'll both be impossible,” says Eleanor. “Nobody will have us. We'll have to go to sea.”"}],shrug:[{no:[],txt:"“Don't be modest, it's so slow,” says Eleanor."}]}
};
/* How she gets from one subject to the next. away: where she'd go. mother: her mother, and home. dares: what she isn't supposed to do. you: you. */
FLOW.eleanor={
 links:{
  away:[{no:[],txt:"She's miles off for a moment."},{no:['indoors','dawn','dig'],txt:"She looks down the road, as far as it goes."}],
  mother:[{no:[],txt:"She makes a face, the way she does about home."},{no:[],txt:"She's still thinking about home."}],
  dares:[{no:[],txt:"She's got that look again."},{no:['seated'],txt:"She's bouncing on her toes."}],
  you:[{no:[],txt:"She looks you straight in the face."},{no:[],txt:"She's looking at you with great interest."}]},
 pauses:[
  {no:['away'],txt:"She rings her bicycle bell, for no reason."},
  {no:['away'],txt:"She watches a carriage go all the way past."},
  {no:['away'],txt:"She's quiet for nearly a minute."},
  {no:['here','alone','watching'],txt:"She waves to somebody she doesn't know."},
  {no:['here'],txt:"She's quiet for nearly a minute. She seems to notice it, too."},
  {no:['here'],txt:"She looks round at everything at once."}],
 points:{
  books:{no:[],about:['away'],txt:"“I read until somebody comes and takes it AWAY from me,” says Eleanor. You get to talking about books."},
  clothes:{no:[],about:['mother'],txt:"“Mother has my clothes put out on the bed,” says Eleanor. “I've never once been ASKED.” You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['mother'],txt:"“I'm not allowed seconds,” says Eleanor. “In case somebody SEES.” You get to talking about food."},
  home:{no:[],about:['mother','you'],txt:"“You can't hear a THING in our house,” says Eleanor. “It's the carpets.” You get to talking about home."},
  evenings:{no:[],about:['dares'],txt:"“If nobody could ever find out,” says Eleanor, “I'd be out every night there IS.” You get to talking about evenings out."},
  parks:{no:[],about:['away','dares'],txt:"“I can't stay indoors all day,” says Eleanor. “I've TRIED.” You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.eleanor={
 races:[
  {about:['dares'],txt:"Eleanor has got herself right up against the rail. “Here they come,” she says. “Don't blink. Don't BLINK.” The ground starts to shake.",opts:[
    {line:'rail_shout',t:'Shout with her.',r:"You haven't got any idea who's winning. You've got mud on your face, and so has she. “AGAIN!” says Eleanor to nobody."},
    {line:'rail_hold',t:'Hold on to the back of her coat.',r:"She leans out a good foot farther than she could have without you. “Don't let GO!” she yells. She isn't frightened at all."},
    {line:'rail_who',tags:['asks'],note:['allhorses','Bets on one horse, and then cheers for all of them.'],t:'“Which one’s ours?”',r:"“ALL of them!” says Eleanor."}]},
  {about:['you'],txt:"A jockey's leading his horse back, last of all. Eleanor calls out, “You were very BRAVE!” He looks round to see who she means.",opts:[
    {line:'jockey_too',t:'“Hear, hear!”',r:"He touches his cap to you both. The horse holds its head up. Eleanor's quite overcome."},
    {line:'jockey_paid',t:'“He’s paid either way.”',r:"“Not to be CHEERED,” she says."},
    {line:'jockey_always',tags:['asks'],note:['cheerlast','Always cheers for whoever comes last.'],t:'“Do you always cheer the last one?”',r:"“Well, the first one's got a cup,” says Eleanor."}]},
  {late:1,about:['mother'],txt:"“Don't look now,” says Eleanor, looking. “That's Father's lawyer. By the pump. He'll have to pretend he isn't here either.”",opts:[
    {line:'lawyer_bow',t:'Bow to him, very low.',chk:['ner',10],r:"The lawyer turns to stone. After a while he bows back. “We've got him for LIFE,” she says."},
    {line:'lawyer_hide',t:'Pull your hat down, and get behind a fat man.',r:"You get behind the same fat man, both of you, and shuffle along with him to the gate. He wants to know if he can help you."},
    {line:'lawyer_if',tags:['asks'],note:['comeseven','Thinks a good day is worth getting locked in for a week.'],t:'“What if he tells?”',r:"“Then I'll be locked in for a week,” says Eleanor. “It's been a very good day. I think it comes out even.”"}]}],
 park:[
  {about:['dares'],txt:"There's a hill. It isn't much of one. Eleanor looks at it, and at her good skirt, and at you. “When did you last roll down something?” she says.",opts:[
    {line:'hill_roll',t:'Lie down at the top.',r:"She's beside you before you've got your hat off. You both go. You're still at the bottom, looking at the sky, when a nursemaid moves her children along."},
    {line:'hill_judge',t:'“I’ll give you marks.”',r:"“Out of TEN,” calls Eleanor, on her way down. You give her nine. She lost a shoe."},
    {line:'hill_ever',tags:['asks'],note:['hill','Still rolls down hills, when nobody’s about.'],t:'“When did you?”',r:"“Yesterday,” she says. “But not in COMPANY.”"}]},
  {about:['dares'],txt:"A small boy's kite is caught in a tree. Eleanor has given you her hat before you've finished looking up.",opts:[
    {line:'kite_boost',t:'Give her a leg up.',r:"She's up there for some time. A voice says, “It's LOVELY up here.” The kite comes down first. She comes down quite a bit later."},
    {line:'kite_go',t:'“Let me. You’ll tear your dress.”',r:"“It's GOT a tear,” she says, from the first branch. “Hold my hat.”"},
    {line:'kite_keeper',tags:['asks'],note:['trees_e','Can’t see a tree without wanting to be up it.'],t:'“The keeper’s coming.”',r:"“Distract him,” says the tree. You ask him about begonias. He's very fond of begonias. It takes twenty minutes."}]},
  {late:1,about:['away'],txt:"“Stop here,” says Eleanor. She's standing on the bridge with her eyes shut. “If you stand just here, and don't look, you can't tell it's Chicago.”",opts:[
    {line:'bridge_where',t:'“Where are we?”',chk:['cha',10],r:"“Venice,” she says. “Mind the gondola.” You step back to let it by."},
    {line:'bridge_stand',t:'Shut yours too.',r:"You stand there together. It's just water, and somebody's oar. She says after a bit: “I don't want to open mine first.”"},
    {line:'bridge_smell',tags:['asks'],note:['venice','Stands on the park bridge with her eyes shut, and pretends it’s Venice.'],t:'“I can smell the stockyards.”',r:"“You've sunk VENICE,” says Eleanor."}]}],
 ice:[
  {about:['dares'],txt:"“They do nineteen kinds,” says Eleanor. She's read the board twice. “We could have one each, or we could have nineteen.”",opts:[
    {line:'nineteen_all',t:'“Nineteen. Small ones.”',r:"The waiter brings them on two trays. People turn their chairs round. Eleanor picks up her spoon."},
    {line:'nineteen_one',t:'“You’ll be ill.”',r:"“I'll be ill and I'll KNOW,” she says. But she only has the one."},
    {line:'nineteen_never',tags:['asks'],note:['tomatoice','Would always rather try the strange flavor than have the one she likes.'],t:'“Which have you never had?”',r:"“Tomato,” says Eleanor. You have it. You look at each other. “Well,” she says, “now we've had tomato.”"}]},
  {about:['mother'],txt:"The people at the next table are having a quarrel in very low voices. Eleanor's trying not to listen. You can tell by how still she is.",opts:[
    {line:'quarrel_voices',t:'Do his half, under your breath.',chk:['hum',11],r:"She does hers without missing a beat. In your version it's about a stolen goose. They make it up before you do."},
    {line:'quarrel_send',t:'Send them over an ice, with two spoons.',r:"It takes them a minute. Then she laughs, and he looks round to see who did it. Eleanor's studying the ceiling."},
    {line:'quarrel_about',tags:['asks'],note:['strangers','Worries about people she’s never met.'],t:'“What’s it about?”',r:"“His mother,” she breathes. “It's always somebody's mother.” She thinks. “I hope they'll be all right.”"}]},
  {late:1,about:['away'],txt:"Eleanor has gone quiet. She's making a pattern on the table with the wet end of her spoon. It's a ship, you think.",opts:[
    {line:'spoonship_sea',t:'Draw the sea under it.',r:"She puts in some birds. You put in a whale. By the time the waiter comes with his cloth it's quite a big sea. She makes him wait."},
    {line:'spoonship_where',t:'“Where’s it bound?”',r:"“I haven't told it,” she says. “It thinks it's going to Milwaukee.”"},
    {line:'spoonship_ask',tags:['asks'],note:['noclock','Stops looking at the clock when she’s happy.'],t:'“What are you thinking about?”',r:"“That it's nice to be out,” says Eleanor, “and not be looking at the clock.” She hadn't been, not once."}]}],
 dawn:[
  {about:['away'],txt:"There's a rowing boat pulled up on the stones, with the oars in it. Eleanor walks round it twice. “We'd bring it BACK,” she says.",opts:[
    {line:'rowboat_push',t:'Push it out.',chk:['ner',11],r:"She rows like someone beating a carpet. You go round and round, soaked, in front of the whole sunrise. “I'm DOING it!” says Eleanor."},
    {line:'rowboat_sit',t:'“We could just sit in it.”',r:"You do. She steers. By the time the sun's up you've got as far as Greenland, and she's cold, and she won't get out."},
    {line:'rowboat_whose',tags:['asks'],note:['rowboat','Has never rowed a boat, and thinks she’d be very good at it.'],t:'“Whose is it?”',r:"“Somebody who's ASLEEP,” she says, as if that settled it."}]},
  {about:['you'],txt:"“Listen,” says Eleanor. She holds your sleeve. “Nobody's TALKING. In the whole city. We could say anything, and it would be the first thing.”",opts:[
    {line:'firstthing_say',t:'“Good morning, Chicago.”',r:"“Good morning, CHICAGO!” she bellows, at the lake. Some gulls get up. A long way off, someone shouts it back."},
    {line:'firstthing_her',t:'“You look beautiful.”',chk:['cha',11],r:"She hadn't been ready for that. “That's used it UP,” says Eleanor. She's looking at the water, and smiling all over her face."},
    {line:'firstthing_you',tags:['asks'],note:['hereiam','Loves the hour before anybody else is up.'],t:'“You do it.”',r:"She thinks very hard. “Here I am,” says Eleanor, quite quietly."}]},
  {late:1,about:['mother'],txt:"The sun's all the way up now, and there are carts. “It's gone back to being Sunday,” says Eleanor. “I've got to be in church in an hour. With seaweed in my hair.”",opts:[
    {line:'seaweed_leave',t:'Leave it in.',r:"“God made it,” she says. She pats it. She's looking forward to church for the first time in years."},
    {line:'seaweed_out',t:'Pick it out for her.',r:"It takes longer than it ought to. She stands perfectly still, which isn't like her. “Is that all of it?” says Eleanor. You're not sure."},
    {line:'seaweed_pew',tags:['asks'],note:['sermon','Spends the sermon deciding who she’d save from a flood.'],t:'“What do you do all through the sermon?”',r:"“I look at the hats, and I decide who I'd save if there was a flood,” she says."}]}],
 lecture:[
  {on:'electricity',about:['you'],txt:"“I'm going to ask a question,” Eleanor whispers. “I don't know what it is yet. I'm just going to stand up and see what comes out.”",opts:[
    {line:'askq_do',t:'“Go on. I dare you.”',chk:['ner',10],r:"She's up. “Could you fry an EGG with it?” she says. There's a pause. The professor looks at his machine in a new way."},
    {line:'askq_wait',t:'“Wait till he’s finished.”',r:"“By then I'll have THOUGHT about it,” says Eleanor. She sinks down again. The moment's gone."},
    {line:'askq_what',tags:['asks'],note:['doesithurt','Always wants to know if things hurt.'],t:'“What do you really want to know?”',r:"“If it hurts,” she says. “I always want to know if things hurt. They never say.”"}]},
  {on:'electricity',txt:"Eleanor's drawing on the back of the program. It's the professor. He's got wings, for some reason, and he's being chased by a goose.",opts:[
    {line:'goose_add',t:'Add a second goose.',r:"She puts a hat on it. You put a cigar in the first one's beak. Neither of you hears one word about copper wire."},
    {line:'goose_like',tags:['asks'],note:['draws','Draws people from the ears outward.'],t:'“That’s really like him.”',r:"“It's the EARS,” she says, pleased. “I only do ears. And then I put a person round them.”"},
    {line:'goose_listen',t:'“You’re missing it.”',r:"“You can tell me after,” says Eleanor. “With gestures.”"}]},
  {on:'electricity',late:1,about:['dares'],txt:"Outside, Eleanor puts her hands on the lamppost, and then takes them off again. “All that STUFF,” she says. “Going along inside things. And nobody can see it. Doesn't it make you want to shout?”",opts:[
    {line:'shoutit_do',t:'Shout.',r:"You both do. Windows go up. You have to run the length of the street, and it's worth it."},
    {line:'shoutit_yes',t:'“It makes me want to know how.”',r:"“You find out how,” she says. “And I'll do the shouting. We'd be awfully good.”"},
    {line:'shoutit_feel',tags:['asks'],note:['abouttostart','Feels all the time as if something’s about to start.'],t:'“What does it feel like, for you?”',r:"“Like something's about to START,” says Eleanor. “All the time. Doesn't everybody feel like that?”"}]},
  {on:'fossils',txt:"“He put the head on the WRONG END,” whispers Eleanor. She's got both hands over her mouth. “Did you hear? He built the whole skeleton, and he put its head on its TAIL. And then he showed everybody!”",opts:[
    {line:'wrongend_who',t:'“How did he find out?”',r:"“Another professor told him,” she says. “In front of people. They've hated each other ever since.” She thinks about it. “I'd have just moved it.”"},
    {line:'wrongend_seen',t:'“It could see where it had been.”',chk:['hum',10],r:"That does it. You have to hold her hat over her face until she's finished. “Where it had BEEN,” says the hat."},
    {line:'wrongend_you',tags:['asks'],note:['wrongway','Got on a horse facing the wrong way when she was six.'],t:'“Have you ever got something the wrong way round?”',r:"“A horse,” she says. “I was six. I got on facing the tail. I thought that the horse was late.”"}]},
  {on:'fossils',late:1,about:['away'],txt:"“I want to go and dig one up,” says Eleanor. You're outside, and she's walking backwards in front of you. “In Wyoming. They sleep in tents, and there are bandits, and at the end there's a MONSTER.”",opts:[
    {line:'monster_train',t:'“When’s the train?”',r:"“Nine,” she says. She stops. “There really is one at nine. I looked.” You both think about it for a good deal too long."},
    {line:'monster_hat',t:'“You’d want a hat for that.”',r:"“I'd want a PICKAXE,” says Eleanor. “I've got hats.”"},
    {line:'monster_with',tags:['asks'],note:['monsterhall','Would like to put a dinosaur in her mother’s front hall.'],t:'“What would you do with it, when you’d got it out?”',r:"“Put it in Mother's front hall,” she says. “So that everybody'd have to go round it.”"}]},
  {on:'astronomy',about:['away'],txt:"It's Mars. It's red, and it's got lines on it. “Those are CANALS,” Eleanor says in your ear. “He says that somebody might have dug them. SOMEBODY! Up THERE!”",opts:[
    {line:'canals_wave',t:'Wave.',r:"She waves as well. So does the boy behind you. The professor would like to know what they're all doing."},
    {line:'canals_cracks',t:'“They might only be cracks.”',r:"“They MIGHT,” says Eleanor kindly. She doesn't believe it for a second."},
    {line:'canals_ask',tags:['asks'],note:['marspeople','Wants to know what the people on Mars think we’re doing.'],t:'“What would you ask them?”',r:"“What they think we're DOING,” she says. “All of us, rushing about. I'd love to know what they think a train is.”"}]},
  {on:'astronomy',late:1,about:['dares'],txt:"“He says we're going round the sun at eighteen miles a second,” says Eleanor. She's lying down, on a bench, outside the hall, with people coming past. “Lie down. You can FEEL it.”",opts:[
    {line:'lyingdown_do',t:'Lie down.',r:"There isn't room, so you lie on the ground. A man lifts his hat to you both. After a minute you think that perhaps you can."},
    {line:'lyingdown_hold',t:'Hold on tight to the bench.',chk:['hum',11],r:"“That's RIGHT,” she says. She gets hold of your sleeve. “We're nearly at the corner.”"},
    {line:'lyingdown_scare',tags:['asks'],note:['notstill','Was very glad to hear that the earth is moving.'],t:'“Doesn’t it scare you?”',r:"“It's sitting still that scares me,” says Eleanor. “And all this time I WASN'T!”"}]},
  {on:'telephone',about:['dares'],txt:"They wanted somebody to go into the next building and talk down the wire. Eleanor isn't in her seat any more. The box on the stage gives a crackle. “It's ME!” it says.",opts:[
    {line:'itsme_there',t:'Shout, “What’s in there?”',r:"“There's a CUPBOARD,” says the box. “There's a man here, and he's eating an egg. He says good evening.”"},
    {line:'itsme_come',t:'Shout, “Come back! You’re missing it!”',r:"“I'm not MISSING it,” says the box. “I'm IN it.”"},
    {line:'itsme_like',tags:['asks'],note:['bishop','Liked the telephone, because nobody could see who she was.'],t:'Shout, “What does it feel like?”',r:"“Like being NOBODY,” says the box. “I haven't even got a hat on. I could be anyone!” You can hear it thinking. “I could be a bishop.”"}]},
  {on:'telephone',late:1,about:['away'],txt:"“One day you'll be able to ring up Cairo,” says Eleanor in the street. “And you'd say, ‘What's it like there?’ And they wouldn't have to tell you. They'd just hold it out of the window.”",opts:[
    {line:'outwindow_here',t:'“What would they hear, if we did it here?”',r:"She stops. You both listen. There's a cable car, and a dog, and somebody's piano. “Oh,” she says softly. “They'd think that was heaven.”"},
    {line:'outwindow_mother',t:'“Your mother could ring you in Cairo.”',r:"Her face falls. “Oh, NO,” says Eleanor."},
    {line:'outwindow_who',tags:['asks'],note:['hesterring','Has a great-aunt who ran off abroad, and eleven years of questions for her.'],t:'“Who’d you ring?”',r:"“Aunt Hester,” she says at once. “If I knew where. I've got eleven years of questions.”"}]},
  {on:'arctic',about:['you'],txt:"“They slept four in a BAG,” whispers Eleanor. “All winter. If one of them turned over, they all had to.” She's looking along the row, at the men next to you. “Which would you have?”",opts:[
    {line:'inabag_fat',t:'“The fat one.”',r:"“He'd be LOVELY,” she says. The fat one is looking very hard at his program. He's gone pink. He doesn't seem sorry."},
    {line:'inabag_you',t:'“You.”',chk:['cha',11],r:"“I kick,” says Eleanor. She's looking at you with great interest. “You'd be black and blue.”"},
    {line:'inabag_stand',tags:['asks'],note:['wolves','Would sooner have a winter with wolves than one with her mother’s dinners.'],t:'“Could you stand it? All winter?”',r:"“I've stood a whole winter of Mother's dinners,” she says. “At least there'd be WOLVES.”"}]},
  {on:'arctic',late:1,about:['away'],txt:"“Nobody's got there,” says Eleanor. “To the Pole. Not ONE person.” She's stopped at the corner, and she's looking north, up the street. “It's just up there. With nobody standing on it.”",opts:[
    {line:'northpole_walk',t:'Start walking.',r:"You get as far as the river. The bridge is up. “It's always something,” says Eleanor."},
    {line:'northpole_what',t:'“What’s there, when you get there?”',r:"“Nothing!” she says. “Snow! But EVERYTHING would be south!”"},
    {line:'northpole_first',tags:['asks'],note:['whattheysang','Would want to know what the explorers sang.'],t:'“Would you want to be the first?”',r:"She thinks about it, which she doesn't always. “I'd want to be the one who told it properly,” says Eleanor. “He left out the good parts. He never said what they SANG.”"}]}],
 dance:[
  {about:['dares'],txt:"“I don't know this one,” says Eleanor. “Do you know this one?” Nobody's ever been less put off by it. She's got you by both wrists.",opts:[
    {line:'dontknow_make',t:'Make one up.',r:"You make up one with a hop in it. By the third time round, six other couples are doing the hop."},
    {line:'dontknow_on',t:'Hang on.',r:"It's like being tied to a cart. You lose a button and see the ceiling. “You're SO good at this!” she shouts."},
    {line:'dontknow_steps',t:'“Let’s watch first, and learn it.”',r:"“You do that,” says Eleanor. She's gone. She comes past every so often and waves."},
    {line:'dontknow_home',tags:['asks'],note:['ticking','Was sent home from dancing class for ticking like a clock.'],t:'“Is this what they taught you in dancing class?”',r:"“They taught me to go round like a CLOCK,” she says. “I was sent home for ticking.”"}]},
  {txt:"A woman with arms like a blacksmith takes one look at Eleanor's shoes. She goes off, and comes back with a pair of boots. “Those are for dancing,” she says. “Yours are for sitting.”",opts:[
    {line:'boots_lace',t:'Kneel down and lace them for her.',r:"“Tighter,” says Eleanor. She stands up and stamps. The floor jumps. She looks down at you with stars in her eyes."},
    {line:'boots_thank',t:'“You look as if you live here.”',r:"“DO I?” she says. She has never been paid a better compliment."},
    {line:'boots_who',tags:['asks'],note:['fraulund','Makes friends in ten minutes, wherever she goes.'],t:'“Do you know her?”',r:"“That's Frau Lund,” says Eleanor. “She delivers babies. She told me I'd got good hips for a rich girl.”"}]},
  {late:1,about:['mother'],txt:"You're both out on the steps for some air. Steam's coming off her. “I've got to give the boots back,” says Eleanor. She doesn't move.",opts:[
    {line:'bootsback_buy',t:'“What if we asked to buy them?”',r:"Frau Lund won't hear of money. She says to bring them back on Wednesday, with the girl in them. Eleanor hugs the boots."},
    {line:'bootsback_one',t:'“There’s one more dance.”',r:"She's up before you are. It turns out there are four."},
    {line:'bootsback_feel',tags:['asks'],note:['remember','Tries hard to remember the good evenings.'],t:'“What’s the matter?”',r:"“Nothing!” she says. “It's only that tomorrow I'll be sitting.” She looks at her feet. “I'm trying to remember it.”"}]}],
 dig:[
  {about:['dares'],txt:"Eleanor's found a hole. It isn't a very big one. Her whole arm's in it. “There's something in here,” she says. “It's got OPINIONS.”",opts:[
    {line:'hole_pull',t:'Take hold of her and pull.',r:"You both go over backward. She's got a boot. It's somebody's left one, and there's a crab living in it, and he's furious."},
    {line:'hole_arm',t:'“How’s your arm?”',r:"“Still ON,” says Eleanor. “Give me yours, it's longer.”"},
    {line:'hole_sensible',tags:['asks'],note:['holes','Will put her arm into any hole to see what’s in it.'],t:'“I wouldn’t put my hand in there.”',r:"“No,” she says kindly. “I don't suppose you would.”"}]},
  {txt:"“This one's a tooth,” says Eleanor. “I'm nearly sure. Whose, do you think? Was he big? Do you think he was NICE?”",opts:[
    {line:'tooth_nice',t:'“Very nice. Terrible breath.”',chk:['hum',10],r:"“Poor lamb,” she says. She puts the tooth in her glove, where it'll be warm."},
    {line:'tooth_wear',t:'Make her a necklace of it, with your bootlace.',r:"She wears it outside her collar, all the way home. A lady in a carriage looks at it. Eleanor growls at her."},
    {line:'tooth_stone',tags:['asks'],note:['tooth','Wants to know if the animals she finds were nice.'],t:'“It’s a pebble.”',r:"“He might HEAR you,” says Eleanor."}]},
  {late:1,about:['mother'],txt:"The lake's got one of her shoes. You both watch it go. It's floating rather well. “It's off to CANADA,” says Eleanor.",opts:[
    {line:'shoe_wave',t:'Wave to it.',r:"“Write to us!” she calls. You stay till it's out of sight. It seems only right."},
    {line:'shoe_carry',t:'“You’d better get on my back.”',r:"She's heavier than she looks, and she steers with her knees. She sings the whole way up the beach."},
    {line:'shoe_one',tags:['asks'],note:['losesshoes','Has lost so many shoes that she’s stopped explaining.'],t:'“How are you going to explain that at home?”',r:"“I've stopped explaining shoes,” she says. “I just come in very fast.”"}]}],
 show:[
  {about:['dares'],txt:"There's a man who's fired out of a cannon. Eleanor watches where he goes, and where he lands. “How do you APPLY for that?” she says.",opts:[
    {line:'cannon_ask',t:'“We could ask him.”',chk:['ner',10],r:"He's called Bert. He's got no eyebrows. He says it's mostly waiting about. Eleanor asks him nineteen questions and shakes his hand twice."},
    {line:'cannon_mother',t:'“Your mother would hear the bang.”',r:"“She'd say ‘What was that?’” says Eleanor, “and Father would say, ‘Eleanor.’”"},
    {line:'cannon_feel',tags:['asks'],note:['cannon','Would like to be fired out of a cannon.'],t:'“What do you think it’s like?”',r:"“Loud,” she says. “And then I should think it's terribly quiet, and you can see everybody's hats.”"}]},
  {about:['you'],txt:"The mind reader puts his hand on his forehead. “There's a lady here,” he says, “who longs to travel.” Eleanor grabs your arm so hard that it hurts. “HOW?” she says.",opts:[
    {line:'mind_marvel',t:'“It’s a gift.”',r:"“He looked right AT me,” she whispers. He did. She's got a map sticking out of her bag."},
    {line:'mind_map',t:'Point at the map in her bag.',r:"She looks. She looks at the mind reader. “Oh, he's CLEVER,” says Eleanor. She likes him even better."},
    {line:'mind_what',tags:['asks'],note:['mindreader','Would believe in a mind reader, if she possibly could.'],t:'“What am I thinking?”',r:"She puts her hand on your forehead and shuts her eyes. She opens them rather quickly. “I couldn't say,” says Eleanor."}]},
  {late:1,about:['dares'],txt:"You're out in the street again. Eleanor's walking along the edge of the curb with her arms out. “I was going to be a tightrope walker,” she says. “Until I was eleven. I'd got the parasol.”",opts:[
    {line:'tightrope_drum',t:'Do the drumroll.',r:"She goes the whole block. She gets to the corner, and turns, and bows. A cabman takes off his hat to her."},
    {line:'tightrope_hand',t:'Give her your hand to hold.',r:"She doesn't need it. She takes it. She says that it's allowed for the very high ones. The curb's four inches."},
    {line:'tightrope_stop',tags:['asks'],note:['tightrope','Used to walk a rope between the chimneys, until her parents found it.'],t:'“What happened when you were eleven?”',r:"“They found the rope,” says Eleanor. “It was between the chimneys.”"}]}],
 opera:[
  {about:['mother'],txt:"“I've worked out who everyone is,” whispers Eleanor. “That one wants the fat one. The fat one wants the money. And that one's just come in to get warm.”",opts:[
    {line:'cametowarm_yes',t:'“He’s the only one I care about.”',chk:['hum',10],r:"“He's the only one with any SENSE,” she says. You both watch him all through the third act. He's got a spear. He never does anything with it."},
    {line:'cametowarm_story',t:'“It’s about Fate.”',r:"“It's about CHAIRS,” says Eleanor. “If somebody'd bring her a chair she'd stop.”"},
    {line:'cametowarm_change',tags:['asks'],note:['boatending','Thinks every opera should end with everyone getting into a boat.'],t:'“How would you end it?”',r:"“A boat,” she says straight away. “They'd all just get in a boat. It'd be over by nine.”"}]},
  {txt:"Eleanor's foot has gone to sleep. She stands up to shake it, just as it all goes quiet. Eleven hundred people hear her say “Bother.”",opts:[
    {line:'bother_cough',t:'Cough very loudly.',r:"Four other people cough. It turns out that everyone's been wanting to. She slides back down beside you, shaking all over."},
    {line:'bother_bow',t:'“Take a bow.”',r:"She does. There's some applause, from the cheaper seats. The soprano is looking up here now."},
    {line:'bother_sit',t:'“Sit down!”',r:"She sits. She doesn't move for a whole act. You can feel her not moving."},
    {line:'bother_ever',tags:['asks'],note:['samefoot','Her foot goes to sleep at funerals and operas.'],t:'“Has this happened before?”',r:"“At a FUNERAL,” she says, with her hand over her eyes. “It was the same foot.”"}]},
  {late:1,about:['dares'],txt:"There's a long stair down, and a wide shiny banister. Everyone else is going down very slowly in furs. Eleanor's looking at the banister.",opts:[
    {line:'banister_go',t:'“After you.”',chk:['ner',11],r:"She's gone. There's a cry, and a sort of rustle, and a gentleman at the bottom says “Good evening.” You go down after her. What else can you do?"},
    {line:'banister_arm',t:'Offer her your arm, very grandly.',r:"“How do I look?” she says, out of the side of her mouth. She does it beautifully as far as the ninth stair."},
    {line:'banister_long',tags:['asks'],note:['angels','Counts the angels on the ceiling at the opera. There are forty.'],t:'“You sat through all of it.”',r:"“Nineteen verses,” says Eleanor. “I counted the angels on the ceiling. There are forty. One's got no bottom.”"}]}]
};
SENT_AWAY.eleanor={txt:"Eleanor flings the door open, sees you, and pulls it nearly shut behind her. “Oh, you gorgeous idiot,” she whispers. “Mother's in the hall with a banker's son for comparison. I can't take you past her like that!”",
 sorry:"“You ARE sorry, aren't you,” she says. “Go home and get in a tub. Go on. Run.”",work:"“I know you did, I think it's splendid,” she whispers, “and she'll have you put out with the ashes.” The door shuts.",go:"You hear her in the hall, loudly: “Nobody, Mother! A man about some coal!”"};
VIEWS.eleanor={
 park:{about:['away'],txt:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Eleanor walks so fast that you have to keep catching up.",opts:[
   {line:'at_park_where',t:'“Where are we going?”',r:"“I don't KNOW,” says Eleanor. “Isn't it marvelous?”"},
   {line:'at_park_race',t:'Race her to the bandstand.',chk:['mig',11],r:"You're ahead as far as the pond. Nobody has ever been ahead of her before. She's enchanted."},
   {line:'at_park_slow',t:'“Could we slow down?”',r:"She does. It lasts about a minute."}]},
 ice:{about:['dares'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. Eleanor has tried yours, hers, and, when the gentleman wasn't looking, some of the next table's.",opts:[
   {line:'at_ice_lookout',t:'Keep a lookout for her.',r:"“Now,” you say. She gets a whole cherry."},
   {line:'at_ice_taste',t:'“What does theirs taste like?”',r:"“BETTER,” says Eleanor. “It's because it's theirs.”"},
   {line:'at_ice_thrown',t:'“You’ll get us thrown out.”',r:"“I've never BEEN thrown out,” she says. She looks round at the waiter, hopefully."}]},
 dawn:{about:['away'],txt:"The lakefront at dawn, empty and gray and enormous. Eleanor is up on the breakwater with her arms out. “You could just GO,” she says. “You could just get on something and go.”",opts:[
   {line:'at_dawn_climb',t:'Climb up next to her.',chk:['ner',11],r:"It's wet, and it's narrow. She takes your hand, to hold you on. “There,” says Eleanor."},
   {line:'at_dawn_which',t:'“Which way?”',r:"“THAT way,” she says, and points at Michigan."},
   {line:'at_dawn_down',t:'“Come down before you fall.”',r:"She comes down. She doesn't say anything for quite a time."}]},
 lecture:{
  electricity:{about:['dares'],txt:"A packed public lecture on electricity, gaslight hissing overhead. Eleanor sat through forty minutes for the promise of a spark. When it came she shouted “HA!” and a professor turned around.",opts:[
    {line:'at_elec_ha',t:'“HA!”',chk:['ner',11],r:"There's another one from the back. The professor does the spark again, for the three of you."},
    {line:'at_elec_worth',t:'“Was it worth forty minutes?”',r:"“It was the size of a PIN,” says Eleanor. “I'd sit through it again.”"},
    {line:'at_elec_floor',t:'Look at the floor.',r:"“You're blushing!” she says. “I only said ‘HA.’”"}]},
  fossils:{about:['dares'],txt:"A packed public lecture on fossils, gaslight hissing overhead. There's a bone on the stage as big as a sofa. Eleanor has asked twice if she can sit on it. The second time he said yes.",opts:[
    {line:'at_foss_how',t:'“How is it?”',r:"“LUMPY,” calls Eleanor, from the stage."},
    {line:'at_foss_sit',t:'Go up and sit down next to her.',r:"There's room. The professor goes on with the lecture round the two of you."},
    {line:'at_foss_back',t:'“Eleanor, come back.”',r:"She comes back. “You sounded just like Mother,” she says."}]},
  astronomy:{about:['away'],txt:"A packed public lecture on the stars. They've put the lamps out, so that he can show his slides. “Oh, can we go THERE?” says Eleanor, every time there's a new one.",opts:[
    {line:'at_stars_saturday',t:'“How’s Saturday?”',r:"“Saturday,” she says. You've promised her four places by the end."},
    {line:'at_stars_long',t:'“It’s a long way.”',r:"“It's all a long way,” says Eleanor. “That's what's GOOD about it.”"},
    {line:'at_stars_sandwiches',t:'“We’d have to take sandwiches.”',chk:['hum',11],r:"“Hundreds,” she says. The man on the other side of her asks if there's a seat."}]},
  telephone:{about:['dares'],txt:"A packed public lecture on the telephone, gaslight hissing overhead. The professor says “Hello” at one end of the hall, and a box says it at the other. “HELLO!” shouts Eleanor. Then everybody does.",opts:[
    {line:'at_phone_shout',t:'Shout it too.',r:"It's four hundred people saying hello. It goes on for some time. “HELLO!” says the box."},
    {line:'at_phone_quiet',t:'Say it to her, quietly.',chk:['cha',11],r:"“Oh,” says Eleanor. “Hello.”"},
    {line:'at_phone_ears',t:'Cover your ears.',r:"“It's only HELLO,” she says."}]},
  arctic:{about:['away'],txt:"A packed public lecture on the Arctic, gaslight hissing overhead. He's lost two toes. Eleanor has asked if she can see. He's thinking about it.",opts:[
    {line:'at_arctic_yes',t:'“What if he says yes?”',r:"“Then I'll LOOK,” says Eleanor. “Which two, do you think?”"},
    {line:'at_arctic_both',t:'Ask him if you can see as well.',r:"He thinks about that, too. In the end he takes his boot off. “OH,” says Eleanor. She shakes his hand."},
    {line:'at_arctic_asks',t:'“That isn’t a thing one asks.”',r:"“It's the only thing I want to KNOW,” she says."}]}},
 dance:{about:['dares'],txt:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Eleanor's hair has come down on one side. She's stamping. She has never looked less like a Price.",opts:[
   {line:'at_dance_stamp',t:'Stamp.',chk:['mig',10],r:"The boards shake. A man by the band shouts “ONE MORE!” and he means the two of you."},
   {line:'at_dance_hair',t:'“Your hair’s coming down.”',r:"“GOOD,” says Eleanor. She pulls out the pins on the other side, to match."},
   {line:'at_dance_sees',t:'“What if someone sees you?”',r:"“Then they'll have come to Turner Hall too,” she says. “I'll know about THEM.”"}]},
 dig:{about:['away'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Eleanor finds a shell and wants to know how far it swam. She's soaked to the knee and hasn't noticed.",opts:[
   {line:'at_dig_michigan',t:'“From Michigan, at least.”',r:"“Poor thing,” says Eleanor. “And then it was only Chicago.”"},
   {line:'at_dig_wade',t:'Take your boots off and wade in with her.',r:"The water's freezing. Eleanor cheers. “Isn't it AWFUL?” she says."},
   {line:'at_dig_wet',t:'“You’re wet to the knee.”',r:"She looks down. “So I AM,” she says. She puts the other one in."}]},
 show:{about:['dares'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. When they ask for a volunteer, you have to hold on to the back of Eleanor's coat.",opts:[
   {line:'at_show_letgo',t:'Let go.',r:"She's up there before he's finished asking. She gets a plate to spin. It lasts nine seconds, and she bows for longer."},
   {line:'at_show_hold',t:'Hold on tighter.',r:"“They've taken a man with a BEARD,” she says bitterly."},
   {line:'at_show_both',t:'Put your own hand up as well.',chk:['ner',11],r:"They take you both. You're to hold the hoop. She's the one who goes through it."}]},
 opera:{about:['dares'],txt:"The opera house: two gallery seats, gilt and velvet far below you. Eleanor crosses her ankles. She uncrosses them. “How many more verses has she got?” she whispers. There are nineteen.",opts:[
   {line:'at_opera_nineteen',t:'“Nineteen.”',r:"“NINETEEN?” says Eleanor. A lady turns round. “Nineteen,” she whispers to the lady."},
   {line:'at_opera_listen',t:'“Shh. Listen to it.”',r:"She does try. You can see her trying. It lasts two verses."},
   {line:'at_opera_story',t:'Whisper her a better story, till it’s over.',chk:['cha',11],r:"It's got a smuggler in it. She's asked you twice what happens next."}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.eleanor={
 h:[{no:[],txt:"“You're awfully good-looking,” says Eleanor cheerfully. “So was the banker. I need to know you're not secretly a banker.”"},{no:[],txt:"“If it were only faces I'd say yes,” Eleanor says. “But you might be dull! You might be hiding it!”"}],
 c:[{no:[],txt:"“You're so nice to me,” says Eleanor. She sounds worried. “You wouldn't turn out to be careful, would you?”"},{no:[],txt:"“I do like how you talk,” Eleanor says. “I just don't know if you'd DO any of it.”"}],
 f:[{no:[],txt:"“You're the funniest person I know,” says Eleanor. “But you've never got into any trouble with me. I don't know what you're like in trouble.”"},{no:[],txt:"“Oh, don't make me laugh, I'm trying to decide,” says Eleanor, and doesn't."}],
 none:[{no:[],txt:"“I hardly know you!” says Eleanor. “We haven't broken a single thing yet.”"}]
};
AWAY.eleanor={where:()=>(season()===3?'Skates':'Rides her bicycle')+' in Lincoln Park on Monday, Wednesday and Friday mornings.',
 learn:["father", "Her father Walter Price owns a dry-goods business and disapproves of everything fun."],
 who:"“Eleanor Price!” she says, and shakes your hand hard. “If a tall man with whiskers asks, you haven't seen me. That's Father. He's in dry goods. He's against this.”",
 end:"Eleanor looks over her shoulder. “I'm meant to be on a blanket with an aunt,” she says.",
 yes:"“Oh, properly!” says Eleanor. “Leave your card with Mother, then. Good luck.”",
 bye:"She's gone before you've finished saying it.",
 hello:[
   {line:'hello_seen_nobody',t:'“I haven’t seen a soul.”',r:"“Oh, you're GOOD at it,” says Eleanor."},
   {line:'hello_what_for',t:'“What is he for?”',r:"She has to think about that one. “Sitting,” says Eleanor."},
   {line:'hello_has_point',t:'“He might have a point.”',r:"“He's got hundreds of them,” she says. “He reads them out at breakfast.”"}],
 spots:{
  "Independence Day":{see:'See what the shouting is',first:"A sack race has gone badly wrong. The young woman at the bottom of the pile isn't in the race at all. She crawls out laughing, with grass in her hair and one shoe.",
   again:"There's been a disaster in the sack race. Eleanor crawls out from under it with grass in her hair. “It's YOU!” she says.",
   opts:[
     {line:'away_other_shoe',t:'“Where’s your other shoe?”',r:"“It's winning,” says Eleanor. You both look. Somebody's dog has got it, and it's well ahead."},
     {line:'away_pull_up',t:'Hold out a hand, and pull her up.',r:"She comes up so fast that you both nearly go down again. “Thank you!” says Eleanor. “Shall we do it on PURPOSE?”"},
     {line:'away_people_look',t:'“People are looking.”',r:"“I should HOPE so,” says Eleanor. But she brushes the grass off."}]},
  Christmas:{see:'Skate on the pond with the crowd',first:"Somebody's made a chain of twenty skaters, and the young woman on the end of it has just been let go. She arrives at your feet, on her back, in a good deal of snow.",
   again:"Eleanor comes off the end of a chain of skaters at a terrible speed. You're what she uses to stop.",
   opts:[
     {line:'away_merry_xmas',t:'“Merry Christmas.”',r:"“Merry CHRISTMAS!” says Eleanor. She's got snow in both ears. “Did you see how far I WENT?”"},
     {line:'away_let_go',t:'“Did they let go of you?”',r:"“I told them to,” she says. “You go MUCH farther.”"},
     {line:'away_break_neck',t:'“You’ll break your neck.”',r:"“I haven't yet,” says Eleanor, “and I've done it four times.”"}],
   end:"Eleanor looks over her shoulder. “I'm meant to be under a rug with an aunt,” she says."}}
};
