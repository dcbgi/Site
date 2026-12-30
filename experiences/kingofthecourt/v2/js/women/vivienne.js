/* ---------- Vivienne ---------- */
const V_TOPICS=[
 {no:['outdoors','ice','lecture','dance','show'],about:['music'],txt:"The soprano cracks a high note. Vivienne's mouth twitches. “I play piano,” she says. “One hears these things.”",opts:[
   {line:'painful',to:'a',t:'“Painful.”',r:"“Mm.”"},
   {line:'shes_been_flat_since_the',to:'a',t:'“She’s been flat since the second act.”',chk:['acu',12],r:"Vivienne turns her head a fraction. “...Yes. She has.”"},
   {line:'i_thought_it_was_lovely',to:'b',t:'“I thought it was lovely.”',r:"“Did you.”"},
   {line:'do_you_sing',to:'b',tags:['asks'],note:['music','Plays piano. Hears every wrong note, her own first.'],t:'“Do you sing?”',r:"“No. And I play badly, I'm told. By my mother.”"}],
  tree:{
   a:{about:['company'],txt:"“They'll throw roses,” says Vivienne. “They always do. She'll cry. She knows perfectly well.” She sounds almost sorry for her.",opts:[
     {line:'roses_tell',t:'“Someone should tell her.”',r:"“Would you want to be told?” she asks. She's very interested in the answer."},
     {line:'roses_sorry',t:'“You feel for her.”',chk:['cha',11],r:"“I know what it is to be clapped for the wrong thing,” says Vivienne. She turns her face back to the stage."},
     {line:'roses_throw',t:'“I’ll throw a turnip.”',r:"“Do,” she says. “It would be the first honest thing that's ever come out of a box.”"}]},
   b:{txt:"“I used to like the opera,” says Vivienne. “When I was very small I'd lie on the floor of the box, where nobody could see me, and listen to it come up through the boards.”",opts:[
     {line:'floor_best',t:'“It’d still sound better from there.”',r:"She looks at the floor. She looks at her dress. “It would,” she says, with real regret."},
     {line:'floor_what',t:'“What did it sound like?”',r:"“Like something enormous being sad in another room,” says Vivienne. “I thought it was wonderful. I wasn't sad at all.”"},
     {line:'floor_grown',t:'“Children do odd things.”',r:"“Yes,” she says. “They're soon stopped.”"}]}}},
 {about:['house'],no:['away'],txt:"In the box behind her, Mrs. Ashford is holding court, loudly, on a rival family's ruin.",opts:[
   {line:'your_mother_is_formidable',to:'a',t:'“Your mother is... formidable.”',r:"“That's the kind word for it.”"},
   {line:'laugh_along_with_mrs_ashfords',to:'b',t:'Laugh along with Mrs. Ashford’s story.',r:"Vivienne's face goes perfectly blank."},
   {line:'quietly_change_the_subject_for',to:'a',t:'Quietly change the subject for her.',chk:['acu',12],r:"She lets out a breath she seems to have been holding all evening."},
   {line:'ruin_can_happen_to_anyone',to:'b',t:'“Ruin can happen to anyone.”',r:"Something flickers in her eyes. Gone too fast to read."},
   {line:'always_like_this',to:'b',tags:['asks'],note:['ashfordmother','Her mother is cutting, loud, and obsessed with money. That’s her being charming.'],t:'“Is she always like this?”',r:"“She's being charming,” says Vivienne. “You'll know when she isn't.”"}],
  tree:{
   a:{txt:"“She used to be a great beauty,” says Vivienne. “She'll tell you so. What she won't tell you is that she was frightened of all of them. I found a letter.”",opts:[
     {line:'frightened_you',t:'“Does she know that you know?”',r:"“We're Ashfords,” she says. “We both know everything. It never comes up.”"},
     {line:'frightened_soft',t:'“That’s hard to be angry with.”',chk:['cha',11],r:"“It's very inconvenient,” says Vivienne. “I had been doing it so well.”"},
     {line:'frightened_no',t:'“She hides it well.”',r:"“She's had thirty years,” she says. “I've only had five.”"}]},
   b:{about:['company'],txt:"The laughter behind you goes on a little too long. Vivienne looks at her program. She has folded one corner of it over, very small, and then over again.",opts:[
     {line:'folded_take',t:'Hold out your hand for the program.',r:"She gives it to you. You make a bird out of it. It isn't a good bird. She keeps it on the rail in front of her for the whole of the last act."},
     {line:'folded_low',t:'“Shall we walk in the corridor?”',r:"“Yes,” she says, before you've got to the end. She's up without waiting for her wrap."},
     {line:'folded_ask',t:'“Is something wrong?”',r:"“Nothing is ever wrong,” says Vivienne. “It's the first thing we're taught.”"}]}}},
 {when:w=>!hasNote(w,'rossetti'),no:['watching','dance','races','dig'],about:['own'],txt:[{no:['away'],txt:"She has a slim book of poetry in her lap, closed, held like a secret."},
   {no:[],txt:"She's carrying a slim book of poetry, closed, held like a secret."}],opts:[
   {line:'what_are_you_reading',to:'b',t:'“What are you reading?”',r:"“Nothing.”"},
   {line:'name_the_poet_from_the',to:'a',tags:['asks'],note:['rossetti','Loves Christina Rossetti. Nobody else knows.'],t:'Name the poet from the cover’s tooling.',chk:['acu',13],r:"Her hand closes over the book. “Rossetti. How did you—” She stops. For the first time, she looks at you like a person. Then she opens it where you can see."},
   {line:'poetrys_for_schoolgirls',to:'b',t:'“Poetry’s for schoolgirls.”',r:"“Then I'm a schoolgirl.” Ice."},
   {line:'say_nothing_let_her_read',to:'a',t:'Say nothing. Let her read.',r:"After a while she opens it, and tilts it so you can see the page too."}],
  tree:{
   a:{txt:"The book's open between you. There's a flower between two of the pages. It's pressed so flat that you can see the print through it. Vivienne turns that page rather quickly.",opts:[
     {line:'pressed_who',t:'“From someone?”',r:"“From a gutter,” she says. “On Clark Street. I got out of the carriage for it. I'm the only person who has ever given me one that wasn't from a shop.”"},
     {line:'pressed_line',t:'Read the line it’s resting on.',r:"You read it under your breath. She's watching your mouth. “Yes,” says Vivienne. “It's that one.”"},
     {line:'pressed_past',t:'Pretend not to have seen it.',r:"She knows that you did. She turns back to the page, after a while, and leaves it open."}]},
   b:{about:['house'],txt:"“I'm not supposed to have it,” says Vivienne. “Mother has heard that there are feelings in it.”",opts:[
     {line:'feelings_are',t:'“And are there?”',r:"“It's riddled with them,” she says."},
     {line:'feelings_cover',t:'“Put it inside something on Switzerland.”',r:"“It IS inside something on Switzerland,” says Vivienne. She shows you. She's not sorry at all."},
     {line:'feelings_mind',t:'“Mothers worry.”',r:"“Not about that,” she says. She puts the book away."}]}}},
 {when:()=>liking('vivienne')>=TUNING.unlock.level8&&S.jobs.trade>0,about:['house'],no:['away'],txt:"Her father is talking railroads in the corridor. The stock he names is one you know: Lake Shore, falling all season.",opts:[
   {line:'tell_vivienne_quietly_what_you',to:'a',t:'Tell Vivienne quietly what you know.',chk:['ner',13],r:"She doesn't look surprised. She looks relieved that someone finally said it out loud."},
   {line:'say_nothing',to:'b',t:'Say nothing.',r:"You keep it to yourself. For now."},
   {line:'use_it_to_impress_her',to:'b',t:'Use it to impress her mother.',r:"Mrs. Ashford goes white. Vivienne will not look at you again tonight."},
   {line:'ask_if_everything_is_all',to:'a',tags:['asks'],note:['failing','The Ashford money is in railroad stock that’s been falling all season. Her family is in trouble.'],t:'Ask if everything is all right at home.',r:"“Of course,” she says. Too quickly. Then, very low: “No.”"}],
  tree:{
   a:{txt:"“He's not a bad man,” says Vivienne. She's watching the door to the corridor. “He'd sooner lose everything twice over than be the one to say so at dinner.”",opts:[
     {line:'notbad_you',t:'“Is there anyone you can say it to?”',r:"“I've just said it,” she says. She seems to be finding out what that's like."},
     {line:'notbad_him',t:'“It must be lonely for him.”',r:"“I hadn't thought of that,” says Vivienne. She looks at the door for a while longer, and her face has changed."},
     {line:'notbad_sell',t:'“He should sell, whatever it fetches.”',r:"“Tell that to a man with eleven clocks,” she says."}]},
   b:{txt:"The voices in the corridor drop. Somebody laughs, a bit too heartily. “That's how one can tell,” says Vivienne, to no one in particular.",opts:[
     {line:'drop_stay',t:'Move your chair a little nearer to hers.',r:"It's an inch, at most. She doesn't look round. She breathes out."},
     {line:'drop_talk',t:'“Tell me about the second act.”',r:"She tells you all about it, very clearly, until the corridor's empty. “Thank you,” she says then. “It's a dreadful second act.”"},
     {line:'drop_ask',t:'“Tell what?”',r:"“Nothing,” says Vivienne."}]}}},
 {no:[],about:['own'],txt:"“I went into a shop on Tuesday,” says Vivienne. “By myself. I bought a bun.”",opts:[
   {line:'bun_how',to:'a',t:'“How was it?”',r:"“It had a currant in it,” she says. “Only one. I felt I'd been singled out.”"},
   {line:'bun_first',to:'b',tags:['asks'],note:['bun','Had never bought anything by herself in a shop until this year. It was a bun.'],t:'“Was that the first time?”',r:"“I am twenty-three,” says Vivienne. She waits to see what you'll do with that."},
   {line:'bun_brave',to:'b',t:'“That took nerve.”',r:"She looks at you sharply, to see if you're laughing. You're not. “Yes,” she says. “It did, rather.”"},
   {line:'bun_only',to:'a',t:'“Only one?”',r:"“I didn't like to seem greedy,” says Vivienne."}],
  tree:{
   a:{txt:"“I didn't know what it cost,” she says. “I put down a dollar. The woman looked at it, and then at me, and she said, ‘Oh, you poor dear.’ I've been turning it over ever since.”",opts:[
     {line:'poordear_kind',to:'a2',t:'“She was being kind.”',r:"“That was what I found so difficult,” says Vivienne. “I'm not used to it without a reason.”"},
     {line:'poordear_change',to:'a2',t:'“Did you get your change?”',r:"“Ninety-nine cents,” she says. “It's very heavy. I hadn't realized people carried it about.”"},
     {line:'poordear_right',to:'z',t:'“She had a point.”',r:"“Did she,” says Vivienne."}]},
   b:{txt:"“I walked round the block with it, in the paper,” she says. “I didn't know where one eats a bun. Nobody was doing it. I thought there might be a place.”",opts:[
     {line:'wherebun_step',to:'b2',t:'“You sit on a step.”',r:"“Whose?” says Vivienne. She really doesn't know."},
     {line:'wherebun_there',to:'b2',t:'“I wish I’d been there.”',r:"“So do I,” she says. She seems to hear it a moment after you do."},
     {line:'wherebun_home',to:'z',t:'“You could have sent a maid.”',r:"“Yes,” says Vivienne. “That's how one usually has a bun.”"}]},
   a2:{txt:"“I've kept the paper it came in,” she says. “It has a picture of a windmill on it. I put it in my jewel case. My maid thinks that I'm unwell.”",opts:[
     {line:'windmill_more',to:'z',t:'“You’ll need a bigger case.”',r:"“I intend to,” says Vivienne. There's something very like mischief about her mouth."},
     {line:'windmill_nice',to:'z',t:'“It’s worth more than what’s in there.”',r:"She doesn't answer. She touches one earring, as if she'd forgotten it was hers. “I rather think it is,” she says."}]},
   b2:{txt:"“In the end I ate it in the carriage, with the blinds down,” says Vivienne. “Like a thief. It was the best thing I've ever eaten.”",opts:[
     {line:'blinds_up',to:'z',t:'“Next time, put the blinds up.”',r:"“And be seen?” she says. “Chewing?” She thinks about it with growing interest."},
     {line:'blinds_step',to:'z',t:'“Next time we’ll find you a step.”',chk:['cha',12],r:"“We,” says Vivienne. She says it very lightly, and looks at something else."}]},
   z:{about:['own','you'],txt:"“I expect you do that sort of thing every day,” she says.",opts:[
     {line:'everyday_never',t:'“Never that well.”',r:"“You're kind,” says Vivienne. Then: “I'm getting used to it.”"},
     {line:'everyday_buns',t:'“Most days. I’ve never once enjoyed it that much.”',r:"“You'd have to wait twenty-three years for it,” she says."},
     {line:'everyday_yes',t:'“I do. I’d stopped noticing.”',r:"“Don't,” says Vivienne. She's quite serious. “Don't stop.”"}]}}},
 {no:[],about:['company'],txt:"“I'm being painted,” says Vivienne. “I've been sitting still for eleven days. He says I have a gift for it.”",opts:[
   {line:'painted_like',to:'a',t:'“Is it like you?”',r:"“It's like my mother's idea of me,” she says. “It's an excellent likeness of that.”"},
   {line:'painted_beautiful',to:'b',t:'“It must be beautiful.”',r:"“It is,” says Vivienne. “It's got my dress on.”"},
   {line:'painted_think',to:'b',tags:['asks'],note:['portrait','Is having her portrait painted, and spends it imagining she’ll fall off the chair.'],t:'“What do you think about, for eleven days?”',r:"“Falling off the chair,” she says. “I haven't. I've thought of nothing else.”"},
   {line:'painted_itch',to:'a',t:'“What do you do if your nose itches?”',chk:['hum',11],r:"“One rises above it,” says Vivienne. “It's been itching since the fourth.”"}],
  tree:{
   a:{txt:"“He's given me a book to hold,” she says. “I asked what it was. He said, ‘It doesn't matter, Miss Ashford, it's shut.’”",opts:[
     {line:'shutbook_open',to:'a2',t:'“Open it.”',r:"“I did,” says Vivienne. “When he went out. It's about drains.”"},
     {line:'shutbook_change',to:'a2',t:'“Swap it for one of yours.”',chk:['acu',11],r:"She's very still. “Nobody'd know,” she says. “It would just be there. Shut.” You can see her choosing it."},
     {line:'shutbook_paint',to:'z',t:'“He’s only thinking of the picture.”',r:"“Yes,” says Vivienne. “So is everyone.”"}]},
   b:{txt:"“The picture's to go in the hall,” she says. “So that people who come to dinner can compare. My mother says it will save time.”",opts:[
     {line:'hall_save',to:'b2',t:'“Save time?”',r:"“If they don't care for it they needn't stay for the soup,” says Vivienne. It isn't entirely a joke."},
     {line:'hall_hate',to:'b2',t:'“I’m sorry.”',r:"She had something clever ready. She doesn't use it. “Thank you,” she says."},
     {line:'hall_pretty',to:'z',t:'“It’ll do you justice.”',r:"“I'm not on trial,” says Vivienne. “Or perhaps I am.”"}]},
   a2:{txt:"“I moved,” says Vivienne. “Yesterday. Only my hand. He said, ‘Oh, that's better.’ He's painting it now. It's the only part of it that's mine.”",opts:[
     {line:'myhand_look',to:'z',t:'“Then that’s the part I’ll look at.”',chk:['cha',12],r:"She looks down at the hand. She has her glove off. She doesn't put it back on for some time."},
     {line:'myhand_more',to:'z',t:'“Move something else tomorrow.”',r:"“An eyebrow,” she says. “If I work up to it.”"}]},
   b2:{txt:"“I asked if he'd paint me laughing,” says Vivienne. “He said that he'd need to see it first. I couldn't do it. I sat there, and I couldn't think of one thing.”",opts:[
     {line:'laughing_beetle',to:'z',t:'“Not even him, falling in the paint?”',chk:['hum',12],r:"It gets out before she can stop it. It's rather a loud laugh. She puts her fingers to her mouth. “There,” says Vivienne. “And he isn't here.”"},
     {line:'laughing_seen',to:'z',t:'“I’ve seen it. It’s worth the wait.”',r:"“Have you?” she says. She'd like to ask when. She doesn't."}]},
   z:{txt:"“Three more days,” says Vivienne. “And then they'll have one of me that never needs to be fed.”",opts:[
     {line:'threedays_free',t:'“Then you can go out, and it can stay in.”',r:"She stops where she is. “I wonder if they'd notice,” she says. She's thinking about it a great deal more than she's letting you see."},
     {line:'threedays_feed',t:'“I’d still sooner have dinner with this one.”',r:"“She doesn't talk as much,” says Vivienne. “I'm told that's an advantage.”"},
     {line:'threedays_mustache',t:'“I’ll bring a pencil, and give it a mustache.”',r:"“A small one,” she says at once. She's thought about this before."}]}}},
 {no:[],about:['company'],txt:"“They stop talking when I come into a room,” says Vivienne. “I've been trying to decide what they were saying. I've narrowed it down to four things.”",opts:[
   {line:'four_what',to:'a',t:'“What are the four?”',r:"“My dress, my mother, my age, and whether I can hear,” she says. “I can. I've always been able to.”"},
   {line:'four_fifth',to:'b',t:'“It might be something nice.”',r:"“That would make five,” says Vivienne. She thinks it over. “No. They'd have gone on talking.”"},
   {line:'four_worse',to:'a',tags:['asks'],note:['goesquiet','Rooms go quiet when she comes in, and she’s stopped expecting them not to.'],t:'“Does it bother you?”',r:"“It did when I was fifteen,” she says. “Now I just notice that my shoes are very loud.”"},
   {line:'four_famous',to:'b',t:'“That’s what comes of being an Ashford.”',r:"“Yes,” says Vivienne. “It's a great deal of silence, for a name.”"}],
  tree:{
   a:{txt:"“I used to count,” she says. “From when I opened the door until somebody spoke. The longest was eleven seconds. It was Easter.”",opts:[
     {line:'counted_break',to:'a2',t:'“What if you spoke first?”',r:"“And said what?” says Vivienne. It's a real question. She's never got any further than that."},
     {line:'counted_easter',to:'a2',t:'“What happened at Easter?”',r:"“I'd taken my hat off,” she says. “It was thought to be a statement.”"},
     {line:'counted_dont',to:'z',t:'“You shouldn’t let it trouble you.”',r:"“How simple,” says Vivienne."}]},
   b:{txt:"“You didn't stop,” says Vivienne. “When I came up to you, once. You finished your sentence. I've thought about that.”",opts:[
     {line:'finished_what',to:'b2',t:'“What was the sentence?”',r:"She knows it word for word. It was about cab fares."},
     {line:'finished_manners',to:'b2',t:'“I thought it was a good sentence.”',r:"“It was an adequate sentence,” she says. “It was the finishing it.”"},
     {line:'finished_nervous',to:'z',t:'“I was too scared to stop.”',r:"“Oh,” says Vivienne. She's a little disappointed, and a little touched. “Well. That's honest.”"}]},
   a2:{txt:"“Suppose I said, ‘Do go on,’” says Vivienne. She tries it, to nobody in particular. “‘Do go on. I'm sure that it was interesting.’”",opts:[
     {line:'goon_perfect',to:'z',t:'“They’d never speak again.”',r:"“No,” she says, with deep contentment."},
     {line:'goon_warm',to:'z',t:'“Now say it as if you meant it.”',r:"It takes her three tries. The third one is quite different. She looks almost frightened of it. “Is that how one does it?” she says."}]},
   b2:{txt:"“It's restful,” says Vivienne. “Being gone on at. I don't suppose you know how restful.”",opts:[
     {line:'restful_cabs',to:'z',t:'“I’ve more to say about cab fares.”',r:"“Tell me,” she says. She shuts her eyes. You do four minutes on it. She doesn't open them until you've finished."},
     {line:'restful_glad',to:'z',t:'“You can always come and be gone on at.”',r:"“Always is a long word,” says Vivienne. But she's taken hold of it. You can tell."}]},
   z:{about:['you'],txt:"“I'll tell you what I'd like,” says Vivienne. “I'd like to walk in somewhere and have a person look up and say, ‘Oh, it's you.’ As if it were good.”",opts:[
     {line:'ohitsyou_say',t:'“Oh, it’s you.”',chk:['ner',12],r:"You say it as if it were good. She has to look away. “Yes,” says Vivienne, after a while. “Like that.”"},
     {line:'ohitsyou_will',t:'“I’ll remember.”',r:"“People do say that,” she says. She looks at you. “I think you may.”"},
     {line:'ohitsyou_dog',t:'“You need a dog.”',r:"“I had one,” says Vivienne. “He preferred the footman.”"}]}}},
 {no:[],about:['house','own'],txt:"“I made toast,” says Vivienne. “Last night, at two o'clock. I went down to the kitchen in my bare feet. I'd never been in it before.”",opts:[
   {line:'toast_good',to:'a',t:'“Was it any good?”',r:"“It was black,” she says. “On one side. I ate the other.”"},
   {line:'toast_never',to:'b',t:'“You’d never been in your own kitchen?”',r:"“I knew that there was one,” says Vivienne. “Things came out of it.”"},
   {line:'toast_hungry',to:'a',tags:['asks'],note:['hungry','Is always hungry. She’s been taught to leave half of everything.'],t:'“Were you hungry?”',r:"“I'm always hungry,” she says. “One leaves half. I've never seen what happens to the half.”"},
   {line:'toast_burn',to:'b',t:'“You might have burned the house down.”',r:"“I did think of it,” says Vivienne. It's very hard to tell if she's joking."}],
  tree:{
   a:{txt:"“It was warm down there,” she says. “It's the only warm room in the house. There's a chair, with a cushion somebody has sat on. I stayed until it got light.”",opts:[
     {line:'warmroom_back',to:'a2',t:'“Will you go back?”',r:"“I've been back,” says Vivienne. “I'm on my third loaf.”"},
     {line:'warmroom_alone',to:'a2',t:'“Did anyone find you?”',r:"“The kitchen maid,” she says. “She didn't scream. She said, ‘You want to hold it farther off, miss.’ And she showed me.”"},
     {line:'warmroom_place',to:'z',t:'“That can’t have been comfortable for the servants.”',r:"“No,” says Vivienne slowly. “I don't suppose it was.” She hadn't thought of it."}]},
   b:{txt:"“There's a list on the kitchen wall,” she says. “Who has their egg how. I've eaten it soft for twenty years, because it says so. I don't believe anyone ever asked me.”",opts:[
     {line:'myegg_how',to:'b2',t:'“How do you like it?”',r:"Vivienne opens her mouth, and closes it again. “I haven't the faintest idea,” she says."},
     {line:'myegg_change',to:'b2',t:'“Change the list.”',r:"“I had a pencil,” says Vivienne. “I stood there with it for quite some time.”"},
     {line:'myegg_only',to:'z',t:'“It’s only an egg.”',r:"“It's only been twenty years,” she says."}]},
   a2:{txt:"“The kitchen maid's called Annie,” says Vivienne. “She's nineteen. She has been bringing up my coal since she was twelve. I said ‘Good morning, Annie.’ She dropped the scuttle.”",opts:[
     {line:'annie_again',to:'z',t:'“Say it again tomorrow.”',r:"“I have,” she says. “She's down to a wobble.”"},
     {line:'annie_seven',to:'z',t:'“Seven years.”',r:"“Yes,” says Vivienne. That's all. She doesn't make anything of it, and she doesn't excuse herself."}]},
   b2:{txt:"“I'm going to find out how I like it,” she says. “I'm going to have it a different way every morning until I know. I've told them it's for my complexion.”",opts:[
     {line:'findegg_fried',to:'z',t:'“Start with fried. On toast.”',r:"“I can make the toast,” says Vivienne. She says it the way that somebody else might say they'd a yacht."},
     {line:'findegg_tell',to:'z',t:'“Tell me when you know.”',r:"It's days before you hear. She says it to you in passing, without any explanation at all: “Scrambled.”"}]},
   z:{about:['own'],txt:"“You won't repeat this,” says Vivienne. “It would do for me entirely. ‘Miss Ashford has been seen with a loaf.’”",opts:[
     {line:'loaf_never',t:'“They’ll never get it out of me.”',r:"“I believe you'd actually hold out,” she says. She's looking at you as if that were rather rare."},
     {line:'loaf_paper',t:'“I’d read that paper.”',r:"“So should I,” says Vivienne. “It's the only time I'd have done anything.”"},
     {line:'loaf_bring',t:'“Next time, bring me a slice.”',r:"She does. It's wrapped in a very good handkerchief with a crest on. It's hardly black at all."}]}}},
 {no:['watching','dance'],about:['music','own'],txt:"“Do you know what I do when my parents are out?” says Vivienne. “I play the piano very badly. On purpose. With my elbows.”",opts:[
   {line:'badly_what',to:'a',t:'“What do you play?”',r:"“Whatever I've been told to,” she says. “As loud as I can.”"},
   {line:'badly_hear',to:'b',t:'“I’d like to hear that.”',r:"“No, you wouldn't,” says Vivienne. Then: “Would you?”"},
   {line:'badly_feel',to:'a',tags:['asks'],note:['elbows','Plays the piano with her elbows when the house is empty.'],t:'“How does it feel?”',r:"She considers. “Like taking off a shoe,” she says."},
   {line:'badly_waste',to:'b',t:'“That’s a waste of a fine piano.”',r:"“It's a Steinway,” says Vivienne. “It's had a very dull life.”"}],
  tree:{
   a:{txt:"“There's one wrong note,” she says. “In the slow part of the ‘Moonlight.’ I hit it by mistake when I was fourteen. It was so much sadder than the right one. I've played it properly ever since, and I hear the other every time.”",opts:[
     {line:'wrongnote_play',to:'a2',t:'“Play the wrong one.”',r:"“Before company?” says Vivienne. She has turned quite pale at the thought. She looks as if she'd love to."},
     {line:'wrongnote_hum',to:'a2',t:'“Hum it to me. Both ways.”',r:"She looks round first. She hums it, very low, one way and then the other. She's right. It isn't close."},
     {line:'wrongnote_right',to:'z',t:'“It’s written the way it’s written.”',r:"“So I've always been told,” she says."}]},
   b:{txt:"“I was good,” says Vivienne. “When I was small. I was going to be really good. And then somebody noticed, and it became an accomplishment.”",opts:[
     {line:'accomplish_since',to:'b2',t:'“And you stopped?”',r:"“I got better,” she says. “It isn't the same thing. I can't explain it.” You think that she just has."},
     {line:'accomplish_like',to:'b2',t:'“What did it use to feel like?”',r:"“As if I'd found a door in my own house,” says Vivienne."},
     {line:'accomplish_good',to:'z',t:'“You’re still good.”',r:"“I'm accurate,” she says."}]},
   a2:{txt:"“I did it once,” she says. “I've never told anyone. There were thirty people. I played it wrong, just that one note. An old man in the back put his hand over his eyes.”",opts:[
     {line:'oldman_who',to:'z',t:'“Who was he?”',r:"“I never found out,” says Vivienne. “I've thought of him more than of anyone I've ever been introduced to.”"},
     {line:'oldman_one',to:'z',t:'“So one person heard you.”',chk:['cha',12],r:"“Yes,” she says. She's quiet, and then she isn't sad about it any more. “Two, now.”"}]},
   b2:{txt:"“I could still, I suppose,” says Vivienne. “If I had a room with a door that shut. And nobody waiting on the other side, to say ‘charming.’”",opts:[
     {line:'charming_never',to:'z',t:'“I’ll never say ‘charming.’”',r:"“Say what you'd say,” she says. You think. You say: “Again.” She looks at you for a very long time."},
     {line:'charming_elbows',to:'z',t:'“I’d say ‘mind your elbows.’”',chk:['hum',12],r:"It's nearly a giggle. It would be, in anybody else. “I should throw something,” says Vivienne."}]},
   z:{about:['music'],txt:"“They'll be out on Thursday,” says Vivienne. “I'm going to do the whole of the ‘Moonlight.’ With my elbows.”",opts:[
     {line:'thursday_encore',t:'“I’ll stand under the window and applaud.”',r:"“You'll frighten the horses,” she says. On Thursday the window is open, about an inch."},
     {line:'thursday_note',t:'“Put the wrong notes in, too.”',r:"“I always do,” says Vivienne. “When it's just me.”"},
     {line:'thursday_neighbors',t:'“What do the neighbors think?”',r:"“That we've bought a second piano,” she says, “and fallen out over it.”"}]}}},
 {no:[],about:['house','you'],txt:"“I was named after a set of spoons,” says Vivienne. “I'm quite serious. My mother had just been left them. They'd a V on.”",opts:[
   {line:'spoons_no',to:'a',t:'“What if it had been a Q?”',chk:['hum',11],r:"“I try not to think about it,” she says."},
   {line:'spoons_like',to:'b',tags:['asks'],note:['spoons','Was named to match a set of spoons.'],t:'“Do you like it? The name?”',r:"“It's well made,” says Vivienne. “I've never felt that it was talking to me.”"},
   {line:'spoons_pretty',to:'a',t:'“It’s a lovely name.”',r:"“They're lovely spoons,” she says."},
   {line:'spoons_short',to:'b',t:'“Does anyone call you anything else?”',r:"“‘Miss Ashford,’” says Vivienne. “‘Dear.’ ‘You there,’ once, from behind. I rather liked that.”"}],
  tree:{
   a:{txt:"“There were twelve spoons,” she says. “One's missing. I threw it in the lake when I was seven. They dismissed a footman for it. I've never known how to put that right.”",opts:[
     {line:'footman_find',to:'a2',t:'“Do you know his name?”',r:"“Thomas Reed,” says Vivienne at once. She's had it ready for sixteen years."},
     {line:'footman_seven',to:'a2',t:'“You were seven.”',r:"“I was old enough to know who'd be blamed,” she says. “That's why I kept quiet.”"},
     {line:'footman_spoon',to:'z',t:'“It was only a spoon.”',r:"“It was his place,” says Vivienne. She says it very gently."}]},
   b:{txt:"“You might call me something,” says Vivienne. She's studying something a long way off. “If one occurred to you. I don't insist on it.”",opts:[
     {line:'nickname_viv',to:'b2',t:'“Viv.”',chk:['ner',11],r:"She tries it over without making a sound. “It's rather abrupt,” she says. “Yes. I'll answer to that.”"},
     {line:'nickname_you',to:'b2',t:'“You there.”',r:"“Oh, WELL done,” says Vivienne. She's laughing before she knows it."},
     {line:'nickname_miss',to:'z',t:'“I like ‘Miss Ashford.’”',r:"“Yes,” she says. “It's very well known.”"}]},
   a2:{txt:"“I had a man look for him last year,” says Vivienne. “He's got a hardware store in Joliet. He's got five children. I wrote to him. I've had it in my desk for ten months.”",opts:[
     {line:'joliet_post',to:'z',t:'“Give it to me. I’ll post it.”',r:"She has it with her. She's had it with her every day. She holds on to one end of it for a moment after you've taken the other."},
     {line:'joliet_say',to:'z',t:'“What does it say?”',r:"“That it was me,” says Vivienne. “It's a very short letter. It took me all of March.”"}]},
   b2:{txt:"“They say one grows into a name,” says Vivienne. “I've been waiting. I keep thinking she'll arrive, and I'll be able to go and do something else.”",opts:[
     {line:'arrive_what',to:'z',t:'“What would you go and do?”',r:"“I'd be a person who's always a bit late,” she says. “With ink on her. People would say, ‘Oh, don't wait for her.’”"},
     {line:'arrive_her',to:'z',t:'“I like the one who’s been waiting.”',chk:['cha',12],r:"It's a moment before she can answer. “She'll be so surprised,” says Vivienne."}]},
   z:{txt:"“I've never told anybody about the spoons,” she says. “It's supposed to be after an aunt.”",opts:[
     {line:'aunt_safe',t:'“I’ll say I met the aunt.”',r:"“She'd have liked you,” says Vivienne. “She was plated.”"},
     {line:'aunt_glad',t:'“I’m glad you told me.”',r:"“I can't think why I did,” she says. She can."},
     {line:'aunt_count',t:'“I’ll never look at a spoon the same way.”',r:"“Be civil to them,” says Vivienne. “They may be relations.”"}]}}},
 {no:['dawn'],about:['own','you'],txt:"“There's something that I do,” says Vivienne. “I write down one thing a day. Only one. It has to have been true.”",opts:[
   {line:'onething_today',to:'a',t:'“What’s today’s?”',r:"“I haven't chosen,” she says. “It's been a good day. It's between three.”"},
   {line:'onething_why',to:'b',tags:['asks'],note:['onetrue','Writes down one true thing every day.'],t:'“Why only one?”',r:"“Because some days there's only one,” says Vivienne."},
   {line:'onething_read',to:'a',t:'“Would you read me one?”',r:"She thinks for so long that you're about to take it back. “‘The cab horse on Astor Street has a new hat,’” says Vivienne."},
   {line:'onething_diary',to:'b',t:'“A diary.”',r:"“No,” she says. “My mother reads my diary. I put things in it for her.”"}],
  tree:{
   a:{txt:"“It's harder than you'd think,” says Vivienne. “You sit down, and you go back through the whole day. And most of it was only what one says.”",opts:[
     {line:'hardtrue_try',to:'a2',t:'“Let me try. ‘I was nervous about seeing you.’”',chk:['ner',12],r:"She doesn't move at all. “That will do,” she says, rather unevenly. “That would do very well.”"},
     {line:'hardtrue_soup',to:'a2',t:'“‘The soup was cold.’”',r:"“I've used that,” says Vivienne. “Four times.”"},
     {line:'hardtrue_sad',to:'z',t:'“That’s a bit sad.”',r:"“Do you think so?” she says coolly. “I thought that it was bookkeeping.”"}]},
   b:{txt:"“I keep them in the piano,” she says. “Under the lid. I've six years of them in there. It's changed the sound a little. Nobody's mentioned it.”",opts:[
     {line:'inpiano_hear',to:'b2',t:'“So you play them.”',r:"She looks at you quickly. You'd only meant it as a joke. She's decided to take it as something else. “I hope so,” says Vivienne."},
     {line:'inpiano_find',to:'b2',t:'“What if somebody finds them?”',r:"“Then they'll know what the cab horse was wearing,” she says. “And they'll know the rest of it.”"},
     {line:'inpiano_book',to:'z',t:'“You should publish them.”',r:"“Then they'd have to be charming,” says Vivienne."}]},
   a2:{txt:"“You've turned up in a few,” says Vivienne. She says it as if she were remarking on the weather.",opts:[
     {line:'turnup_what',to:'z',t:'“What did I do?”',r:"“You held a door for a man with a ladder,” she says. “You waited for all of the ladder.”"},
     {line:'turnup_quiet',to:'z',t:'Don’t ask what she wrote.',r:"She'd been waiting for you to. When you don't, she smiles, slowly. “I'll tell you one day,” says Vivienne. “You'd like the one about your hat.”"}]},
   b2:{txt:"“I read back over a whole winter once,” she says. “All those ones. It turned out that I'd been quite happy, in February. I hadn't noticed.”",opts:[
     {line:'february_what',to:'z',t:'“What happened in February?”',r:"“Snow,” says Vivienne. “They couldn't come. Nobody could come. For nine days.”"},
     {line:'february_now',to:'z',t:'“Are you now?”',chk:['cha',11],r:"She looks as if you'd asked her for something out of the piano. “I'll let you know,” she says. She's thinking, though. She's gone back to look."}]},
   z:{txt:"“There,” says Vivienne. “Now I know which one I'll write down today.”",opts:[
     {line:'which_tell',t:'“Which?”',r:"“It wouldn't be mine if I told you,” she says. “It's a nice one. It has you in it.”"},
     {line:'which_ladder',t:'“And it’s true?”',r:"“It has to be,” says Vivienne. “That's the only rule. There are days when I don't believe it either.”"},
     {line:'which_start',t:'“I think I’ll start one.”',r:"“Do,” she says. “Don't show me.” She waits. “You may show me one.”"}]}}},
 {no:[],about:['company','house'],txt:"“My mother has given me a list of subjects,” says Vivienne. “For conversation. I'm not to go beyond the weather, Switzerland and hats.”",opts:[
   {line:'subj_swiss',to:'a',t:'“How’s Switzerland?”',chk:['hum',10],r:"“High,” she says. “I'm told that it's very clean.”"},
   {line:'subj_off',to:'b',tags:['asks'],note:['threesubjects','Is only allowed three subjects of conversation: the weather, Switzerland and hats.'],t:'“What isn’t on the list?”',r:"“Everything I think about,” says Vivienne."},
   {line:'subj_hats',to:'a',t:'“I’ve very strong views on hats.”',r:"“Have you?” she says. “Nobody ever does. They just say that they're becoming.”"},
   {line:'subj_wise',to:'b',t:'“That sounds safe.”',r:"“It's extremely safe,” says Vivienne. “I've been safe since I was nine.”"}],
  tree:{
   a:{txt:"“I once made it last for two hours,” says Vivienne. “With a bishop. We went from Swiss weather to Swiss hats. I believe he thought that I was brilliant.”",opts:[
     {line:'bishophats_teach',to:'a2',t:'“You are.”',r:"“I was desperate,” she says. “It looks the same from the front.”"},
     {line:'bishophats_do',to:'a2',t:'“‘I understand it snows on the hats.’”',chk:['hum',12],r:"“‘Only in the season,’” says Vivienne, without a pause. You keep it up for ten minutes. Neither of you smiles."},
     {line:'bishophats_waste',to:'z',t:'“Two hours! I’d have walked out.”',r:"“Would you,” she says. “Yes. I suppose that one could, if one were you.”"}]},
   b:{txt:"“Go on, then,” says Vivienne. “Ask me something that isn't on it. Quickly, before I think.”",opts:[
     {line:'offlist_wish',to:'b2',t:'“What do you want?”',r:"“An afternoon,” she says. It's out before she's shut her mouth. “With nothing at the end of it.”"},
     {line:'offlist_hate',to:'b2',t:'“What can’t you stand?”',r:"“Swans,” says Vivienne. “They've got away with it for far too long.”"},
     {line:'offlist_marry',to:'z',t:'“Why haven’t you married?”',r:"“Ah,” she says. “That one IS on the list. It's just on everybody else's.”"}]},
   a2:{txt:"“If I'd to choose three subjects,” says Vivienne. “For myself. I've thought about it. Bread, and what people are like when they think they're alone, and the sea.”",opts:[
     {line:'three_bread',to:'z',t:'“Start with bread.”',r:"She's got a good deal to say about bread. She's been wrong about it until this year, and it's made her humble."},
     {line:'three_alone',to:'z',t:'“What are you like when you’re alone?”',r:"“Taller,” she says. She laughs a little. “And I talk. You'd be astonished.”"}]},
   b2:{txt:"“That was two whole sentences,” says Vivienne. “Neither of them about hats. Do I look any different?”",opts:[
     {line:'different_yes',to:'z',t:'“You look as if you’d taken your hat off.”',chk:['cha',11],r:"She puts her hand up to check. It's still on. “How strange,” she says. “It feels like that.”"},
     {line:'different_hair',to:'z',t:'“Your hair’s gone green.”',r:"“Has it?” says Vivienne calmly. “My mother will say that it's the sentences.”"}]},
   z:{about:['company'],txt:"“I'll have to go back to my list on Thursday,” she says. “There's a dinner. If you should hear someone say ‘Lausanne’ in a dreadful voice, that will be me.”",opts:[
     {line:'lausanne_think',t:'“I’ll think of you at the soup.”',r:"“Think of me at the fish,” says Vivienne. “The fish is when it's worst.”"},
     {line:'lausanne_swans',t:'“Talk about something that isn’t on it.”',r:"“Before the PUDDING?” she says. She's going to. You can see that she's going to."},
     {line:'lausanne_bread',t:'“Ask them what they had for breakfast.”',r:"“They'd have to ring and find out,” says Vivienne."}]}}}
];
function vivGate(){return S.clothes>=2||S.flags.vivIntro}
function vivMeet(){
  const w=S.women.vivienne;w.met=true;addNote(w,'where','Sits in the Ashford box at the opera on Wednesday and Saturday evenings.');
  runScene('vivienne',[
   {learn:["ashford","Vivienne Ashford of Prairie Avenue. Very rich, very still, very sharp."],txt:S.flags.vivIntro?"At the intermission, you mention Eleanor Price's name at the Ashford box. A dark-haired young woman turns and looks you over. She isn't impressed.":"At the intermission, in your best suit, you manage to be in the corridor outside the Ashford box. A dark-haired young woman looks you over. She isn't impressed.",opts:[
     {line:'a_pleasure_miss_ashford',t:'“A pleasure, Miss Ashford.”',r:"“Is it.”"},
     {line:'you_are_the_loveliest_thing',t:'“You are the loveliest thing in this building.”',chk:['cha',13],r:"“Is that the line you use in the cheap seats?” Flattery is not the way."},
     {line:'you_dont_seem_to_be',t:'“You don’t seem to be enjoying the opera.”',chk:['acu',12],r:"A long pause. “...No one has ever noticed that.”"},
     {line:'ask_what_she_really_thinks',t:'Ask what she really thinks of the performance.',r:"“The soprano is flat. No one else will say so.”"}]},
   {learn:["tests","Tests every man for fortune hunting."],txt:"“And what is it you do?” The question is a test. She has asked it a hundred times.",opts:[
     {line:'tell_her_honestly_however_humble',t:'Tell her honestly, however humble it is.',r:"“...How refreshing. Everyone else here lies.”"},
     {line:'make_your_prospects_sound_grand',t:'Make your prospects sound grand.',r:"She has heard better lies from better men."},
     {line:'does_it_matter',t:'“Does it matter?”',r:"“To my mother, enormously. To me...” She doesn't finish."},
     {line:'turn_it_around_what_do',t:'Turn it around: “What do YOU do?”',chk:['ner',12],r:"No one has ever asked her that. She doesn't have an answer, and it shakes her."}]},
   {txt:"The bell rings for the next act.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Leave your card. My mother will decide whether you exist.”":"“I don't think so. Not yet.”"},
     {line:'bow_and_return_to_your',t:'Bow and return to your seat.',r:"You feel her eyes on your back all the way down the corridor."}]}
  ],()=>afterCasual('vivienne'));
}
function vivRepeat(){
  runScene('vivienne',[...usualTalk('vivienne'),giftStage('vivienne'),{txt:"The bell rings for the next act.",opts:[
    {t:askLine('vivienne','“May I call on you?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Leave your card.”":notSure('vivienne')},
    {line:'bow_and_go',t:'Bow and go.',r:"She inclines her head, exactly one inch."}]}],()=>afterCasual('vivienne'));
}
function vivDate(d){
  const w=S.women.vivienne;
  if(d.kind==='call')return [
   {learn:["mansion","The Ashford mansion is short of servants. Something is wrong there."],txt:"The Ashford mansion: a butler, a marble hall, and a silence you can hear. You notice half the rooms are shut up. Mrs. Ashford receives you without standing.",opts:[
     {t:'Perfect manners, every fork in place.',chk:['cha',13],fam:'perfect_manners_every_fork_in',r:"Mrs. Ashford can find nothing to fault. She looks annoyed by it."},
     {t:`Let her know you have ${fmt(worth())} to your name.`,shows:{has_saved:100},enough:{fam:'savings_enough',r:"Her eyes sharpen with interest."},short:{fam:'savings_short',r:"She doesn't bother to answer."}},
     {t:'“What a lovely home.”',fam:'what_a_lovely_home',r:"“Thank you.” She has heard it a thousand times."},
     {line:'speak_honestly_about_your_work',t:'Speak honestly about your work.',fam:'speak_honestly_about_your_work',r:"Mrs. Ashford's lip curls. Vivienne, very slightly, smiles."}]},
   {learn:["piano","Plays piano when ordered to. Wants the truth about her playing, not praise."],txt:"At her mother's command, Vivienne plays the piano. Mid-phrase, she stops and turns. “Well? The truth.”",opts:[
     {line:'beautiful_perfect',t:'“Beautiful. Perfect.”',r:"“That's what they all say.”"},
     {line:'the_left_hand_rushes_in',t:'“The left hand rushes in the middle. The rest was lovely.”',r:"A silence. Then, quietly: “Thank you. No one ever tells me.”"},
     {line:'name_the_piece_and_talk',t:'Name the piece and talk about it properly.',chk:['acu',12],r:"She forgets her mother is in the room."},
     {line:'i_dont_know_much_about',t:'“I don’t know much about music.”',r:"“Honest. Rare.”"}]},
   giftStage('vivienne'),partStage('vivienne')];
  const first={learn:["dawn","At dawn, alone by the lake, she becomes someone else: laughing, gloves off, hair coming loose."],about:['own'],txt:"The lakefront at dawn, empty. Vivienne has taken off her gloves. Her hair is coming loose and she hasn't fixed it.",opts:[
     {line:'say_nothing_just_walk_with',t:'Say nothing. Just walk with her.',r:"After a long while she takes your hand. Neither of you mentions it."},
     {line:'i_hardly_recognize_you',t:'“I hardly recognize you.”',r:"“Good. Don't tell anyone.”"},
     {line:'skip_a_stone_across_the',t:'Skip a stone across the water.',chk:['mig',10],r:"Seven skips. She laughs, really laughs, and tries it herself."},
     {line:'talk_about_her_familys_money',t:'Talk about her family’s money.',r:"The old mask slides back into place."}]};
  return [
   ...outingTalk('vivienne','dawn',first,{between:()=>hasNote(w,'failing')&&!S.flags.vivTold?{about:['house'],txt:"She stops walking. “It's our railroad stock. It's failing, and everyone will know soon. Mother wants me married to money before they do.”",opts:[
     {line:'im_not_here_for_money',t:'“I’m not here for money. I never was.”',chk:['cha',12],tags:['lasting'],fx:()=>{S.flags.vivTold=1},r:"She searches your face for the lie. She doesn't find one."},
     {line:'then_let_me_help',t:'“Then let me help.”',tags:['lasting'],fx:()=>{S.flags.vivTold=1},r:"“How?” says Vivienne. But she takes your hand."},
     {line:'that_changes_things',t:'“That changes things.”',tags:['lasting'],fx:()=>{S.flags.vivTold=1},r:"“Yes,” she says. “I thought it might.”"}]}:null}),
   giftStage('vivienne'),heartStage('vivienne'),partStage('vivienne')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.vivienne={
 looking:{learn:['lookingfor',"Wants to be known, not collected. Someone who’d want her with nothing."],txt:[{no:[],txt:"“Do you know what they ask about me?” Vivienne says. “They ask my mother what I come with.” She's looking at the water, or the wall, or wherever it is she goes. “I've wondered who'd come if the answer were ‘nothing.’ I've never got as far as a face.”"}],opts:[
  {line:'look_i_would',t:"“I would.”",r:[{no:[],txt:"She turns and looks at you for what must be a full minute. She's looking for it. The catch. “You're either honest or extremely good,” she says at last."}]},
  {line:'look_what_would_you_want_him',t:"“What would you want him to come with?”",r:[{no:[],txt:"“Time,” she says at once. It surprises her. “I'd want him to have time.”"}]},
  {line:'look_you_could_never_have_nothing',t:"“You could never have nothing. You’d still be you.”",r:[{no:[],txt:"“That's a pretty thing to say,” says Vivienne. You've lost her a little."}]}]},
 h:{note:"Finds me good to look at, and distrusts it.",txt:[{no:[],txt:"“I look at beautiful things all day,” Vivienne says. “It's what the house is for. I don't generally want to go on looking.” She does, for a moment. “It's inconvenient.”"}]},
 c:{note:"Likes that I tell her the truth.",txt:[{no:[],txt:"“I've begun saving things up,” Vivienne says. “During the week. I think, I'll ask what he makes of that. I don't believe I ever thought anyone's opinion was worth waiting for.”"}]},
 f:{note:"Likes that I can make her laugh when she’s being a statue.",txt:[{no:[],txt:"“I laughed at breakfast,” Vivienne says. “Aloud. I'd thought of something you said. Father put down his newspaper. I told him I had choked.”"}]},
 answers:{more:[{no:[],txt:"“No,” says Vivienne. “I've been quite reckless enough.”"}],back:[{no:['seated','dance'],txt:"You don't say one word about her face. She notices somewhere around the third thing. After that she stops walking altogether."},
   {no:[],txt:"You don't say one word about her face. She notices somewhere around the third thing. After that she keeps perfectly still."}],head:[{no:[],txt:"“I live with several impossible people,” says Vivienne. “You'd hardly be noticed.”"}],shrug:[{no:[],txt:"“Thank you,” she says, for not making more of it."}]}
};
/* How she gets from one subject to the next. music: the piano, and the opera. house: her home. company: callers and dinners. own: what she
   keeps to herself. you: you. */
FLOW.vivienne={
 links:{
  music:[{no:['watching'],txt:"She hums a few notes, and stops."},{no:[],txt:"Her fingers move on her glove, as if there were keys under it."}],
  house:[{no:[],txt:"She's still thinking about home."},{no:[],txt:"She glances over her shoulder, the way she does when her mother comes up."}],
  company:[{no:[],txt:"Her back goes a little straighter."},{no:['alone'],txt:"She nods to somebody she plainly doesn't know."}],
  own:[{no:[],txt:"She looks about, to see that nobody's near."},{no:[],txt:"She lowers her voice."}],
  you:[{no:[],txt:"She looks at you sideways."},{no:[],txt:"She looks at you for a moment, and away."}]},
 pauses:[
  {no:['away'],txt:"She looks down at the stage for a while."},
  {no:['away'],txt:"She turns over a page of her program."},
  {no:['here'],txt:"Neither of you says anything for a while. She seems to like it."},
  {no:['here'],txt:"She smooths the back of her glove."}],
 points:{
  books:{no:[],about:['own'],txt:"“One isn't supposed to have read anything,” says Vivienne. “It alarms people.” You get to talking about books."},
  clothes:{no:[],about:['company'],txt:"“I'm changed five times a day,” says Vivienne. “I've never been told why.” You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['own','house'],txt:"“I've begun to notice what I eat,” says Vivienne. You get to talking about food."},
  home:{no:[],about:['you','house'],txt:"“There are rooms at home that I've only been shown,” says Vivienne. You get to talking about home."},
  evenings:{no:[],about:['company'],txt:"“I'm asked everywhere,” says Vivienne. “Nobody ever asks if I enjoyed it.” You get to talking about evenings out."},
  parks:{no:[],about:['own'],txt:"“I like to be out early, before anybody's about,” says Vivienne. You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.vivienne={
 dawn:[
  {about:['own'],txt:"Vivienne has sat down on the stones in a four-hundred-dollar coat. She's taking her boots off. She stops at the second one. “Is this done?” she says.",opts:[
    {line:'bootsoff_do',t:'Take yours off, too.',r:"The water's so cold that it hurts. She makes a noise you've never heard from her. She walks straight in up to the ankle and makes it again."},
    {line:'bootsoff_no',t:'“No.”',chk:['hum',11],r:"“Good,” says Vivienne. She pulls the second one off and throws it over her shoulder."},
    {line:'bootsoff_coat',tags:['asks'],note:['barefoot','Takes her boots off by the lake when nobody can see.'],t:'“What’ll they say about the coat?”',r:"“That it was the dog,” she says. “We haven't a dog. I've been thinking about getting one, for the coats.”"}]},
  {about:['company'],txt:"“Nobody's going to announce it,” says Vivienne. She's looking at the line where the light is. “I keep waiting for somebody to come in and tell me that it's ready.”",opts:[
    {line:'announce_do',t:'“The sun, madam.”',chk:['cha',11],r:"It comes up just as you say it. She laughs out loud. “You may show it in,” says Vivienne."},
    {line:'announce_wait',t:'Wait with her.',r:"It comes when it's ready. She doesn't say a single clever thing about it. You can hear her breathing."},
    {line:'announce_how_often',tags:['asks'],note:['slipsout','Slips out to the lake when she can’t be good any longer.'],t:'“How often do you come out here?”',r:"“When I've been good for as long as I can,” she says."}]},
  {late:1,about:['company'],txt:"There are carriages, now, up on the drive. Vivienne has started to do up her hair. She does it by feel, with four pins, and you watch the other one coming back.",opts:[
    {line:'fourpins_keep',t:'Hold out your hand for the last pin.',chk:['ner',11],r:"She puts it in your palm and shuts your fingers over it. “Then it'll never be quite right,” she says. “All day. I'll know why.”"},
    {line:'fourpins_help',t:'Stand between her and the road.',r:"She takes her time over it, after that. She even drops one and looks for it."},
    {line:'fourpins_both',tags:['asks'],note:['twoviviennes','Thinks of herself as two people. One of them gets her home.'],t:'“Do you have to?”',r:"“She's very useful,” says Vivienne, putting in the third. “She gets me home.”"}]}],
 park:[
  {about:['company'],txt:"Somebody has bowed again. Vivienne gives back the smile. “That's nine,” she says, through it. “I'd like you to know that I don't know who a single one of them is.”",opts:[
    {line:'nine_names',t:'“That was Lord Umbrella.”',chk:['hum',11],r:"“And the lady?” she says, not moving her face. “His wife. She was a Parasol.” You get four more, and she never once lets it slip."},
    {line:'nine_path',t:'Take the small path, behind the pond.',r:"It's muddy, and nobody bows. After a hundred yards you notice that the smile's gone. What's under it is a good deal nicer."},
    {line:'nine_ache',tags:['asks'],note:['smile','Has a smile for bowing to people. It makes her jaw ache.'],t:'“Does it hurt, doing that?”',r:"“Here,” says Vivienne. She touches the corner of her jaw. “By Easter it aches.”"}]},
  {about:['house'],txt:"A little girl in a clean white dress is being told not to run. She's standing quite still, with her fists shut. Vivienne has stopped. She and the child are looking at each other.",opts:[
    {line:'fists_ball',t:'Roll your hat along the path in front of her.',r:"It goes for miles. The child's off after it with a shriek. “Oh, dear,” says Vivienne, to the nursemaid. “The wind.” There isn't any wind."},
    {line:'fists_move',t:'“We’d better go on.”',r:"“Yes,” she says. She looks back twice."},
    {line:'fists_you',tags:['asks'],note:['whitedress','Was never allowed to run, when she was small.'],t:'“Was that you?”',r:"“That dress,” says Vivienne. “That exact dress. I think they must keep them somewhere.”"}]},
  {late:1,about:['own'],txt:"“I should like to sit on the grass,” says Vivienne. “I've been working up to it since the gate.”",opts:[
    {line:'grass_sit',t:'Sit down on it.',r:"She comes down beside you. She puts her palms flat on the ground. “It's damp,” she says, with great satisfaction."},
    {line:'grass_coat',t:'Spread your coat for her.',r:"“That's very good of you,” says Vivienne. She sits down next to it."},
    {line:'grass_first',tags:['asks'],note:['grass','Had never sat on the grass before.'],t:'“Never done it?”',r:"“There's a photograph of me near some,” she says."}]}],
 ice:[
  {about:['company'],txt:"“There's a method, I suppose,” says Vivienne, regarding the spoon. “One must open one's mouth. In front of all these people. I don't see how anybody does it twice.”",opts:[
    {line:'method_first',t:'Take a very large bite of yours.',r:"It gets on your nose. She looks round the room, at everybody looking at you now, and not at her. She picks up her spoon."},
    {line:'method_turn',t:'Change places, so her back’s to the room.',r:"It's so simple. She's finished it in four minutes. She looks at yours. You push it across."},
    {line:'method_silly',tags:['asks'],note:['eats','Can’t eat when people are watching her.'],t:'“You’re making it very hard.”',r:"“Yes,” she says. “It's what I'm trained for.” She puts down the spoon."}]},
  {about:['own'],txt:"The girl who brings the ices has a hole in her sleeve, and she keeps her arm turned so it won't show. Vivienne turns her own arm over, and moves her glass on top of something.",opts:[
    {line:'sleeve_see',t:'Say nothing, but look.',r:"It's a darn. It's on a sleeve that cost more than your suit, and it's been done very badly, by somebody who's just learned how. She sees you see it. She doesn't cover it again."},
    {line:'sleeve_tip',t:'Leave the girl a very large tip.',r:"Vivienne adds to it, from the glove where she keeps her change. She counts it out in front of you. She's got quite good at it."},
    {line:'sleeve_what',tags:['asks'],note:['darning','Is teaching herself to mend things.'],t:'“What have you got there?”',r:"“My own work,” says Vivienne. “Don't tell anyone. They'd want me to do another.”"}]},
  {late:1,about:['company'],txt:"Vivienne has scraped the glass. She actually scraped it: you heard it. She puts the spoon down, exactly straight. “I'm told one leaves half,” she says.",opts:[
    {line:'scraped_more',t:'“They bring another, if you ask.”',r:"“Do they?” says Vivienne. She thinks about that. She lifts one finger, and a waiter very nearly falls over a chair."},
    {line:'scraped_good',t:'“Good.”',r:"“It was,” she says. She says it as though you'd asked about something much larger."},
    {line:'scraped_half',tags:['asks'],note:['governess','Had a governess who ate her leftovers in the passage.'],t:'“Who told you that?”',r:"“A governess,” says Vivienne. “She used to eat the other half in the passage. I heard her.”"}]}],
 lecture:[
  {on:'electricity',about:['own'],txt:"The hall's gone black, so that everyone can see the spark. In the dark Vivienne says, very near to you: “I've got my elbows on my knees. I'm slumping.”",opts:[
    {line:'slump_too',t:'“I’ve got my mouth open.”',r:"There's a small sound beside you, quickly swallowed. “So have I,” whispers Vivienne. When the lamps come up you're both sitting like statues."},
    {line:'slump_hand',t:'Find her hand.',chk:['ner',12],r:"She lets it be found. The spark goes off, blue-white, and for half a second you see her face. She wasn't looking at the spark."},
    {line:'slump_how',tags:['asks'],note:['slump','Likes the dark, because she can sit how she wants.'],t:'“How is it?”',r:"“It's heaven,” she says. “I can feel my back. I'd forgotten that I had one.”"}]},
  {on:'electricity',txt:"The lecturer asks if there are any questions from the gentlemen. Vivienne's hand has come up off her lap by about an inch. It goes down again.",opts:[
    {line:'inch_say',t:'Stand up. “The lady has a question.”',chk:['ner',11],r:"There's a rustle. She gets to her feet. It's a very good question. He has to go and look something up."},
    {line:'inch_for',t:'“Shall I ask it for you?”',r:"“No,” says Vivienne. Then she says: “It's about what it does when nobody's using it.” You ask it for her. She listens to the answer with her whole face."},
    {line:'inch_what',tags:['asks'],note:['question','Has questions, and doesn’t ask them.'],t:'“What was it?”',r:"“Where it goes, when it isn't being looked at,” she says. “It doesn't matter. I know the feeling.”"}]},
  {on:'electricity',late:1,about:['own'],txt:"“I understood it,” says Vivienne on the steps. She has stopped there, with people going round her. “I understood all of it. I didn't know that I could do that.”",opts:[
    {line:'understood_course',t:'“Explain it to me.”',r:"She does it with a glove for the wire and an earring for the lamp. She gets it perfectly right. She gets it right twice, because she wants to."},
    {line:'understood_knew',t:'“I’m not surprised.”',r:"“I am,” she says. She doesn't seem to be able to stop smiling. It isn't the one for bowing with."},
    {line:'understood_never',tags:['asks'],note:['understood','Was only taught French and how to get out of a carriage.'],t:'“Did you never learn any of it?”',r:"“I learned French, and how to get out of a carriage,” says Vivienne."}]},
  {on:'fossils',txt:"There's a fern on the screen. It's turned to stone, with every vein still in it. “It fell in some mud,” says Vivienne quietly. “It was only a leaf. Nobody was keeping it for anything.”",opts:[
    {line:'onlyaleaf_kings',t:'“It’s lasted better than the kings.”',r:"“Yes,” she says. “And nobody's dusted it.”"},
    {line:'onlyaleaf_bones',t:'“Do you like it better than the big bones?”',r:"“Everybody looks at the big bones,” says Vivienne. She goes on looking at the leaf until he changes the slide."},
    {line:'onlyaleaf_you',tags:['asks'],note:['glovehole','If they ever dig up anything of hers, she’d like it to be a glove with a hole in it.'],t:'“What should they find of yours?”',r:"She considers it. “Not the portrait,” says Vivienne. “A glove, perhaps. With a hole in it.”"}]},
  {on:'fossils',late:1,about:['own'],txt:"Afterwards people may go up and look. There's a row of ladies, with their hands behind their backs. Vivienne glances left. She glances right. She takes off one glove and puts her whole palm on the bone.",opts:[
    {line:'palmon_stand',t:'Stand where you’ll hide her.',r:"She has a good minute and a half. When she's put the glove back on she does up the button rather slowly. “Thank you,” she says."},
    {line:'palmon_same',t:'Put yours next to it.',r:"“It's cold,” you say. “It isn't as cold as I thought,” says Vivienne. Your hands are about an inch apart. Neither of you mentions it."},
    {line:'palmon_like',tags:['asks'],note:['crackbone','Found the place where the old bone had been broken, and had mended.'],t:'“What’s it like?”',r:"“Rough,” she says. “There's a crack, here. It was broken, and it got better.” She keeps her thumb on the place. “He never mentioned that.”"}]},
  {on:'astronomy',about:['company'],txt:"“That one may not be there any more,” Vivienne says in the dark. “He's just said so. It could have gone out a thousand years ago, and we're all still admiring it.” There's a silence. “I know several families like that.”",opts:[
    {line:'goneout_good',t:'“It must have been a good star.”',r:"“It was,” she says. After a moment she says it again, more quietly. “It was.”"},
    {line:'goneout_tell',t:'“Somebody ought to tell them.”',r:"“Oh, one never does,” says Vivienne. You can hear that she's smiling."},
    {line:'goneout_know',tags:['asks'],note:['tobetold','Would always rather be told the truth.'],t:'“Would you want to be told?”',r:"“Yes,” she says at once. “I should want to be told, and then I should want everybody to stop looking.”"}]},
  {on:'astronomy',about:['company'],txt:"He needs somebody to hold a lamp and be the sun. He looks along the front row, and he stops at Vivienne. “If you'd be so good, madam,” he says.",opts:[
    {line:'besun_go',t:'“Go on. I’ll hold your bag.”',r:"She goes. She holds the lamp up very high, and a boy with an orange walks round and round her. He trips. She doesn't laugh. You can see what it costs her."},
    {line:'besun_moon',t:'“Do you need a moon?”',chk:['ner',11],r:"He does. He gives you a lemon. You go round the boy, who goes round Vivienne. She's pressed her lips together. Her shoulders are shaking."},
    {line:'besun_want',tags:['asks'],note:['comet','Would rather be the comet than the sun.'],t:'“Would you rather not?”',r:"“I'm always the one in the middle, holding still,” she says. She gets up. You hear her ask him something. “I'm afraid we haven't got a comet, madam,” says the professor."}]},
  {on:'telephone',txt:"He asked for a lady's voice. Vivienne has been sent into the next room, with a card to read. “‘Mary had a little lamb,’” says the box on the stage, beautifully. Then it says, much lower: “Is anyone there? I can't see a soul.”",opts:[
    {line:'cantsee_here',t:'Go up to the box. “I’m here.”',chk:['ner',10],r:"“Oh, good,” says the box. “I've taken my shoes off.” The hall roars. There's a pause. “Could they HEAR that?” says Vivienne."},
    {line:'cantsee_quiet',t:'Say nothing, and see what she does.',r:"“I rather like it,” says the box, to nobody. It starts to hum. The whole hall's leaning forward."},
    {line:'cantsee_read',tags:['asks'],note:['byheart','Knows poems by heart, and will say them if nobody can see her.'],t:'“Read us something you like better.”',r:"There's nothing but the hiss of the wire. Then she says it without the card: eight lines, about a bird. Nobody in the hall moves."}]},
  {on:'telephone',late:1,about:['house'],txt:"“Mother won't touch ours,” says Vivienne on the steps. “The butler has to say into it that Mrs. Ashford's not at home. She stands beside him and tells him what to say.”",opts:[
    {line:'nothome_hear',t:'“Can’t they hear her?”',r:"“They all can,” she says. “Nobody's ever told her.” She isn't quite laughing."},
    {line:'nothome_ring',t:'“Could I ring you?”',chk:['cha',11],r:"She looks at you. “You'd get the butler,” says Vivienne. “He has his supper at six.” She walks on a little. “Until a quarter past.”"},
    {line:'nothome_used',tags:['asks'],note:['numberplease','Rang the exchange one night, and talked to the girl for an hour.'],t:'“Have you ever used it?”',r:"“Once,” she says. “At night. I picked it up, and a girl said, ‘Number, please,’ and I said that I hadn't got one. She was very nice about it. We talked for an hour.”"}]},
  {on:'arctic',about:['company'],txt:"It's a picture of a ship, shut in the ice. There's nothing else in any direction. “How quiet it must have been,” says Vivienne. She doesn't take her eyes off it.",opts:[
    {line:'shutin_callers',t:'“For two years.”',r:"“Two years,” she says. “And no callers.”"},
    {line:'shutin_out',t:'“They couldn’t get out, though.”',r:"“No,” says Vivienne. After a while she says: “But they all knew it. They could say so to one another.”"},
    {line:'shutin_take',tags:['asks'],note:['burnpiano','Would take the piano to the Arctic, and let them burn it.'],t:'“What would you have taken?”',r:"“The piano,” she says. “They'd have wanted it for firewood by March. I'd have let them.”"}]},
  {on:'arctic',late:1,txt:"“His wife sent four ships to look for him,” says Vivienne. You're out on the pavement. “After everybody had told her to stop. She spent every penny that she had. People thought it wasn't good manners.”",opts:[
    {line:'fourships_right',t:'“She was right.”',r:"“She was too late,” she says. “But yes. She was right.” She takes your arm. She doesn't do that in the street."},
    {line:'fourships_never',t:'“She never got him back.”',r:"“No,” says Vivienne. “She got to know, though. It isn't the same as nothing.”"},
    {line:'fourships_spoons',tags:['asks'],note:['thespoons','If she had to sell everything, she’d start with the family spoons.'],t:'“Would you have sold everything?”',r:"“I'd have started with the spoons,” says Vivienne."}]}],
 dance:[
  {about:['company'],txt:"“They're all touching,” says Vivienne. She isn't shocked. She's trying to follow it. “They don't know one another, and they've all got hold of somebody.”",opts:[
    {line:'touching_hand',t:'Hold out your hand, and leave it there.',r:"She looks at it for eight bars or so. Then she takes off her glove, and gives you hers. She doesn't dance. She just holds on."},
    {line:'touching_home',t:'“We can go.”',r:"“In a moment,” she says. It's six dances before she says it again."},
    {line:'touching_never',tags:['asks'],note:['gloves2','Has never danced with anyone without gloves on.'],t:'“Don’t they at your dances?”',r:"“With two pairs of gloves in between,” says Vivienne. “And one hears one's mother counting.”"}]},
  {txt:"An old man in braces brings her a beer. He's wiped the glass with his own handkerchief. Vivienne stands there holding it in both hands. “What do I do with it?” she says, not moving her lips.",opts:[
    {line:'beer_drink',t:'“Drink it. He’s watching.”',r:"She takes a proper swallow. She thinks about it. “It tastes like a coat,” says Vivienne. She has some more. The old man's face is a picture."},
    {line:'beer_swap',t:'Drink it down for her while he looks away.',r:"He looks back at the empty glass, and roars, and brings her another. She's got a reputation now."},
    {line:'beer_kind',tags:['asks'],note:['beer','Drank a beer at Turner Hall because an old man had wiped the glass for her.'],t:'“It’s a present.”',r:"“Yes,” she says. “I did see the handkerchief.” She drinks to him, over the noise, as if he were an ambassador."}]},
  {late:1,about:['music'],txt:"On the steps, it's quiet. Vivienne's ears are ringing: she tells you so. “I didn't like it,” she says. “I want to be quite clear. I'm only sorry that it's over.”",opts:[
    {line:'notlike_both',t:'“That happens.”',r:"“Does it?” she says. “I thought that one had to pick.”"},
    {line:'notlike_air',t:'Walk her the long way, where it’s dark and nobody’s about.',r:"She doesn't talk for ten minutes. Then you hear it. She's humming the polka. She's put a wrong note in it."},
    {line:'notlike_worst',tags:['asks'],note:['tuba','Doesn’t care for crowds. She minds the noise more than the people.'],t:'“What was the worst part?”',r:"“The tuba,” says Vivienne. “It kept looking at me.”"}]}],
 dig:[
  {txt:"Vivienne's holding something in her palm, and she hasn't said anything for some time. “It's perfect,” she says. “And it was in the dark. Nobody was ever going to see it.”",opts:[
    {line:'perfect_did',t:'“You did.”',r:"“Yes,” says Vivienne. She closes her hand on it. She doesn't show it to anybody else all day, though people ask."},
    {line:'perfect_back',t:'“Put it back, if you like.”',chk:['cha',12],r:"She turns round and looks at you as though you'd spoken in her own language. She scoops out a little place and puts it in, and covers it up."},
    {line:'perfect_worth',tags:['asks'],note:['shell','Likes things better if nobody’s ever admired them.'],t:'“You could have it set as a brooch.”',r:"“No,” she says, rather quickly. “No. Let's not do that to it.”"}]},
  {about:['company'],txt:"There's mud on her cheek, and both of her cuffs are done for. A man goes past with a dog and says, “Mornin', girlie.” Vivienne watches him go, thunderstruck.",opts:[
    {line:'girlie_bow',t:'“Morning, girlie.”',chk:['hum',11],r:"She throws mud at you. She actually throws it, overarm. She's every bit as surprised about it as you are."},
    {line:'girlie_mind',t:'“Shall I have a word with him?”',r:"“Don't you dare,” says Vivienne. “It's the nicest thing that's happened to me all year.”"},
    {line:'girlie_know',tags:['asks'],note:['girlie','Was called ‘girlie’ by a man with a dog, and loved it.'],t:'“He didn’t know who you were.”',r:"“No,” she says. She touches the mud on her face. “He didn't, did he? He just thought it was morning.”"}]},
  {late:1,about:['own'],txt:"“Look,” says Vivienne. She holds her hands out in front of her. They're scratched, and blue, and black round the nails. She turns them over. “They look as if they belonged to somebody.”",opts:[
    {line:'belonged_warm',t:'Take them in yours till they’re warm.',r:"It takes a good while. They were warm some time ago. Neither of you brings it up."},
    {line:'belonged_you',t:'“They do.”',r:"She looks at them a bit longer. “How do you do?” she says to them."},
    {line:'belonged_wash',tags:['asks'],note:['hands','Likes her hands best when they’re dirty.'],t:'“There’s a pump by the road.”',r:"“Not yet,” says Vivienne. She puts them in her pockets, just as they are, to take home."}]}],
 races:[
  {about:['company'],txt:"Vivienne has her glasses up, and she's not looking at the horses. “There are five men here who've offered for me,” she says. “I'm looking to see how they take it when they lose.”",opts:[
    {line:'fivemen_how',tags:['asks'],note:['losers','Judges a man by what he does when he loses.'],t:'“How do they?”',r:"“That one's kicked his groom,” she says. “That one's laughing. I've been unjust to that one.” She lowers the glasses. “How do you?”"},
    {line:'fivemen_bet',t:'“I’ll bet on the one with the hat.”',r:"“To lose his temper?” says Vivienne. “Two dollars.” It takes him about a minute. She pays up on the spot, out of her glove."},
    {line:'fivemen_go',t:'“We could sit on the other side.”',r:"“No,” she says. “I've sat on that side. This is much better.” She takes your arm where all five of them can see."}]},
  {about:['you'],txt:"A man her mother knows comes over. He talks to Vivienne for five minutes about her health. He hasn't looked at you. She hasn't let go of your arm.",opts:[
    {line:'health_stay',t:'Stand there, and be perfectly pleasant.',r:"“You haven't met,” she says at last, and she introduces him to you. She does it that way round. He goes red to the ears."},
    {line:'health_cough',t:'“She’s had a very bad cough. All winter. We’ve hardly slept.”',chk:['hum',12],r:"It takes him a moment to work through that. Vivienne coughs. He remembers that he's wanted elsewhere."},
    {line:'health_go',tags:['asks'],note:['introduces','Introduces the great to the small, and not the other way about.'],t:'Leave them to talk.',r:"When you come back he's gone, and so has the color in her face. “I'd rather hoped that you'd stay,” says Vivienne."}]},
  {late:1,about:['own'],txt:"“That one didn't want to go in,” says Vivienne. She means a gray filly, who had to be led to the gate three times. “She's faster than any of them. She simply doesn't see why.”",opts:[
    {line:'filly_run',t:'“She’d run if they opened the other gate.”',r:"They're a long time getting her in. Vivienne is looking past her, at the other gate, and the road, and the trees. “Yes,” she says."},
    {line:'filly_back',t:'“Let’s back her, for having sense.”',r:"She comes in dead last, at a walk, looking about her. Vivienne gets to her feet to applaud. She does it with her gloves off, so that it can be heard."},
    {line:'filly_train',tags:['asks'],note:['filly','Took the side of a horse that didn’t want to race.'],t:'“She wants training.”',r:"“She's HAD training,” she says. “That's what is the matter with her.”"}]}],
 show:[
  {about:['company'],txt:"Two clowns are hitting each other with a ladder. Vivienne watches with her head a little on one side. “I think he's fond of him, really,” she says. “He always waits until he's looking.”",opts:[
    {line:'clowns_see',tags:['asks'],note:['careful','Notices who’s being careful of whom.'],t:'“I’d never have noticed that.”',r:"“One sits through a great many dinners,” she says. “You learn to watch for who's being careful of whom.”"},
    {line:'clowns_ladder',t:'“I’d like to see that at the opera.”',chk:['hum',11],r:"“With the ladder?” says Vivienne. You can see it getting hold of her. “In the third act. Oh, dear. She'd never see it coming.”"},
    {line:'clowns_daft',t:'“It’s only a bit of fun.”',r:"“Yes,” she says politely. “So I've gathered.”"}]},
  {txt:"The dog's sitting in the alley by the stage door. They've left the dress on him. Vivienne has gone down on one knee on the wet stones before you can say anything.",opts:[
    {line:'dogdress_help',t:'Hold him, while she does the buttons.',r:"There are eleven. She gets them all. The dog shakes himself from one end to the other, and he puts his paw on her sleeve. She stays there for some time."},
    {line:'dogdress_ask',t:'“Find out who he belongs to.”',r:"It's the juggler. He says the dog likes it. Vivienne says that she's sure he's been told so. She says it so nicely that he takes it off him himself."},
    {line:'dogdress_late',tags:['asks'],note:['dogdress','Can’t bear to see an animal dressed up.'],t:'“We’ll lose the cab.”',r:"“Then we'll lose it,” she says, not looking up."}]},
  {late:1,txt:"The girl on the trapeze lets go, and there's nothing under her at all. The whole house screams. Vivienne doesn't. She's leaning forward with her lips apart.",opts:[
    {line:'letgo_what',t:'“What are you thinking?”',r:"“That she's the only person here who isn't holding on to something,” says Vivienne. She looks down. She's holding on to you."},
    {line:'letgo_look',t:'“I can’t look.”',r:"“You must,” she says. “I'll tell you when.” She does. She tells you everything, very low, right up until the girl's hands meet the bar."},
    {line:'letgo_net',tags:['asks'],note:['trapeze','Couldn’t look away from the girl on the trapeze.'],t:'“They ought to have a net.”',r:"“She'd still have let go,” says Vivienne."}]}],
 opera:[
  {txt:"“There's somebody in our box,” says Vivienne. A maid has come in with a wrap, and stopped. She has the whole empty box to herself, and she's looking down at the stage with her hands clasped. “Don't point.”",opts:[
    {line:'maidbox_sit',t:'“I hope she sits down.”',r:"The maid looks behind her. She sits, on the very edge of Vivienne's own chair. Neither of you watches anything else for the rest of the act."},
    {line:'maidbox_annie',tags:['asks'],note:['annie','Leaves her wrap at the opera on purpose, so that her maid can see the stage.'],t:'“Do you know her?”',r:"“That's Annie,” says Vivienne. “I left the wrap on purpose. I told her there was no hurry.”"},
    {line:'maidbox_trouble',t:'“Won’t she get into trouble?”',r:"“She'll have had the aria,” she says. “They can't take that off her wages.”"}]},
  {about:['music'],txt:"Up here it's hot, and somebody's eating an onion. People lean right over the rail and sing along. “They KNOW it,” says Vivienne. “They know all the words. Nobody down there knows the words.”",opts:[
    {line:'knowwords_sing',t:'Sing along.',r:"You don't know the words either. The man with the onion puts you right. By the finale Vivienne's joined in, a third below, not quite moving her mouth."},
    {line:'knowwords_onion',t:'“Would you like some onion?”',r:"He's delighted to share it. “I've been sitting in the wrong seats,” she says, with her eyes streaming."},
    {line:'knowwords_down',tags:['asks'],note:['gallery','Likes the cheap seats better than her family’s box.'],t:'“What do they do, down there?”',r:"“They look to see who's come,” says Vivienne. “I'm sorry to say that it's generally me.”"}]},
  {late:1,txt:"It's over, and they're putting out the lamps one by one. Vivienne hasn't got up. “I've always had to leave before the end,” she says. “To beat the carriages. I never knew that he forgave her.”",opts:[
    {line:'forgave_stay',t:'Stay until the last lamp.',r:"A man with a pole comes round for it. He looks at the two of you, and he goes and does the other side first."},
    {line:'forgave_other',tags:['asks'],note:['theend','Had never seen the end of an opera. Her family leaves early to beat the carriages.'],t:'“What did you think happened?”',r:"“I thought that she simply stood there,” she says. “I've been so sorry for her. Since I was nine.”"},
    {line:'forgave_more',t:'“There are nine more you’ve never seen the end of.”',r:"“Ten,” says Vivienne. She gives you her arm. “We'd better make a start.”"}]}]
};
SENT_AWAY.vivienne={txt:"A maid leaves you on the step. It's Vivienne who comes, in evening gloves, and she looks at your collar, and then behind her at the lit hall. “They're all in there,” she says, very low. “They'd be so pleased, if you looked like this. They'd dine out on it for a month. I won't give it to them.”",
 sorry:"“I believe you,” she says. She touches your sleeve, just where it's worst, with one white finger. It leaves a mark on the glove. She doesn't rub it off.",work:"“Of course you did,” says Vivienne. “You're the only man I know who could have.” The door closes, all the same.",go:"When you look back, there's a curtain drawn aside on the second floor. It falls."};
VIEWS.vivienne={
 park:{about:['company'],txt:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Three people have bowed to Vivienne already. She's given each of them exactly the same smile.",opts:[
   {line:'at_park_that',t:'“Do I get that one?”',r:"“No,” says Vivienne. “You get whatever my face does.”"},
   {line:'at_park_who',t:'“Who are they?”',r:"“I've no idea,” she says. “I've been to dinner with all of them.”"},
   {line:'at_park_bow',t:'Bow to her as well.',r:"You get the smile. It's very good. There's nothing in it."}]},
 ice:{about:['company'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. Everyone is looking at Vivienne. Her ice has melted. She hasn't been able to find a way to eat it.",opts:[
   {line:'at_ice_chair',t:'Move your chair, so that nobody can see her.',r:"It's soup by now. She drinks it out of the dish."},
   {line:'at_ice_chin',t:'Eat yours very badly.',chk:['hum',11],r:"You get it on your chin. Every eye in the room moves to you. “Thank you,” says Vivienne, and picks up her spoon."},
   {line:'at_ice_melted',t:'“It’s melted.”',r:"“I know,” she says."}]},
 lecture:{
  electricity:{about:['own'],txt:"A packed public lecture on electricity, gaslight hissing overhead. In the dark, with no one looking, Vivienne leans forward. When the lamps come up she's sitting perfectly straight again.",opts:[
    {line:'at_elec_saw',t:'“I saw that.”',r:"“You saw nothing,” says Vivienne. Her eyes are very bright."},
    {line:'at_elec_nothing',t:'Don’t mention it.',r:"When the lamps go down again she looks at you first. Then she leans forward."},
    {line:'at_elec_understand',t:'“Did you understand it?”',r:"“A lady isn't asked,” she says. “I did, as it happens.”"}]},
  fossils:{about:['own'],txt:"A packed public lecture on fossils, gaslight hissing overhead. Vivienne has a very good seat, and she's sitting very well in it. Her program's in her lap. She's writing down the names of the bones.",opts:[
    {line:'at_foss_spell',t:'Spell one for her.',chk:['acu',11],r:"“Two R's,” says Vivienne. She puts in the other one. “Thank you.”"},
    {line:'at_foss_best',t:'“Which is the best one?”',r:"“‘Scapula,’” she says. “It's only a shoulder. I'd no idea that I had two.”"},
    {line:'at_foss_notes',t:'“Are you taking notes?”',r:"The pencil goes into her glove. “No,” says Vivienne."}]},
  astronomy:{about:['own'],txt:"A packed public lecture on the stars. They've put the lamps out for the slides. When you look round Vivienne has taken off her hat, and she's got her head right back.",opts:[
    {line:'at_stars_back',t:'Put your head back too.',r:"Neither of you can see the professor. It's much the best way to hear him."},
    {line:'at_stars_hat',t:'Hold the hat for her.',r:"She gives it to you without looking."},
    {line:'at_stars_people',t:'“People will see.”',r:"She puts the hat on again."}]},
  telephone:{about:['house'],txt:"A packed public lecture on the telephone, gaslight hissing overhead. “We have one at home,” Vivienne says, very low. “It's in the pantry. Mother's afraid of it.”",opts:[
    {line:'at_phone_rings',t:'“Who rings you up?”',r:"“No one,” says Vivienne. “It has rung once. It was a wrong number. I spoke to him for some time.”"},
    {line:'at_phone_afraid',t:'“What’s there to be afraid of?”',r:"“Someone might call,” she says, “without sending in a card.”"},
    {line:'at_phone_pantry',t:'“You must have a very big house.”',r:"“Yes,” says Vivienne. That's all you hear about the telephone."}]},
  arctic:{about:['company'],txt:"A packed public lecture on the Arctic, gaslight hissing overhead. He tells them how hungry they were. “I do hope that someone's giving him supper,” says Vivienne. At the interval she sends round to see.",opts:[
    {line:'at_arctic_are',t:'“And are they?”',r:"“He was having a sandwich,” says Vivienne. “After all that. I've had it seen to.”"},
    {line:'at_arctic_kind',t:'“That was kind.”',r:"“It was only a message,” she says. She isn't used to being caught at it."},
    {line:'at_arctic_himself',t:'“I’m sure he can look after himself.”',r:"“He ate his boots,” says Vivienne."}]}},
 dance:{about:['you'],txt:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. A brewer has asked Vivienne to dance. Then another. She's holding your arm as if the floor were tilting.",opts:[
   {line:'at_dance_mine',t:'“She’s dancing with me.”',chk:['cha',11],r:"“Yes,” says Vivienne to the brewer. “I am.” You both have to do it, after that."},
   {line:'at_dance_want',t:'“Do you want to?”',r:"“I don't know,” she says. “No one asks me that part.”"},
   {line:'at_dance_goon',t:'“Go on. He won’t bite.”',r:"She goes. She dances it perfectly. She doesn't look at you on the way round."}]},
 dig:{about:['own'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Vivienne turns over one stone with the toe of a very expensive boot. After a while she crouches, and uses her fingers.",opts:[
   {line:'at_dig_got',t:'“What have you got?”',r:"“Mud,” says Vivienne. She holds it out to show you. She's quite proud of it."},
   {line:'at_dig_crouch',t:'Crouch down next to her.',r:"You do it for half an hour. Nobody says anything, and nobody stands up straight."},
   {line:'at_dig_boots',t:'“You’ll ruin your boots.”',r:"“Yes,” she says. She doesn't get up."}]},
 races:{about:['company'],txt:"Washington Park on race day: silks, dust, ten thousand people shouting. Every man her mother knows is in the clubhouse, and every one of them has seen you.",opts:[
   {line:'at_races_arm',t:'“Shall I let go of your arm?”',r:"“Don't you dare,” says Vivienne. She doesn't move her lips."},
   {line:'at_races_hat',t:'Tip your hat to the lot of them.',chk:['ner',11],r:"A dozen hats come up, all together. They can't help it. Vivienne makes a very small noise."},
   {line:'at_races_coat',t:'“I ought to have worn a better coat.”',r:"“It wouldn't have helped,” she says, quite kindly."}]},
 show:{about:['company'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. The dog walks on its hind legs in a little dress, and everyone roars. Vivienne looks away. “They've put it in a dress,” she says.",opts:[
   {line:'at_show_sooner',t:'“He’d sooner be a dog.”',r:"“Yes,” says Vivienne. “And he's very good at it.”"},
   {line:'at_show_laughs',t:'“It’s only for a laugh.”',r:"“I know what it's for,” she says."},
   {line:'at_show_bit',t:'“He bit the tenor earlier.”',chk:['hum',11],r:"“Did he?” she says. She looks at the dog with real respect."}]},
 opera:{about:['own'],txt:"The opera house: two gallery seats, gilt and velvet far below you. Vivienne looks down at her family's box, and the empty chair in it. “So that's what I look like,” she says.",opts:[
   {line:'at_opera_better',t:'“I like you better up here.”',r:"“So do I,” she says. She takes off her gloves."},
   {line:'at_opera_see',t:'“Can they see us?”',r:"“They never look up,” says Vivienne."},
   {line:'at_opera_only',t:'“It’s only a chair.”',r:"“It has my cushion on it,” says Vivienne."}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.vivienne={
 h:[{no:[],txt:"“You are very decorative,” says Vivienne. “I'm surrounded by decorative things. I'm not certain what else you are.”"},{no:[],txt:"“I've no objection to your face,” she says. “It's that I can't tell what it wants.”"}],
 c:[{no:[],txt:"“You speak well,” says Vivienne. “Everyone who comes to our house speaks well. I listen for the place where it stops being true. I haven't found yours. I'm still listening.”"},{no:[],txt:"“I find I like what you say,” she says slowly. “I don't yet know why you say it to me.”"}],
 f:[{no:[],txt:"“You amuse me,” says Vivienne. From her that's a great deal. “I'd like to know if you can also be quiet.”"},{no:[],txt:"“I nearly laughed just then,” she says. “I don't know you well enough to do it in public.”"}],
 none:[{no:[],txt:"“I don't know you,” says Vivienne. It isn't unkind. It's only true."}]
};
