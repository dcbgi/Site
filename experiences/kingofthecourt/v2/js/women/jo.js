/* ---------- Jo ---------- */
const J_TOPICS=[
 {about:['older','stage'],no:['away'],txt:"Backstage, the manager is fussing over a seventeen-year-old soprano in a loud, flattering voice. Jo watches, chewing a pickle very slowly.",opts:[
   {line:'hes_a_fool',to:'a',t:'“He’s a fool.”',r:"“He's a fool with a payroll.”"},
   {line:'she_is_very_pretty',to:'b',t:'“She is very pretty.”',r:"Jo takes another pickle and turns her back on you."},
   {line:'a_cutting_remark_about_the',to:'a',t:'A cutting remark about the manager’s waistcoat.',chk:['hum',12],r:"Jo chokes on her pickle laughing."},
   {line:'are_you_worried',to:'b',tags:['asks'],note:['manager','The theater manager wants to replace her with a younger singer.'],t:'“Are you worried?”',r:"“I'm thirty. I'm always worried.”"}],
  tree:{
   a:{txt:"“He told her she's got ‘the gift,’” says Jo. “He told me that. He told the DOG that.” She fishes about in the jar. “She believes him. Look at her.”",opts:[
     {line:'thegift_tell',t:'“Somebody should warn her.”',r:"“They warned me,” says Jo. “I thought they were jealous.” She puts the lid back on. “I've told the wardrobe girl never to leave her on her own with him. It's quicker.”"},
     {line:'thegift_dog',t:'“Did the dog have it?”',r:"“The dog had EVERYTHING,” she says. “He went to New York.”"},
     {line:'thegift_true',t:'“Maybe she has.”',r:"“She has,” says Jo. She bites the end off a pickle. “I wasn't asking.”"}]},
   b:{txt:"“She asked me how I do my eyes,” says Jo. She's got her back to you. “She said, ‘I hope I look like you when I'm OLD.’ She meant it. She's a dear little thing. I could have pushed her in the orchestra.”",opts:[
     {line:'howeyes_did',t:'“What did you tell her?”',r:"“‘Soot,’” she says. “‘And spite.’ She wrote it down.”"},
     {line:'howeyes_show',t:'“Did you show her?”',r:"Her shoulders come down. “Yes,” says Jo. “I sat her on the trunk, and I showed her. I did one, and she did the other.” She turns round. “It's a waste, otherwise. Isn't it?”"},
     {line:'howeyes_not',t:'“You’re not old.”',r:"“I didn't ask you,” she says."}]}}},
 {about:['stage'],no:['away'],txt:"The stagehands are gathered around Jo, who is reading Macbeth aloud and doing all the voices.",opts:[
   {line:'listen_quietly',to:'a',t:'Listen quietly.',r:"She does Lady Macbeth straight at you. You'll have dreams."},
   {line:'take_a_part',to:'b',t:'Take a part.',chk:['acu',12],r:"You're a terrible Banquo. The stagehands cheer anyway."},
   {line:'heckle_playfully',to:'b',t:'Heckle, playfully.',r:"She throws the book at you. Literally. It's a good throw."},
   {line:'shakespeares_dull',to:'b',t:'“Shakespeare’s dull.”',r:"Every stagehand in the room turns to look at you."},
   {line:'where_shakespeare',to:'a',tags:['asks'],note:['shakespeare','Reads Shakespeare to the stagehands. Learned it from a book left in a trunk in Toledo.'],t:'“Where did you learn it?”',r:"“Out of a trunk somebody left in a boarding house in Toledo,” says Jo. “One boot and the whole of Shakespeare.”"}],
  tree:{
   a:{txt:"“They've never let me,” says Jo, when the men have gone back to the ropes. “I've asked. They say, ‘Jo, they'd be waiting for you to fall over.’” She strokes the cover flat. “They would, too. I'd come on with the dagger, and there'd be a TITTER.”",opts:[
     {line:'titter_first',t:'“For the first line, maybe.”',chk:['acu',11],r:"She gives you a look that makes you glad there's no dagger. Then it changes. “For the first LINE,” says Jo. She's turning the pages. “I'd want them to. I'd want them right there, with their mouths open.”"},
     {line:'titter_me',t:'“I wasn’t laughing.”',r:"“No,” she says. “I saw you. You'd gone a very nasty color.” It's the highest praise she knows."},
     {line:'titter_true',t:'“You are funnier than you’re frightening.”',r:"“I'm exactly as funny as I'm frightening,” says Jo. She smiles at you. You stop smiling."}]},
   b:{txt:"Jo's got her foot up on a barrel. “Whoever's in here,” she says, thumping the book, “he'd been on. You can tell. There's always something to do while the other fellow gets changed.”",opts:[
     {line:'whoeverinhere_porter',t:'“The porter’s your part.”',chk:['hum',10],r:"“The PORTER!” she says. “Yes! Drunk! With a lantern!” She does him on the spot. There's a stagehand has to be helped off the flies."},
     {line:'whoeverinhere_know',t:'“I never thought of it like that.”',r:"“Nobody does,” says Jo. “They think he was a statue.” She hunts through it with a licked thumb. “Here. Sit down. This bit's only there because a boy had to get out of a dress.”"},
     {line:'whoeverinhere_long',t:'“It still goes on a bit.”',r:"“So do you,” she says."}]}}},
 {when:w=>likes(w,'level6')&&!hasNote(w,'liesl'),no:['watching','dance','races','alone'],about:['home'],txt:[{no:['away'],txt:"She's counting her pay envelope, slipping most of it into another envelope addressed in careful handwriting."},
   {no:[],txt:"She's slipping most of a week's pay into an envelope addressed in careful handwriting."}],opts:[
   {line:'ask_who_its_for',to:'a',tags:['asks'],note:['liesl','Pays for her little sister Liesl’s convent school in Milwaukee. Nobody knows.'],t:'Ask who it’s for.',chk:['cha',13],r:"A long pause. “My sister. Liesl. Convent school. She's going to be a lady.” She says it fiercely."},
   {line:'say_nothing',to:'b',t:'Say nothing.',r:"She notices you not asking. She likes it."},
   {line:'saving_for_a_rainy_day',to:'b',t:'“Saving for a rainy day?”',r:"“Something like that.”"},
   {line:'thats_a_lot_to_send',to:'b',t:'“That’s a lot to send away.”',r:"“Mind your business.”"}],
  tree:{
   a:{txt:"“She writes to me about pianos,” says Jo. “And a girl called Agnes. She thinks that I've a position. ‘In entertainment.’ She's told the nuns.” She licks the flap. “I put on my best hand. I've got a separate PEN.”",opts:[
     {line:'aposition_pen',t:'“Let me see the hand.”',r:"It's beautiful. It's round, and careful, and it's got no jokes in it anywhere. Jo takes it back quickly. “That's who I'd have been,” she says."},
     {line:'aposition_walk',t:'“I’ll walk you to the post.”',r:"“Will you?” says Jo. “I stand there with it half in the slot, like a fool. I say, ‘There goes the rent.’ Somebody ought to give me a push.”"},
     {line:'aposition_tell',t:'“You ought to tell her what you do.”',r:"“You ought to keep your trap shut,” she says. It's really quite friendly. It's a warning, all the same."}]},
   b:{txt:"Jo's put it away inside her dress. What's left is a dollar and some cents, and she's making it into two small heaps. “That's food,” she says, “and that's everything else.” She moves a nickel. She moves it back.",opts:[
     {line:'twoheaps_supper',t:'“I haven’t eaten. Come and keep me company.”',r:"She knows precisely what you're doing. She lets the nickel alone. “You're to order the liver,” says Jo. “I'm going to want some of it.”"},
     {line:'twoheaps_which',t:'“Which are the pickles in?”',r:"“That's not food,” she says, shocked. “That's CHURCH.”"},
     {line:'twoheaps_lend',t:'“I can lend you something.”',r:"The heaps are gone. You didn't even see her hand. “I'm all right, thanks,” says Jo."}]}}},
 {about:['men'],no:['away'],txt:"A rich man with a gold-topped cane is waiting at the stage door with orchids. Jo groans.",opts:[
   {line:'tell_him_shes_already_gone',to:'a',t:'Tell him she’s already gone home.',chk:['ner',12],r:"He says he'll wait. Jo, hiding behind a flat, blows you a kiss."},
   {line:'show_her_the_back_way',to:'a',t:'Show her the back way out.',r:"“A man who knows the back way. Dangerous.”"},
   {line:'lucky_girl',to:'b',t:'“Lucky girl.”',r:"She looks at you like you're one of them."},
   {line:'stand_back_and_see_what',to:'b',t:'Stand back and see what she does.',r:"She sends him off with three words. You don't hear them. He does."},
   {line:'johnnies_want',to:'b',tags:['asks'],note:['johnnies','Despises stage-door Johnnies. Not one of them could name a song.'],t:'“What do they want?”',r:"“To be seen waiting,” says Jo. “Not one of them could name a song.”"}],
  tree:{
   a:{txt:"You're in the alley, the two of you, behind the ash cans. Jo's got her skirt bunched up in one hand and a jar in the other. She's shaking with laughter. “I did this for a DUKE, once,” she whispers. “I went out down the coal chute.”",opts:[
     {line:'coalchute_duke',t:'“What did the duke do?”',r:"“He married the contortionist,” says Jo. “She'd got stuck.”"},
     {line:'coalchute_where',t:'“Where to?”',r:"“Somewhere with a stove, and no mirrors,” she says. She's stopped laughing, but her eyes haven't. “You choose. I'm sick of choosing.”"},
     {line:'coalchute_flowers',t:'“Those were good orchids.”',r:"“You go and have supper with him, then,” says Jo. “He'll want you to wear the hat.”"}]},
   b:{txt:"The cane's gone. The orchids are on the ash can. Jo turns one over with her toe. “Four dollars, those are,” she says. “He'd have told me so by the soup.”",opts:[
     {line:'fourorchids_give',t:'“Give them to the scrubwoman.”',r:"You do it together. She's called Mrs. Dolan, and she's sixty. She puts one behind each ear, and does the whole of the back stairs like that. “Now THEY'VE had a night out,” says Jo."},
     {line:'fourorchids_pickle',t:'“I’ve got eleven cents. How do you feel about a pretzel?”',r:"Jo puts her hand over her heart. “Take me,” she says, to the gods. A window goes up. “Take me AWAY from all this!”"},
     {line:'fourorchids_polite',t:'“He seemed polite enough.”',r:"“He was,” says Jo. “They are. They're as polite as you like until you've sat down.”"}]}}},
 {no:[],about:['home'],txt:[{no:['away'],txt:"She's in a strange quiet mood tonight, humming a German lullaby to herself."},
   {no:['indoors','races','beer'],txt:"She's in a strange quiet mood today, humming a German lullaby to herself."}],opts:[
   {line:'ask_about_home',to:'a',tags:['asks'],note:['milwaukee','From Milwaukee. German family. Hasn’t been home in six years.'],t:'Ask about home.',r:"“Milwaukee. Beer, Lutherans, and my mother's disappointment.”"},
   {line:'hum_along',to:'a',t:'Hum along.',chk:['acu',11],r:"She stops, startled, then sings the second verse softly, just for you."},
   {line:'homesick',to:'b',t:'“Homesick?”',r:"“Always. Never.”"},
   {line:'leave_her_be',to:'b',t:'Leave her be.',r:"She squeezes your hand."}],
  tree:{
   a:{txt:"“My father sang that,” says Jo. “He was a cooper. He had a very low voice. He never sang it to US. He sang it to the barrels.” She has a try at the bottom note. She can't get there. “You had to be under the bench.”",opts:[
     {line:'underbench_you',t:'“Were you?”',r:"“Every night,” she says. “With the shavings. He knew. He used to put a cushion there, and he never said.”"},
     {line:'underbench_barrel',t:'“That explains the volume.”',r:"She gives a snort. It breaks the mood right in half, and she's glad of it. “He filled a seat, too,” says Jo."},
     {line:'underbench_words',t:'“What do the words mean?”',r:"“‘Go to sleep,’” she says. “‘The sheep's outside, and the moon's his shepherd. I'm here.’” She shrugs. “It's not much of a lyric.” She sings it to you again, though, from there."}]},
   b:{about:['stage'],txt:"She's leaning on you slightly. She may not know it. “Some nights you come off, and it's all still going,” says Jo. “In your ears. All that row. And you go up the stairs, and shut your door, and it's just YOU in there, with your ears ringing.”",opts:[
     {line:'earsringing_sit',t:'“Stay here till it stops.”',r:"It takes a good while. “There,” says Jo. “Do you hear that? That's nothing. That's lovely, that is.”"},
     {line:'earsringing_hum',t:'“What does it sound like?”',r:"She listens. “A very big kettle,” she says, “that's proud of me.”"},
     {line:'earsringing_all',t:'“But you get them on their feet!”',r:"“I do,” says Jo. She straightens up. She's stopped leaning. “Aren't they grand?”"}]}}},
 {no:[],about:['home'],txt:"“Four years in the same room,” says Jo, “and I've never unpacked the trunk. I tripped over it this morning. I said, ‘Excuse me.’”",opts:[
   {line:'nevertrunk_why',to:'b',tags:['asks'],note:['trunk','Has had the same room for four years and never unpacked her trunk.'],t:'“Why not unpack it?”',r:"“You never know,” she says. She waits, as if there might be more to it than that. There isn't."},
   {line:'nevertrunk_said',to:'a',t:'“What did the trunk say?”',r:"“‘Mind where you're going,’” says Jo. “I said, ‘You first.’”"},
   {line:'nevertrunk_lift',to:'b',t:'“I’ll help you carry it out of the way.”',r:"“Out of the way of WHAT?” she says. “It's a bed and a hook.” But she looks at you twice."},
   {line:'nevertrunk_sad',to:'a',t:'“That’s no way to live.”',r:"“It's three dollars a week,” says Jo."}],
  tree:{
   a:{txt:"“That trunk's been round the country twice,” she says. “It's got labels from towns that burned down. It fell off a train in Ohio, and the train waited. It never waited for ME.”",opts:[
     {line:'trunktrain_who',to:'a2',t:'“Which of you gets better billing?”',chk:['hum',10],r:"“In Dayton? The trunk,” says Jo. “They'd spelled it right.”"},
     {line:'trunktrain_left',to:'a2',t:'“You got left behind?”',r:"“In Lima, Ohio,” she says. “In spangles. In February. I walked up to a farm and sang for my breakfast. They thought that I was an angel. I had two eggs.”"},
     {line:'trunktrain_new',to:'z',t:'“You should buy a new one.”',r:"“You should wash your mouth out,” says Jo."}]},
   b:{txt:"“My mother packed that trunk,” says Jo. “She folded everything in thirds. She didn't say a word. Then she put in a pot holder.” She holds up her hands. “A POT HOLDER.”",opts:[
     {line:'potholder_kept',to:'b2',t:'“Have you still got it?”',r:"“It's still in there,” she says. “At the bottom. I've gone right down to it a few times.”"},
     {line:'potholder_pot',to:'b2',t:'“Did she put in a pot?”',r:"“She knew me better than that,” says Jo."},
     {line:'potholder_kind',to:'z',t:'“That was thoughtful.”',r:"“It was a comment,” she says."}]},
   a2:{txt:"“I'll tell you what's a joke,” says Jo. “I'm good at leaving. I could do it in eleven minutes. I'd be on the platform before you'd found your hat. And I've been in this town for four years, and I water the landlady's geranium.”",opts:[
     {line:'geranium_name',to:'z',t:'“How’s the geranium?”',r:"“Leggy,” says Jo. “She wants a south window.” She hears herself. “Oh, God help me,” she says, “I've gone and settled.”"},
     {line:'geranium_stay',to:'z',t:'“You don’t look like you’re leaving.”',chk:['cha',11],r:"“Don't I?” she says. She looks down, to see what it is that's given her away."}]},
   b2:{txt:"“I sent her a ticket, once,” says Jo. “My first good week. Front row. She sent it back. She'd ironed it.” She laughs. She does it beautifully. “It was the flattest ticket you ever saw.”",opts:[
     {line:'ironedticket_row',to:'z',t:'“What did you do with the seat?”',r:"“I sang to it,” she says. She'd been going to stop there. “I still save one. When it's a good house. It's a stupid thing to do.”"},
     {line:'ironedticket_not',to:'z',t:'“You don’t have to make that one funny.”',chk:['ner',11],r:"She's got her mouth open to do it. She shuts it. “Well, now what do I do with my face?” says Jo."}]},
   z:{txt:"“Anyhow,” says Jo. “I've hung up one dress. Last week. On the hook.” She's watching you out of the side of her eye. “Don't make a thing of it.”",opts:[
     {line:'onedress_not',t:'“Make a thing of what?”',r:"“Good man,” says Jo."},
     {line:'onedress_color',t:'“Which dress?”',r:"“The gray one,” she says. “It's the one I'd wear if I was only going out for bread.”"},
     {line:'onedress_applaud',t:'Applaud.',r:"She takes the bow. She does the whole thing, right down to the roses. “You ass,” says Jo, delighted."}]}}},
 {no:[],about:['stage','older'],txt:"“They've put up the new bills,” says Jo. “I'm still on them. I had to get down on my knees to find me. I'm under the seals.”",opts:[
   {line:'theseals_good',to:'a',t:'“Are they good seals?”',r:"“They're MARVELOUS,” she says bitterly. “One of them plays the horn.”"},
   {line:'theseals_size',to:'b',tags:['asks'],note:['elevenred','Her name used to be eleven inches high, in red. Now it’s under the seals.'],t:'“How big did you use to be?”',r:"“Eleven inches,” says Jo. “In red. You could read me from a tram.” She shows you, between her hands. She leaves them there for a second."},
   {line:'theseals_fools',to:'b',t:'“Then they’re fools.”',r:"“They're not, you know,” she says. “They can count.”"},
   {line:'theseals_paint',to:'a',t:'“I’ve got a pot of paint.”',r:"She takes hold of your lapel. “Don't tempt me,” says Jo. “I've got a ladder.”"}],
  tree:{
   a:{txt:"“The worst of it is, I like the seals,” says Jo. “There's a little one called Bismarck. He waits for me in the wings. I give him a herring. He's the only man in the company who's never asked me how old I am.”",opts:[
     {line:'bismarck_meet',to:'a2',t:'“I ought to be jealous.”',r:"“You ought,” she says. “He's got lovely eyes. He's all his own hair.”"},
     {line:'bismarck_after',to:'a2',t:'“Where do they go, after the season?”',r:"“That's just what I asked,” says Jo. “Nobody'd thought about it.” She's frowning. “I've had a word with the zoo.”"},
     {line:'bismarck_fish',to:'z',t:'“It must smell back there.”',r:"“It does,” says Jo. “And now there are seals as well.”"}]},
   b:{txt:"“You go down half an inch at a time,” she says. “You don't see it. Then there's a day when you walk past a wall, and it takes you a minute.” She shrugs. She's got a very good shrug. It reaches the balcony.",opts:[
     {line:'halfinch_minute',to:'b2',t:'“It wouldn’t take me a minute.”',chk:['cha',11],r:"“What wouldn't?” says Jo. “Finding you on it.” She gives you a long hard stare. She can't find the string on it."},
     {line:'halfinch_seals',to:'b2',t:'“It’s the shrug that they’re paying for.”',r:"“This?” she says. She does it again, smaller. “I got it off a baker in Racine.”"},
     {line:'halfinch_time',to:'z',t:'“It happens to everybody.”',r:"“It doesn't happen to TENORS,” says Jo."}]},
   a2:{txt:"“They get to be about twelve, and they won't play their horns any more,” says Jo. “They look at it. You can see that they remember. And they just think, ‘No, I don't believe I will.’ And they go and lie down on a rock.” She seems much struck by it. “I'd never thought of that.”",opts:[
     {line:'liedown_would',to:'z',t:'“Would you?”',r:"“Not yet,” she says. She rolls her shoulders. “I've still got a couple of toots in me. But I like knowing that there's a rock.”"},
     {line:'liedown_herring',to:'z',t:'“I’d bring the herring.”',r:"It comes out before you've thought. Jo doesn't say anything smart. She does up a button that was done up already."}]},
   b2:{txt:"“I went back with a pencil,” says Jo. “Last night, after the second house. I was only going to put a mustache on the soprano.” She stops. “There was a little girl there, reading it. With her finger. She'd got all the way down to me. She said, ‘What's a Kessler?’”",opts:[
     {line:'whatskessler_say',to:'z',t:'“What did you tell her?”',r:"“I said, ‘It's what's holding up the seals,’” says Jo. She's pleased with it. She looks away, and she's more than pleased. “She went back and said it to her mother.”"},
     {line:'whatskessler_draw',to:'z',t:'“And the mustache?”',r:"“She did it,” she says. “I held her up.”"}]},
   z:{txt:"“If I go below the plumbing notice,” says Jo, “you've my permission to shoot me.”",opts:[
     {line:'plumbing_loud',t:'“They’d hear you from under the river.”',r:"“They would,” she says. “They'd say, ‘Who's THAT?’” She's cheered up no end."},
     {line:'plumbing_read',t:'“I’d read the plumbing.”',r:"“You'd come in on your knees with a candle,” says Jo. She thinks about it. “You would, too.”"},
     {line:'plumbing_pipe',t:'“You could marry the plumber.”',r:"“I've met him,” she says. “He drips.”"}]}}},
 {no:['away'],about:['stage'],txt:"“I'll show you something disgusting,” says Jo. She's got a tin bucket. It has a face painted on it, and a small mustache. “This is Edwin. I'm sick in him every night at ten to eight.”",opts:[
   {line:'edwin_every',to:'b',tags:['asks'],note:['edwin','Is sick in a bucket called Edwin before every show.'],t:'“Every night?”',r:"“Eleven years,” she says. “I've missed two. I was dreadful both times.”"},
   {line:'edwin_how',to:'a',t:'“How do you do, Edwin.”',chk:['hum',9],r:"“He won't shake hands,” says Jo. “You'd be glad of it, if you knew.”"},
   {line:'edwin_ugh',to:'a',t:'“You were right. That’s disgusting.”',r:"“ISN'T it?” she says fondly."},
   {line:'edwin_frightened',to:'b',t:'“But you’re never nervous.”',r:"“I'm never nervous at ten to NINE,” says Jo."}],
  tree:{
   a:{txt:"“He's named for Edwin Booth,” says Jo. “I met him, once, in a corridor. I'd been told that he was the greatest actor living. He was sitting on a laundry basket with his head between his knees. He said, ‘Is it a full house?’ I said yes. He said, ‘Oh, GOD.’”",opts:[
     {line:'boothbasket_did',to:'a2',t:'“What did you do?”',r:"“I held his crown,” she says. “Then he got up, he put it on, and he was nine feet tall. I've never got over it.”"},
     {line:'boothbasket_same',to:'a2',t:'“Then you’re in good company.”',r:"“The best,” says Jo. “We ought to have a club. We'd need a drain.”"},
     {line:'boothbasket_great',to:'z',t:'“I thought the great ones didn’t get nervous.”',r:"“You thought wrong, love,” she says. “It's the bad ones who sleep.”"}]},
   b:{txt:"“It's always the same,” says Jo. “I think, ‘They're going to find out.’ I don't know what. Eleven years, and I've never known what. I only know that it's going to be TONIGHT.”",opts:[
     {line:'findout_what',to:'b2',t:'“What’s the worst it could be?”',r:"She's never tried to look at it. She does, for a bit. “That there's nobody in here,” she says. “That they'd lift up the wig, and there'd be a peg.”"},
     {line:'findout_tonight',to:'b2',t:'“I’ve found out. You’re fine.”',chk:['hum',11],r:"“What did you find?” says Jo suspiciously. “Pickles,” you say. She has to put Edwin down."},
     {line:'findout_silly',to:'z',t:'“But they love you.”',r:"“They love a woman who isn't in the bucket at ten to eight,” she says."}]},
   a2:{txt:"“And then you go on,” says Jo. “And it's the strangest thing. It all stops. It's quiet in there. It's the only place in the world where I know what to do with my hands.” She looks down at them. “I'm no good with them out here.”",opts:[
     {line:'myhands_take',to:'z',t:'Take one.',chk:['ner',10],r:"“There,” you say. “That's one of them seen to.” She regards it with deep suspicion. She gives you the other."},
     {line:'myhands_know',to:'z',t:'“Out here you don’t have to do anything with them.”',r:"“Don't I?” says Jo. She lets them hang there. She looks extraordinarily awkward. She looks about nineteen."}]},
   b2:{txt:"“There was a girl in Peoria who used to hold my hair,” says Jo. “She did the wardrobe. She never said, ‘You'll be fine.’ She'd say, ‘That was the soup.’” She wipes Edwin's mustache with her thumb. “I've had men send me emeralds, and I couldn't tell you what they looked like. I could draw you that girl.”",opts:[
     {line:'thesoup_hair',to:'z',t:'“I’m free at ten to eight.”',r:"“You're not serious,” says Jo. You are. She looks you over. “You'd have to say that it was the soup,” she says. “Whatever it was.”"},
     {line:'thesoup_name',to:'z',t:'“What was her name?”',r:"“Ada,” she says. “Ada Platt. She had warts.” You both think well of Ada Platt for a moment."}]},
   z:{txt:"“Don't you ever tell the Tribune,” says Jo.",opts:[
     {line:'telltribune_bill',t:'“Edwin ought to be on the bill.”',r:"“He'd be over ME,” she says, “the way things are going.”"},
     {line:'telltribune_never',t:'“Not a word.”',r:"She nods. She puts him away, under the shelf, with his face to the wall. “It's so he won't see me change,” says Jo."},
     {line:'telltribune_brave',t:'“I think that’s the bravest bucket in Chicago.”',r:"“Get out,” says Jo. She's got something in her eye. “Or I'll name one after you.”"}]}}},
 {no:['watching','library','ice','dance'],about:['older','stage'],txt:"“I've lost a note,” says Jo. She says it to the lid of the pickle jar. “It's the top one. I had it on Thursday. I've looked everywhere.”",opts:[
   {line:'topnote_know',to:'b',tags:['asks'],note:['topnote','Has lost her top note, and hasn’t told the theater.'],t:'“Does anyone know?”',r:"“You,” she says. “And a cat.”"},
   {line:'topnote_pocket',to:'a',t:'“Have you tried your other coat?”',chk:['hum',10],r:"“I've had the LINING out,” says Jo. There's a wobble in it, but it's a laugh."},
   {line:'topnote_rest',to:'b',t:'“You’re only tired.”',r:"“I've been tired since 1874,” she says. “I had the note.”"},
   {line:'topnote_few',to:'a',t:'“You’ve got plenty of others.”',r:"“You've plenty of fingers,” says Jo. “Pick one.”"}],
  tree:{
   a:{txt:"“It isn't even in many songs,” she says. “It's in one. It's the last note of the last verse, and they lean forward for it. I've seen them do it. Nine hundred people, all at once. I used to think, ‘You lovely greedy pigs. HERE.’”",opts:[
     {line:'greedypigs_now',to:'a2',t:'“What did you do on Saturday?”',r:"“I pointed at the balcony,” says Jo. “I put my hand to my ear. And THEY sang it.” She shakes her head. “It brought the house down. They think I did it on purpose.”"},
     {line:'greedypigs_miss',to:'a2',t:'“You’ll miss it.”',r:"“Yes,” she says. “I keep going to use it.”"},
     {line:'greedypigs_song',to:'z',t:'“Sing a different song.”',r:"“They don't come for a DIFFERENT song,” says Jo."}]},
   b:{txt:"“I found it in a barn,” says Jo. “I was fourteen. I'd been told to go and shout for the cow, and out it came. The cow sat down. I thought, ‘What was THAT?’ I did it again, and I never went back in to supper.” She turns the jar round and round. “It's the oldest thing I've got.”",opts:[
     {line:'cowsat_thanks',to:'b2',t:'“Sixteen years. It worked hard.”',chk:['cha',11],r:"She stops turning the jar. “It did,” says Jo. “It never missed a matinee.” She's not laughing. “I never thought of thanking it. I've just been calling it names.”"},
     {line:'cowsat_cow',to:'b2',t:'“What was the cow’s name?”',r:"“Hildegard,” she says. “She'd a very good ear. She walked out on my cousin.”"},
     {line:'cowsat_barn',to:'z',t:'“Maybe you should go back to the barn.”',r:"“Maybe I should,” says Jo. “I'd want a bigger cow.”"}]},
   a2:{txt:"“Do you know what I did on Saturday, after the show?” says Jo. “I went up on the roof, and I had a go at it. By myself. It was raining. I got a sort of a squeak. Then somebody across the alley opened a window, and said, ‘IS THAT CAT ALL RIGHT?’”",opts:[
     {line:'isthatcat_say',to:'z',t:'“What did you tell him?”',r:"“‘He's thirty,’” says Jo. She can't go on. She's hanging on to you, she's laughing so hard, and some of it isn't laughing."},
     {line:'isthatcat_there',to:'z',t:'“Next time, I’ll come up with an umbrella.”',r:"“What for?” she says. “To hold.” She has a look at that from several sides. “It's a flat roof,” says Jo. “There's room for two.”"}]},
   b2:{txt:"“There's a song with that note in it,” she says. “I'll take it down a tone. Nobody'll know. The conductor'll know, he'll look at his shoes.” She breathes in. “And then it'll be mine again, only it'll be browner. I've always liked brown.” She's trying it on. You can see her turning to look at the back.",opts:[
     {line:'likebrown_sing',to:'z',t:'“Let me hear it brown.”',chk:['ner',11],r:"She does four bars, right down in the bottom of it. The hair goes up on your arms. “Oh,” says Jo. She'd only been trying to be cheerful. “Oh, but that's BETTER.”"},
     {line:'likebrown_suits',to:'z',t:'“It’ll suit you.”',r:"“Will it?” she says. “Or are you being nice?” You ask her if you ever have been. Jo breathes out. “No,” she says. “Thank God.”"}]},
   z:{txt:"Jo holds out the jar. There's one left. “Halves,” she says. She doesn't do halves.",opts:[
     {line:'lasthalf_eat',t:'Take your half. Say nothing.',r:"You sit there and crunch. It's a very loud thing to do, and it's about the most peaceful you've ever seen her."},
     {line:'lasthalf_all',t:'“You have it. You’re in mourning.”',r:"“I am,” says Jo with her mouth full. “I'm a widow. I'd like it noted.”"},
     {line:'lasthalf_toast',t:'“To the note.”',r:"You knock the two bits together. “To the note, the old cow,” says Jo."}]}}},
 {no:['away'],about:['men','you'],txt:"“You see this?” says Jo. It's a hatbox. It's full of gloves. There are nineteen of them, and they're all men's, and they're all lefts. “They leave them. So as to have to come back.”",opts:[
   {line:'nineteenlefts_did',to:'b',tags:['asks'],note:['lefts','Has a hatbox of nineteen left-hand gloves. Men leave them so as to have to come back. None did.'],t:'“Did they? Come back?”',r:"“Count the gloves,” she says."},
   {line:'nineteenlefts_hand',to:'a',t:'“You could start a shop, for one-handed men.”',chk:['hum',10],r:"“I've had an offer,” says Jo. “He'd only fifteen cents. He couldn't clap, either.”"},
   {line:'nineteenlefts_keep',to:'b',t:'“Why do you keep them?”',r:"“They're good gloves,” she says. She picks one up and puts it down. “I use them for the stove.”"},
   {line:'nineteenlefts_lucky',to:'a',t:'“You’ve had a lot of admirers.”',r:"“I've had a lot of LEFTS,” says Jo."}],
  tree:{
   a:{txt:"“That's a banker,” says Jo. “That's a man who made pianos. That one's a lieutenant, he cried. This one, he told me I'd changed his life. He'd left his TRAM TICKET in the thumb.” She drops it back in. “It was a return.”",opts:[
     {line:'wasreturn_cried',to:'a2',t:'“Did you like any of them?”',r:"“The lieutenant,” she says. She's caught a bit off guard. “He'd big ears. He carried my bag, and he asked me if it was heavy work.” She shuts the lid halfway. “He had a very nice wife, I believe.”"},
     {line:'wasreturn_reuse',to:'a2',t:'“Was the ticket any good?”',r:"“I went to EVANSTON on it,” says Jo."},
     {line:'wasreturn_flatter',to:'z',t:'“I can see why they’d fall for you.”',r:"“They fell, all right,” she says. “They got up again by the morning.”"}]},
   b:{txt:"“The first one I kept because I believed it,” says Jo. “I was nineteen. I put it on the windowsill, where he'd see. I'd got my good dress on for a week. I got to be very fond of that glove.” She finds it for you. It's gone quite pale. “That's the sun.”",opts:[
     {line:'palegloves_you',to:'b2',t:'“He was an idiot.”',r:"“He was a hat salesman,” she says. “It's allowed.” But she's put the pale one on the top."},
     {line:'palegloves_week',to:'b2',t:'“What happened after the week?”',r:"“I took off the dress,” says Jo, “and I went and got better.” She says it lightly. “I mean, I got better at SINGING. I was furious. I got a whole octave out of that man.”"},
     {line:'palegloves_silly',to:'z',t:'“You were young.”',r:"“I was,” she says. “I was so young. I can't tell you how young I was. He told ME.”"}]},
   a2:{txt:"“You'll have noticed that I've been looking at your hands,” says Jo. “I do it with everybody. I check that they've got both of them on, when they go.” She's smiling. “You've never left so much as a button. I've LOOKED.”",opts:[
     {line:'bothgloves_need',to:'z',t:'“I didn’t think I needed an excuse.”',chk:['cha',11],r:"The smile's still there, but she seems to have forgotten about it. “No,” says Jo. “You just come in. You just walk in and sit down.”"},
     {line:'bothgloves_cold',to:'z',t:'“They’re my only pair. I need them.”',r:"“That's the most honest thing that a man ever said in this dressing room,” says Jo. “I'd like it in needlepoint.”"}]},
   b2:{txt:"“I had a clear-out in the spring,” she says. “I got as far as the stove with them. I had the lid up. And I thought, ‘Jo, if you burn these you'll have been wrong about nineteen men, and you'll have nothing to show for it.’”",opts:[
     {line:'clearout_show',to:'z',t:'“You’ve got something to show for it.”',r:"“What?” says Jo. “An octave.” She throws a glove at you. She's bright pink."},
     {line:'clearout_burn',to:'z',t:'“I’ll hold up the lid, if you like.”',r:"You go and do it, the two of you, one after another. She gives each of them a line. There's an army one, and it gets a salute. She keeps the pale one. “She was all right,” says Jo. “That girl.”"}]},
   z:{about:['men','you'],txt:"“You'd better be off,” says Jo. She looks you over, top to bottom. She's holding out her palm. “Show me.”",opts:[
     {line:'showme_both',t:'Hold up both hands, gloves on.',r:"“All present,” says Jo. She inspects them, back and front. She takes rather longer over the left."},
     {line:'showme_right',t:'Leave the right one.',r:"She stares at it. “That's the wrong HAND,” says Jo. She sits down on the trunk, and she laughs until the stage manager comes. It's got a box of its own."},
     {line:'showme_wed',t:'“I’ll see you Wednesday.”',r:"“You will, will you?” says Jo. She's furious. She's already thinking about the kettle."}]}}},
 {no:['outdoors','watching','dance'],about:['stage'],txt:"“I've written a song,” says Jo. “It's got no jokes. Nobody dies in it. The manager says, ‘Where's the TURN, Jo?’ I said that there isn't one. She just goes home.”",opts:[
   {line:'justhome_hear',to:'b',tags:['asks'],note:['ownsong','Has written a song of her own. It’s got no jokes in it.'],t:'“Can I hear it?”',r:"“No,” says Jo, very fast."},
   {line:'justhome_turn',to:'a',t:'“You could have her trip on the step.”',r:"“He's OFFERED me that,” she says. “He offered me a dog.”"},
   {line:'justhome_what',to:'b',t:'“What happens when she gets there?”',r:"She blinks. “She lights the lamp,” says Jo. “How did you know that there's another verse?”"},
   {line:'justhome_who',to:'a',t:'“Will it sell?”',r:"“You've a promising future in management,” she says."}],
  tree:{
   a:{txt:"“I give them what they want,” says Jo. “I'm not proud. I'll fall over a chair. I've fallen over that chair two thousand times, and I love that chair. It's just that I'd like to do three minutes, once, where I'm standing UP.”",opts:[
     {line:'standingup_when',to:'a2',t:'“When’s the house at its quietest?”',r:"She narrows her eyes. “Second house, Tuesday,” she says. “After the acrobats. They're worn out. They'd listen to a coal bill.” She's begun to walk up and down."},
     {line:'standingup_chair',to:'a2',t:'“What does the chair say?”',r:"“He'd be lost without me,” says Jo. “He'd be furniture.”"},
     {line:'standingup_safe',to:'z',t:'“Better to stick to what works.”',r:"“That's what's on his WALL,” she says. “He's got it framed.”"}]},
   b:{txt:"“It's stupid,” says Jo. “It's only a woman walking home. It's late, and her feet hurt. She goes past all the windows. She thinks about what they've had for supper. That's the first verse. It's all SUPPERS.” She's gone red. “I warned you.”",opts:[
     {line:'allsuppers_what',to:'b2',t:'“What have they had?”',r:"“Cabbage,” she says. “Then chops. Then there's one with a birthday.” She isn't red any more. She's in the street. “She stops for a minute, at that one.”"},
     {line:'allsuppers_know',to:'b2',t:'“I’ve done that walk.”',r:"Jo looks at you. “Have you?” she says slowly. “Then it's not only me.”"},
     {line:'allsuppers_funny',to:'z',t:'“It could be funny, with all those suppers.”',r:"“Everything could,” says Jo. “That's the trouble with me.”"}]},
   a2:{txt:"“If it goes wrong, I'll have the chair in the wings,” says Jo. “I can always go and get the chair.” She shakes her head. “I shan't, though. I'll just die there. I'll have to stand and hear nine hundred people not know what to do with their FEET.”",opts:[
     {line:'getthechair_one',to:'z',t:'“There’ll be one who does.”',r:"“One what?” she says. Then she's got it. “You'd clap at a coal bill,” says Jo. But she's stopped looking for the chair."},
     {line:'getthechair_fall',to:'z',t:'“If it dies, I’ll fall over in the aisle.”',chk:['ner',10],r:"“Would you?” says Jo. “With a tray?” “With two.” She takes hold of both of your ears and shakes your head for you."}]},
   b2:{txt:"You don't say anything. After a while she starts, down at the floor, hardly over her breath. It's very plain. There's a key in it, and a cold stove, and a lamp. When she gets to the lamp she doesn't put anything on the end of it. She just stops.",opts:[
     {line:'thelamp_quiet',to:'z',t:'Wait. Let it stay quiet.',r:"It's the longest you've ever heard her not say something. “Well?” she says at last. She sees your face. “Oh,” says Jo. “Good.”"},
     {line:'thelamp_drag',to:'z',t:'“The cabbage goes on a line too long.”',chk:['acu',11],r:"She breathes in, to kill you. She runs it through in her head. “It DOES,” says Jo. She's got her pencil out. She looks happier than you've ever seen her."}]},
   z:{txt:"“If you tell anyone,” says Jo, “I'll say that you wrote it.”",opts:[
     {line:'yousay_deny',t:'“No one would believe it of me.”',r:"“That's not flattery, is it?” says Jo. She checks it for a false bottom. “No,” she says. “It's an insult to you. That's all right, then.”"},
     {line:'yousay_tuesday',t:'“Sing it to them. All of it. Standing up.”',r:"She says a short word in German. “Second house, on Tuesday,” says Jo. “You sit in row F. There's one line in it about chops, and I'm going to sing it at you.”"},
     {line:'yousay_again',t:'“Sing me the last verse.”',r:"“You get it once,” she says. She's halfway through before she's finished saying so."}]}}},
 {no:[],about:['off'],txt:"“I had yesterday off,” says Jo, “so I went shopping. I told the grocer that I was a schoolteacher. I bought a cabbage. I'd no idea what to do with it. I took it for a walk.”",opts:[
   {line:'cabbagewalk_name',to:'a',t:'“Did it behave?”',r:"“It was no trouble at all,” she says. “An old man tipped his hat to us.”"},
   {line:'cabbagewalk_why',to:'b',tags:['asks'],note:['schoolteacher','On her day off, tells shopkeepers she’s a schoolteacher.'],t:'“Why a schoolteacher?”',r:"“I wanted to see what they'd do,” says Jo. “He said, ‘Mind the step, ma'am.’” She does him: the hat, the voice. She does it twice. “‘Ma'am.’”"},
   {line:'cabbagewalk_what',to:'b',t:'“What would you teach?”',r:"“Falling,” she says. “And deportment.”"},
   {line:'cabbagewalk_lie',to:'a',t:'“So you lied to the poor man.”',r:"“I lied to a grocer,” says Jo. “He had his thumb on the scale. We were neither of us at our best.”"}],
  tree:{
   a:{txt:"“I like to see how long I can be somebody else,” says Jo. “I've been a nurse. I've been a widow from Moline. I was a missionary for the whole of a Sunday, and I had to give a man fifty cents. Nobody's ever looked at me and said, ‘I know you. You're the one who falls off the chair.’”",opts:[
     {line:'frommoline_miss',to:'a2',t:'“Would you like it if they did?”',r:"“I'd die,” she says. She thinks some more. “I waited, a bit. At the tram stop. I had my good side out.”"},
     {line:'frommoline_me',to:'a2',t:'“And who am I walking out with?”',chk:['hum',11],r:"“That depends,” says Jo. “What's my husband do? In Moline?” “He’s dead.” “Oh, so he IS,” she says. “I'm all alone in the world.” She takes your arm in a way that they'd talk about in Moline."},
     {line:'frommoline_real',to:'z',t:'“Why not just be yourself?”',r:"“You go first,” she says."}]},
   b:{txt:"“You should have seen how he wrapped that cabbage,” says Jo. “In two sheets. With string. If he'd known, he'd have winked, and thrown in a carrot.” She looks away. “I've had carrots all my life. I'd never had the string.”",opts:[
     {line:'neverstring_next',to:'b2',t:'“You had it because of how you talk, not what you said you were.”',chk:['acu',11],r:"“I was doing a VOICE,” says Jo. She goes back over it. She frowns. “No, I wasn't,” she says. “I'd forgotten to.”"},
     {line:'neverstring_carrot',to:'b2',t:'“I’ll see that you get string.”',r:"“You'd need something to put in it,” says Jo. Then she looks at you. “Two sheets,” she says. “He used two sheets.” She isn't being funny."},
     {line:'neverstring_carrots',to:'z',t:'“I’d sooner have the carrot.”',r:"“You would,” says Jo."}]},
   a2:{txt:"“The worst was a wedding,” says Jo. “I got swept up in it. I was only standing on the church steps, in my gray dress. They thought that I was the groom's side. I had cake. I danced with an uncle. An old lady told me to keep my feet warm.” She counts it out on her fingers. “I was somebody's cousin for five hours. I've never been in anything that good.”",opts:[
     {line:'grooms_go',to:'z',t:'“Did you keep your feet warm?”',r:"“I've worn two pairs ever since,” she says. She pulls up her skirt an inch to show you. She isn't being funny."},
     {line:'grooms_uncle',to:'z',t:'“How was the uncle?”',r:"“He led with his stomach,” says Jo. “I've had worse from professionals.”"}]},
   b2:{txt:"“I ate it, in the end,” she says. “The cabbage. Raw. I sat on the bed in my gray dress, with my feet together, and I thought, ‘Well, Miss Kessler. What did we learn today?’”",opts:[
     {line:'whatlearned_what',to:'z',t:'“What did you?”',r:"“That it wants salt,” says Jo. Then, after a bit: “That I wouldn't have minded a second chair.”"},
     {line:'whatlearned_cook',to:'z',t:'“Next week, bring it to me. I’ll boil it.”',r:"“You can COOK?” she says. “I can boil.” “I've been going about with the wrong class of man,” says Jo."}]},
   z:{about:['off','you'],txt:"“Next Monday I'm thinking of being a bookkeeper,” says Jo. “Will you know me?”",opts:[
     {line:'bookkeeper_know',t:'“I’d know you in a sack.”',r:"“I've WORN a sack,” she says. “In Toledo. You'd have been the only one.”"},
     {line:'bookkeeper_not',t:'“No. I’ll have to introduce myself.”',r:"She likes that extremely. She puts out her hand. “Miss Kessler,” she says, primly. “I do the sums.” “How do you do, ma’am,” you say."},
     {line:'bookkeeper_shake',t:'“I’ll need my accounts looked at.”',r:"“That'll be extra,” says the bookkeeper, in a voice that you never heard out of any bookkeeper."}]}}},
 {no:['indoors','alone','beer'],about:['older'],txt:"There's an old woman selling oranges on the corner, and Jo's bought eleven. She doesn't like oranges. “That's Lottie Vane,” she says when you're out of hearing. “She was the biggest thing in Cincinnati.”",opts:[
   {line:'lottievane_know',to:'b',tags:['asks'],note:['oranges','Buys oranges she doesn’t like, from an old woman who used to be a star.'],t:'“Does she know that you know?”',r:"“God, no,” says Jo. “I say, ‘Lovely oranges.’ She says, ‘Two cents, dearie.’ We've both got it off by heart.”"},
   {line:'lottievane_what',to:'b',t:'“What did she sing?”',r:"Jo tells you. She does a line of it. She does it perfectly straight. “They unhitched the horses,” she says. “They pulled her carriage themselves. I've seen the picture.”"},
   {line:'lottievane_eleven',to:'a',t:'“What’ll you do with eleven oranges?”',r:"“I've been teaching the juggler,” says Jo. “He's up to nine.”"},
   {line:'lottievane_sad',to:'a',t:'“How sad.”',r:"“She's got a stool, and she's got a dog,” she says. “Nobody shouts at her to smile. I've known worse Tuesdays.”"}],
  tree:{
   a:{txt:"“There are more like her than you'd think,” says Jo. “There's a Juliet in the laundry on Wells Street. There's a man who drives the ice, and he was the best Mercutio I ever saw. He'll still give you a bit of it. You've got to stand in the drip.”",opts:[
     {line:'juliet_go',to:'a2',t:'“I’d like to see that.”',r:"“You ask him for ten pounds of ice, and you get the whole of Queen Mab,” says Jo. “The women come out on their steps, with their arms all over flour. He's never dropped a line. He's never dropped the ice.”"},
     {line:'juliet_well',to:'a2',t:'“Is he happy?”',r:"She'd been all ready with something. “Do you know,” says Jo, “I think that he is? He's got forearms, and four children. He says that the houses are smaller, but they're always glad to see you.”"},
     {line:'juliet_fall',to:'z',t:'“That’s a long way to fall.”',r:"“It's three steps down, off any stage,” she says. “I've counted them.”"}]},
   b:{txt:"“She had furs,” says Jo. “She'd a dog with a diamond collar. She'd a man who only looked after the DOG. And she told everybody to go to hell, because she thought there'd always be somebody new to tell.” She's peeling an orange. She's got no idea that she is. “I send the new ones to her. For oranges. I say, ‘Look at her hands when she gives you your change.’”",opts:[
     {line:'herhands_what',to:'b2',t:'“What’s in her hands?”',r:"“She gives it to you as if it were flowers,” says Jo. She shows you: the wrist, the little turn. “Two cents! She's never lost it. They can't GET that off you.”"},
     {line:'herhands_you',to:'b2',t:'“That’s not going to be you.”',chk:['hum',11],r:"“How do you know?” says Jo. “Because you’ve never told anyone to go to hell.” She thinks it over, chewing. “I've told the MANAGER,” she says."},
     {line:'herhands_save',to:'z',t:'“She should have saved her money.”',r:"“So she should,” she says. “You want to go and tell her? It's two cents.”"}]},
   a2:{txt:"“I had a thought about it,” says Jo. “When they stop wanting me. I thought, I could teach the little ones. I don't mean to sing. Anyone can sing. How to read a contract. How to sleep in a chair. Which ones to never, ever be in a lift with.” She sniffs. “There ought to be somebody who'd tell them.”",opts:[
     {line:'teachlittle_now',to:'z',t:'“Why wait till they stop?”',r:"Jo opens her mouth, and there isn't a reason in it. “There's one on the bill now,” she says. “She's seventeen. She goes about with her boots undone, and she says yes to everybody.” She nods to herself. “I could start with the boots.”"},
     {line:'teachlittle_good',to:'z',t:'“I’d have liked one of you, when I started.”',r:"“You'd never have listened,” she says. “I'd have boxed your ears.” She's a bit gruff. She gives you half of the orange."}]},
   b2:{txt:"“I sang her song once,” says Jo. “On purpose. We'd the windows open, it was August. I did all four verses, and I did it her way. When I came out she'd packed up her stool. She'd gone. There was an orange on the step.” She turns it over in her hands. “It might have been anybody's.”",opts:[
     {line:'orangestep_hers',to:'z',t:'“You know whose it was.”',r:"“Yes,” says Jo. She's got juice all down her wrist. She lets it run. “I ate that one,” she says. “It was the only good one I ever had.”"},
     {line:'orangestep_dearie',to:'z',t:'“And the next day?”',r:"“‘Lovely oranges,’” says Jo. “‘Two cents, dearie.’” She waits, just as long as Lottie must have waited. “‘You took the third verse too fast.’”"}]},
   z:{txt:"“Hold out your hands,” says Jo. She gives you the oranges. There are ten, and she's kept one. “You're to eat one a day. You're pale.”",opts:[
     {line:'ordersoranges_yes',t:'“Yes, ma’am.”',r:"“Don't you ‘ma'am’ me,” says Jo. She pulls your hat straight. She's humming one of Lottie's, slowly."},
     {line:'ordersoranges_you',t:'“Only if you do.”',r:"“I HATE them,” she says. She looks at the one in her hand. She has a bite, with her eyes screwed up, looking right at you."},
     {line:'ordersoranges_juggle',t:'Juggle them.',chk:['ref',11],r:"You've got three up. It's quite a sight. Then there's one down the drain and one in a lady's hood. “Go and buy some more,” says Jo, weak with it. “Buy them from LOTTIE.”"}]}}}
];
function joMeet(){
  const w=S.women.jo;w.met=true;addNote(w,'where',AWAY.jo.where());
  runScene('jo',[
   {learn:["pickles","Eats pickles straight from the jar backstage. Hates champagne."],txt:"After the show, a wrong turn takes you backstage, where the singer from the second act is sitting on a costume trunk eating a pickle out of a jar. There's a bottle of champagne beside her, unopened. “Somebody sent it,” she says. “I hate champagne.”",opts:[
     {line:'wrong_turn_sorry',t:'“Wrong turn. Sorry.”',r:"“Everyone says that.” She offers you a pickle anyway."},
     {line:'i_came_to_critique_your',t:'“I came to critique your pickle technique.”',chk:['hum',11],r:"She laughs so hard she has to put the jar down."},
     {line:'praise_her_singing_lavishly',t:'Praise her singing lavishly.',r:"“Mm. Heard that one.”"},
     {line:'ask_for_her_autograph',t:'Ask for her autograph.',r:"“From a woman eating a pickle? No.”"}]},
   {learn:["thirty","Thirty, and the theater thinks that's old. She's sharp about it."],txt:"“Jo Kessler,” she says. “Thirty years old, which in this business is a hundred. Don't say anything nice. I can't stand it.”",opts:[
     {line:'say_something_nice_anyway',t:'Say something nice anyway.',chk:['cha',12],r:"She rolls her eyes. She's pleased."},
     {line:'thirtys_young',t:'“Thirty’s young.”',r:"“Not here it isn't.”"},
     {line:'say_something_rude_cheerfully',t:'Say something rude, cheerfully.',chk:['ner',12],r:"“Oh, I like you,” she says, appalled."},
     {line:'why_sing_then',t:'“Why sing, then?”',r:"“Because I'm good at it. And it pays for... things.”"}]},
   {txt:"The stage manager bellows for her.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Call on a vaudeville singer? Your mother would faint.” She considers. “Saturday, after the show. Stage door. Bring pickles.”":"“Come back to a few more shows first.”"},
     {line:'ill_see_the_show_again',t:'“I’ll see the show again.”',r:"“Front row. I'll be watching for you. Maybe.”"}]}
  ],()=>afterCasual('jo'));
}
function joDate(d){
  const w=S.women.jo;
  if(d.kind==='call')return [
   {learn:["supper","Likes a late supper at a cheap German place after the show. Hates fancy restaurants."],txt:"Supper after the show, at a cheap German place where everyone knows her. She orders for both of you without asking.",opts:[
     {line:'eat_whatever_arrives',t:'Eat whatever arrives.',r:"Pickled herring, black bread, beer. It's wonderful."},
     {line:'complain_that_you_didnt_get',t:'Complain that you didn’t get to choose.',r:"“Then go to Delmonico's.”"},
     {line:'raise_a_toast_to_her',t:'Raise a toast to her performance.',chk:['cha',11],r:"The whole table joins in. She pretends to hate it."},
     {line:'order_champagne_for_the_two',t:'Order champagne for the two of you.',r:"“I hate champagne.” She drinks your beer instead."}]},
   {learn:["notashamed","Watches whether I'm ashamed to be seen with her."],txt:"A table of rough men recognizes her and starts singing her song, badly, at her.",opts:[
     {line:'sing_along_louder',t:'Sing along, louder.',chk:['ner',12],r:"The whole room joins in. Jo laughs until she cries."},
     {line:'ask_them_to_stop',t:'Ask them to stop.',r:"They stop. Jo looks oddly touched."},
     {line:'laugh',t:'Laugh.',r:"She laughs too."},
     {line:'look_embarrassed_to_be_seen',t:'Look embarrassed to be seen with her.',r:"She notices. She always notices."}]},
   giftStage('jo'),partStage('jo')];
  const first={learn:["frontrow","Sang a whole verse straight at me from the stage."],about:['stage'],txt:"From the front row, you watch Jo sing. Halfway through, she finds you in the crowd and sings the next verse straight at you.",opts:[
     {line:'hold_her_gaze',t:'Hold her gaze.',r:"The audience turns to see who she's singing to. You don't care."},
     {line:'look_away_embarrassed',t:'Look away, embarrassed.',r:"She finishes the verse to someone else."},
     {line:'stand_and_applaud_in_the',t:'Stand and applaud in the middle of the song.',chk:['ner',12],r:"Scandalous. She nearly breaks character laughing."},
     {line:'whistle',t:'Whistle.',r:"“Stage-door Johnny,” she mouths at you, not kindly."}]};
  return [
   ...outingTalk('jo','show',first,{between:()=>hasNote(w,'liesl')&&!S.flags.jLiesl?{about:['home'],txt:"“Liesl wrote,” she says, waving a letter. “She came top in French. Top! My sister, the lady.”",opts:[
     {line:'you_did_that',t:'“You did that.”',tags:['lasting'],fx:()=>{S.flags.jLiesl=1},r:"Jo turns away fast so you won't see her face."},
     {line:'we_should_visit_her',t:'“We should visit her.”',tags:['lasting'],fx:()=>{S.flags.jLiesl=1},r:"“In Milwaukee? With you?” She looks at you as if you'd offered her the moon."},
     {line:'does_she_know_where_the',t:'“Does she know where the money comes from?”',tags:['lasting'],fx:()=>{S.flags.jLiesl=1},r:"“No. And she never will.” A door closes."}]}:null}),
   giftStage('jo'),heartStage('jo'),partStage('jo')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.jo={
 looking:{learn:['lookingfor',"Wants someone who’ll still be there when the lights go up."],txt:[{no:['alone'],txt:"“You want to know what's wrong with every man who ever came through that door?” Jo says. “They're in love with her.” She jerks a thumb. There's a playbill on the wall, or a passing omnibus, with a painted face on it that's nearly hers. “I'm forty minutes a night. The rest of the time I've got a cold, and I'm darning. I want someone who's come for the darning.”"},
   {no:[],txt:"“You want to know what's wrong with every man who ever came to my stage door?” Jo says. “They're in love with her.” She jerks a thumb back at the city, where there's a painted face on a wall that's nearly hers. “I'm forty minutes a night. The rest of the time I've got a cold, and I'm darning. I want someone who's come for the darning.”"}],opts:[
  {line:'look_i_cant_darn_i_could',t:"“I can’t darn. I could hold the wool.”",r:[{no:[],txt:"“Could you,” says Jo. She looks away for a bit. For once she hasn't got a line."}]},
  {line:'look_ive_seen_her_i_like',t:"“I’ve seen her. I like this one better.”",r:[{no:[],txt:"“You've got no taste,” says Jo. It comes out all wrong. It comes out nearly gentle."}]},
  {line:'look_what_do_you_darn',t:"“What do you darn?”",r:[{no:[],txt:"“Stockings. Tights. The tenor,” says Jo. “He splits.”"}]},
  {line:'look_but_youre_wonderful_up_there',t:"“But you’re wonderful up there!”",r:[{no:[],txt:"“I know I am,” says Jo. She picks up her bag. “Isn't she just.”"}]}]},
 h:{note:"Likes my face, claims it’s because she’s tired.",txt:[{no:[],txt:"“You've a face for the front row,” Jo says. “There are nine hundred faces out there, and yours is the one I look for.” She sniffs. “It's the footlights. They're very flattering.”"}]},
 c:{note:"Likes that I don’t flatter her.",txt:[{no:[],txt:"“You've never told me I was marvelous,” Jo says. “Not once. You said the second verse dragged.” She's fiddling with a hook on her sleeve. “It did drag. I fixed it. I sang it at you to see if you'd notice.”"}]},
 f:{note:"Likes that I’m funny when I’m not trying to be.",txt:[{no:[],txt:"“I stole a line off you,” Jo says. “Tuesday's second house. It stopped the show. I stood there, and I thought, he's not even IN tonight, the idiot, and I wanted to run out and tell you.”"}]},
 answers:{more:[{no:[],txt:"“Never give them two encores,” says Jo."}],back:[{no:[],txt:"You leave out the singing altogether. She waits for it, and waits, and it doesn't come. When you've finished, she says a very bad word in German, quite tenderly."}],head:[{no:[],txt:"“Now you're getting it!” says Jo. “Pause longer. Then hit ‘impossible.’”"}],shrug:[{no:[],txt:"“Take the bow, you donkey,” says Jo. “God knows when there'll be another.”"}]}
};
/* How she gets from one subject to the next. stage: the act. home: Milwaukee, and where she lives. older: getting older. men: admirers. off:
   a night off. you: you. */
FLOW.jo={
 links:{
  stage:[{no:['watching'],txt:"She hums eight bars, and stops."},{no:[],txt:"She cracks her knuckles, one after another."}],
  home:[{no:[],txt:"She's gone quiet. It's the Milwaukee sort of quiet."},{no:[],txt:"She says something in German, not to you."}],
  older:[{no:['watching','dance','library','races','dawn','dig','ice'],txt:"She looks at herself in the lid of the pickle jar, and screws it back on."},{no:[],txt:"She rolls one shoulder. It clicks."}],
  men:[{no:[],txt:"She snorts at something she's remembered."},{no:[],txt:"She shakes her head. She's smiling, a bit."}],
  off:[{no:[],txt:"She tries out somebody else's voice, under her breath."},{no:[],txt:"She stretches. Nobody's waiting for her to do anything."}],
  you:[{no:['watching','dance','library','races','dawn','dig','ice'],txt:"She points a pickle at you."},{no:[],txt:"She looks you up and down, the way she'd look over a new act."}]},
 pauses:[
  {no:['away'],txt:"Somebody shouts “Five minutes!” and she doesn't move."},
  {no:['away'],txt:"A stagehand goes by with a ladder. She moves her feet."},
  {no:['here','watching','dance','library','races','dawn','dig','ice'],txt:"She eats a pickle over it."},
  {no:['here'],txt:"She lets that one go by."},
  {no:['here'],txt:"She's quiet for a bit. It's how she rests her voice."}],
 points:{
  books:{no:[],about:['stage'],txt:"“I've read all of Shakespeare,” says Jo. “And a cookbook.” You get to talking about books."},
  clothes:{no:[],about:['off','older'],txt:"“I've got nine costumes and one dress,” says Jo. You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['home'],txt:"“I eat standing up,” says Jo. “It's from the trains.” You get to talking about food."},
  home:{no:[],about:['home'],txt:"“My landlady's put in a new stove,” says Jo. “She took me down to look at it.” You get to talking about home."},
  evenings:{no:[],about:['off','you'],txt:"“I've worked every Saturday since I was nineteen,” says Jo. “I don't know what people do with one.” You get to talking about evenings out."},
  parks:{no:[],about:['off'],txt:"“I like grass,” says Jo. “Nobody's ever asked me to fall over on it.” You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.jo={
 show:[
  {about:['stage'],txt:"She's come off, and she's still got the light all over her. She walks straight past you to the wall, puts her forehead on the bricks, and stays there. “Don't talk,” says Jo. “I'm coming down.”",opts:[
    {line:'comingdown_wait',t:'Stand next to her. Don’t talk.',r:"You have a look at the bricks. They're good bricks. After a time there's a shoulder against yours. “All right,” says Jo to the wall. “Who won the war?”"},
    {line:'comingdown_water',t:'Fetch her a glass of water.',r:"She drinks it in one, and gives you the glass, and holds out her hand for another. She's not looked round. “That's a gift,” she says. “Knowing it's water.”"},
    {line:'comingdown_what',tags:['asks'],note:['comingdown','After a show, she stands with her forehead against the wall and doesn’t want talking to.'],t:'“What’s it like?”',r:"You get one eye. “It's like falling off a roof,” says Jo, “very slowly, and everybody's cheering.” The eye closes. “Ask me in ten minutes. I'll make it funny.”"}]},
  {about:['stage'],txt:"There's a hiss from behind the flat. It's the soprano. She's very white. “I can't,” she says. “Miss Kessler, I can't, there's nothing there, I've opened my mouth and there's nothing THERE.” It's forty seconds.",opts:[
    {line:'nothingthere_bucket',t:'“Where’s the bucket?”',chk:['ref',9],r:"Jo looks at you. You've already got it in your hand. “Good man,” she says. She's got the girl's hair in one fist. “That was the soup, love. Now you're empty. Now you can go ON.”"},
    {line:'nothingthere_watch',t:'Get out of the way.',r:"Jo takes her by both ears. You don't hear what she says. It's four words. The girl goes out there and opens her mouth. It's all there. Jo's holding on to the rope. “Little COW,” she says, with tears running down."},
    {line:'nothingthere_said',tags:['asks'],note:['fourwords2','Got the young soprano onto the stage when she couldn’t go on.'],t:'“What did you say to her?”',r:"“‘They paid. You're here,’” says Jo. “It's what I had said to me.” She lets go of the rope. “I'd never have got to thirty on it. But it'll get you through a verse.”"}]},
  {late:1,about:['stage'],txt:"The house is dark. There's one lamp left on a pole in the middle of the stage. Jo has walked out to it in her stockings, with her hair in a plait. “Come on,” she says. “Come and see what it looks like from here.”",opts:[
    {line:'onelamp_go',t:'Go and stand next to her.',r:"It's nine hundred empty chairs, and a great deal of dark. “That's what I look at,” says Jo. She finds your hand. “It's a lot, isn't it?” She's never brought anybody out here."},
    {line:'onelamp_fall',t:'Fall over a chair, the way she does.',chk:['ref',11],r:"You do it. You do it perfectly. There's nobody there to see. The crash goes all round the gallery. “BRAVO!” yells Jo, up to the gods, with both hands. “Oh, they LOVED you!”"},
    {line:'onelamp_lamp',tags:['asks'],note:['ghostlamp','Says good night to an empty stage.'],t:'“Why do they leave the lamp?”',r:"“For the ghosts,” she says. “So that they can do their turn.” She moves it an inch to the left. “That's where Lottie Vane used to stand. I always say good night to it.”"}]}],
 dance:[
  {about:['off'],txt:"Jo has trodden on a butcher, two clerks and a policeman. “This is HEAVEN,” she shouts. “Nobody's COUNTING!” The man who's calling has stopped. He's peering at her. “Say,” he says. “Aren't you —”",opts:[
    {line:'arentyou_no',t:'“She’s my sister. She’s from Moline.”',chk:['hum',10],r:"“Pleased to meet you,” says Jo, through her nose. She's gone cross-eyed. She's given herself a limp. The caller goes away, quite worried. You get as far as the coats before you both slide down the wall."},
    {line:'arentyou_ask',t:'Look at her. Let her say.',r:"It's a long second. “No,” says Jo pleasantly. “I'm just dancing.” He goes. She gets hold of your collar and off you go again. “You let me ANSWER,” she yells in your ear."},
    {line:'arentyou_yes',tags:['asks'],note:['justdancing','Dances badly on purpose, where nobody knows her.'],t:'“She certainly is!”',r:"They've got her up on the table by ten. She gives them all three verses. She's magnificent. She doesn't look at you while she does it."}]},
  {about:['off'],txt:"She's got you by the front of your coat, and she's going the wrong way round the floor. “I've danced backward in a corset since I was nineteen,” says Jo. “I'm going FORWARD. Look out!”",opts:[
    {line:'forward_shout',t:'Shout, “MIND YOUR BACKS!”',r:"They get out of the way. By the third time round, there's a whole string of people going the wrong way after you. “I've started a MOVEMENT!” howls Jo."},
    {line:'forward_back',t:'“I’ll go backward. I’ve never tried it.”',r:"You're no good at it. You go into the stove. “It's HARD, isn't it?” she says, radiant. She steers you off it. “You've got to trust the other fellow. I never could.”"},
    {line:'forward_right',tags:['asks'],note:['goforward','Is tired of dancing backward.'],t:'“We’re going the wrong way.”',r:"“I KNOW!” she says. She slows down, though. She lets the others go by."}]},
  {late:1,about:['off'],txt:"Jo's sitting on the back step with her boots off. There's steam coming off her. “Do you know what they said when I left?” she says. “In there? They said, ‘Good night, Yellow.’ They don't know my NAME. They've called me Yellow all night. It's the hair.”",opts:[
    {line:'yellow_yellow',t:'“Good night, Yellow.”',r:"“Good night, Hat,” says Jo. She tips over sideways till her head's on your knee. She's humming. It isn't one of hers. She's asleep before the bridge."},
    {line:'yellow_best',t:'“You like it better than your name.”',r:"“It's not better,” she says. “It's LIGHTER.” She wiggles her toes. “You could carry it with one hand.”"},
    {line:'yellow_back',tags:['asks'],note:['yellow','At Turner Hall they don’t know her name. They call her Yellow.'],t:'“Will you come back?”',r:"“If I come back, I'll be a regular,” says Jo. “They'll ask me how my mother is.” She says it as if it were a threat. You can see that she's thinking what she'd wear."}]}],
 park:[
  {about:['stage'],txt:"There's a band. They're murdering ‘Aura Lee.’ Jo has laid her hat over her face. “I'm not going to do anything about it,” she says through the straw. “I'm a woman lying on some grass.” Her foot's going.",opts:[
    {line:'auralee_foot',t:'Hold her foot still.',r:"“Thank you,” says the hat. A minute goes by. The other foot starts. “Oh, for God's SAKE,” says Jo, and she's up and striding across the lawn, and the tuba's looking terrified."},
    {line:'auralee_leave',t:'“We can go where you can’t hear it.”',r:"You find a hollow, down by the water. There's nothing there but a duck. “How'd you know that was what I wanted?” says Jo. “I'd have lain there till I DIED.”"},
    {line:'auralee_sing',tags:['asks'],note:['dayoffband','Can’t lie still when a band’s out of tune, even on her day off.'],t:'“Go and show them.”',r:"“I'm OFF,” she says. The hat doesn't move. “I'm always being asked to go and show them.”"}]},
  {about:['off'],txt:"A small boy's come up and he's looking down at Jo. “My mother says you're a actress,” he says. The mother's on a bench with her lips pressed together. Jo opens one eye. “What do YOU say?” says Jo.",opts:[
    {line:'aactress_fall',t:'“Ask her to show you how to fall.”',r:"She shows him. In ten minutes she's got nine of them. They're going down all over the lawn, stone dead, and getting up again. The mother's lips have come unstuck. “Could you do my husband?” she says."},
    {line:'aactress_look',t:'Tip your hat to the mother. Sit up closer to Jo.',chk:['ner',9],r:"You do it pleasantly. You take your time. “You needn't have,” says Jo. She's looking straight up into the tree. “I'm used to it.” “I’m not,” you say."},
    {line:'aactress_say',tags:['asks'],note:['anactress','Is used to mothers calling their children away.'],t:'“What did he say?”',r:"“He said I'd got grass on me,” says Jo. “I told him it was a costume.” She waits till he's trotted off. “It's a word that they save up for you. ‘Actress.’ You'd think I had something catching.”"}]},
  {late:1,about:['off'],txt:"The sun's nearly gone. Jo has got leaves in her hair, and a green stain right down the back of her good gray skirt. She holds it out to look. “That'll never come out,” she says. She's enormously pleased.",opts:[
    {line:'greenstain_keep',t:'“It’s where you were.”',r:"“That's right,” says Jo. She smooths it down. “I was THERE, wasn't I? I've got it in writing.” She wears it on Monday to the grocer's."},
    {line:'greenstain_leaves',t:'Take the leaves out, one at a time.',r:"There are eleven. She stands quite still for it. It's not a thing she's good at. “You've missed one,” says Jo. You haven't."},
    {line:'greenstain_day',tags:['asks'],note:['thatcloud','Had nothing to say about a cloud. She said it was gorgeous.'],t:'“What was the best of it?”',r:"She doesn't have to think. “Being bored,” she says. “About three o'clock. There was a cloud. I thought, ‘I've nothing to say about that cloud.’” She sighs. “It was GORGEOUS.”"}]}],
 ice:[
  {about:['stage'],txt:"The lady's still looking. So's her husband. “I've had him,” says Jo, behind her spoon. She means as an audience. “Row C. He laughs a beat late. He has to ask her if it's all right.”",opts:[
    {line:'rowc_late',t:'“Give him one now.”',r:"She drops her spoon down her front, and looks after it. That's all. It's only the LOOK. There's a silence, and then, one beat late, a great honk from the next table. His wife hits him with her fan."},
    {line:'rowc_nod',t:'Nod to him, as one man to another.',chk:['cha',10],r:"He goes purple. Then he nods. He goes further: he half stands up. “Miss Kessler,” he says. Jo's spoon has stopped. “Well, well,” she says when he's sat down. “He's got a SPINE.”"},
    {line:'rowc_mind',tags:['asks'],note:['rowc','Gets recognized by men who won’t say hello in front of their wives.'],t:'“Do you mind it?”',r:"“What? Being known?” says Jo. “I mind being known and then NOT.” She licks the spoon. “He'll cut me dead on State Street tomorrow. He's a very nice man.”"}]},
  {about:['you'],txt:"“I'll tell you what's wrong with this,” says Jo. She's got a mouthful of strawberry. “It's trying to be LIKED.” She reaches into her bag. There's a jar in there. She has a look round. “Cover me.”",opts:[
    {line:'coverme_stand',t:'Stand up and open a newspaper.',r:"You can hear it. You can hear it from behind the paper: a small, wet crunch. “Oh, that's better,” says Jo. “Oh, that's got some ARGUMENT in it.” There's a hand comes round the edge with a piece for you."},
    {line:'coverme_try',t:'Hold out your own dish.',r:"It's horrible. It's the worst thing you've ever put in your mouth. It's cold, it's sweet, and it's shouting. You have some more. “It GROWS on you,” she says, awed. She'd only been joking."},
    {line:'coverme_here',tags:['asks'],note:['argument','Doesn’t care for food that’s trying to be liked.'],t:'“You can’t do that in here.”',r:"“No,” says Jo. She shuts the bag. She eats up her strawberry, with her little finger out, down to the last pink drop."}]},
  {late:1,about:['home'],txt:"Jo's gone quiet over a family by the door. There's a father, and four of them in a row, all with their napkins tucked in. The smallest has got it in her ear. “We'd one of these at home,” says Jo. “I used to look in at the window. We'd all take a turn at the good bit of the glass.”",opts:[
    {line:'goodglass_in',t:'“And now you’re inside.”',r:"“I KEEP forgetting,” she says. She looks round at the marble and the gilt. She looks out at the street. There's a boy with his nose on the pane. “Oh, no,” says Jo. “Get him in here. Get him a large.”"},
    {line:'goodglass_turn',tags:['asks'],note:['goodglass','As a child, she took turns looking in at the ice cream parlor window.'],t:'“How long was a turn?”',r:"“A count of twenty,” she says. “My brother cheated. He'd say ‘eighteen’ twice.” She's grinning. She's got strawberry on her chin. “I'd have given my LEG for that glass.”"},
    {line:'goodglass_yours',t:'Slide your dish across to her.',r:"“What's that for?” she says. “A count of twenty,” you say. She eats it in eleven. She looks at you over the top of the glass."}]}],
 dawn:[
  {about:['off'],txt:"“This is when I go to BED,” says Jo. “I've never been here for the next part. What happens?” The gray's getting thinner. “Do they bring it up slowly, or is it all at once?”",opts:[
    {line:'bringup_slow',t:'“Slowly. Then all at once.”',r:"It does just that. “Who's on the LAMPS?” says Jo, with her head back. “Look at that! He's not rushing it! Oh, you beautiful man.” She claps till her hands are red."},
    {line:'bringup_wait',t:'“Wait and see.”',r:"She waits. She's not good at it. She's got your sleeve. When it comes she doesn't say one thing, and she's still got your sleeve."},
    {line:'bringup_never',tags:['asks'],note:['sunrise','Had only ever seen a painted sunrise, with a rip in it.'],t:'“You’ve really never seen one?”',r:"“I've seen a painted one,” she says. “It'd a rip in it. A boy pulled it up on a string.” She keeps her eyes on the water. “I always thought it looked cheap. I see now it was the string.”"}]},
  {about:['you'],txt:"Jo's put her feet in. She's screamed. The gulls have left. “It's COLD,” she says between her teeth. She doesn't come out.",opts:[
    {line:'feetin_too',t:'Take your boots off, and go in.',r:"You stand there, the pair of you, and swear. She does it in German. You learn a good deal. “Again!” says Jo, and goes in up to the knee."},
    {line:'feetin_coat',t:'Hold out your coat for when she’s done.',r:"She comes out blue. You do her feet with the lining. You do between the toes. “Nobody's done that since I was SIX,” says Jo. Her teeth are chattering too hard for her to make anything out of it."},
    {line:'feetin_why',tags:['asks'],note:['wakeup','Stood in the lake at dawn because it woke her up.'],t:'“Why do you stay in?”',r:"“It'll be over in a minute,” she says. “I don't get many things that wake me up. I get things that keep me up. It's not the same.”"}]},
  {late:1,about:['stage'],txt:"There's a crowd coming down the steps now: girls from the box factory, going to work. They're yawning. One of them's singing. It's Jo's song. She's got the words wrong. Jo grips your arm. “She's put her own ones IN,” she breathes. “They're about a FOREMAN.”",opts:[
    {line:'foreman_join',t:'Join in the chorus.',r:"You do, and there's a shout. Now the lot of them have got it, all down the promenade. They've no idea. They go past not three feet from her. “'Morning!” they say to her. “'Morning!” says Jo."},
    {line:'foreman_tell',t:'“You could tell her whose it is.”',r:"“It's HERS,” says Jo. “Listen to it. She's got it halfway to work already.” She's gone and lost the use of her voice. “I've only ever done it for people sitting down.”"},
    {line:'foreman_words',tags:['asks'],note:['boxfactory','Heard the factory girls singing her song, with worse words.'],t:'“Are they better words?”',r:"She listens with her head on one side. “They're FILTHY,” she says. There's a sort of reverence in it. “I'm having them.”"}]}],
 lecture:[
  {on:'electricity',about:['stage'],txt:"“Three things,” says Jo, on her fingers. “He's talking to his shoes. He's standing in his own light. And he told us how it ends at the BEGINNING.” She's sitting on her hands. “I could fix him in ten minutes.”",opts:[
    {line:'fixhim_interval',t:'“There’s an interval.”',chk:['ner',9],r:"You find him at the back with a glass of milk. She takes away the milk. “Chin,” says Jo. “Now. Who are you mad about?” “M-Michael Faraday,” he says. “Then tell HER,” she says, and points at a lady in the gallery. He brings the place down."},
    {line:'fixhim_dead',t:'“He could fall over the battery.”',r:"He does. It isn't on purpose. There's a flash, and he's on his back with his hair on fire. The hall wakes up. “THERE we are,” says Jo with deep content. “Keep it IN!”"},
    {line:'fixhim_leave',tags:['asks'],note:['fixhim','Can’t watch a man die on a stage without wanting to help.'],t:'“He’s doing his best.”',r:"“I know,” she says. “That's what's killing me.” She gets one hand out and starts clapping, in a place where nobody'd clap. He looks up. He looks so grateful that you can't bear it."}]},
  {on:'electricity',about:['you'],txt:"Jo's fast asleep. She's sitting straight up with her eyes open. It's a professional trick. You'd only know from the snore. The professor thinks that she's the best listener he's ever had. He's giving it all to her.",opts:[
    {line:'eyesopen_nod',t:'Nod her head for her, now and then.',r:"You work it with one finger, at the back of the neck. He's in raptures. He asks her a question. “Hm,” says Jo in her sleep. “EXACTLY!” he cries."},
    {line:'eyesopen_let',t:'Let her sleep. Put your coat round her.',r:"She sleeps for two hours. When it's over she shuts her eyes, and THEN she wakes up. “I'd a dream that someone was being kind to me,” she says. She sees the coat. “Oh, it's you.”"},
    {line:'eyesopen_wake',tags:['asks'],note:['eyesopen','Can sleep sitting up, with her eyes open.'],t:'Nudge her.',r:"“I'M ON!” says Jo. She's on her feet. She's halfway into the first verse. She sits down. Four hundred people are looking at her. “Carry on,” she tells him graciously."}]},
  {on:'electricity',late:1,about:['older'],txt:"Outside there's one of the new lamps up on a pole. It fizzes. Jo's gone and stood under it. She holds up her hand and looks at it: every line, every freckle. “Well, that's the end of ME,” she says.",opts:[
    {line:'newlamp_look',t:'Come and look at her in it.',chk:['ner',10],r:"You take your time. She lets you. It's about the hardest thing that you've ever seen her do. “Well?” says Jo. “There you are,” you say. She breathes out."},
    {line:'newlamp_pink',t:'“Put a bit of pink paper round it.”',r:"“They'll have to,” she says. “Or there won't be a woman over twenty on the American stage.” She gets out her handkerchief. It's pink. You give her a leg up. It lasts until Thursday, that corner."},
    {line:'newlamp_gas',tags:['asks'],note:['gaslight','Prefers gaslight. She says it forgives you.'],t:'“What’s wrong with it?”',r:"“Gas LIKES you,” says Jo. “It moves about. It'll forgive you for things.” She squints up into it. “That doesn't. That just tells everybody.” She sticks out her tongue at it."}]},
  {on:'fossils',about:['stage'],txt:"“That's the star,” whispers Jo. She means the skeleton. It's eighteen feet long. “And he's standing right in FRONT of it.”",opts:[
    {line:'infront_wave',t:'Wave him over to the left.',r:"You do it between you, very small, from your seats. He gets there. The whole hall says, “Ohhh.” “There,” says Jo. She sits back."},
    {line:'infront_rest',t:'“It looks well, for its age.”',chk:['hum',11],r:"There's a bark. It's her laugh, the real one. “It's had ten thousand years' REST,” she says. “So would I.”"},
    {line:'infront_light',tags:['asks'],note:['bittenor','Bit a tenor in Dayton, for standing in front of her.'],t:'“Has anybody ever done that to you?”',r:"“A tenor,” says Jo. “In Dayton. I bit him.” She's still watching the professor. “This one's all right. He doesn't know that he's doing it.”"}]},
  {on:'fossils',late:1,about:['older'],txt:"“He said ‘specimen’ eleven times,” says Jo. You've got as far as the corner. “She'd a little one inside her that hadn't been born yet. He read that out, and he said ‘specimen.’” She's looking for something in her bag.",opts:[
    {line:'specimen_name',t:'“What would you call her?”',r:"She tries one or two. “Bertha,” says Jo at last. “She looks as if she could carry a show.” She turns round. “Good night, Bertha,” she says to the building."},
    {line:'specimen_kerchief',t:'Give her your handkerchief.',r:"“I've got a cold,” she says. She hasn't. She keeps it the whole way home."},
    {line:'specimen_should',tags:['asks'],note:['sheisnotit','Counted how many times the professor said ‘specimen.’'],t:'“What should he have said?”',r:"“‘She,’” says Jo. “That'd do.”"}]},
  {on:'astronomy',about:['older'],txt:"He's got the brightest star in the sky up on the sheet. “There's a little one next to her,” whispers Jo. “She'd been pulling to one side for years, and nobody could think why. And the whole time there was somebody THERE.”",opts:[
    {line:'nexttoher_which',t:'“Which one are you?”',r:"“I used to be the big one,” she says. She tips her head at the sheet. She looks for quite a while. “I'd sooner be her now.”"},
    {line:'nexttoher_here',t:'“They found it with a telescope they’d made for Chicago.”',chk:['acu',11],r:"“They never,” says Jo. “They were only trying out the glass,” you say. She's terribly pleased. “Well, it WOULD be us,” she says."},
    {line:'nexttoher_lucky',tags:['asks'],note:['theleak','Says that she was born under a leak.'],t:'“Were you born under a lucky one?”',r:"“I was born under a LEAK,” says Jo. “In Milwaukee. Mama put a pan under it, and then she put me next to the pan.”"}]},
  {on:'astronomy',late:1,about:['stage'],txt:"“He says that most of them are bigger than ours,” says Jo, walking. “You just can't see them, because of where you're sitting.” She kicks a stone. “I've played THAT house.”",opts:[
    {line:'thathouse_move',t:'“Move the audience.”',chk:['hum',11],r:"She turns it over. She stops, and throws out her arms. “PEOPLE OF CHICAGO!” says Jo. “MOVE DOWN!” Two people do."},
    {line:'thathouse_see',t:'“I could see you.”',r:"She walks about ten steps. “I know,” says Jo. “I looked.”"},
    {line:'thathouse_small',tags:['asks'],note:['theboiler','Once did her whole act for a man who’d come about the boiler.'],t:'“What’s the smallest house you ever played?”',r:"“One,” she says. “In Sheboygan. It was snowing. He'd come about the boiler. I did the whole act.” She thinks. “He cried at the ballad.”"}]},
  {on:'telephone',about:['stage'],txt:"He wants somebody to sing down it. Jo has slid so far down in her seat that there's only the hat. “I'm off tonight,” says the hat.",opts:[
    {line:'theboxhat_down',t:'Slide down, too.',r:"You stay there for the rest of the telephone. There's a peppermint on the floor. “This is the best lecture that I've ever been to,” says Jo."},
    {line:'theboxhat_go',t:'“She’ll do it!”',chk:['cha',12],r:"The hat turns round and looks at you. Then she goes up. She does eight bars, very quietly. The people in the next building send back for more. “You owe me a pickle,” says Jo."},
    {line:'theboxhat_money',tags:['asks'],note:['downawire','Would sing down a telephone, where nobody could see how old she was.'],t:'“Would you do it for money?”',r:"The hat comes up an inch. “They couldn't see me?” says Jo. “They'd not know I was thirty?” She thinks about it. “How MUCH money?”"}]},
  {on:'telephone',late:1,about:['stage'],txt:"“You can't hear them breathe,” says Jo. It's been bothering her since the hall. “I asked him. He said that it leaves all that out. Well, how do you know they're THERE?”",opts:[
    {line:'breathe_loud',t:'Take a very loud breath.',r:"“There you are,” says Jo. She takes one back. You go along like that for half a block. An old lady crosses the road."},
    {line:'breathe_coal',t:'“It’s only for ordering coal.”',r:"“God help the coal man,” says Jo."},
    {line:'breathe_stage',tags:['asks'],note:['thebreath','Likes it when the whole house breathes in. It’s better than the clapping.'],t:'“Can you hear it from the stage?”',r:"“It's all I can hear,” she says. “There's a bit just before the joke when they all breathe in. It's better than the clapping.” She looks over her shoulder. “Don't tell the clapping.”"}]},
  {on:'arctic',about:['stage'],txt:"“They did a SHOW,” says Jo. She's sitting bolt upright. “Did you hear that? They were stuck in the ice all winter, in the dark, and they did a show. Every two weeks! The officers played the GIRLS!”",opts:[
    {line:'iceshow_notices',t:'“I hope they got good notices.”',chk:['hum',10],r:"“They got the only ones there were,” she says. “I'd have WALKED there.”"},
    {line:'iceshow_which',t:'Shout, “Which show?”',r:"It was called ‘Miss in Her Teens.’ “I've DONE that one!” says Jo. She's on her feet. “I did it in Duluth! It was colder!”"},
    {line:'iceshow_you',tags:['asks'],note:['nobodyleave','Would’ve liked to play the Arctic. Nobody could leave.'],t:'“Would you have played there?”',r:"“A hundred men, and nothing else to go to for a thousand miles,” says Jo. “And they can't LEAVE.” She sighs."}]},
  {on:'arctic',late:1,about:['stage'],txt:"“They all went up the hill to wait for it,” says Jo. “The sun. After four months. And it came up for one minute, and it went down again.” She's stopped under a lamp. “He said that they took off their hats.”",opts:[
    {line:'tookhats_yours',t:'Take off your hat.',r:"She looks at you, with it in your hand. She doesn't say anything funny. “Oh, put it on,” says Jo at last. “You'll catch cold.”"},
    {line:'tookhats_short',t:'“That’s a short turn.”',r:"“It's long enough,” she says, “if you've made them WAIT.”"},
    {line:'tookhats_you',tags:['asks'],note:['thegroove','Waited a long time once for a telegram from New York. It never came.'],t:'“Have you ever waited like that?”',r:"“For a telegram,” says Jo. “From New York. I wore a groove in the stairs.” She starts walking again. “It never came. It's a good groove, though.”"}]}],
 dig:[
  {about:['home'],txt:"Jo's put another one in her pocket. It's got two stripes. She's caught you looking. “It's for a friend,” she says. “I told you. She's particular.” She's gone quite pink about it.",opts:[
    {line:'particular_find',t:'Find her a better one.',r:"It takes you an hour. It's got three, and one of them's gold. Jo takes it away from you, and turns her back, and wraps it up in her handkerchief. She never asks you why you didn't ask."},
    {line:'particular_two',t:'“What does she say to a spot?”',r:"“She'd send it BACK,” says Jo. “With a note.” She's laughing. She's got her hand flat over the pocket."},
    {line:'particular_friend',tags:['asks'],note:['stripes','Collects striped stones for a friend. She says that she can take her or leave her.'],t:'“You must be fond of her.”',r:"“I can take her or leave her,” she says. She picks up another. She holds it to the light, she puts it down. She goes on looking till it's dark."}]},
  {about:['stage'],txt:"The professor's found a jawbone. He's holding it up. “And what might THIS have been?” he says. Jo's hand goes up. “A critic,” says Jo.",opts:[
    {line:'ajawbone_which',t:'“You can tell by the teeth. He only used the back ones.”',chk:['hum',11],r:"“For CHEWING it over,” says Jo. The professor's trying to go on. His shoulders have started. He has to hand the jaw to someone."},
    {line:'ajawbone_buffalo',t:'“What was it, sir?”',r:"It was a beaver. “As big as a BEAR,” he says. Jo stops with her mouth open. “A beaver as big as a bear,” she says. “Here? On CLARK STREET?” She makes him tell her all of it. She's got to have the noise that it made."},
    {line:'ajawbone_hush',tags:['asks'],note:['beaver','Was very taken with a beaver as big as a bear.'],t:'“Let the man speak.”',r:"“I was HELPING,” she says. She puts her hand down in her lap. Her face has gone perfectly polite. It's an awful thing to see."}]},
  {late:1,about:['older'],txt:"Jo's sitting on a rock with her collar up. She's been looking at the layers in the cliff. “He says that each of those is ten thousand years,” she says. “I've been worrying about next SEASON.”",opts:[
    {line:'tenthousand_small',t:'“Does it make you feel small?”',r:"“It makes me feel terrific,” says Jo. “Nobody'll remember the soprano, EITHER.” She stretches out both her legs."},
    {line:'tenthousand_which',t:'“Which one are we?”',r:"She climbs up. She finds it. It's the top half inch, and it's mostly grass. She pats it. “Hello,” says Jo. “Come and look. We've got a daisy.”"},
    {line:'tenthousand_worry',tags:['asks'],note:['nextseason','The theater hasn’t told her about next season.'],t:'“What’s next season?”',r:"“They haven't said,” she says. “That's how they tell you.” She looks at the cliff for another ten thousand years or so. “Ask me again when I'm a fossil. I'll be on the top shelf.”"}]}],
 races:[
  {about:['off'],txt:"“COME ON, YOU LUMP!” bawls Jo. The people in front have put their hats back on. The lump's seventh. He puts his ears up. “He HEARD me!” she says. “Did you see that? I've got him! COME TO MOTHER!”",opts:[
    {line:'thelump_too',t:'Yell with her.',r:"You've got no voice left by the turn. He comes in third. He's never been third in his life. She's on your back, and she's beating you with her program."},
    {line:'thelump_lump',tags:['asks'],note:['perseverance','Always shouts for the horse at the back.'],t:'“What’s his name?”',r:"It's Perseverance. “It ISN'T,” says Jo. She grabs the card. She sits down hard. “Well, of course it is,” she says. “I'd have to go and pick HIM.” She stands up on the seat for the next bit."},
    {line:'thelump_quiet',t:'“You’ll lose your voice.”',r:"“It's MINE to lose,” she says. But she stops. She does her scarf up. He comes in eighth."}]},
  {about:['older'],txt:"A man's leaning over the rail. He's got a waxed mustache and a diamond pin. “Jo KESSLER,” he says. “As I live and breathe. You were a sensation in '81.” He looks at you. “Is this your father?” It's a joke. He's waiting for you both to enjoy it.",opts:[
    {line:'sensation81_dad',t:'“I’m her trombonist. I had an accident.”',chk:['hum',11],r:"Jo snorts. “It's his EMBOUCHURE,” she says. She's got to turn her back. The man looks from the one to the other. He knows that there's been a joke. He can tell that he's not in it."},
    {line:'sensation81_now',t:'“You should see her now.”',chk:['cha',10],r:"You don't say it loudly. He goes off to find a fresh one. “That's not flattery,” says Jo. She's trying to make up her mind. “You said it to HIM. You didn't even look round to see if I'd heard.”"},
    {line:'sensation81_who',tags:['asks'],note:['thelampman','Once hit a theater owner with a lamp.'],t:'“Who’s he?”',r:"“He owned a theater,” she says. “I was twenty-four. He told me I was a sensation in the dressing room, too, and I hit him with a lamp.” She waves to him cheerfully. “He's never mentioned the lamp.”"}]},
  {late:1,about:['stage'],txt:"They're all going home. Jo's walking along the rail by the empty track, with a paper of peanuts. “It's my favorite part,” she says. “When they've cleared off. It's got nothing to prove.” There's a boy out there with a rake, smoothing it all flat for tomorrow.",opts:[
    {line:'therake_race',t:'“Race you to the post.”',chk:['ref',10],r:"You're both of you in the wrong boots. She's a terrible cheat. She's got you by the coat at the halfway. “By a NOSE!” she says, on top of you, on the grass. The boy with the rake says that it was a dead heat."},
    {line:'therake_same',t:'“It’s like a theater when they’ve all gone home.”',r:"She stops cracking nuts. “You got that,” says Jo. “I'd only just got it myself.” She goes on along the rail, with her hand on it. “They're all the same place, really. After.”"},
    {line:'therake_boy',tags:['asks'],note:['fritzrake','Likes a place best when everybody’s gone home.'],t:'Call the boy over for some peanuts.',r:"He's called Fritz. He's from MILWAUKEE. They're off in German before he's got his cap off. She doesn't do a voice. She's just a woman talking about a street. You didn't know that she had that one."}]}],
 opera:[
  {about:['stage'],txt:"“All right,” says Jo at last. The soprano's been going for eleven minutes. “It wasn't flat.” It comes out of her sideways. “It was the best thing I ever heard, and I'd like to push her off that tower.”",opts:[
    {line:'thattower_push',t:'“She’s about to jump.”',r:"She does it, in a very large frock, with a thud. “Oh, GOOD,” says Jo. She's got her handkerchief in her mouth. A man says ‘shush.’ She has to leave the row altogether. You can hear her out in the corridor."},
    {line:'thattower_you',tags:['asks'],note:['remarkableface','Tried for the opera at twenty. They told her she had a remarkable face.'],t:'“You could have done this.”',r:"“No,” says Jo. She isn't fishing. “I tried. I was twenty. There's a man in Cincinnati, he heard me out. He said, ‘You have a remarkable face.’” She turns back to the stage. “He was right. It's paid the rent.”"},
    {line:'thattower_honest',t:'“That can’t have been easy to say.”',r:"“It tasted TERRIBLE,” she says. She gets out a pickle to take it away. She offers you the jar, there in the gallery, in the middle of the death."}]},
  {about:['stage'],txt:"“Do you know what gets up my nose?” says Jo. It's the interval. “It isn't the singing. It's THEM.” She nods down at the boxes. “They wouldn't cross the road to see me, and it's the same JOB. It's a woman, and a noise, and a frock. They've put gold on it.”",opts:[
    {line:'samejob_better',t:'“You get to fall over things.”',r:"She turns right round in her seat. “I DO,” says Jo. “She's got nothing to fall over at all, poor cow. She has to do it all with her LUNGS.”"},
    {line:'samejob_down',t:'“They’re missing the best thing in town.”',r:"“You always say something nice when I'm being nasty,” she says. “I can't get a good run at it.” She subsides. She looks down again. “That one's asleep. The one in the emeralds. She's got her shoes off.”"},
    {line:'samejob_ask',tags:['asks'],note:['onebox','Says that opera and vaudeville are the same job, only they’ve put gold on it.'],t:'“Would you want them there?”',r:"She thinks. “ONE,” she says. “I'd like one box. I'd like to hear somebody in a tiara laugh through her nose.” She puts her chin on the rail. “Then I'd know it was the same.”"}]},
  {late:1,about:['older'],txt:"Everybody's out in the street and shouting for cabs. The soprano's come out of the side door. She's in a brown coat. She's quite small, and she looks fit to drop. There's no one there to meet her. Jo's stopped walking.",opts:[
    {line:'browncoat_go',t:'“Go on. Give her a pickle.”',r:"Jo crosses over. She doesn't say one word about the singing. She takes the lid off the jar. The soprano looks into it, and then she looks at Jo. “Oh, thank GOD,” she says. She's from Pittsburgh."},
    {line:'browncoat_cab',t:'Get the lady a cab.',chk:['ref',9],r:"You run after one. You hold the door. She gives you her hand. It's very cold. “That's the ticket,” says Jo when it's gone. “You saw she was tired. All of those people, and nobody saw that she was TIRED.”"},
    {line:'browncoat_wall',tags:['asks'],note:['pittsburgh','Saw the soprano come out alone, and stopped being rude about her.'],t:'“She looks done in.”',r:"“She'll be wanting a wall to lean on,” says Jo. She takes your arm. She holds it hard. She doesn't look round until you're past the corner. “I've been an absolute PIG about her,” she says."}]}]
};
SENT_AWAY.jo={txt:"Jo comes out of the stage door with her coat on over the spangles. She stops on the step and walks round you, once, the whole way, like a woman buying a horse. “Well, I've played with a mud act,” she says. “But the German's just had her tablecloths done, and she's the only cook in Chicago who'll feed me after eleven.”",
 sorry:"“You're forgiven, you're disgusting, good night,” says Jo, and kisses her own finger and puts it on the one clean bit of your forehead.",work:"“I know the look,” she says. “I've had it myself, with sequins.” She buttons her coat. “Go to bed. I can eat a herring by myself. I've had the practice.”",go:"“And he's OFF,” says Jo to the alley. There's some applause from a window."};
VIEWS.jo={
 park:{about:['off'],txt:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Jo's in a gray skirt with her face scrubbed. No one knows her. She's lying flat on her back in the grass. “Daylight,” she says. “I'd heard about it.”",opts:[
   {line:'at_park_lie',t:'Lie down in the grass too.',r:"“There,” says Jo. “Now nobody's looking at either of us.”"},
   {line:'at_park_what',t:'“What do you make of it?”',r:"“The lighting's good,” she says. “I don't think much of the pigeons.”"},
   {line:'at_park_skirt',t:'“You’ll get grass on your skirt.”',r:"“It's a gray skirt,” says Jo. “I hope it takes.”"}]},
 ice:{about:['stage'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. One lady's stopped pretending. Jo lifts her spoon to her, very graciously, with her little finger out.",opts:[
   {line:'at_ice_yours',t:'Lift yours as well.',r:"The lady goes quite pink. “Don't laugh,” says Jo, out of the side of her mouth. “Hold it. Hold it. NOW.”"},
   {line:'at_ice_always',t:'“Do they always look?”',r:"“When they stop,” she says, “I'll be out of work.”"},
   {line:'at_ice_quieter',t:'“Shall we go somewhere quieter?”',r:"“Why?” says Jo. “Is it me, or is it you?”"}]},
 dawn:{about:['off'],txt:"The lakefront at dawn, empty and gray and enormous. “I've only ever seen this from the other end,” says Jo. She's got her shoes in her hand.",opts:[
   {line:'at_dawn_better',t:'“Which end’s better?”',r:"“This one,” says Jo. She thinks. “You can feel your feet, at this one.”"},
   {line:'at_dawn_shoes',t:'Take off your shoes too.',r:"It's freezing. You both make the same noise. “In tune, too,” she says."},
   {line:'at_dawn_hours',t:'“You must keep terrible hours.”',r:"“I keep lovely hours,” says Jo. “It's everyone else who's asleep for them.”"}]},
 lecture:{
  electricity:{about:['stage'],txt:"A packed public lecture on electricity, gaslight hissing overhead. “He's dying up there,” Jo mutters. “Look at him. He's lost the balcony. Do a FALL, man.”",opts:[
    {line:'at_elec_cough',t:'Cough, right on his pause.',chk:['hum',11],r:"It gets a laugh. He stands up straighter. “You gave him that,” whispers Jo."},
    {line:'at_elec_would',t:'“What would you do?”',r:"“Drop the pointer,” she says. “Once. Then they'd watch your hands all night.”"},
    {line:'at_elec_scientist',t:'“He’s a scientist, not a comic.”',r:"“He's got a stage and a lamp,” says Jo. “He's one of us, poor devil.”"}]},
  fossils:{about:['stage'],txt:"A packed public lecture on fossils, gaslight hissing overhead. There's a skeleton on the stage. “Look at that,” mutters Jo. “It hasn't got one line, and it's got the whole house.”",opts:[
    {line:'at_foss_rehearse',t:'“It’s had longer to rehearse.”',chk:['hum',11],r:"She bites the end of her glove."},
    {line:'at_foss_swap',t:'“Would you swap with it?”',r:"“For those bones?” says Jo. “It never gets a cold. It never has to be nice to the manager.”"},
    {line:'at_foss_dead',t:'“It’s dead, Jo.”',r:"“I've played to deader,” she says."}]},
  astronomy:{about:['stage'],txt:"A packed public lecture on the stars. They've put the lamps out, and there's one bright light on a sheet. “Now THAT'S lighting,” says Jo.",opts:[
    {line:'at_stars_empty',t:'“Who would you put in it?”',r:"“Nobody,” she says. “I'd leave it empty, and make them wait.”"},
    {line:'at_stars_shadow',t:'Put a shadow dog in it.',chk:['ner',11],r:"There's a dog on Saturn. It barks. That's Jo. The professor's asking who that was."},
    {line:'at_stars_you',t:'“I’d sooner look at you in it.”',r:"“They all would,” says Jo. She goes on looking at the light."}]},
  telephone:{about:['stage'],txt:"A packed public lecture on the telephone, gaslight hissing overhead. “Can they hear that in the gallery?” says Jo. She looks up. They can't. She stands up and tells them what it said.",opts:[
    {line:'at_phone_voice',t:'“Do the voice.”',r:"She does the voice. It's a better telephone than the telephone."},
    {line:'at_phone_gallery',t:'Call up, and ask them if they got that.',chk:['ner',10],r:"“GOT IT!” says the gallery. They throw down a peanut. Jo catches it."},
    {line:'at_phone_down',t:'Pull her down by the skirt.',r:"She sits. “They couldn't HEAR,” says Jo. “You can't leave people not hearing.”"}]},
  arctic:{about:['stage'],txt:"A packed public lecture on the Arctic, gaslight hissing overhead. “He's good,” Jo mutters. “He's GOOD. He isn't doing anything. Look at his hands.”",opts:[
    {line:'at_arctic_hands',t:'Look at his hands.',r:"They've been quite still, the whole time. He gets to the bad part, and one of them shuts. “There,” breathes Jo."},
    {line:'at_arctic_steal',t:'“Are you going to steal it?”',r:"“I've stolen it,” she says."},
    {line:'at_arctic_tired',t:'“I think he’s just tired.”',r:"“That's what I MEAN,” says Jo."}]}},
 dance:{about:['off'],txt:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Jo's dancing like a sack of coal, on purpose. She's treading on everybody. You've never seen anyone so happy.",opts:[
   {line:'at_dance_worse',t:'Dance worse.',chk:['hum',11],r:"You fall over your own feet, twice. She nearly has to sit down. “The KNEES,” says Jo. “Where'd you get those knees?”"},
   {line:'at_dance_sorry',t:'Say sorry to people as you go by.',r:"“He's my brother,” Jo tells them. “He means well.”"},
   {line:'at_dance_show',t:'“You could show them all how it’s done.”',r:"“That's work,” she says. “I'm off.”"}]},
 dig:{about:['home'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Jo pockets a striped one when she thinks you aren't looking. “It's for a friend,” she says. “She likes a stripe.”",opts:[
   {line:'at_dig_another',t:'Find her another.',r:"It's got two stripes. She looks at it for a good while. “She'll want to know who found it,” says Jo."},
   {line:'at_dig_search',t:'“Stealing rocks, Miss Kessler?”',r:"“Search me,” says Jo. She holds up both her hands."},
   {line:'at_dig_who',t:'“Who’s the friend?”',r:"“Just a friend,” she says. She walks on a bit."}]},
 races:{about:['off'],txt:"Washington Park on race day: silks, dust, ten thousand people shouting. Jo shouts loudest. She can hit the back wall of a theater, and she can certainly hit a jockey.",opts:[
   {line:'at_races_shout',t:'Shout with her.',r:"You've got no voice left by the end. She's got all of hers. “From HERE,” says Jo, and thumps you under the ribs."},
   {line:'at_races_heard',t:'“I think he heard you.”',r:"“He looked ROUND,” she says. “That's why he lost.”"},
   {line:'at_races_ear',t:'“Not in my ear.”',r:"“That was my indoor one,” says Jo."}]},
 opera:{about:['older'],txt:"The opera house: two gallery seats, gilt and velvet far below you. The soprano takes a high note, and holds it, and holds it. Jo's lips have gone thin. “Flat,” she says. It wasn't. You both know it.",opts:[
   {line:'at_opera_wasnt',t:'“It wasn’t, Jo.”',r:"“No,” she says, after a time. “It was bloody perfect.”"},
   {line:'at_opera_board',t:'“Flat as a board.”',r:"“Liar,” says Jo. She leans on you, all the same."},
   {line:'at_opera_longer',t:'“You could have held it longer.”',r:"“I couldn't,” says Jo. “I'd like it if you didn't say that.”"}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.jo={
 h:[{no:[],txt:"“You've a handsome face,” says Jo. “I meet plenty of those after a show. They never stay.”"},{no:[],txt:"“Look at you,” Jo says. “You could be on a poster. I'm on a poster. It's no way to know a person.”"}],
 c:[{no:[],txt:"“You've good lines,” says Jo. “I know good lines. I just can't tell who's writing them.”"},{no:[],txt:"“I like you,” Jo says, looking for something in her bag. “I've liked people before. They were ever so sorry when they left.”"}],
 f:[{no:[],txt:"“You're funny,” says Jo. “God help me, you're actually funny. That isn't the same as sticking about.”"},{no:[],txt:"“We're both funny,” says Jo. “One of us would have to be sensible now and then. I can't tell if you could.”"}],
 none:[{no:[],txt:"“I don't know you, love,” says Jo, not unkindly. “Not yet.”"}]
};
AWAY.jo={where:()=>'Sings at the Vaudeville Theater on Saturday nights.',
 learn:["thirty", "Thirty, and the theater thinks that's old. She's sharp about it."],
 who:"“Jo Kessler,” she says. “I sing at the Vaudeville. I'm thirty, before you go trying to work it out. The manager can't, and he's got it in writing.”",
 end:"“I'd better be seen somewhere else,” says Jo. “They'll want me to sing.”",
 bye:"She tips an imaginary hat, and gets it exactly like yours.",
 hello:[
   {line:'hello_guess_thirty',t:'“I’d have guessed thirty.”',r:"“You're a brave man,” says Jo. “Or you're a fool. Stand in the light.”"},
   {line:'hello_on_a_wall',t:'“I’ve seen your name on a wall.”',r:"“What size?” says Jo at once."},
   {line:'hello_look_thirty',t:'“You don’t look thirty.”',r:"“No,” she says. “I look marvelous. It comes off with cold cream.”"}],
 spots:{
  "Independence Day":{corner:'band',first:"A tenor's working his way through something about the flag. At the next table a yellow-haired woman has her feet up on a chair and her eyes shut, and is quietly singing it better.",
   again:"There's a tenor on. Jo's at the next table with her feet up and her eyes shut, singing it quietly along with him. She pushes out a chair for you with one foot.",
   opts:[
     {line:'away_better_than_him',t:'“You’re better than he is.”',r:"“The DOG'S better than he is,” says Jo. She hasn't opened her eyes."},
     {line:'away_buy_pretzel',t:'“I’ll fetch you something to eat.”',r:"“Something with vinegar on it,” says Jo at once. “You're a prince.”"},
     {line:'away_up_there',t:'“Shouldn’t you be up there?”',r:"“It's somebody else's turn,” says Jo. “Listen to that. He's murdering it. I'm having a lovely time.”"}]},
  Thanksgiving:{corner:'water',look:'The yellow-haired woman feeding the ducks',first:"It's too early, and too cold, and there's almost nobody in the park. A yellow-haired woman in a man's overcoat is feeding most of a pie to the ducks.",
   again:"Jo's by the water in a man's overcoat, feeding a pie to the ducks. “The company had a dinner,” she says. “I lasted as far as the speeches.”",
   opts:[
     {line:'away_what_pie',t:'“What kind is it?”',r:"“Mince,” says Jo. “They don't care for the raisins. Look at that one. He's sending it BACK.”"},
     {line:'away_save_me_some',t:'“Save me a bit.”',r:"She looks at the pie, and at the ducks, and breaks you off a corner. “Get in line,” says Jo."},
     {line:'away_waste_of_pie',t:'“That’s a waste of a good pie.”',r:"“It isn't a good pie,” she says."}],
   end:"Jo shakes the crumbs out of the tin. “I'd better go back,” she says. “There'll be somebody wanting to be clapped.”"}}
};
