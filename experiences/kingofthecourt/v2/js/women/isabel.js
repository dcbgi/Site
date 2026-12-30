/* ---------- Isabel ---------- */
const I_TOPICS=[
 {no:[],about:['horses','you'],txt:"“How much do you weigh?” she asks, out of nowhere.",opts:[
   {line:'answer_honestly',to:'a',t:'Answer honestly.',r:"She nods, as if filing it away."},
   {line:'thats_a_rude_question',to:'b',t:'“That’s a rude question.”',r:"“Is it?” She genuinely wants to know."},
   {line:'less_than_ezekiel',to:'a',t:'“Less than Ezekiel.”',chk:['hum',11],r:"A smile. A real one. Rare as a comet."},
   {line:'ask_her_the_same',to:'b',tags:['asks'],note:['blunt','Asks startlingly blunt questions. Answers them just the same way.'],t:'Ask her the same.',r:"She tells you, exactly, without blinking."}],
  tree:{
   a:{txt:"“It's for the mare,” says Isabel. “I was thinking of putting you on the mare.” She leans back, and looks at you from the hat down. “You'd do,” she says.",opts:[
     {line:'forthemare_teeth',t:'“Would you like to see my teeth?”',chk:['hum',10],r:"“Yes,” says Isabel. She has a good look. “You're about six,” she says. She keeps her face straight for nearly a minute."},
     {line:'forthemare_her',t:'“What’s she like, the mare?”',r:"“She stops if you're frightened,” says Isabel. “She doesn't throw you. She just waits until you've finished.” She adds, “I learned it from her.”"},
     {line:'forthemare_do',t:'“You’ve been measuring me for a horse?”',r:"“For three weeks,” she says. “You've got a good seat. I didn't like to mention it.” Then she sees what she's mentioned."}]},
   b:{txt:"“People mind it,” says Isabel. She's working it out. “If it's a horse, they tell you. They tell you his mother's name. If it's a person you've got to guess. Then you guess, and they mind THAT.”",opts:[
     {line:'peoplemind_ask',t:'“You can ask me anything.”',r:"She takes you at your word. She thinks. “Are you warm enough?” she says. “You always say that you are.”"},
     {line:'peoplemind_tell',t:'“Ezekiel’s mother’s name, then.”',r:"“Jezebel,” says Isabel. “She bit a judge.”"},
     {line:'peoplemind_rules',t:'“There are rules about it.”',r:"“I know,” she says. “I've read them. They don't say WHY.”"}]}}},
 {no:['watching','dance'],about:['words'],txt:"She hands you a folded note and looks the other way. Inside are two pages, sharp and very funny, about everyone she saw at a ball last night.",opts:[
   {line:'write_back_matching_her_wit',to:'a',t:'Write back, matching her wit.',chk:['hum',12],r:"You scribble it in the margin. She reads it twice, and then she gives it back, for you to keep."},
   {line:'tell_her_how_much_you',to:'a',t:'Tell her how much you loved it.',r:"She goes faintly pink and studies her gloves."},
   {line:'hand_it_back_without_a',to:'b',t:'Hand it back without a word.',r:"“Oh,” she says. “I can't say these things. I can only write them.”"},
   {line:'why_not_just_say_it',to:'b',tags:['asks'],note:['letters','Says ten words in person, then writes long, funny letters.'],t:'“Why not just say it?”',r:"“Saying is hard. Writing is easy.”"}],
  tree:{
   a:{txt:"There's something on the back of the second page. She'd hoped you wouldn't turn it over. It's a list of everybody at the ball, and beside each there's a horse. The hostess is ‘a hackney, overfed.’ There's one line that's been crossed out so hard that it's gone through.",opts:[
     {line:'crossedout_who',t:'“Who’s this one?”',r:"“No one,” says Isabel. She holds out her hand for it. You can just make out a ‘y,’ an ‘o’ and a ‘u,’ and after that, ‘sound.’"},
     {line:'crossedout_me',t:'“What am I?”',r:"“I haven't finished,” she says. She's looking at your knees."},
     {line:'crossedout_host',t:'“An OVERFED hackney.”',r:"“She'd had two suppers,” says Isabel. “I saw her. She ate the second behind a fern.” She's sorry for her, really. She's crossed out ‘overfed,’ and put ‘hungry.’"}]},
   b:{txt:"“It goes away when I say it,” says Isabel. She's taken the note back, and she's holding it in both hands. “I had a joke at dinner. It was a good one. I could see it. I opened my mouth and everybody turned round. And I said, ‘Salt.’”",opts:[
     {line:'isaidsalt_now',t:'“What was the joke?”',r:"She tells you. It takes some time, and she does the end before the middle. It's very, very funny. It's twice as funny for that."},
     {line:'isaidsalt_give',t:'“May I have it back?”',r:"You read it again: slowly, this time, and all of it, and you laugh in the places. She's watching your eyes go down the page. She knows just where you are."},
     {line:'isaidsalt_loud',t:'“You just have to speak up.”',r:"“Yes,” says Isabel. She puts away the note."}]}}},
 {when:w=>likes(w,'level6'),no:[],about:['family','quiet'],txt:"“Three men have proposed,” she says. “I said no to all three. Father gives me one more season.”",opts:[
   {line:'why_no',to:'a',tags:['asks'],note:['three','Has refused three proposals. They talked too much. Her father has given her one more season.'],t:'“Why no?”',r:"“They talked too much.”"},
   {line:'im_sure_the_fourth_will',to:'b',t:'“I’m sure the fourth will be lucky.”',r:"“I'm not.”"},
   {line:'ill_try_not_to_talk',to:'a',t:'“I’ll try not to talk too much.”',chk:['cha',12],r:"She looks at you. “You're doing well so far.”"},
   {line:'say_nothing',to:'b',t:'Say nothing.',r:"She seems to find this the best answer."}],
  tree:{
   a:{txt:"“The first one told me about bonds,” says Isabel. “The second told me about himself. The third one told me what I was thinking.” She counts them off again, to be sure. “I liked the bonds.”",opts:[
     {line:'likedbonds_what',t:'“What were you thinking?”',r:"“That there was a hole in his sock,” she says."},
     {line:'likedbonds_ask',t:'“Did any of them ask you anything?”',chk:['acu',9],r:"“If I was warm enough,” says Isabel. “That was the footman.” She thinks it over. “I'd have considered the footman.”"},
     {line:'likedbonds_none',t:'Nod. Don’t tell her what you’re thinking, either.',r:"It lasts for quite a while. “That's better than bonds,” says Isabel."}]},
   b:{txt:"“I was sorry for them,” she says. “They'd dressed. One of them had practiced. I could hear him, in the hall. He was good, in the hall.” She looks at the end of her boot. “I don't know why they can't do it like that.”",opts:[
     {line:'inthehall_shut',t:'“It’s easier when the door’s shut.”',r:"“Yes,” says Isabel. She's looked up. “It is. Everyone's all right in the hall.” She's never thought that they might have it, too."},
     {line:'inthehall_what',t:'“What did he say, in the hall?”',r:"“‘Isabel,’” she says. She does it softly. “That was all. He'd got it just right. Then he came in and he called me ‘Miss Crane,’ for twenty minutes.”"},
     {line:'inthehall_lucky',t:'“They had their chance.”',r:"“It wasn't a RAFFLE,” she says."}]}}},
 {no:['watching','alone'],about:['quiet'],txt:"“There's a ball tomorrow,” she says, as if announcing a funeral. “I will hide in the stables.”",opts:[
   {line:'ill_bring_sandwiches',to:'a',t:'“I’ll bring sandwiches.”',r:"She actually laughs. It startles both of you."},
   {line:'balls_are_fun',to:'b',t:'“Balls are fun.”',r:"“For whom.”"},
   {line:'save_me_a_stall',to:'a',t:'“Save me a stall.”',chk:['hum',11],r:"“The one next to Ezekiel. He snores.”"},
   {line:'why_do_you_hate_them',to:'b',tags:['asks'],note:['stables','Hates ballrooms and crowds. Hides in the stables at her own parties.'],t:'“Why do you hate them?”',r:"“Everyone talks. No one says anything.”"}],
  tree:{
   a:{about:['horses'],txt:"“I've hidden there before,” says Isabel. “There were nine men looking for me with lamps. They looked in the stall. I'd put a blanket on. They said, ‘That's a poor sort of horse.’”",opts:[
     {line:'poorsort_neigh',t:'“Did you whinny?”',r:"She looks at you. She does it. It's perfect. People look round for the horse."},
     {line:'poorsort_wrong',t:'“They don’t know a good horse when they see one.”',chk:['cha',10],r:"She pretends to look for something on her sleeve. It takes her some time to find it. “No,” says Isabel. “They don't.”"},
     {line:'poorsort_cold',t:'“Were you cold?”',r:"“Ezekiel stood in front of me,” she says. “He did it on purpose. He was between me and the door.”"}]},
   b:{txt:"“It's the smiling, mostly,” says Isabel. “It hurts, here.” She's got a finger on each side of her jaw. “I practiced it in the glass. I asked Will, in the stable, what he thought. He said, ‘Has something bit you, miss?’”",opts:[
     {line:'somethingbit_show',t:'“Let me see it.”',r:"She does it. It's terrible. You try to say something, and you can't, and then she catches sight of your face. What she does next isn't practiced at all. “THAT one,” you say. “That?” says Isabel. “That one just comes.”"},
     {line:'somethingbit_dont',t:'“Then don’t.”',r:"“Not at ALL?” she says. She lets her face go. It's grave, and it's tired, and it's a very fine face. “Is it all right like this?” “It’s all right like that,” you say."},
     {line:'somethingbit_try',t:'“You’d get used to it.”',r:"“That's what they said about the stone in Ezekiel's shoe,” says Isabel. “He went lame.”"}]}}},
 {when:w=>likes(w,'level10')&&!hasNote(w,'kentucky'),no:['watching','dance'],about:['away'],txt:"“Grandmother left me money,” she says suddenly. “At twenty-five. If I'm unmarried. Then: Kentucky. Horses. No balls.” She looks at you. “Twenty-five is in eight months.”",opts:[
   {line:'then_wait',to:'a',t:'“Then wait.”',r:"Isabel looks at you as if you'd done something astonishing."},
   {line:'marry_me_and_you_wont',to:'b',t:'“Marry me and you won’t need it.”',r:"She looks away. It's a long time before she says another word."},
   {line:'take_me_to_kentucky',to:'a',t:'“Take me to Kentucky.”',chk:['ner',13],r:"A long silence. “Can you muck out a stall?”"},
   {line:'thats_a_long_time',to:'b',t:'“That’s a long time.”',r:"“It is.”"},
   {line:'why_kentucky',to:'a',tags:['asks'],note:['kentucky','Inherits her grandmother’s money at twenty-five, but only if she’s still unmarried. She wants a horse farm in Kentucky.'],t:'“Why Kentucky?”',r:"“Grass,” says Isabel. Then, after a while: “No neighbors.”"}],
  tree:{
   a:{txt:"“There's a barn,” says Isabel. “I've drawn it. It's got eleven stalls. There's a door at both ends, so there'd be air.” It's in her pocket. It's been folded and unfolded till it's nearly cloth. “I've never shown it to anyone. You can say if it's wrong.”",opts:[
     {line:'elevenstalls_stove',t:'“Where does the stove go?”',chk:['acu',9],r:"She hadn't got a stove. She looks at it for a long time. “You'd want one in the winter,” she says. “For the foals. You'd have somebody sitting up.” She draws it in. She draws a chair."},
     {line:'elevenstalls_like',t:'“It isn’t wrong.”',r:"“You haven't looked yet,” says Isabel. So you look. You look at all eleven stalls. “It isn’t wrong,” you say. She puts it away much more slowly than she'd got it out."},
     {line:'elevenstalls_who',t:'“Who’s in the big one?”',r:"“Ezekiel,” she says. “He gets the big one. He'd only stand in the door until I gave it to him.”"}]},
   b:{about:['away','family'],txt:"“I count it on the calendar,” says Isabel. “In pencil. Very small. Mother thinks it's dentists.” She doesn't look at you. “She was the only one who ever asked me what I wanted. Grandmother. I was nine. I said, ‘A door.’”",opts:[
     {line:'adoor_what',t:'“What sort of door?”',r:"“One that I could shut,” she says. “She laughed. Then she stopped, and she wrote something down.” She breathes in through her nose. “I think that this is the door.”"},
     {line:'adoor_her',t:'“I’d like to have met her.”',r:"“She'd have asked what you weigh,” says Isabel."},
     {line:'adoor_alone',t:'“Wouldn’t you be lonely?”',r:"“I'm lonely at the Palmers',” she says."}]}}},
 {no:[],about:['words'],txt:"“There's a boy in our stable,” says Isabel. “Will. He's nine. He can't read.” A pause. “He couldn't.”",opts:[
   {line:'stableboy_you',to:'b',t:'“You’re teaching him.”',r:"“Before six,” she says. “Nobody's up. We use the feed sacks.”"},
   {line:'stableboy_what',to:'a',t:'“What does he read?”',r:"“‘OATS,’” says Isabel. “He's very good at ‘OATS.’”"},
   {line:'stableboy_ask',to:'b',tags:['asks'],note:['feedsacks','Is teaching the stable boy to read, off the feed sacks, before anyone’s up.'],t:'“Did he ask you to?”',r:"“He was pretending to read the sack,” she says. “He had it upside down. I turned it over. We didn't discuss it.”"},
   {line:'stableboy_school',to:'a',t:'“Shouldn’t he be in school?”',r:"“Yes,” says Isabel."}],
  tree:{
   a:{txt:"“He wrote to me,” she says. She takes out a bit of sacking. It says, ‘DEER MIS. THE BAY HAS A COFF.’ She folds it up again very small. “I've had letters from a senator. I burned those.”",opts:[
     {line:'thebay_cough',to:'a2',t:'“How’s the bay?”',r:"“Better,” she says. You can tell that it was the right thing to ask."},
     {line:'thebay_deer',to:'a2',t:'“‘Deer Mis’ is better than ‘Dear Miss.’”',r:"“I didn't correct it,” says Isabel. “I like being a deer.”"},
     {line:'thebay_spell',to:'z',t:'“He’ll need to work on his spelling.”',r:"“The bay had a cough,” she says. “He got help. That's spelling.”"}]},
   b:{txt:"“He asked me why it matters,” she says. “Reading. I said I'd tell him tomorrow. I was up most of the night.”",opts:[
     {line:'whymatters_what',to:'b2',t:'“What did you say?”',r:"“That if it's written down, no one can interrupt you,” says Isabel."},
     {line:'whymatters_he',to:'b2',t:'“Did he wait up, too?”',r:"“He'd forgotten that he asked,” she says. The corner of her mouth goes. “He'd found a frog.”"},
     {line:'whymatters_easy',to:'z',t:'“So he can get a better job.”',r:"“Father said that,” says Isabel. She looks away."}]},
   a2:{txt:"“He doesn't talk to anyone else,” says Isabel. “They think that he's slow. They used to say it in front of him.” She pulls at a thread. “They used to say it in front of me.”",opts:[
     {line:'wasslow_never',to:'z',t:'“They were wrong twice.”',chk:['cha',10],r:"She doesn't answer. She looks at you for so long that you start to wonder. “Yes,” says Isabel. “Twice.”"},
     {line:'wasslow_now',to:'z',t:'“What do they say now?”',r:"“He read out the coachman's betting slip,” she says. “At breakfast. They're more careful.”"}]},
   b2:{txt:"“Mother found the sacks,” she says. “She said, ‘What is this?’ I said, ‘Oats.’ It was, too.” She's thinking about it. “I'm a good liar. It's because I don't use many words.”",opts:[
     {line:'itwasoats_safe',to:'z',t:'“I won’t say anything.”',r:"“I know,” says Isabel. She seems a little surprised by it. “I knew when I told you.”"},
     {line:'itwasoats_do',to:'z',t:'“What else have you lied about?”',r:"“I said I liked the soup,” she says. “In 1883.” She's had it every Thursday since."}]},
   z:{txt:"“He's on to ‘MOLASSES,’” says Isabel. “I may need help.”",opts:[
     {line:'molasses_bring',t:'“I’ll bring a newspaper.”',r:"“Not the front,” she says. “The bit at the back. With the lost dogs.”"},
     {line:'molasses_spell',t:'“How DO you spell it?”',r:"She opens her mouth. She shuts it. “It's on the sack,” says Isabel."},
     {line:'molasses_you',t:'“He’s lucky in his teacher.”',r:"“He brings me frogs,” she says. “I'm paid.”"}]}}},
 {no:['watching','dance','alone'],about:['words','family'],txt:"“Mother makes a list,” says Isabel. “Before dinners. Things I'm to talk about.” She gives it to you. It says, ‘The weather. Mrs. Potter's roof. NOT HOOVES.’",opts:[
   {line:'nothooves_what',to:'b',tags:['asks'],note:['nothooves','Her mother writes her lists of what to talk about at dinner. One says ‘NOT HOOVES.’'],t:'“What did you say about hooves?”',r:"“Quite a lot,” she says. “It was the most I've ever said. There was a bishop.”"},
   {line:'nothooves_roof',to:'a',t:'“What’s wrong with Mrs. Potter’s roof?”',r:"“I don't know,” says Isabel. “I've never got that far.”"},
   {line:'nothooves_mind',to:'b',t:'“Do you mind it?”',r:"“She stays up to write them,” she says. “She thinks if she could only find the right thing.” She takes it back. “I keep them all.”"},
   {line:'nothooves_good',to:'a',t:'“It might help.”',r:"“It doesn't,” says Isabel."}],
  tree:{
   a:{txt:"“I tried the weather on Tuesday,” she says. “On the man next to me. I said, ‘It's been dry.’ He said, ‘Yes.’ I said, ‘I like it wet.’ He said, ‘Do you?’ Then the fish came.” She considers it. “I thought that it went well.”",opts:[
     {line:'likeitwet_you',to:'a2',t:'“Do you like it wet?”',r:"“Yes,” says Isabel. She's pleased. “It keeps people in.”"},
     {line:'likeitwet_fish',to:'a2',t:'“That’s longer than some marriages.”',chk:['hum',11],r:"It takes a second. Then it gets out, one bark of it, very loud. People look round."},
     {line:'likeitwet_more',to:'z',t:'“You could’ve asked him something.”',r:"“I'd used mine,” she says."}]},
   b:{txt:"“I counted, once,” says Isabel. “At a dinner. There were eleven of them. They talked for four hours. I listened for a question.” She holds up two fingers. “One was about salt.”",opts:[
     {line:'twoquestions_other',to:'b2',t:'“What was the other?”',r:"“‘Isn't she QUIET?’” she says. “It wasn't to me.”"},
     {line:'twoquestions_salt',to:'b2',t:'“Did you pass it?”',r:"“I passed it with great feeling,” says Isabel."},
     {line:'twoquestions_say',to:'z',t:'“People only want to be friendly.”',r:"“They want to be HEARD,” she says. “It's a different thing.” It's a long speech, for her. She stops."}]},
   a2:{txt:"“I'm not shy,” says Isabel. “They say that I'm shy. I'm not. It's only that I'm not done thinking, and they've gone on to the pudding.”",opts:[
     {line:'notdone_pudding',to:'z',t:'“I’ll hold the pudding.”',chk:['ner',10],r:"She laughs. Then she doesn't. “Would you?” says Isabel. “That's all anyone would have to do.”"},
     {line:'notdone_wait',to:'z',t:'Wait, in case there’s more.',r:"There is. It comes after a while. “Sometimes it's a good thought,” she says. “I've had some very good ones. In the carriage, going home.”"}]},
   b2:{txt:"“Mother wasn't always like that,” says Isabel. “With the lists. She used to sit on my bed, when I was small, and not say anything. We'd both not say anything. Then somebody told her it was a FAULT.” She folds up the list along its creases. “I miss her.”",opts:[
     {line:'onmybed_tell',to:'z',t:'“Have you told her that?”',r:"“No,” she says. She holds out her hand for your pencil. She turns the list over. It's six words, and she reads them twice. She gives you back the pencil. “It's not about the roof,” says Isabel."},
     {line:'onmybed_her',to:'z',t:'“She may miss it, too.”',r:"That's something she hasn't considered. You can see it going in. “I'll sit on hers,” says Isabel."}]},
   z:{about:['words','you'],txt:"“What's on YOUR list?” says Isabel. “For me.” She'd really like to know.",opts:[
     {line:'yourlist_none',t:'“There’s nothing on it.”',r:"She lets go of a breath. “Good,” she says. You don't discuss anything, for some time."},
     {line:'yourlist_hooves',t:'“Hooves.”',r:"She stops dead. She looks to see if you mean it. You get twenty-five minutes. There's a diagram."},
     {line:'yourlist_weather',t:'“It’s been dry.”',r:"“Yes,” says Isabel gravely. “I like it wet.”"}]}}},
 {no:[],about:['horses'],txt:"“I bought a horse,” says Isabel. “On Friday. Father doesn't know.” She thinks that you should have the facts. “He's a cab horse. He's twenty-two. He was nine dollars. He has one eye.”",opts:[
   {line:'ninedollarcab_why',to:'b',tags:['asks'],note:['cabhorse','Bought an old one-eyed cab horse for nine dollars. Her father doesn’t know.'],t:'“Why him?”',r:"“He looked at me,” she says. “With the one.”"},
   {line:'ninedollarcab_where',to:'a',t:'“Where do you hide a horse?”',r:"“Behind another horse,” says Isabel."},
   {line:'ninedollarcab_name',to:'b',t:'“What’s his name?”',r:"“He didn't have one,” she says. “They called him ‘Four-Eleven.’ It was the cab.” She's cross about it all over again. “I gave him one.”"},
   {line:'ninedollarcab_nine',to:'a',t:'“You were robbed.”',r:"“I offered seven,” says Isabel. “He threw in the hat.”"}],
  tree:{
   a:{txt:"“He doesn't know how to stand in a field,” says Isabel. “I put him in one. He stood by the gate, with his head down. He was waiting for the bell.” She's looking at her hands. “It was two hours. I went and stood with him.”",opts:[
     {line:'thebell_then',to:'a2',t:'“And then?”',r:"“He ate a dandelion,” she says. “By accident. Then he looked for another one.” Her whole face has altered. “ON PURPOSE.”"},
     {line:'thebell_you',to:'a2',t:'“Two hours is a good while to stand.”',r:"“I'm good at it,” says Isabel."},
     {line:'thebell_silly',to:'z',t:'“He’s only a horse, he’ll get used to it.”',r:"“He's been used to things for twenty-two years,” she says."}]},
   b:{txt:"“The man said that he was no good,” she says. “He said, ‘He won't get up a hill any more, miss.’ I said that I didn't have a hill.” She shrugs. “We shook hands.”",opts:[
     {line:'nohill_flat',to:'b2',t:'“He’s in the right city.”',r:"“That's what I told him,” says Isabel. “The horse.” She'd gone over it all with him, it appears, on the walk home: no hills, no cabs, no whips. He'd listened with his good ear."},
     {line:'nohill_man',to:'b2',t:'“Did the man mind letting him go?”',r:"She turns round. “He cried,” says Isabel. “He gave me nine lumps of sugar. He said, ‘He likes it on a Sunday.’” She shakes her head. “I'd gone there to be angry.”"},
     {line:'nohill_use',to:'z',t:'“What use is he, then?”',r:"“None,” she says. She likes the sound of it. She says it again. “None.”"}]},
   a2:{txt:"“Ezekiel's jealous,” she says. “He stood with his back to us till Sunday. Then he went over. He leaned.” She shows you, with her shoulder, against yours. It's quite a firm lean. “Like that. They've been like that since.”",opts:[
     {line:'likethat_lean',to:'z',t:'Lean back.',r:"You're both of you looking straight ahead. It goes on for some time. “Yes,” says Isabel. “That's how he did it.”"},
     {line:'likethat_talk',to:'z',t:'“What do you suppose they talk about?”',chk:['hum',10],r:"“Me,” says Isabel. She's thought about it."}]},
   b2:{txt:"“I'd like to do it again,” says Isabel. “There's a mare on Halsted Street. There's a mule. I've been round and looked.” She takes a slip out of her glove. There are fourteen of them, and what each of them would be. “It's four hundred dollars. I have a necklace.”",opts:[
     {line:'anecklace_go',to:'z',t:'“Which one first?”',r:"“The mule,” she says straight off. “He's rude. No one else will.” She looks at your hands. “He bites,” says Isabel. “You'd have to not mind.”"},
     {line:'anecklace_like',to:'z',t:'“Don’t you like the necklace?”',r:"“It's cold,” says Isabel. “I wear it, and everyone looks at IT. That's useful.” She weighs it up. “A mule would do that.”"}]},
   z:{about:['horses','you'],txt:"“You could meet him,” says Isabel. “He's called Mr. Bell now. Come up on the left. It's his good side.” A pause. “He doesn't like to be surprised. I told him that you don't.”",opts:[
     {line:'onleft_do',t:'“I’ll come up on the left.”',r:"“Stop a little way off,” says Isabel. “Let him find you. He's a long time deciding.” She looks at you. “You'll be good at it,” she says."},
     {line:'onleft_sugar',t:'“What does he like?”',r:"She turns out her pocket. It's got nine lumps of sugar in it. “He only used to get it on a Sunday,” she says. “It's been Sunday since Friday.”"},
     {line:'onleft_told',t:'“You told him about me?”',r:"“I tell him everything,” says Isabel. “He's only got the one eye. He doesn't pass it on.” She's very red."}]}}},
 {no:['seated','alone'],about:['quiet'],txt:"“I had a dress fitting,” says Isabel. “Four hours. She said to breathe in.” She thinks. “She never said to breathe out.”",opts:[
   {line:'breatheout_now',to:'b',t:'“You can, now.”',r:"She does. It takes longer than you'd believe. “Oh,” says Isabel."},
   {line:'breatheout_color',to:'a',t:'“What color is it?”',r:"“‘Ashes of roses,’” she says. “It's pink. They'd burned it first.”"},
   {line:'breatheout_what',to:'b',tags:['asks'],note:['ninemiles','Rides round the park in her head when she’s stuck somewhere.'],t:'“What do you think about, for four hours?”',r:"“Gaits,” says Isabel. “Walk, trot, canter. I go round the park. I'd done nine miles when she finished the sleeve.”"},
   {line:'breatheout_pretty',to:'a',t:'“You’ll look lovely in it.”',r:"“That's what it's for,” she says."}],
  tree:{
   a:{about:['family'],txt:"“She measures you, and she calls it out,” says Isabel. “There's a girl who writes it down. ‘Shoulders, broad. Hands, large.’ She says it as if she were sorry for me.” She holds them out. “They're good hands. I can hold Ezekiel in them.”",opts:[
     {line:'goodhands_take',to:'a2',t:'“May I?”',chk:['ner',9],r:"You turn one over. There's a ridge along each finger where the rein goes. She lets you look for as long as you like. “That's nine years,” says Isabel."},
     {line:'goodhands_write',to:'a2',t:'“What should the girl have written?”',r:"She gives it some thought. “‘Holds,’” says Isabel."},
     {line:'goodhands_gloves',to:'z',t:'“Gloves would hide them.”',r:"“Yes,” she says. She puts them on."}]},
   b:{about:['horses'],txt:"“There were pins,” says Isabel. “I didn't say anything. She'd stuck one in, here. She saw the blood. She said, ‘Why didn't you SAY, miss?’” She frowns. “I didn't have an answer.”",opts:[
     {line:'thepins_hurt',to:'b2',t:'“Did it hurt?”',r:"“Yes,” says Isabel. Then she seems to listen to that. “Yes,” she says again. “It did.”"},
     {line:'thepins_horse',to:'b2',t:'“Ezekiel would have said.”',r:"“He'd have sat on her,” she says. She's lit up at the thought. “I'll take him with me.”"},
     {line:'thepins_why',to:'z',t:'“Well, why didn’t you?”',r:"“I don't know,” says Isabel. She's gone quite a long way off."}]},
   a2:{txt:"“I look like Father,” says Isabel. “I've got his shoulders. Mother says it very quietly. She says, ‘We'll do something with a SHAWL.’” She pulls herself up. She's nearly as tall as you are. “He carried sacks. He was nineteen. He could carry four.”",opts:[
     {line:'foursacks_you',to:'z',t:'“How many can you carry?”',r:"“Two,” she says at once. “And the boy, on top.” She isn't boasting. It's only a figure. But she doesn't stoop down again."},
     {line:'foursacks_like',to:'z',t:'“I like that you can look straight at me.”',chk:['cha',10],r:"She does it. Neither of you had quite planned on that. Somebody has to go round you."}]},
   b2:{txt:"“With a horse you look,” she says. “He'll shift his weight. He'll put back an ear. He's telling you the whole time. No one would say to him, ‘Why didn't you say?’” She pulls at her cuff. “I thought I was telling her. I'd put my ears back.”",opts:[
     {line:'earsback_see',to:'z',t:'“I’ll watch for it.”',r:"“For what?” she says. “Your ears.” She laughs. She puts her hand up to one of them, though, as if you'd just told her that it showed."},
     {line:'earsback_say',to:'z',t:'“What does it look like, when you mind something?”',chk:['acu',11],r:"She thinks. She shows you. It's hardly anything at all. She looks a little to the left. “That,” says Isabel. You've seen it. You've seen it twice today, and you tell her when."}]},
   z:{about:['quiet'],txt:"“I've to go back on Thursday,” she says. “For the hem.”",opts:[
     {line:'thehem_out',t:'“Breathe out. She’ll have to let it out.”',r:"“It'd be three inches,” says Isabel. She's working out how much air that is. She starts practicing."},
     {line:'thehem_say',t:'“If there’s a pin, say ‘ow.’”',r:"“‘Ow,’” says Isabel. She tries it louder. “‘OW.’” Someone looks round. She nods to him. “It's quite easy,” she says."},
     {line:'thehem_gait',t:'“What’ll you do, while she pins it?”',r:"“Ride to Milwaukee,” says Isabel. “In my head. I don't stop.”"}]}}},
 {no:['dawn'],about:['family'],txt:"“Father and I have breakfast,” says Isabel. “At seven. He reads me the price of wheat. If it's up I say, ‘Hm.’ If it's down I pass him the jam.” She adds, “He doesn't read it to anyone else.”",opts:[
   {line:'priceofwheat_say',to:'b',tags:['asks'],note:['passthejam','Her father reads her the price of wheat at breakfast. If it’s down, she passes the jam.'],t:'“Does he say anything back?”',r:"“He says ‘Hm,’” says Isabel. “If it's good jam.”"},
   {line:'priceofwheat_today',to:'a',t:'“What was it today?”',r:"“Seventy-nine and a half,” says Isabel. “There was jam.”"},
   {line:'priceofwheat_fond',to:'b',t:'“He’s fond of you.”',r:"She goes quiet. “It's never been said,” says Isabel. “I think that he'd be shocked.”"},
   {line:'priceofwheat_dull',to:'a',t:'“It sounds a bit dull.”',r:"“It's the best part of the day,” she says."}],
  tree:{
   a:{txt:"“He's rude to everyone,” says Isabel. “He's rude to the mayor. People come out of his office and sit down on the stairs.” She thinks. “When Ezekiel had the colic he slept in the straw. He had on his evening clothes. He told me it was for the QUIET.”",opts:[
     {line:'thecolic_straw',to:'a2',t:'“And was it quiet?”',r:"“Ezekiel groaned all night,” she says. “So did Father.”"},
     {line:'thecolic_see',to:'a2',t:'“He couldn’t say why he’d really come.”',r:"“No,” says Isabel. “He gave me his coat, and he said that it was in his way.”"},
     {line:'thecolic_rude',to:'z',t:'“That’s no excuse for the rest.”',r:"“I didn't say it was,” she says."}]},
   b:{txt:"“He can't talk either,” she says. “He shouts so that nobody'll notice. I go the other way.” She holds up two fingers, pointing in different directions. “It's the same thing. I got it from him.”",opts:[
     {line:'samething_tell',to:'b2',t:'“Does he know it’s the same?”',r:"“He said, ‘You get that from your mother,’” says Isabel. “Mother was talking at the time.”"},
     {line:'samething_meet',to:'b2',t:'Bring her two fingers round, until they meet.',r:"She lets you do it. She looks at the place where they touch. “That's breakfast,” says Isabel."},
     {line:'samething_shout',to:'z',t:'“I’d sooner you didn’t shout.”',r:"“So would I,” she says. “It'd frighten the horse.”"}]},
   a2:{txt:"“He built it all for someone,” says Isabel. “The house, and the elevators. He had a son in mind. He got me.” She says it with no particular expression. “He's never mentioned it. He taught me to grade wheat when I was seven. By feel. In the dark.”",opts:[
     {line:'byfeel_show',to:'z',t:'“In the dark?”',chk:['acu',9],r:"She shuts your eyes with her hand. She tips something into your palm: there's some at the bottom of every pocket she owns. “That's Number Two,” she says, close to your ear. “That's hard. That's got damp in it. Feel?”"},
     {line:'byfeel_got',to:'z',t:'“He got you. I’d say that he knows it.”',r:"It's a while. She's looking for something wrong with that, and she can't find it. “He keeps the seven-year-old's sample jars,” says Isabel. “On his desk. I thought that he'd forgotten to throw them out.”"}]},
   b2:{txt:"“I had a fever, when I was twelve,” says Isabel. “I woke up in the night, and he was there. He had the newspaper. He was reading it out loud. He'd got to the shipping.” She rubs her nose. “He'd run out of anything else to say. So he'd just kept GOING.”",opts:[
     {line:'theshipping_what',to:'z',t:'“What was in the shipping?”',r:"“The Lady Elgin, with lumber,” she says. “The Argo. Two schooners from Racine.” She's got it all. “I still say it over, if I can't get to sleep.”"},
     {line:'theshipping_quiet',to:'z',t:'Don’t say anything.',r:"It's some time before she takes your arm, and she does it as though it had only just struck her as a good place to put her hand."}]},
   z:{about:['family','you'],txt:"“He'll ask about you,” says Isabel. “Tomorrow. He'll say, ‘Well?’ from behind the paper.”",opts:[
     {line:'frombehind_hm',t:'“Say ‘hm.’”',r:"“That's for when it's UP,” she says. She hears herself. The pink goes all the way to her hat. “Hm,” says Isabel."},
     {line:'frombehind_jam',t:'“Is it going to be jam?”',r:"She looks you over, from boots to hat. “I'll leave the jam where it is,” says Isabel."},
     {line:'frombehind_what',t:'“What’ll you tell him?”',r:"“The truth,” she says. “It's seven in the morning. He doesn't like it long.” She doesn't tell you what it is. She tells you that it's short."}]}}},
 {no:['watching','dance'],about:['words'],txt:"“I collect words,” says Isabel. “I read them. I never get to say them. I don't know how they sound.” She's got one ready. You can see it. “‘Mis-led,’” she says. “I thought it was ‘mizzled.’ For YEARS.”",opts:[
   {line:'mizzled_better',to:'a',t:'“‘Mizzled’ is better.”',r:"“It IS,” she says, with great feeling. “He mizzled her. You can see him doing it.”"},
   {line:'mizzled_next',to:'b',tags:['asks'],note:['mizzled','Collects words she’s only ever read. She thought ‘misled’ was ‘mizzled.’'],t:'“What’s the next one?”',r:"She looks round, to see who's near. “‘Hyperbole,’” says Isabel, very low. She says it to rhyme with ‘bowl.’ She knows that it's wrong."},
   {line:'mizzled_me',to:'b',t:'“I thought ‘awry’ was ‘aw-ree’ until I was twenty.”',r:"Isabel's come to a complete stop. “It isn't?” she says."},
   {line:'mizzled_look',to:'a',t:'“You could look it up in a dictionary.”',r:"“It's got marks on,” she says. “I can't read the marks.”"}],
  tree:{
   a:{txt:"“I wrote one of my words to a man, once,” says Isabel. “In a letter. ‘Indefatigable.’ He was impressed. He came to call. He said, ‘Say something clever.’” She thinks about it. “I said, ‘In-de-fa-TIG-able.’ He laughed. He told it at the club.”",opts:[
     {line:'tigable_him',to:'a2',t:'“What was he like?”',chk:['hum',9],r:"“Fatigable,” says Isabel."},
     {line:'tigable_right',to:'a2',t:'“You used it right. He only knew how to say it.”',r:"She turns that round, and has a look at the other side of it. “That's true,” she says. She sounds as though somebody'd given her something back."},
     {line:'tigable_funny',to:'z',t:'“It is a bit funny.”',r:"“Yes,” says Isabel. “They thought so.”"}]},
   b:{txt:"“There are some that I'd rather go on saying wrong,” she says. “I like them as they are. ‘Ennui.’ I say it ‘EN-you-eye.’” She gives you a look. “If you tell me I'll never speak to you again.”",opts:[
     {line:'enyoueye_no',to:'b2',t:'“I’ve never heard of it.”',r:"“Good,” says Isabel. She pats your sleeve. “You've got a kind face. You're a terrible liar.”"},
     {line:'enyoueye_too',to:'b2',t:'“I get it on Sundays. EN-you-eye.”',r:"It's out of her before she can get her hand up: a real shout. Ezekiel, wherever he is, lifts his head."},
     {line:'enyoueye_say',to:'z',t:'“It’s ‘on-wee,’ actually.”',r:"She doesn't say anything. She said that she wouldn't."}]},
   a2:{txt:"“I've got a good one,” says Isabel. “I've been keeping it. It's got a use, and I've never been anywhere that I could use it.” She has to work up to it. “‘Halcyon,’” she says. “It's a bird. It nests on the sea, and it's calm while it does. It's about fourteen days.”",opts:[
     {line:'halcyon_now',to:'z',t:'“Use it.”',chk:['ner',9],r:"She looks about her: at the light, and at you. “It's halcyon,” says Isabel. She waits, to hear if it's right. It's exactly right. She did it with a soft ‘c,’ and everything."},
     {line:'halcyon_bird',to:'z',t:'“What happens on the fifteenth day?”',r:"“Wind,” she says. She'd never minded that before. “You'd have the egg, though.”"}]},
   b2:{txt:"She has a small book. She lets you hold it. They're all in there, in columns, with a little box beside each one. Most of the boxes are empty. “That's for when I've said it to somebody,” says Isabel. “There were three.” She's got her pencil out. “Four. No. Six.”",opts:[
     {line:'littlebox_read',to:'z',t:'“Pick another. I’m in no hurry.”',r:"She runs her finger down. She goes a bit pink, and passes over one, and comes back to it. “‘Beau,’” she says. She says it ‘bew.’ You don't say a word. She ticks the box."},
     {line:'littlebox_mine',to:'z',t:'“Can I put one in?”',r:"You write it on the last line. It's a very ordinary word. It's got five letters. She reads it, and she says it over to herself: ‘Quiet.’ “I've got that one,” says Isabel. “I didn't know it was a good one.”"}]},
   z:{txt:"“What do you call it,” says Isabel, “when you've thought of what you should've said? In the carriage. After.”",opts:[
     {line:'inthecarriage_french',t:'“The French have a word for it.”',r:"“Don't tell me how to say it,” she says at once."},
     {line:'inthecarriage_note',t:'“I’d call it a letter.”',r:"She stares at you. “I could write it down,” says Isabel. “I could SEND it.” She thinks. “It'd be four pages,” she says. “I'd have to start with April.”"},
     {line:'inthecarriage_come',t:'“Come back and say it. I’ll still be here.”',r:"“It might be midnight,” says Isabel. “I’m up.” She's looking at her boots. She's smiling at them."}]}}},
 {no:['indoors','alone','races'],about:['horses','family'],txt:"“I left a gate open,” says Isabel. “When I was eight.” She says it as if it had been this morning.",opts:[
   {line:'agateopen_wait',to:'b',t:'Wait.',r:"It's a good while in coming. “There was a colt,” she says. “He got out on the road. There was a wagon.”"},
   {line:'agateopen_what',to:'b',tags:['asks'],note:['thegate','Left a gate open when she was eight, and a colt got out. She’s checked every gate since.'],t:'“What happened?”',r:"“There was a colt,” says Isabel. “He got to the road.” She thinks. “It was a wagon. It wasn't the wagon's fault.”"},
   {line:'agateopen_long',to:'a',t:'“That’s a long time to carry a gate.”',r:"“It's got lighter,” she says. “It's more of a latch.”"},
   {line:'agateopen_eight',to:'a',t:'“You were only eight.”',r:"“He was only one,” says Isabel."}],
  tree:{
   a:{txt:"“A colt got out,” she says. “So I check them now. All of them. I check other people's. I got out of the carriage at the Fields' to do theirs. It was a garden gate. They'd nothing in there but a sundial.”",opts:[
     {line:'asundial_might',to:'a2',t:'“It might have got out.”',chk:['hum',10],r:"She'd not expected to laugh. It gets away from her. “It'd be FAST,” says Isabel, “in the mornings.”"},
     {line:'asundial_go',to:'a2',t:'“How many times do you go back?”',r:"“Three,” she says. “It used to be nine.” She's looking to see what you'll do with that. You nod. “Three's all right,” says Isabel, half to herself."},
     {line:'asundial_stop',to:'z',t:'“You ought to try not doing it.”',r:"“I did,” she says. “I didn't sleep.”"}]},
   b:{txt:"“I told Father,” says Isabel. “I went into his office. There were men there. I said, ‘It was me.’ He sent them all out. I thought that he'd shout.” She's stopped walking. “He took me down to the paddock. He showed me the latch. He said, ‘It sticks. I've been meaning to see to it.’”",opts:[
     {line:'thelatch_stick',to:'b2',t:'“Did it stick?”',r:"“No,” says Isabel. You both look out over the grass for a bit. “I went back and tried it. I tried it about a hundred times. It was a perfectly good latch.”"},
     {line:'thelatch_kind',to:'b2',t:'“You told him straight out. At eight.”',r:"“It was worse, not to,” she says. She seems puzzled that you'd remark on it. You see it settle somewhere, all the same."},
     {line:'thelatch_fault',to:'z',t:'“So it was the latch.”',r:"“No,” says Isabel gently. She sees that you mean well."}]},
   a2:{txt:"“Do you know what's strange?” says Isabel. “Ezekiel can open a gate. He does it with his lip. He could go anywhere. I come down in the morning, it's wide open, and he's standing there in the middle of it. He's WAITING for me.”",opts:[
     {line:'wideopen_choose',to:'z',t:'“He’s not kept in. He stays.”',chk:['acu',10],r:"She turns that over all the way to the bridge. “I'd been shutting it so he couldn't leave,” says Isabel. “He was never going to.”"},
     {line:'wideopen_you',to:'z',t:'“Does he check that YOU’VE shut it?”',r:"“Every NIGHT,” she says. “He gives it a push with his nose. Oh.” She's stopped. “He got that from me.”"}]},
   b2:{txt:"“He's never fixed it,” says Isabel. “It's been sixteen years. If anyone goes down there with him he says, ‘Mind that latch. It sticks.’” She takes a breath in. “He's still saying it.”",opts:[
     {line:'stillsaying_love',to:'z',t:'“That’s sixteen years of saying it.”',r:"She has to get off the path. She's standing with her face to a tree. “I never thought of what he was SAYING,” she says, to the bark. You wait. It's a good tree."},
     {line:'stillsaying_you',to:'z',t:'“Do you ever say it, too?”',r:"“I say, ‘Yes, Papa,’” says Isabel. “Then I pretend that it's stuck.” She shows you how, with both hands and a shoulder. “He helps me.”"}]},
   z:{about:['horses'],txt:"There's a gate. There would be. You've come through it, and it's behind you. Isabel's looking straight ahead, as hard as she can.",opts:[
     {line:'agate_go',t:'“I’ll get it.”',r:"You go back. You shut it. You give it a push, and another, and another. “Shut,” you say when you get back. She takes your arm. She doesn't look round, not even at the corner."},
     {line:'agate_both',t:'“Go on. I’ll come with you.”',r:"You do it together, three times over. Nobody hurries. “It’s shut,” you tell her. She gives it one more, for luck, and she looks at you to see if you mind."},
     {line:'agate_leave',t:'“It’s only a park.”',r:"“Yes,” says Isabel. She gets as far as the lamppost."}]}}},
 {no:['dance','races','show','opera'],about:['quiet'],txt:"“I went to a party,” says Isabel. “I stayed for an hour and ten minutes. It's my best.” She's quite serious. “I found out how. You stand by the piano. They think you're about to play.”",opts:[
   {line:'bythepiano_do',to:'b',t:'“Do you play?”',r:"“No,” she says. “I turned a page. I looked at it sadly.”"},
   {line:'bythepiano_how',to:'a',t:'“An hour and ten’s good.”',r:"“It was fifty, at Christmas,” says Isabel. You can see that she's proud of it."},
   {line:'bythepiano_what',to:'b',tags:['asks'],note:['bestparty','Lasted an hour and ten minutes at a party. It’s her best.'],t:'“What’s it like for you, in there?”',r:"She's a long time looking for it. “Everyone's talking at once,” she says. “And they all think that they're the only one.”"},
   {line:'bythepiano_try',to:'a',t:'“You’d enjoy it if you gave it a chance.”',r:"“I've given it a hundred and four,” says Isabel."}],
  tree:{
   a:{txt:"“There's somewhere to hide in every house,” she says. “It's under the stairs, or it's a pantry. I find it first, before I give them my coat. At the Armours' it's the boot room. There's a good chair. There's generally somebody in it.”",opts:[
     {line:'bootroom_who',to:'a2',t:'“Who?”',r:"“Mr. Armour,” says Isabel. “He brings a sandwich. We don't speak. He moves over.”"},
     {line:'bootroom_mine',to:'a2',t:'“If I ever have a house, you can pick the cupboard.”',r:"“It'd need a window,” she says. “A small one. And two hooks.” She'd said ‘two’ before she looked at it."},
     {line:'bootroom_rude',to:'z',t:'“Doesn’t anyone think it’s rude?”',r:"“They think I'm powdering my nose,” she says. “I must have the best nose in Illinois.”"}]},
   b:{txt:"“Afterward I'm tired for two days,” says Isabel. “Not in my legs. It's here.” She's touching the place between her eyes. “Mother says, ‘But you didn't DO anything.’ I'd been holding up the ceiling.”",opts:[
     {line:'theceiling_true',to:'b2',t:'“That’s work.”',r:"It's all you say. She looks round at you. Her eyes have filled up, and she's as surprised by it as you are. “It IS,” says Isabel."},
     {line:'theceiling_me',to:'b2',t:'“Am I tiring?”',chk:['ner',11],r:"She gives it proper attention. She looks you over, and seems to feel about for something. “No,” she says slowly. “I'd forgotten to check.”"},
     {line:'theceiling_odd',to:'z',t:'“Most people find it restful.”',r:"“Yes,” says Isabel. “I've watched them.”"}]},
   a2:{txt:"“There was a girl in there last week,” she says. “In a pink dress. She was about sixteen. She was sitting on the boots. She said, ‘I'm sorry, I only wanted to breathe.’” Isabel considers it. “I showed her the chair. I told her about the pianos.”",opts:[
     {line:'ontheboots_good',to:'z',t:'“You gave her the chair.”',r:"“It's a good chair,” she says. She's looking pleased, in a private way. “She stayed for an hour. She came and told me. She'd timed it.”"},
     {line:'ontheboots_full',to:'z',t:'“It’s getting crowded in there.”',r:"“There were four of us by ten,” says Isabel. “We may have to put on a dinner.”"}]},
   b2:{txt:"“It isn't like that with Ezekiel,” she says. “I don't have to hold up anything. I just get on. I'm not Miss Crane. I'm the bit on top.” She's quiet. “I didn't think there'd be people like that.”",opts:[
     {line:'bitontop_are',to:'z',t:'“How many have you found?”',r:"“Ezekiel,” she says. “Will, in our stable. Father, till eight.” She's run out of fingers on that hand, or she's stopped. She closes it up. She doesn't say who she's got in there."},
     {line:'bitontop_quiet',to:'z',t:'Say nothing. Stay where you are.',r:"It's very quiet. She's got her head back. Neither one of you is holding up anything at all. It stays up."}]},
   z:{txt:"“There's another on Saturday,” says Isabel. “The Palmers'. They've got four hundred coming. I looked at the plans. There's a broom closet.”",opts:[
     {line:'broomcloset_sandwich',t:'“I’ll meet you in it at nine.”',r:"“Bring a sandwich,” she says. “There's always somebody in there who's hungry.”"},
     {line:'broomcloset_time',t:'“An hour and eleven.”',r:"She lifts her chin. “An hour and twelve,” says Isabel."},
     {line:'broomcloset_not',t:'“What if you didn’t go?”',r:"She actually looks behind her. “Can you do that?” she says."}]}}}
];
function isabelMeet(){
  const w=S.women.isabel;w.met=true;addNote(w,'where',AWAY.isabel.where());
  runScene('isabel',[
   {learn:["ezekiel","Her horse is an enormous gray named Ezekiel. She watches how he reacts to people."],txt:"On the bridle path, a tall woman on an enormous gray horse stops directly in front of you. The horse sniffs your hat. The woman watches the horse, not you.",opts:[
     {line:'stand_still_and_let_the',t:'Stand still and let the horse decide.',r:"The horse blows gently on your face. Something in the woman relaxes."},
     {line:'pat_the_horses_nose',t:'Pat the horse’s nose.',r:"The horse tolerates it. So does she."},
     {line:'step_back_nervous',t:'Step back, nervous.',r:"The horse snorts. So, nearly, does she."},
     {line:'say_something_knowing_about_his',t:'Say something knowing about his conformation.',chk:['acu',11],r:"Her eyes flick to you for the first time."}]},
   {learn:["silence","Says very little. Doesn't mind silence at all."],txt:"“This is Ezekiel,” she says. Then nothing. The silence goes on.",opts:[
     {line:'fill_the_silence_with_chatter',t:'Fill the silence with chatter.',r:"She waits politely for you to finish."},
     {line:'say_nothing_let_the_silence',t:'Say nothing. Let the silence be.',r:"It's oddly comfortable. Ezekiel grazes."},
     {line:'does_he_like_me',t:'“Does he like me?”',chk:['ner',12],r:"“He's undecided.” A pause. “So am I.”"},
     {line:'introduce_yourself',t:'Introduce yourself.',r:"“Isabel Crane.” Nothing more."}]},
   {txt:"She gathers the reins.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Prairie Avenue. The Crane house. Father will be rude. Come anyway.”":"“No.” A pause. “Not yet.”"},
     {line:'step_aside_for_ezekiel',t:'Step aside for Ezekiel.',r:"She nods. It might mean anything."}]}
  ],()=>afterCasual('isabel'));
}
function isabelDate(d){
  const w=S.women.isabel;
  if(d.kind==='call')return [
   {learn:["silas","Her father, the grain baron Silas Crane, is rude to everyone and fond of no one but her."],txt:"Silas Crane, the grain baron, does not look up from his newspaper. “Another one,” he says. “Speak.”",opts:[
     {t:`Tell him your worth: ${fmt(worth())}.`,shows:{has_saved:100},enough:{fam:'savings_enough',r:"He lowers the paper an inch."},short:{fam:'savings_short',r:"He raises it again."}},
     {t:'Talk wheat futures with him.',chk:['acu',12],fam:'talk_wheat_futures_with_him',r:"He folds the newspaper. That's never happened, Isabel tells you later."},
     {line:'im_here_for_isabel_sir',t:'“I’m here for Isabel, sir, not for you.”',chk:['ner',12],fam:'im_here_for_isabel_sir',r:"A grunt that might be a laugh."},
     {line:'stammer',t:'Stammer.',r:"“Next,” says Silas Crane."}]},
   {learn:["fourwords","Says almost nothing in her parents' parlor. Her mother kicks her under the table."],txt:"Isabel has said four words since you arrived. Her mother keeps kicking her under the table.",opts:[
     {line:'ask_isabel_about_ezekiel',t:'Ask Isabel about Ezekiel.',r:"She talks for two full minutes. Her mother looks stunned."},
     {line:'carry_the_whole_conversation_yourself',t:'Carry the whole conversation yourself.',r:"She looks grateful, and slightly worn out by you."},
     {line:'draw_her_mother_off_so',t:'Draw her mother off so Isabel can breathe.',chk:['cha',11],r:"Isabel breathes out. When you next look down there's a note by your cup: “Thank you.”"},
     {line:'ignore_isabel_and_charm_her',t:'Ignore Isabel and charm her mother.',fam:'ignore_isabel_and_charm_her',r:"Her mother is charmed. Isabel stares at the wall."}]},
   giftStage('isabel'),partStage('isabel')];
  const first={learn:["ride","Brought a second horse for me. It was very large."],about:['horses'],txt:"She has brought a second horse for you. It's very large, and it's looking at you the way Silas Crane does.",opts:[
     {line:'ride_well',t:'Ride well.',chk:['mig',12],r:"You keep up. She doesn't say anything, but she rides beside you instead of ahead."},
     {line:'walk_beside_her_instead',t:'Walk beside her instead.',r:"She dismounts and walks with you. Ezekiel sighs."},
     {line:'refuse_the_horse',t:'Refuse the horse.',r:"She goes once round by herself, and comes back for you."},
     {line:'admit_you_cant_ride_and',t:'Admit you can’t ride and ask her to teach you.',r:"She's a patient teacher. Shockingly patient. The horse less so."}]};
  return [
   ...outingTalk('isabel','park',first,{between:()=>hasNote(w,'kentucky')&&!S.flags.iKy?{about:['away'],txt:"“Seven months,” she says. Nothing else. You know what she means.",opts:[
     {line:'ill_still_be_here',t:'“I’ll still be here.”',tags:['lasting'],fx:()=>{S.flags.iKy=1},r:"She looks at you a long while, then holds out her gloved hand to be shaken, like a contract."},
     {line:'seven_months_is_a_long',t:'“Seven months is a long time.”',tags:['lasting'],fx:()=>{S.flags.iKy=1},r:"“Yes.”"},
     {line:'say_nothing_and_ride_on',t:'Say nothing, and stay beside her.',tags:['lasting'],fx:()=>{S.flags.iKy=1},r:"The best conversation you've ever had with her."}]}:null}),
   giftStage('isabel'),heartStage('isabel'),partStage('isabel')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.isabel={
 looking:{learn:['lookingfor',"Wants someone it’s easy to be quiet with."],txt:[{no:[],txt:"“You asked me something last week,” Isabel says. You did. You'd asked her what she was looking for, and she'd said nothing, and you'd talked about the weather. “I've thought about it,” she says. “It's this.” She doesn't point at anything. You're just there, the two of you, and neither of you is saying a word."}],opts:[
  {line:'look_say_nothing',t:"Say nothing.",r:[{no:[],txt:"It goes on for quite some time. It's the best answer that anyone's ever given her."}]},
  {line:'look_this_is_easy',t:"“This is easy.”",r:[{no:[],txt:"“Yes,” says Isabel. It seems to surprise her all over again. “It isn't, usually.”"}]},
  {line:'look_you_thought_about_it_all',t:"“You thought about it all week?”",r:[{no:[],txt:"“Except Tuesday,” she says. “He threw a shoe.”"}]},
  {line:'look_this_what_do_you_mean',t:"“This? What do you mean, this?”",r:[{no:[],txt:"“Never mind,” says Isabel. The horse, if there were a horse, would have sighed."}]}]},
 h:{note:"Likes looking at me. Says it like a fact.",txt:[{no:[],txt:"“You're well made,” Isabel says. She's looking at your shoulders, quite openly. “I meant to say it in the spring.” Then she goes scarlet, all at once."}]},
 c:{note:"Likes that I let her finish, however long it takes.",txt:[{no:['indoors'],txt:"She gives you a note. It says: ‘You wait for me to get to the end. Everyone else finishes it for me. They always get it wrong. I. C.’ She studies the sky while you read it."},
   {no:['outdoors'],txt:"She gives you a note. It says: ‘You wait for me to get to the end. Everyone else finishes it for me. They always get it wrong. I. C.’ She studies the ceiling while you read it."}]},
 f:{note:"Likes that I make her laugh out loud.",txt:[{no:[],txt:"“Father asked what the noise was,” Isabel says. “On Sunday. After you'd gone.” She thinks it over. “It was me. I was laughing. In the hall.”"}]},
 answers:{more:[{no:[],txt:"“That's all of it,” says Isabel. She checks. “Yes. That's all.”"}],back:[{no:[],txt:"You keep it short. You do the horse, and the letters, and the quiet. “Write it down,” she says. “So I can have it.”"}],head:[{no:[],txt:"One corner of her mouth goes. “Then you can live with Ezekiel,” says Isabel. “He's impossible, too.”"}],shrug:[{no:['seated','dance'],txt:"She nods. You've both been let off. You walk on, a good deal closer than before."},
   {no:[],txt:"She nods. You've both been let off. You end up a good deal closer than before."}]}
};
/* How she gets from one subject to the next. horses: Ezekiel and the rest. quiet: parties, and not talking. family: home. words: what she
   reads and writes. away: Kentucky. you: you. */
FLOW.isabel={
 links:{
  horses:[{no:[],txt:"She's got a lump of sugar in her hand. She looks at it, and puts it back."},{no:[],txt:"She clicks her tongue twice, out of habit."}],
  quiet:[{no:[],txt:"She doesn't say anything for a bit. She isn't unhappy."},{no:[],txt:"She listens to nothing, for a moment."}],
  family:[{no:[],txt:"She's thinking about home. She frowns."},{no:[],txt:"She says “Hm.” It's her father's."}],
  words:[{no:[],txt:"She tries something over under her breath."},{no:[],txt:"She's picking a word. You wait."}],
  away:[{no:[],txt:"She's looking a long way off."},{no:[],txt:"She looks south."}],
  you:[{no:[],txt:"She looks at you, quite steadily, until she's finished."},{no:[],txt:"She looks at your boots, and then at you."}]},
 pauses:[
  {no:['away'],txt:"Ezekiel pulls at some grass. She lets him."},
  {no:['away'],txt:"A carriage goes by. She waits until it's gone."},
  {no:['here'],txt:"She doesn't say anything for a while. You get used to it."},
  {no:['here'],txt:"She counts something, and nods."}],
 points:{
  books:{no:[],about:['words'],txt:"“I read in the hayloft,” says Isabel. “Nobody looks up.” You get to talking about books."},
  clothes:{no:[],about:['family'],txt:"“Mother buys my hats,” says Isabel. “Ezekiel eats them.” You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['quiet'],txt:"“I eat in the kitchen, if they let me,” says Isabel. “Nobody talks.” You get to talking about food."},
  home:{no:[],about:['away'],txt:"“I like a house where you can't see the next one,” says Isabel. You get to talking about home."},
  evenings:{no:[],about:['quiet','you'],txt:"“I like it when they've all gone out,” says Isabel. “You can hear the clock.” You get to talking about evenings out."},
  parks:{no:[],about:['horses','away'],txt:"“Ezekiel likes the park best in the rain,” says Isabel. “So do I.” You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.isabel={
 park:[
  {about:['horses'],txt:"You've come to a fallen tree. Ezekiel's looked at it. Isabel's looked at it. It's about so high. “You don't have to,” she says. “I'm going to.” And she's gone, she's over, and she's sitting there on the far side with her hat gone and all her hair come down.",opts:[
    {line:'fallentree_go',t:'Go over it.',chk:['mig',11],r:"You're not sure that you did it, so much as that you were there. You're still on. You've got hold of an ear. “You shut your eyes,” calls Isabel. She's never sounded like that. “So do I! So do I, EVERY time!”"},
    {line:'fallentree_round',t:'Go round. Pick up her hat on the way.',r:"It takes longer. You bring it to her. There's a leaf in it, and she doesn't put it on. She hangs it on the saddle. “You went ROUND,” she says, as if it were a new idea and a rather good one."},
    {line:'fallentree_how',tags:['asks'],note:['themiddle2','Jumps things for the quiet bit in the middle.'],t:'“What’s it like?”',r:"She has to get her breath. “It's quiet,” says Isabel. “In the middle. There's a bit where nothing's touching anything.” She pushes back her hair. “I'd live there.”"}]},
  {about:['words'],txt:"Two girls come cantering up in green habits. “Izzy CRANE,” says one. “Still talking to that horse?” They laugh. They wait for her to say something. She's got her mouth a little open. It isn't going to come in time.",opts:[
    {line:'izzycrane_wait',t:'Say, “She’s thinking.” Then wait with her.',chk:['ner',10],r:"It's a terribly long time. The girls have stopped smiling. A crow goes by. “Yes,” says Isabel finally. “He's better at it.” It's worth every second. One of them actually ducks."},
    {line:'izzycrane_horse',t:'“He’d only just got to the interesting part.”',chk:['hum',11],r:"“About YOU,” says Isabel. It's quick. It's very nearly a snap. Nobody's more surprised than she is. They go off at quite a pace, looking back at the horse."},
    {line:'izzycrane_come',tags:['asks'],note:['izzy','Hates being called Izzy. Always thinks of the answer after they’ve gone.'],t:'“Come on. Let’s go.”',r:"You go. You're halfway round the lake before she says, “‘He's better at it.’” She says it to the reins. “That's what I had.”"}]},
  {late:1,about:['quiet'],txt:"You're walking them home, on a long rein. No one's said anything since the bridge. Isabel's got one foot out of the stirrup, and it's swinging. “That was two hours,” she says. She's looked at the sun. “I'd have said twenty minutes.”",opts:[
    {line:'longrein_same',t:'“So would I.”',r:"She nods. A bit further on she nods again. You come to the gate. Ezekiel has got it open. She doesn't go in. “We could go round once more,” says Isabel."},
    {line:'longrein_foot',t:'Take your own foot out.',r:"You're both swinging. It's a thing that you do when you're nine. You bump boots. She looks the other way, and she does it again, harder."},
    {line:'longrein_what',tags:['asks'],note:['twohours','Can go two hours without a word and think it was twenty minutes.'],t:'“What were you thinking about?”',r:"She goes back to look. “Nothing,” she says. She's astonished. “I wasn't thinking about anything. I didn't even make anything up to say to you. I was just IN it.”"}]}],
 ice:[
  {about:['horses'],txt:"The bay's lifted a foot. Isabel's put her spoon down. “It's a stone,” she says. “He's been on it since we sat down.” She's got a hoof pick. She's got it in her evening bag, in with the opera glasses. “I'll be two minutes.”",opts:[
    {line:'hoofpick_hold',t:'Go out and hold his head.',r:"It's a big flint. The driver's come running. The whole parlor's at the window. She wipes her hands down two hundred dollars' worth of silk. She comes in again, and she finishes her ice."},
    {line:'hoofpick_guard',t:'Guard her ice.',r:"You fight off a waiter. When she gets back it's still there, with your hat over it. “You kept it cold,” says Isabel. You'd kept it dark. She doesn't see any difference."},
    {line:'hoofpick_bag',tags:['asks'],note:['eveningbag','Carries a hoof pick in her evening bag, where the fan’s meant to be.'],t:'“What else have you got in there?”',r:"She tips it out. It's a hoof pick, some string, half a carrot, a pencil and nine lumps of sugar. She looks at it all laid out on the marble. “There's meant to be a fan,” says Isabel."}]},
  {about:['quiet'],txt:"There's a baby at the next table. It's staring at Isabel. She's staring back. Neither of them has blinked for a very long time. Everybody else in the place has started to speak more quietly.",opts:[
    {line:'thebaby_bet',t:'“A nickel on the baby.”',r:"“He's tired,” says Isabel, without moving her lips. “Look at his left. He'll go.” He goes. He howls. “I'm sorry,” she tells him, and she really is."},
    {line:'thebaby_wait',t:'Say nothing. Eat your ice.',r:"It's the baby who does it. He puts out his hand, very slowly, with something in it. It's a crust. It's been sucked. She takes it. She says thank you, and she eats it."},
    {line:'thebaby_like',tags:['asks'],note:['thecrust','Gets along with babies. They haven’t got any words either.'],t:'“You like him.”',r:"“He hasn't got any words, either,” she says. “He isn't worried about it.” She puts her head on one side. So does he."}]},
  {late:1,about:['words'],txt:"They're putting out the lamps. She's told you about the bay, and the gray, and the milkman's roan, and she's stopped. “That was all of them,” says Isabel. She's looking at the empty street. “That was a hundred and ninety words. I had to count. I didn't believe it.”",opts:[
    {line:'hundredninety_enough',t:'“Was it too many?”',r:"“That's what I thought YOU'D say,” she says. “I was watching. You only looked at the clock once. It was when I said ‘quarter past.’”"},
    {line:'hundredninety_ten',t:'“Go to two hundred.”',r:"She turns it over. She's got ten. She picks them out one by one. “I'd like,” says Isabel, “to do this again. With you. Please.” She counts on her fingers. “That's ten,” she says, very red."},
    {line:'hundredninety_count',tags:['asks'],note:['wordcount','Used a hundred and ninety words in one evening. Eleven’s usual.'],t:'“How many’s usual?”',r:"“Eleven,” says Isabel. “On a good day. If there's a dog.” She licks the back of her spoon. “I don't run out. I just don't know who to give them to.”"}]}],
 dawn:[
  {about:['horses'],txt:"There's a milk horse up on the drive. He's by himself. He walks to a house, he stops, and he waits. There's a man asleep in the cart. “He knows the whole round,” whispers Isabel. “He's done two streets. He's letting him SLEEP.”",opts:[
    {line:'milkhorse_help',t:'“Come on. We’ll do the bottles.”',r:"You do nineteen houses. You go on your toes. The horse stops, and you run up, and he looks at you, and goes on. When the man wakes up he's at the dairy. He'll never know. She has cream right down her front."},
    {line:'milkhorse_still',t:'Watch. Don’t wake him.',r:"He goes by, clop, clop, not six feet away. He rolls an eye at you both. Isabel puts her finger to her lips. The horse, you'd swear, puts his ear flat."},
    {line:'milkhorse_who',tags:['asks'],note:['milkround','Watched a milk horse do his whole round while the driver slept.'],t:'“Who’s driving who?”',r:"“That's what Mother says about me,” says Isabel. She isn't at all put out. “It's a good question. I think it changes over.”"}]},
  {about:['you'],txt:"Isabel's taken something out of her coat. It's a tin mug. She walks down to the edge, dips it in, and stands there and looks at the sky in it. Then she brings it all the way back up the beach to you, and doesn't spill any.",opts:[
    {line:'skyinmug_look',t:'Look in the mug.',r:"It's pink. It's got one gull. You hold it between the two of you with both heads together, and it shivers when you breathe. “It'll keep for about a minute,” says Isabel."},
    {line:'skyinmug_drink',t:'Drink it.',r:"She gasps. You give it back. “That's all of it,” you say. “It was a bit cold round the edges.” She peers in at the bottom. She's got her sleeve in her mouth."},
    {line:'skyinmug_what',tags:['asks'],note:['tinmug','Takes a tin mug to the lake at dawn, to have a smaller piece of sky.'],t:'“What’s this?”',r:"“It's too big, up there,” she says. “I can't tell where I'm meant to look. So I get some.” She seems to think that everyone must do it."}]},
  {late:1,about:['quiet'],txt:"The sun's up. The city's started. You can hear it from here: a rumble, and then a bell. You see her hear it. You see her begin to go back in.",opts:[
    {line:'gobackin_back',t:'“Not yet. Turn round.”',chk:['acu',9],r:"You stand so that the two of you've got your backs to it. There's just the water. “It's still there,” says Isabel. “I know it's still there.” But her shoulders have come down. “It can wait for me,” she says."},
    {line:'gobackin_shut',t:'“What would you shut off first?”',r:"“The bell,” says Isabel. “Then Mrs. Potter. Then the bell again, in case.” She's cheering up. She gets as far as the Board of Trade."},
    {line:'gobackin_how',tags:['asks'],note:['laylake','Keeps the quiet from the lake to put over the rest of the day.'],t:'“How do you stand it, every day?”',r:"“I put this on top,” she says. She means the lake. She taps her forehead. “I lay it over. You can still hear it, but it's a long way down.”"}]}],
 dance:[
  {about:['quiet'],txt:"Isabel's got her back in the corner and she's gray. “Forty-one,” she says. “There's forty-one windows. I've done them four times.” She's got hold of your cuff. She's not said that she wants to go. She's looking a little to the left.",opts:[
    {line:'fortyone_out',t:'“We’re going.”',r:"You don't ask, and you don't stop for the coats. It's dark out there, and there's a wall, and it's cool. She puts her cheek on it. It's a long time till she says anything. “I hadn't said,” says Isabel. “You just saw.”"},
    {line:'fortyone_front',t:'Stand in front of her, close, with your back to the room.',r:"There's your coat, and there's the wall. There's a small, brown, quiet sort of a place. “That's good,” she says to a button. “That's a stall.” She stays for three more tunes."},
    {line:'fortyone_what',tags:['asks'],note:['windows','Counts the windows when there are too many people.'],t:'“What’s the worst of it?”',r:"She's got to think, and it helps. “The accordion,” says Isabel. “It breathes in.”"}]},
  {about:['horses'],txt:"A big shy man in a leather apron has come over. He's got his cap in his hands. “I shoe your gray, miss,” he says to Isabel. “I never knew you came HERE.” You can see her whole face ease.",opts:[
    {line:'theblacksmith_let',t:'Leave them to it. Fetch three beers.',r:"You can see them from the bar. They've got a chair upside down, and she's showing him something on the leg. She's TALKING. She's using both hands. The polka's going round and round, and she's not even noticed."},
    {line:'theblacksmith_join',t:'“Which foot’s the trouble?”',r:"“Off hind,” they both say. It's an hour. You learn what a clip is, and a quarter crack. When he's gone she says, “You didn't have to ask that.” You tell her that you'd wanted to know."},
    {line:'theblacksmith_dance',tags:['asks'],note:['blacksmith','Is good friends with the blacksmith who shoes her horse.'],t:'“Why don’t you dance with him?”',r:"They both look so frightened that you're sorry you spoke. “No,” says Isabel. “We're friends.”"}]},
  {late:1,about:['quiet'],txt:"You're out on the steps. It's coming through the wall: only the thump of it, the bass, slow and soft. Isabel's foot has started to tap. She looks down at it. “It's a trot,” she says. “From out here, it's just a TROT.”",opts:[
    {line:'justatrot_trot',t:'“Can you do a trot?”',r:"She can. She holds you by the elbows, and off you go, up and down the pavement, in the dark, knees high. A cat gets out of the way. “It's better without the PEOPLE,” calls Isabel."},
    {line:'justatrot_hold',t:'Hold out your hand, and wait.',chk:['ner',9],r:"She looks at it for a verse or so. She puts hers in. You hardly move. You just let it go through the soles of your boots. “Is this it?” she says. “Is this what they're all doing?”"},
    {line:'justatrot_wall',tags:['asks'],note:['throughwall','Likes music best through a wall.'],t:'“You only needed a wall in between.”',r:"“I do, with most things,” says Isabel. She lays her hand flat on the bricks. You can see her feel it come through. “It's nice of them to do it so loudly.”"}]}],
 lecture:[
  {on:'electricity',about:['words'],txt:"The whole hall's looking at her. The professor's got his mouth open. “The HORSES,” he says. “What about the horses, madam?” She's got it ready. She had it all ready in her head. You can see it go.",opts:[
    {line:'thehorses_say',t:'Whisper, “When the wires come down in a storm.”',chk:['acu',10],r:"“When the wires come DOWN,” says Isabel, “in a storm. And it's wet. And they've got iron SHOES on.” There isn't a sound. The professor's gone white. He's writing. “My God,” he says."},
    {line:'thehorses_wait',t:'“Give the lady a moment.”',chk:['ner',10],r:"He does. They all do, four hundred of them. It takes a while. Then it comes: nine words, one after another. They put it in the papers. They get all nine of them right."},
    {line:'thehorses_down',tags:['asks'],note:['ironshoes','Stood up in front of a whole lecture hall, on behalf of the horses.'],t:'“Never mind, sit down.”',r:"She sits down. “They've got iron shoes,” she says to her knees."}]},
  {on:'electricity',about:['quiet'],txt:"He's got a machine with a glass wheel. It goes round, it spits, and there's a smell. Everyone's clapping. Isabel is watching a boy at the side who has to turn the handle. He's got both his ears stuffed with wool. “He hates it,” she says.",opts:[
    {line:'glasswheel_after',t:'“We’ll find him after.”',r:"He's called Albert. He can do seven kinds of bird. He's never told anyone, and he does you all of them behind the curtain with his eyes shut. Isabel's got a nuthatch. They're at it till the caretaker comes."},
    {line:'glasswheel_wool',t:'“That’s sensible, the wool.”',r:"She's got a scrap of it in her hand already. She'd pulled it off her muff. She puts it in, one side and then the other. The whole of her face goes smooth. “OH,” she says, much too loud."},
    {line:'glasswheel_see',tags:['asks'],note:['incorner','Always notices whoever’s standing in the corner.'],t:'“You always spot the one in the corner.”',r:"“That's where I am,” says Isabel. She's still looking at the boy. “You get to know who else is there.”"}]},
  {on:'electricity',late:1,about:['words'],txt:"“He said that it goes through a wire,” says Isabel. You're under the lamps, outside. She's stopped by a pole, and she's got her glove against it. “You could be in Kentucky, and press a key. And someone here would know it. And you wouldn't have to say ANYTHING.”",opts:[
    {line:'pressakey_tap',t:'Tap on the pole. Twice.',r:"She waits. She taps, twice, on her side. You tap three times. You do that for a quarter of an hour. A policeman asks if you've lost something. “No,” she says."},
    {line:'pressakey_what',t:'“What would you send?”',r:"It takes her to the corner. “‘Still here,’” says Isabel. “I'd send it every day. That's all that anybody wants to know.”"},
    {line:'pressakey_pay',tags:['asks'],note:['stillhere','Thinks the telegraph is the best invention there is. You don’t have to say anything.'],t:'“They charge by the word.”',r:"“I'd save a FORTUNE,” she says."}]},
  {on:'fossils',about:['horses'],txt:"He's passing round a foot. It belonged to the first horse, and it was no bigger than a fox. “It had toes,” says Isabel. She's got it in her palm. “Four. It gave them up, one at a time. It wanted to run.”",opts:[
    {line:'hadtoes_tell',t:'“You’ll have to tell your horse.”',chk:['hum',10],r:"“I will,” she says. She thinks about it. “He'll want to sit down.”"},
    {line:'hadtoes_what',t:'“What did it get instead?”',r:"“One good one,” says Isabel. She shows you, on your own hand. It's the middle finger, and the nail's the hoof. “They stand on that. All of them.”"},
    {line:'hadtoes_keep',tags:['asks'],note:['firsthorse','Held the foot of the first horse until it was warm.'],t:'“Do you want it a bit longer?”',r:"She nods. You tell the man beside you that you haven't finished. When she passes it on it's warm."}]},
  {on:'fossils',late:1,about:['quiet'],txt:"“They were here such a long time,” says Isabel, on the steps. “They never said anything.” She's thinking. “And everybody came out to see them.”",opts:[
    {line:'neversaid_good',t:'“They were good company.”',r:"“I said good evening,” she says. “To the big one.” The corner of her mouth goes. “It was easy.”"},
    {line:'neversaid_you',t:'“I came out to see you.”',chk:['cha',10],r:"She looks at her boots. You go down a whole flight. “I said more than they did, though,” says Isabel."},
    {line:'neversaid_like',tags:['asks'],note:['thedrawer','Would rather be the fossil in the drawer that nobody’s opened yet.'],t:'“Would you like that? People looking, and no talking?”',r:"“No,” she says. “I'd like to be the one in the drawer. He said that there's one they haven't opened.”"}]},
  {on:'astronomy',about:['words'],txt:"It's dark, for the slides. “I've been talking,” whispers Isabel. She sounds astonished. “I've been doing it for ten minutes. Did you notice?”",opts:[
    {line:'beentalking_yes',t:'“I noticed.”',r:"“Don't say anything,” she says. “I'll stop.” You don't say anything. She tells you what she'd have called every star that he puts up."},
    {line:'beentalking_more',t:'“Say something else.”',r:"There's a terrible silence. “Now I can't,” says Isabel. Then, a whole planet later: “That one looks like a button.”"},
    {line:'beentalking_why',tags:['asks'],note:['waitingfaces','Finds it easier to talk in the dark. She can’t see anybody waiting.'],t:'“Why’s it easier in here?”',r:"“I can't see anybody waiting,” she says."}]},
  {on:'astronomy',late:1,about:['away'],txt:"“Before there were roads they used that one,” says Isabel. You're walking home, and she's looking up. “It stays still. You'd just go toward it.” She walks into a hydrant.",opts:[
    {line:'staysstill_arm',t:'Give her your arm.',r:"She takes it. She goes the whole way home with her head back. She doesn't look down once, not even for the curbs."},
    {line:'staysstill_which',t:'“Which one is it?”',r:"She shows you. “It isn't the brightest,” says Isabel. “People think that it is. It's only the one that's always there.”"},
    {line:'staysstill_where',tags:['asks'],note:['elevendays','Knows of somewhere that’s eleven days away, on a horse.'],t:'“Where would you go?”',r:"“South,” she says. “And a bit east. It's eleven days, on a horse.” She didn't have to work it out."}]},
  {on:'telephone',about:['words'],txt:"He asked for two people to try it. You've got one end. Isabel's got the other, in the next room, with the door shut. There's nothing at all for a long time. Then there's a nuthatch.",opts:[
    {line:'nuthatch_back',t:'Do one back.',r:"It isn't a good one. There's a small sound on the wire. It's Isabel, laughing. The whole hall hears it, and nobody makes a noise."},
    {line:'nuthatch_hello',t:'“Hello, Isabel.”',r:"“Hello,” she says at once. It's quite loud. “This is easy,” she says. “There's only you.”"},
    {line:'nuthatch_like',tags:['asks'],note:['chairandmop','Liked the telephone. There was a chair, a mop and nobody else.'],t:'“What’s it like in there?”',r:"“There's a chair,” says Isabel. “There's a mop. It's very nice.”"}]},
  {on:'telephone',late:1,about:['quiet'],txt:"“It RINGS,” says Isabel. She's been thinking about it for three streets. “Whenever it likes. In your house. And you don't know who it is, and you have to go and say something.”",opts:[
    {line:'itrings_let',t:'“You could let it ring.”',r:"She stops walking. “Could you?” she says. It hadn't struck her. She's happy the whole way home."},
    {line:'itrings_me',t:'“What if it was me?”',r:"“Do two rings,” says Isabel. “Then stop. Then I'd know.”"},
    {line:'itrings_door',tags:['asks'],note:['bigclock','Hides behind the big clock when there are callers. Her feet show.'],t:'“What do you do about the doorbell?”',r:"“I go behind the big clock,” she says. “It isn't very good. The maid says that I'm out, and they can see my feet.”"}]},
  {on:'arctic',about:['words'],txt:"He's told you about the captain, and the flag, and the ship. “There were forty dogs,” whispers Isabel. “He hasn't said what happened to the dogs.” She's got her hand half up. It's shaking.",opts:[
    {line:'fortydogs_both',t:'Put yours up beside it.',r:"He takes you both. “The DOGS,” you say, together. He puts down his notes. He tells you about one called Major. It takes him a while. He's got to stop in the middle."},
    {line:'fortydogs_later',t:'“He’ll get to it.”',r:"He doesn't. Isabel takes her hand down and sits on it."},
    {line:'fortydogs_ask',tags:['asks'],note:['thedogs','Asked a whole hall what had happened to the dogs.'],t:'“Shall I ask him for you?”',r:"She thinks. “No,” she says. “I'd like it to be me.” It takes her until the very end. “What about the dogs?” says Isabel, to the whole hall."}]},
  {on:'arctic',late:1,about:['quiet'],txt:"“He said that it's so quiet you can hear your own heart,” says Isabel. She's standing still on the pavement with her eyes shut. A wagon goes by. “I can nearly do it.”",opts:[
    {line:'ownheart_still',t:'Stand still with her.',r:"It takes about a minute. There's a cable car, two men singing, and a cat. Then, just for a second, there isn't anything. “THERE,” says Isabel."},
    {line:'ownheart_hands',t:'Put your hands over her ears.',chk:['ner',10],r:"She goes stiff. Then she doesn't. “Oh,” she says, much too loud. “I can hear YOURS.”"},
    {line:'ownheart_gone',tags:['asks'],note:['forthequiet','Would go to the Arctic for the quiet, and come home for the horses.'],t:'“Would you go?”',r:"“For the quiet,” says Isabel. She opens her eyes. “I'd come back for the horses.”"}]}],
 dig:[
  {about:['you'],txt:"Isabel's coming along the shore toward you. She's walking with great care. She's got her two hands cupped. She gets to you, and she opens them, and it's a stone. It's gray, and it's got nothing on it. She looks at you.",opts:[
    {line:'graystone_feel',t:'Take it. Hold it a while.',r:"It's warm. She's had it in her hands since the point. It's got one flat side, where your thumb goes. “Yes,” says Isabel. She's seen that you've found it. She goes off again."},
    {line:'graystone_give',t:'Give her one of yours.',r:"You've got one with a bite out of it. She turns it round a few times. Then she fits it against hers. It doesn't go. She's delighted. “They don't match at all,” she says. She keeps them together."},
    {line:'graystone_what',tags:['asks'],note:['plainstone','Brings you stones. They’re never the pretty ones.'],t:'“What is it?”',r:"“It's a stone,” says Isabel. She waits a moment. “I liked it,” she says."}]},
  {about:['horses'],txt:"There's a hoofprint. It's in the rock. It's small, about as big as a silver dollar, with three toes. The professor says that it's a horse. Isabel's got down flat on her front on the wet stones, in a gray silk skirt, with her nose about two inches off it.",opts:[
    {line:'threetoes_down',t:'Lie down next to her.',r:"You're lying nose to nose with a thing that ran by here before there were any people. “She was in a hurry,” breathes Isabel. “See how it's deeper in front? There was something behind her.” She puts one finger in it. “She got away.”"},
    {line:'threetoes_big',t:'“Don’t tell Ezekiel.”',r:"“He'd be IMPOSSIBLE,” she says into the rock. “He thinks that he's the first.”"},
    {line:'threetoes_ask',tags:['asks'],note:['threetoes','Lay down on wet rock to look at a tiny hoofprint.'],t:'“How do you know it’s a she?”',r:"“I don't,” says Isabel. She thinks. “I'd just like it to have been.” She doesn't get up for a long time."}]},
  {late:1,about:['quiet'],txt:"Everyone's in a ring round the fire, and talking. They've left a space for her. Isabel's looking at it from here, from behind a boulder. “They're nice,” she says. “I know that they are. There's just such a lot of them being it.”",opts:[
    {line:'boulder_bring',t:'Go and fetch two plates back.',r:"You put them on top of the boulder. It makes a good table. You can see the fire from there and you can hear the singing, and there's no one at all that you've got to be nice to. “This is the best seat,” says Isabel."},
    {line:'boulder_five',t:'“Five minutes. Then I’ll have a stone in my boot.”',r:"You go. She sits. She says, “Good evening.” She says, “Yes, thank you.” At five minutes exactly you give a yell. You have to be helped off. “It was a HUGE stone,” says Isabel for days after, to everyone."},
    {line:'boulder_tell',tags:['asks'],note:['fromhere','Likes company, from about thirty feet.'],t:'“You don’t have to like it.”',r:"“I don't?” she says. She settles down against the rock, next to you. “I like that they're there. I like it from here.”"}]}],
 races:[
  {about:['horses'],txt:"Isabel's found the groom. He's sitting on a bucket, and he's got the chestnut's foot in his lap. He's crying. “I TOLD them,” he says. “I told them he was sore.” She's crouched down. She's got her glove off. “There,” she says. She doesn't mean the horse.",opts:[
    {line:'thegroom_owner',t:'“Where’s the owner?”',chk:['cha',11],r:"You find him at the bar. You bring him. You don't raise your voice. She says six words to him, with the hoof in her hand. The chestnut doesn't run again. He's got a field in Lake Forest, and he's fat."},
    {line:'thegroom_water',t:'Go for a bucket of cold water.',r:"You go for nine, in the end. You hold and he pours. She's talking the entire time, very low, to one or the other of them. You couldn't say which. They've both of them stopped shaking."},
    {line:'thegroom_knew',tags:['asks'],note:['chestnut','Saw a racehorse was lame before anyone else did, and went and found his groom.'],t:'“You saw it from up there.”',r:"“So did he,” says Isabel. She's looking at the groom. “He said so. Nobody was listening. He'll think that it was his fault.” She wrings out the cloth. “I'll come tomorrow. I'll tell him again.”"}]},
  {about:['horses'],txt:"They're loading a bay mare onto a wagon. She won't go. There are five men, there's a rope, and there's a lot of shouting. Isabel has watched for as long as she can. She's walked straight in among them. “Stop,” she says. They stop. Nobody knows why.",opts:[
    {line:'baymare_back',t:'Get the men to step back.',r:"“Gentlemen,” you say, “there’s beer.” In a moment there's just her, and the mare, and a lot of trampled straw. She turns her back on it. She just stands there. The mare walks up behind her, and puts her head over her shoulder. They go up the ramp together."},
    {line:'baymare_lamp',t:'Turn the lamp, so there’s light inside the wagon.',chk:['acu',11],r:"“OH,” says Isabel. She's looking at you, not at the horse. “She couldn't see. It was only a black HOLE. I'd not thought of that.” The mare looks in. She goes up as good as gold."},
    {line:'baymare_how',tags:['asks'],note:['wantnothing','Can walk a frightened horse anywhere. She says it’s because she doesn’t want anything.'],t:'“How did you do that?”',r:"“I didn't want anything,” she says when she's back. She's got straw on her. “They can tell. All those men wanted something. I only wanted her to have a think.”"}]},
  {late:1,about:['horses'],txt:"Everyone's gone. There's one gray pony, by the rail, with a child's saddle on. He's been forgotten. Isabel looks at him. She looks at the track: it's a mile, it's empty, it's freshly raked. She looks at you.",opts:[
    {line:'graypony_go',t:'“I’ll keep watch.”',r:"She's got her feet nearly on the ground. She goes round with her skirts up and her hat off and her elbows out, and there's a noise coming across to you. It's her. She's WHOOPING."},
    {line:'graypony_time',t:'Take out your watch.',r:"“Three minutes eleven,” you tell her. She falls off, laughing. He's never been so proud. “Is that good?” says Isabel from the ground. “It’s a record,” you say. “For him.”"},
    {line:'graypony_home',tags:['asks'],note:['pony','Raced a child’s pony round Washington Park when everyone had gone.'],t:'“We’d better take him home.”',r:"It's four miles. You've each got a side. It turns out that there's a small girl at the window, who's cried herself sick. She runs out with one shoe on. She doesn't say a word. She gets hold of Isabel by the skirt."}]}],
 show:[
  {about:['quiet'],txt:"The comic's come down off the stage. He's in the aisle, he's picking on people. He's three rows away. Two. Isabel has got hold of your knee. She's stopped breathing. “And who's THIS lovely lady?” he says.",opts:[
    {line:'thislady_take',t:'“She’s with me, and I’m much funnier.”',chk:['ner',10],r:"You're not. You're up there for ten minutes, with a chicken. You can see her through the lights. She's got both hands over her face, and she's watching you through the gaps. When you get back she doesn't let go of you till State Street."},
    {line:'thislady_shake',t:'Catch his eye. Shake your head.',r:"It's only a small shake. He's quick. He's gone right by without a hitch, and he's got the fat man. “He saw,” says Isabel after a while. “He could've. He didn't.” She claps for him harder than anyone."},
    {line:'thislady_go',tags:['asks'],note:['pickedout','Dreads being picked out of an audience.'],t:'“Go on, say something to him.”',r:"“Good evening,” says Isabel. It's very faint. It gets a laugh. She doesn't know why, and it goes on and on."}]},
  {about:['horses'],txt:"There's a horse on. He counts. “Four and three?” says the man in the spangles. The horse paws the boards seven times. Everybody's amazed. Isabel's leaned forward. “It's the man's eyebrow,” she says in your ear.",opts:[
    {line:'countinghorse_watch',t:'“Show me.”',r:"You watch the eyebrow. It goes up at seven. “He can't add,” she says. “He's just looking at the one person he trusts, to see when to stop.” She sits back. “I think that's harder than adding.”"},
    {line:'countinghorse_try',t:'Raise your eyebrow.',chk:['hum',9],r:"The horse has got to nine. He looks up. He sees you. Fifteen. Twenty-two. The man in the spangles has begun to sweat. “STOP it,” gasps Isabel. She's got her glove in her mouth."},
    {line:'countinghorse_like',tags:['asks'],note:['eyebrow','Worked out how the counting horse does it. He watches the one person he trusts.'],t:'“I do that with you.”',r:"“Do what?” she says. “Watch, to see when to stop.” It's gone dark for the change of scene. She's glad of that. She puts her hand in yours, in the dark, and presses it seven times."}]},
  {late:1,about:['words'],txt:"Isabel's bought the song sheet. It's a cheap one, with a smudge. She's been reading it, on the way out, under every lamp. “I didn't hear the words,” she says. “When he was doing it. There was too much HIM.” She's stopped. “They're good,” says Isabel. “They're sad.”",opts:[
    {line:'songsheet_read',t:'“Read them to me.”',chk:['ner',9],r:"She doesn't sing it. She reads it to you, quite flat, on a corner, with the cabs going by. It's only about a man who's missed a train. By the end there's a woman stopped behind you, with her shopping, in tears."},
    {line:'songsheet_carry',t:'Hold the lamplight for her. Don’t rush.',r:"You strike matches. It's eleven matches to the end of the last verse. She folds it up. “I like it when it's over,” she says, “and I've got it in my hand.”"},
    {line:'songsheet_him',tags:['asks'],note:['songsheet','Buys the song sheet, so she can hear the words later.'],t:'“He did wear a lot of plaid.”',r:"“It was so LOUD,” says Isabel. “I could hear it over the trombone.”"}]}],
 opera:[
  {about:['quiet'],txt:"“There's a mouse,” says Isabel. She's found something to look at. It's on the edge of the Potters' box. It's eating something off a velvet rail, holding it in both hands. She hasn't looked at the way out for ten minutes. “He's got a caramel.”",opts:[
    {line:'themouse_glass',t:'Give her the opera glasses.',r:"She has them on him for the whole of the second act. He's got whiskers. He has a wash. When the tenor dies he stops, he looks up, and goes on chewing. “He's seen it before,” says Isabel."},
    {line:'themouse_tell',t:'“Do we tell the Potters?”',r:"She turns her head, very slowly, until she's looking at you. You've never seen so much joy in so still a face. “No,” says Isabel."},
    {line:'themouse_good',tags:['asks'],note:['operamouse','Watched a mouse in the Potters’ box for a whole act of the opera.'],t:'“Is it easier, with something small to look at?”',r:"“Yes,” she says. She's surprised that you'd know. “I do it with the sky, too. I pick one bird.” She keeps one eye on him. “All that gold. And there's just the one of him, and he's got his supper.”"}]},
  {about:['family'],txt:"Her mother's down there. She's turned right round in the family box. She's looking up at the gallery through a pair of glasses, and her mouth's moving. It's easy to read, even from here. ‘SMILE,’ says Mrs. Crane.",opts:[
    {line:'shesays_smile',t:'Smile at Mrs. Crane yourself, as hard as you can.',r:"You give her all of your teeth. You wave. You hold it for the length of a duet. The glasses have gone down. Isabel's on the floor, under the seat. “I've dropped something,” says a small, choked voice."},
    {line:'shesays_plain',t:'“You needn’t.”',r:"Isabel looks down at her mother. She doesn't smile. She lifts one hand off her knee, and just holds it up, open. It's a moment before the other one goes up, all the way down there. “She used to do that,” says Isabel. “From the door. When she'd put out the lamp.”"},
    {line:'shesays_lean',tags:['asks'],note:['smilenote','Her mother mouths ‘SMILE’ at her across the opera house.'],t:'Lean forward, so you’re in the way.',r:"It's hard to say ‘smile’ to a man's elbow. “She'll get a stiff neck,” Isabel says from behind you. She's settled in there quite comfortably. She stays put until the end of the act."}]},
  {late:1,about:['quiet'],txt:"It's the last act. She's got her eyes closed, and her hands have come up off her knees. You think she's asleep. Then you see that one finger's going. “I've got it,” says Isabel. “If I don't look. If I take away the gold, and the people. There's a man, and he's sorry. That's all it is.”",opts:[
    {line:'takeaway_shut',t:'Shut yours, too.',r:"It goes dark. It goes enormous. There's a man, and he's sorry. When you open them there's a sweeper three rows down, and it's been over for some time. Neither of you had liked to say."},
    {line:'takeaway_sorry',t:'“What’s he sorry for?”',r:"She listens. “He talked,” she says, “and he should've listened. He's only just found out.” She's got one eye open. “It's taken him four hours to say it.”"},
    {line:'takeaway_stay',tags:['asks'],note:['eyesshut','Can only hear the opera with her eyes shut.'],t:'“You stayed for all of it.”',r:"She sits up. She looks for the door, from habit. She looks at the stage. It's got a bare lamp on it now. “I did,” says Isabel. “That's three hours and fifty minutes.” She's never stayed anywhere that long in her life."}]}]
};
SENT_AWAY.isabel={txt:"The butler looks at your clothes and doesn't move aside. Isabel's behind him. She has straw on her skirt. “I don't mind it,” she says. “I look like that by six.” There's a rustle of newspaper from the parlor, and a voice says, “Is it a tradesman?” Isabel sighs. “Father minds it,” she says.",
 sorry:"“Don't be sorry,” says Isabel. “Be clean. It's only for him.” She gives you something. It's a stable brush.",work:"“I can tell,” she says. She takes hold of your hand and turns it over, and looks at the palm, and gives it back. It's the butler who shuts the door.",go:"She watches you all the way to the gate. She'd have done the same thing herself."};
VIEWS.isabel={
 ice:{about:['horses'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. Isabel's sitting where she can see the cab horses through the window. She's telling you about the bay. You've got eleven words so far.",opts:[
   {line:'at_ice_behind',t:'“What about the one behind him?”',r:"“Lazy,” says Isabel. “No. Sad.” That's fourteen."},
   {line:'at_ice_turn',t:'Turn your chair round, so that you can see him too.',r:"He's got one white foot. She hadn't said. “I was getting to it,” says Isabel."},
   {line:'at_ice_melting',t:'“Your ice is melting.”',r:"She looks at it. That's the end of the bay."}]},
 dawn:{about:['quiet'],txt:"The lakefront at dawn, empty and gray and enormous. Isabel hasn't said anything since the car stop. She's smiling, though. You don't think she knows.",opts:[
   {line:'at_dawn_either',t:'Don’t say anything either.',r:"There's a boat, a long way out. She touches your arm, and points. That's all."},
   {line:'at_dawn_smiling',t:'“You’re smiling.”',r:"It goes in at once. A minute later it's back."},
   {line:'at_dawn_matter',t:'“Is something the matter?”',r:"“No,” says Isabel. “I was having a nice time.”"}]},
 lecture:{
  electricity:{about:['horses'],txt:"A packed public lecture on electricity, gaslight hissing overhead. “Will it hurt the horses?” Isabel asks the professor, clearly, into a silence. Nobody had thought of that. It's in the papers the next day.",opts:[
    {line:'at_elec_good',t:'“That was a good question.”',r:"“I said it out loud,” she whispers. She looks quite shaken."},
    {line:'at_elec_answer',t:'Ask him to answer it.',chk:['ner',11],r:"He takes off his spectacles. “I don't know,” he says. Isabel nods. She hadn't thought so."},
    {line:'at_elec_people',t:'“It’s people I’d worry about.”',r:"“People can read the sign,” says Isabel."}]},
  fossils:{about:['horses'],txt:"A packed public lecture on fossils, gaslight hissing overhead. There's a horse on the screen. It's the size of a cat, and it's got toes. Isabel's hand has come up over her mouth.",opts:[
    {line:'at_foss_keep',t:'“Where would you keep it?”',r:"“In my coat,” she says. She's thought about it already."},
    {line:'at_foss_ezekiel',t:'“He’s got a look of Ezekiel.”',chk:['hum',10],r:"She looks for a long time. “It's the ears,” says Isabel."},
    {line:'at_foss_ugly',t:'“It’s rather ugly.”',r:"“It's a BABY,” she says. It's the loudest that you've heard her."}]},
  astronomy:{about:['quiet'],txt:"A packed public lecture on the stars. They've put the lamps out for the slides. Nobody can see anybody. Isabel lets her shoulders down, all the way.",opts:[
    {line:'at_stars_yours',t:'Let yours down too.',r:"You hadn't known that they were up. You sit there in the dark, the pair of you."},
    {line:'at_stars_better',t:'Whisper, “Better?”',r:"“Yes,” says Isabel."},
    {line:'at_stars_wrong',t:'“What’s wrong?”',r:"Up they go again. “Nothing,” she says."}]},
  telephone:{about:['words'],txt:"A packed public lecture on the telephone, gaslight hissing overhead. “You wouldn't have to look at them,” whispers Isabel. “When you talked.” She doesn't seem to have heard anything since.",opts:[
    {line:'at_phone_ring',t:'“I’d ring you up.”',r:"“What would we say?” says Isabel. She's alarmed, and then she isn't. “We needn't say much.”"},
    {line:'at_phone_hang',t:'“And you could hang it up when you’d had enough.”',r:"“Could you?” she says. “Just like that?” She writes it on her program."},
    {line:'at_phone_lonely',t:'“It sounds lonely.”',r:"“Does it?” she says. She'd thought that it sounded lovely."}]},
  arctic:{about:['horses'],txt:"A packed public lecture on the Arctic, gaslight hissing overhead. He's brought one of the dogs. It's asleep under the table. Afterwards Isabel can tell you all about the dog.",opts:[
    {line:'at_arctic_name',t:'“What was his name?”',r:"“Captain,” says Isabel. “He's got a bad ear. He doesn't like the pointer.”"},
    {line:'at_arctic_meet',t:'Take her round to meet him.',chk:['cha',10],r:"He puts his whole head in her lap. She forgets to be shy of the professor."},
    {line:'at_arctic_man',t:'“And what did the man say?”',r:"“He talked,” she says."}]}},
 dance:{about:['quiet'],txt:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Isabel's found the one corner with a wall on both sides of it. Her lips are moving. She's counting the windows.",opts:[
   {line:'at_dance_wall',t:'Stand in front of her.',r:"That's three walls. “Thank you,” says Isabel."},
   {line:'at_dance_many',t:'“How many?”',r:"“Fourteen,” she says. “One's painted on.”"},
   {line:'at_dance_come',t:'“Come and dance.”',r:"“No,” says Isabel. She's lost count."}]},
 dig:{about:['quiet'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. You've each gone along your own bit of beach, heads down, not talking. Every so often she brings you something and goes away again.",opts:[
   {line:'at_dig_bring',t:'Bring her something too.',r:"She looks at it, and nods, and puts it in her left pocket. That's where the good ones go."},
   {line:'at_dig_line',t:'Line up what she’s brought you.',r:"When she comes back she moves one of them over. “Now it's right,” says Isabel."},
   {line:'at_dig_together',t:'“Shouldn’t we stay together?”',r:"“We ARE together,” she says."}]},
 races:{about:['horses'],txt:"Washington Park on race day: silks, dust, ten thousand people shouting. Isabel doesn't see any of them. “The chestnut's sore,” she says. “He shouldn't be running.” He comes in last. She's gone round to find his groom before you've turned your head.",opts:[
   {line:'at_races_after',t:'Go after her.',r:"She's got the chestnut's foot in her lap, and the groom's holding her hat. “Here,” she tells you. “Feel.” She isn't shy at all."},
   {line:'at_races_stewards',t:'Go and tell the stewards.',chk:['ner',11],r:"They listen. He won't be run again this month. “You TOLD them,” says Isabel."},
   {line:'at_races_watch',t:'Stay and watch the next race.',r:"She comes back with straw on her sleeve. “Did you win?” she says politely."}]},
 show:{about:['horses'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Isabel watches the dog, and after a while she watches the man who works the dog. “He's kind to it,” she says. She lets go of the armrest.",opts:[
   {line:'at_show_tell',t:'“How can you tell?”',r:"“It doesn't look at his hands,” says Isabel. “It looks at his face.”"},
   {line:'at_show_tail',t:'“Its tail’s going.”',r:"“The whole time,” she says. “Even when nobody's clapping.”"},
   {line:'at_show_tenor',t:'“The tenor’s good, too.”',r:"“Was there a tenor?” says Isabel."}]},
 opera:{about:['family'],txt:"The opera house: two gallery seats, gilt and velvet far below you. It isn't her family's box. There isn't a door. Isabel's hands are flat on her knees all the same, and her eyes are on the way out.",opts:[
   {line:'at_opera_change',t:'Change seats, so that she’s nearest the way out.',r:"She sits down. She looks at the way out, and then she looks at the stage. “It's got trees,” says Isabel."},
   {line:'at_opera_nobody',t:'“Nobody can see us here.”',r:"“Can't they?” she says. She counts the people who could. It's none."},
   {line:'at_opera_enjoy',t:'“Try to enjoy it.”',r:"“I am trying,” says Isabel."}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.isabel={
 h:[{no:[],txt:"“You're handsome,” says Isabel. A pause. “I'm not looking for that.”"},{no:[],txt:"She looks you over. “You look well enough,” she says. “I don't know your temper yet.”"}],
 c:[{no:[],txt:"“You talk well,” Isabel says. “I'd like to know what you're like when you don't.”"},{no:[],txt:"“I like your company,” she says. It has cost her something to say it. “I don't know yet if I'd like it every day.”"}],
 f:[{no:[],txt:"“You're funny,” says Isabel, not smiling. After a moment: “It's a little loud. Sometimes.”"},{no:[],txt:"The corner of her mouth moves. “That's one thing,” she says. “I'm waiting to see if there's another.”"}],
 none:[{no:[],txt:"“No,” says Isabel. She thinks about it. “I don't know you.”"}]
};
AWAY.isabel={where:()=>'Rides the bridle path in Lincoln Park on Sunday mornings.',
 learn:["ezekiel", "Her horse is an enormous gray named Ezekiel. She watches how he reacts to people."],
 who:"“Isabel Crane,” she says. She puts her hand on the gray's neck. “Ezekiel.” He gets the warmer introduction. She watches to see what he makes of you.",
 end:"Isabel gathers up the reins. She doesn't go yet.",
 bye:"She touches her hat. The horse looks back once.",
 hello:[
   {line:'hello_flat_hand',t:'Hold out your hand, flat, and let him come to it.',r:"He takes his time. He breathes on it. “Hm,” says Isabel. It's a good one."},
   {line:'hello_how_do',t:'“How do you do, Ezekiel.”',r:"He looks at you down the whole length of his nose. “He does very well,” says Isabel."},
   {line:'hello_big_brute',t:'“He’s a big brute, isn’t he?”',r:"Isabel puts her hand over his ear."}],
 spots:{
  "Decoration Day":{corner:'quietpath',first:"The drums have started, over by the road, and a tall woman's walking an enormous gray horse up and down behind the trees with her hand flat on his neck. She's talking to him. It's a longer speech than you'd have guessed.",
   again:"There are drums over by the road. Isabel's walking Ezekiel behind the trees, where it's quieter. She nods you in alongside.",
   opts:[
     {line:'away_walk_quietly',t:'Walk alongside for a while. Don’t say anything.',r:"It's a quarter of a mile before either of you speaks. “Thank you,” says Isabel."},
     {line:'away_the_drums',t:'“Is it the drums?”',r:"“He doesn't know that it's a holiday,” says Isabel. “I've told him twice.”"},
     {line:'away_join_party',t:'“You’re missing the parade.”',r:"She listens to it for a moment. “No,” says Isabel."}]},
  Thanksgiving:{corner:'quietpath',first:"The bridle path's empty, with everyone in at dinner, and the leaves are down. A tall woman comes along it at a walk on an enormous gray horse, with her face turned up and her eyes shut.",
   again:"The bridle path's empty but for Isabel, out on Ezekiel. “There are eleven people in our house,” she says. For her, that's a complaint.",
   opts:[
     {line:'away_wait_there',t:'Step off the path, and wait there.',r:"Ezekiel stops by himself, right in front of you. “He doesn't do that,” says Isabel."},
     {line:'away_quiet_out',t:'“It’s quiet out here.”',r:"“Yes,” says Isabel. She looks at you a second time."},
     {line:'away_at_dinner',t:'“Shouldn’t you be at dinner?”',r:"“They've only just started talking,” she says. “It'll be hours.”"}]}}
};
