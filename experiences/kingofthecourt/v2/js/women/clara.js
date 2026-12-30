/* ---------- Clara ---------- */
const C_TOPICS=[
 {about:['rocks'],no:['away'],txt:"She's on her knees by the water again, arguing with herself over a shell fragment, notebook open on a rock.",opts:[
   {line:'what_do_you_think_it',to:'a',tags:['asks'],note:['notebook','Writes everything down in a little notebook. Her handwriting is tiny.'],t:'“What do you think it is?”',r:"Ten minutes later you know more about Devonian seas than you ever expected to."},
   {line:'hold_her_notebook_out_of',to:'b',t:'Hold her notebook out of the spray.',r:"“Thank you.” She doesn't look up, but she means it."},
   {line:'identify_it_before_she_does',to:'a',t:'Identify it before she does.',chk:['acu',12],r:"She stares at you. “That's... correct. Annoyingly.”"},
   {line:'isnt_this_all_a_bit',to:'b',t:'“Isn’t this all a bit dull?”',r:"“Not to me,” says Clara. She turns back to her rock."}],
  tree:{
   a:{txt:"Clara sits back on her heels. “Everything here was under a warm sea,” she says. “Where that cab is. There'd have been something swimming through it.”",opts:[
     {line:'warmsea_what',t:'“What sort of something?”',r:"She draws it for you in the wet sand. It has a great many legs. “They're all gone,” she says. “Every one. And there's the cab.”"},
     {line:'warmsea_fare',t:'“How much was the fare?”',chk:['hum',10],r:"“Extortionate,” says Clara, without looking up. “They took it in shells.”"},
     {line:'warmsea_see',t:'Look at the cab until you can see the water over it.',r:"You both stand there. “There,” says Clara quietly. “You've got it. I can tell by your face.”"}]},
   b:{txt:"A wave comes in farther than the last one. It gets her boots and her hem and very nearly the notebook. Clara holds the shell up out of the water in both hands.",opts:[
     {line:'wave_pull',t:'Give her your arm up the stones.',r:"“I had it,” she says. She means the shell. She keeps hold of your arm till you're well up the beach."},
     {line:'wave_boots',t:'“Your boots are full.”',r:"She tips one out. There's something in it. She has to sit down and look at that, too."},
     {line:'wave_told',t:'“You might have seen that coming.”',r:"“I'm aware how waves work,” says Clara."}]}}},
 {no:['dawn'],about:['words','mind'],txt:[{no:['away'],txt:"She's reading a newspaper, frowning. “Listen to this. A professor says women's brains are too small for mathematics.”"},
   {no:[],txt:"“There was a professor in the paper this morning,” Clara says, frowning. “He says women's brains are too small for mathematics.”"}],opts:[
   {line:'hes_an_idiot',to:'a',t:'“He’s an idiot.”',r:"“A tenured idiot. The worst kind.”"},
   {line:'so_prove_him_wrong',to:'b',t:'“So prove him wrong.”',r:"“I intend to.” Her chin goes up."},
   {line:'argue_the_professors_side_just',to:'a',t:'Argue the professor’s side, just to see what she does.',chk:['acu',12],r:"She demolishes you in four sentences, and she's grinning the whole time."},
   {line:'well_he_is_a_professor',to:'a',t:'“Well — he is a professor.”',r:"“And you are a fool.”"},
   {line:'tell_him_here',to:'b',tags:['asks'],note:['debate','Loves a good argument. Cannot stand being told what women can do.'],t:'“What would you tell him, if he were here?”',r:"“That I'd be delighted to compare brains,” says Clara. “His on the table. Mine in use.”"}],
  tree:{
   a:{txt:"“He weighed them,” says Clara. “That's his evidence. By that reasoning we should all be taught by a whale.”",opts:[
     {line:'whale_school',t:'“I had one. He taught arithmetic.”',chk:['hum',11],r:"“And did he explain?” she says. “They're often very poor at explaining.”"},
     {line:'whale_write',t:'“You should say that in a letter to them.”',r:"“I've written it,” says Clara. “It's on my desk. I've taken out the rude part and put it back twice.”"},
     {line:'whale_calm',t:'“He’s not worth being cross about.”',r:"“Somebody's daughter will read that at breakfast,” she says. She folds the paper up small."}]},
   b:{about:['school'],txt:"“I've a girl in the third row who can multiply in her head faster than I can write it down,” says Clara. “She'll have seen this. Her father takes the paper.”",opts:[
     {line:'thirdrow_show',t:'“Give her something hard on Monday, in front of everyone.”',r:"“Seventeen times forty-three,” says Clara, with a gleam. “Let him weigh THAT.”"},
     {line:'thirdrow_name',t:'“What’s her name?”',r:"“Ida,” she says. “Remember it. I expect you'll hear it again.”"},
     {line:'thirdrow_father',t:'“Maybe he’ll only read the ball scores.”',r:"“I've been praying for the ball scores,” says Clara."}]}}},
 {when:w=>!hasNote(w,'secret'),no:['dawn'],about:['words'],txt:"She mentions an article in the morning paper on the new electric lights, by a C. W. Hale. She knows it nearly word for word.",opts:[
   {line:'you_wrote_that_didnt_you',to:'a',tags:['asks'],note:['secret','She writes newspaper articles under the pen name C. W. Hale. I must keep it secret.'],t:'“You wrote that, didn’t you.”',chk:['acu',13],r:"She goes white, then pink. “If you tell a soul, I will drown you in the lake.” She is almost smiling."},
   {line:'sounds_like_a_clever_man',to:'b',t:'“Sounds like a clever man.”',r:"Her mouth twitches strangely. “Yes. Very clever.”"},
   {line:'i_skip_the_science_pages',to:'b',t:'“I skip the science pages.”',r:"“Of course you do.”"},
   {line:'you_should_write_for_the',to:'b',t:'“You should write for the papers yourself.”',r:"She looks at you sharply. “...Perhaps I should.”"}],
  tree:{
   a:{txt:"“How did you know?” Clara asks. She's looking round to see who's near. “Nobody knows. My own editor doesn't.”",opts:[
     {line:'howknow_word',t:'“You moved your lips. All the way through it.”',r:"Clara puts a hand to her mouth. “Did I?” she says. “How dreadful. I'll have to learn to be bored by it.”"},
     {line:'howknow_like',t:'“It sounded like you.”',chk:['cha',10],r:"She takes a long time to say anything. “It's meant not to,” says Clara. She doesn't sound sorry."},
     {line:'howknow_safe',t:'“It’s safe with me.”',r:"“It's my whole living,” she says. “It really does have to be.” Then she nods, once."}]},
   b:{txt:"“He makes one mistake,” says Clara carefully. “In the last paragraph. It's very small. I doubt anyone would notice.”",opts:[
     {line:'onemistake_ask',t:'“What is it?”',r:"She tells you. It's about a decimal point. She looks as if she hasn't slept for it."},
     {line:'onemistake_forgive',t:'“I’d forgive him that.”',r:"“Would you?” she says. Her shoulders come down about an inch. “That's generous of you.”"},
     {line:'onemistake_careless',t:'“Careless of him.”',r:"“Yes,” says Clara. “It was.” She looks quite ill."}]}}},
 {about:['you'],no:['away'],txt:"A gust takes her hat clean off and drops it in the shallows.",opts:[
   {line:'wade_in_after_it',to:'a',t:'Wade in after it.',chk:['mig',10],r:"You come back soaked to the knee. She laughs, then thanks you properly."},
   {line:'laugh',to:'b',t:'Laugh.',r:"“Thank you. Very helpful.” She's already wading in."},
   {line:'hold_her_notebook_while_she',to:'b',t:'Hold her notebook while she fetches it.',r:"She hands it to you without hesitation. That seems to mean something."},
   {line:'let_me_get_that_for',to:'b',t:'“Let me get that for you, miss.”',r:"She's already in the water. “I am perfectly capable.”"},
   {line:'hat_often',to:'a',tags:['asks'],note:['practical','Practical to the bone. Has lost four hats to the lake and won’t buy a good one.'],t:'“Does this happen often?”',r:"“I've lost four hats to this lake and one to a goat,” says Clara, wading in. “I've stopped buying good ones.”"}],
  tree:{
   a:{about:['school'],txt:"Clara turns the hat over. There's a very small crab in it. “Hello,” she says to it, in quite a different voice.",opts:[
     {line:'crab_name',t:'“You’ll have to give him the hat now.”',r:"“It suits him better,” says Clara. She lets him down at the edge of the water, and waits until he's gone."},
     {line:'crab_voice',t:'“Is that the voice you use at school?”',r:"“Only for the ones who've been crying,” she says. She hadn't known you'd heard."},
     {line:'crab_pinch',t:'“Careful. They pinch.”',r:"“I'd pinch,” says Clara, “if I'd been in there.”"}]},
   b:{about:['words'],txt:"Without the hat, half her hair has come down. Clara looks for a pin, can't find one, and uses a pencil.",opts:[
     {line:'pencil_good',t:'“I like it like that.”',chk:['ner',10],r:"“It's a number two,” she says. She goes slightly pink. She doesn't take it out."},
     {line:'pencil_write',t:'“What will you write with?”',r:"She reaches up, stops, and has to think. “I hadn't got that far,” says Clara."},
     {line:'pencil_help',t:'Find the pin for her.',r:"It was in your own cuff. Neither of you can account for it. “I'd have to see it happen again,” she says."}]}}},
 {no:['indoors'],about:['school','house'],txt:"She's quiet today. “Mrs. Abernathy says a teacher who keeps company with a man is courting dismissal.”",opts:[
   {line:'then_ill_be_discreet',to:'a',t:'“Then I’ll be discreet.”',r:"“Discreet.” She considers you. “Yes. All right.”"},
   {line:'would_losing_it_be_so',to:'b',t:'“Would losing it be so bad?”',r:"“It's everything I have.” Ice."},
   {line:'what_would_you_do_if',to:'b',tags:['asks'],note:['dismiss','Married women can’t teach. If she couldn’t teach, she’d write.'],t:'“What would you do, if you couldn’t teach?”',r:"A long pause. “Write,” she says at last, as if confessing."},
   {line:'promise_shed_never_have_to',to:'b',t:'Promise she’d never have to give up her work for you.',chk:['cha',12],r:"She looks away for a long time. “People promise that.” But she doesn't say she disbelieves you."}],
  tree:{
   a:{about:['school'],txt:"“It's written down, you know,” says Clara. “No keeping company. No ice cream after eight. There's a clause about ribbons.”",opts:[
     {line:'clause_ribbon',t:'“What have they got against ribbons?”',r:"“Not more than two inches wide,” she says. “Someone sat down and measured that. A grown man.”"},
     {line:'clause_fight',t:'“Somebody ought to change it.”',r:"“Somebody will have to be dismissed first,” says Clara. “I'm trying to work out if I'm brave enough.”"},
     {line:'clause_walk',t:'Walk a good yard away from her.',chk:['hum',10],r:"She lets you do it for about a minute. “That's quite discreet enough,” says Clara. “Come back.”"}]},
   b:{about:['mind'],txt:"“I've eleven dollars and a good coat,” Clara says. “I worked it out last night. I could last until the end of the month. I like to know the figure.”",opts:[
     {line:'elevendollars_same',t:'“I came here with less.”',r:"“And here you are,” says Clara. She thinks it over. “Yes. That's useful. Thank you.”"},
     {line:'elevendollars_coat',t:'“How good is the coat?”',r:"“Four days,” she says. “Five, if I hold my nerve with the pawnbroker.” She's smiling a little."},
     {line:'elevendollars_fine',t:'“It won’t come to that.”',r:"“You can't know that,” says Clara. She sounds more tired than cross."}]}}},
 {no:[],about:['school'],txt:"“A boy in my class asked me where the dark goes when I light the lamp,” says Clara. “I've been thinking about it since Wednesday.”",opts:[
   {line:'dark_what_say',to:'a',t:'“What did you tell him?”',r:"“That it was an excellent question,” she says. “Which is what one says when one hasn't an answer.”"},
   {line:'dark_guess',to:'a',t:'“Under the desks.”',chk:['hum',10],r:"“That was his theory as well,” says Clara. “He'd looked.”"},
   {line:'dark_nowhere',to:'c',t:'“It doesn’t go anywhere. It’s only where the light isn’t.”',chk:['acu',11],r:"She stops. “That's very good,” she says. “That's better than what I had.”"},
   {line:'dark_who',to:'b',tags:['asks'],note:['samuel','Has a pupil called Samuel Beck, who is six and asks very good questions.'],t:'“Which boy was it?”',r:"“Samuel Beck,” says Clara. “He's six. He delivers coal with his father before school.”"}],
  tree:{
   a:{txt:"“The others laughed at him,” she says. “I had them all stay in and write down a question of their own. It was very quiet. Hardly anyone had one.”",opts:[
     {line:'others_worst',to:'a2',t:'“What was the worst one?”',r:"“‘Is Miss Whitfield old?’” says Clara."},
     {line:'others_fair',to:'a2',t:'“That was well done.”',r:"“It was a punishment,” she says. “I'm only pleased with it afterward.”"},
     {line:'others_hard',to:'z',t:'“They’re only children.”',r:"“They're only children now,” says Clara. “That's when you have to do it.”"}]},
   b:{txt:"“He'll leave at twelve,” says Clara. “They all leave at twelve. There isn't a thing the matter with their heads. It's the rent.”",opts:[
     {line:'twelve_you',to:'b2',t:'“Can you do anything?”',r:"“I lend them books,” she says. “I've lost thirty-one. I don't ask for them back.”"},
     {line:'twelve_later',to:'z',t:'“He’ll have had you till then.”',chk:['cha',11],r:"Clara doesn't say anything for a moment. “Yes,” she says. “I suppose that's what I'm for.”"},
     {line:'twelve_way',to:'z',t:'“That’s the way of the world.”',r:"“It's the way of Illinois,” she says. “One could write to them.”"}]},
   c:{txt:"“So it was never there,” says Clara. “I was afraid of it till I was nine. I had a candle, and a list of everything in the room.”",opts:[
     {line:'neverthere_list',to:'c2',t:'“What was on the list?”',r:"“One chair. One wardrobe. One coat,” she says. “It was generally the coat.”"},
     {line:'neverthere_still',to:'c2',t:'“Are you still afraid of it?”',r:"“No,” says Clara. Then: “I've kept the candle.”"},
     {line:'neverthere_you',to:'z',t:'“You? Afraid of the dark?”',r:"“I was small,” she says. “It was a very large wardrobe.”"}]},
   c2:{txt:"“It's a good answer for me,” she says. “I'm not sure it is for a small boy. He'll say, ‘Then what was I looking at?’”",opts:[
     {line:'smallboy_say',to:'z',t:'“What would you say to that?”',r:"“I haven't the least idea,” says Clara. She looks thoroughly pleased about it."},
     {line:'smallboy_nothing',to:'z',t:'“Nothing. That’s the answer.”',r:"“‘Nothing, Miss Whitfield,’” she says, in a small boy's voice. “They say that all day long.”"},
     {line:'smallboy_only',to:'z',t:'“He’s only a boy.”',r:"“He's a boy who ASKED,” says Clara."}]},
   a2:{txt:"“Go on, then,” says Clara. “It isn't fair unless you do it too. One question you'd really like answered.”",opts:[
     {line:'yourq_you',to:'z',t:'“What do you think about when you’re walking home?”',r:"“Supper,” she says promptly. Then: “That isn't all of it.” She doesn't tell you the rest, but she's smiling."},
     {line:'yourq_birds',to:'z',t:'“How do birds know when to leave?”',r:"“Nobody knows,” says Clara, with great satisfaction. “Isn't that marvelous? Nobody has the least idea.”"}]},
   b2:{txt:"“I wrote my name in the front of every one of them,” she says. “I like to think of someone finding it in fifty years, under a bed in Omaha.”",opts:[
     {line:'omaha_read',to:'z',t:'“And reading it.”',r:"“And ARGUING with it,” says Clara. “I leave notes in the margins.”"},
     {line:'omaha_why',to:'z',t:'“Why Omaha?”',r:"She thinks. “It seemed far enough,” she says. “I've nothing against Omaha.”"}]},
   z:{txt:"“I'll have to tell that boy something on Monday,” says Clara. “He'll ask. He doesn't forget.”",opts:[
     {line:'monday_show',t:'“Blow out the lamp and let him look.”',r:"“Let him look,” she says slowly. “Yes. Why should I be the one to tell him?”"},
     {line:'monday_dontknow',t:'“Tell him you don’t know.”',r:"“In front of forty children,” says Clara. She thinks about it. “It would do them good.”"},
     {line:'monday_desks',t:'“Tell him it goes under the desks.”',r:"“I'm paid to discourage that sort of thing,” she says. You don't think she will."}]}}},
 {no:['watching','dance'],about:['words'],txt:"“My brother has written,” says Clara. “He's finished college. He wants to know if I think he should sell the books.”",opts:[
   {line:'books_yours',to:'a',t:'“Were they yours too?”',r:"“I read them first,” she says. “He'd bring them home, and I'd have them until he noticed.”"},
   {line:'books_buy',to:'b',t:'“Tell him to send them to you.”',r:"“I have,” says Clara. “I've told him I'll pay for the crate. I've told him twice.”"},
   {line:'books_what_study',to:'b',tags:['asks'],note:['brother','Has a brother in Massachusetts who went to college. She did his Greek for him.'],t:'“What did he study?”',r:"“Greek,” she says. “He hated every hour of it. I used to do his verbs.”"},
   {line:'books_proud',to:'a',t:'“You must be proud of him.”',r:"“I must, mustn't I?” says Clara. She's looking at the letter as if it were in Greek."}],
  tree:{
   a:{txt:"“There was money for one of us,” she says. “It wasn't a decision. Nobody decided it. It was just mentioned one day at dinner, as if it had already happened.”",opts:[
     {line:'oneofus_wrong',to:'a2',t:'“It should have been you.”',r:"“It should have been both,” says Clara. But her face has changed."},
     {line:'oneofus_said',to:'a2',t:'“What did you say?”',r:"“I asked for the potatoes,” she says. “I've thought of a good many better things since.”"},
     {line:'oneofus_usual',to:'z',t:'“That’s how most families do it.”',r:"“Yes,” says Clara. “I've noticed that.”"}]},
   b:{txt:"“He's a kind man,” says Clara. “He sells insurance. He tells everyone his sister is the clever one. I could shake him.”",opts:[
     {line:'clever_meant',to:'b2',t:'“He might mean it.”',r:"“He does mean it,” she says. “That's what is so annoying.”"},
     {line:'clever_is',to:'b2',t:'“Is he right?”',r:"“Of course he's right,” says Clara."},
     {line:'clever_insurance',to:'z',t:'“There’s good money in insurance.”',r:"“So he tells me,” she says. “At length.”"}]},
   a2:{txt:"“So I read what he read, a week behind him,” says Clara. “And when I'd come to the end of it, I bought a ticket to Chicago. It was the farthest I could afford.”",opts:[
     {line:'ticket_glad',to:'z',t:'“I’m glad it wasn’t cheaper to go to Omaha.”',r:"She laughs, properly. “So am I,” she says. “I hadn't looked into it.”"},
     {line:'ticket_afraid',to:'z',t:'“Were you afraid?”',r:"“All the way to Buffalo,” says Clara. “Then I got interested.”"}]},
   b2:{txt:"“I'm going to tell him to keep three,” she says. “The three he actually read. It won't take him long to choose.”",opts:[
     {line:'three_which',to:'z',t:'“Which three would you keep?”',r:"She's quiet for so long that you think she hasn't heard. “I'd have to hide the rest,” says Clara."},
     {line:'three_shelf',to:'z',t:'“You’ll need a bigger shelf.”',r:"“I've measured,” she says. “They'll go under the bed. I can sit up on them if I lose the mattress.”"}]},
   z:{txt:"Clara folds the letter along the old lines. “I'll write to him tonight,” she says. “I always start off cross, and by the second page I'm not.”",opts:[
     {line:'letter_second',t:'“Send him only the second page.”',r:"“That's rather wise,” she says. She's going to do it."},
     {line:'letter_first',t:'“Send the first one. It sounds better.”',chk:['hum',11],r:"“It's MUCH better,” says Clara. “It has footnotes.”"},
     {line:'letter_miss',t:'“You miss him.”',r:"“Don't be ridiculous,” she says. A moment later: “A little. On Sundays.”"}]}}},
 {no:[],about:['school'],txt:"“I'm being inspected on Friday,” says Clara. “A man from the school board will sit at the back and count how many times I smile.”",opts:[
   {line:'inspect_how_many',to:'a',t:'“How many is right?”',r:"“Four,” she says. “I've read the form. More than four is ‘familiar.’”"},
   {line:'inspect_worried',to:'b',t:'“Are you worried?”',r:"“No,” says Clara. Then: “I've had my dress pressed. Make of that what you like.”"},
   {line:'inspect_know_job',to:'a',t:'“Has he ever taught?”',r:"“He's in lumber,” she says."},
   {line:'inspect_for',to:'b',tags:['asks'],note:['inspector','The school board sends a man to watch her teach. He counts how often she smiles.'],t:'“What does he want to see?”',r:"“Straight rows,” says Clara. “He'll look at the rows and he won't look at the slates. I could be teaching them to pick locks.”"}],
  tree:{
   a:{txt:"“Last year he wrote that I was ‘adequate, but inclined to explain,’” says Clara. “I've had it framed. In a manner of speaking.”",opts:[
     {line:'adequate_explain',to:'a2',t:'“Inclined to explain what?”',r:"“EVERYTHING,” she says. “That was the trouble. He wanted them told, and not told why.”"},
     {line:'adequate_laugh',to:'a2',t:'Try not to laugh.',r:"You fail. “You may,” says Clara kindly. “I did, after about a month.”"},
     {line:'adequate_fair',to:'z',t:'“Adequate isn’t so bad.”',r:"“It is four points above ‘poor,’” she says."}]},
   b:{txt:"“If he takes against me, I'm out by Christmas,” says Clara. “One form. I've kept that room warm for three winters, and I bought the chalk.”",opts:[
     {line:'form_unfair',to:'b2',t:'“That’s wrong.”',r:"“Yes,” she says. “It's a relief to hear someone say so without a ‘but.’”"},
     {line:'form_children',to:'b2',t:'“What would the children say about you?”',r:"“That I once stood on the desk to be Vesuvius,” says Clara. “He's not to hear about that.”"},
     {line:'form_smile',to:'z',t:'“Just smile, and he’ll be happy.”',r:"“He wants four,” she says. “It's on the form.” She isn't smiling now."}]},
   a2:{txt:"“I've planned the lesson,” she says. “The rivers of Illinois. Nothing whatever can go wrong with a river.”",opts:[
     {line:'rivers_flood',to:'z',t:'“They flood.”',chk:['hum',10],r:"Clara looks at you with her lips pressed together. “Not on Friday,” she says."},
     {line:'rivers_why',to:'z',t:'“Explain them. All of them. As much as you like.”',r:"“And be adequate?” she says. She's sitting up very straight. “Yes. I think I shall.”"}]},
   b2:{txt:"“I've been offered a post where they don't inspect,” says Clara. “In Iowa. It's a very good school. It's in the middle of a field.”",opts:[
     {line:'iowa_want',to:'z',t:'“Do you want it?”',r:"“I want the not being inspected,” she says. “I don't want the field.”"},
     {line:'iowa_stay',to:'z',t:'“I hope you won’t take it.”',chk:['ner',10],r:"Clara straightens her spectacles. “I hadn't been going to,” she says. “But I'm interested to hear it.”"}]},
   z:{txt:"“Wish me a dull Friday,” says Clara.",opts:[
     {line:'friday_dull',t:'“I wish you the dullest Friday in Illinois.”',r:"“Thank you,” she says. “That's the nicest thing anyone's wished me this week.”"},
     {line:'friday_him',t:'“I hope he learns something.”',r:"“Oh,” says Clara. “Oh, I'd like that.”"},
     {line:'friday_ask',t:'“Tell me how it goes.”',r:"“You'll get the full account,” she says. “With figures.”"}]}}},
 {no:['indoors'],about:['house'],txt:"“Mrs. Abernathy has a new lodger,” says Clara. “A Mr. Tibbs. He's in hymnals, and he's in my chair. He thinks I need looking after.”",opts:[
   {line:'tibbs_do',to:'a',t:'“Do you?”',r:"“I need my chair back,” she says. “He's been sitting in it since Monday.”"},
   {line:'tibbs_jealous',to:'b',t:'“Should I be worried about Mr. Tibbs?”',r:"“He hums,” says Clara. “I think you're safe.”"},
   {line:'tibbs_how',to:'a',tags:['asks'],note:['tibbs','There’s a lodger called Mr. Tibbs who tries to look after her. She hates it.'],t:'“What does he do?”',r:"“He cuts up my meat,” she says. “He reached over and did it. I was reading.”"},
   {line:'tibbs_kind',to:'b',t:'“He sounds kind.”',r:"“He is kind,” says Clara gloomily. “One can't do a thing about it.”"}],
  tree:{
   a:{txt:"“He told me the lamp was bad for me,” she says. “So I explained the lamp to him. It took an hour. He's gone rather quiet.”",opts:[
     {line:'lamphour_poor',to:'a2',t:'“Poor Mr. Tibbs.”',r:"“He asked!” says Clara. Then, fairly: “He didn't ask.”"},
     {line:'lamphour_me',to:'a3',t:'“Explain it to me.”',r:"She does. It takes some time. You know a great deal about wicks. She's shining."},
     {line:'lamphour_right',to:'z',t:'“He’s got a point about your eyes.”',r:"“They're my eyes,” she says."}]},
   b:{txt:"“He proposed on Tuesday,” says Clara. “Over the soup. I'd said it wanted salt, and I think he took it as encouragement.”",opts:[
     {line:'soup_said',to:'b2',t:'“What did you say?”',r:"“I passed him the salt,” she says. “I couldn't think of anything else to do.”"},
     {line:'soup_salt',to:'b2',t:'“I’ll be careful what I say about soup.”',chk:['hum',11],r:"“Do,” says Clara. “It's binding, evidently.” She has to take off her spectacles."},
     {line:'soup_steady',to:'z',t:'“You could do worse than hymnals.”',r:"“One can always do worse,” she says. “It isn't much of a recommendation.”"}]},
   a2:{txt:"“People keep offering to take things off me,” says Clara. “My bag. My work. My arm. I'd only like to be asked if it's heavy.”",opts:[
     {line:'heavy_is',to:'z',t:'“Is it heavy?”',r:"She looks down at the bag. “It is, actually,” she says. She lets you have one handle, and keeps the other."},
     {line:'heavy_noted',to:'z',t:'“I’ll ask.”',r:"“Thank you,” says Clara. “That's all there is to it. You'd be surprised how few people can manage it.”"}]},
   a3:{txt:"“Nobody asks about the wick,” says Clara. “They ask me if I'm tired.”",opts:[
     {line:'wick_tired',to:'z',t:'“Are you tired?”',r:"“I was,” she says."},
     {line:'wick_oil',to:'z',t:'“You never said what happens when the oil runs low.”',r:"“I was hoping you'd ask,” says Clara. It takes another ten minutes."}]},
   b2:{txt:"“I told him no as kindly as I could,” she says. “I gave him three reasons. He's asked if he may have them in writing.”",opts:[
     {line:'reasons_first',to:'z',t:'“What was the first reason?”',r:"“That I don't like him,” says Clara. “I put it better than that.”"},
     {line:'reasons_kind',to:'z',t:'“It’s good of you to give him reasons.”',r:"“I'd want them,” she says simply."}]},
   z:{txt:"“And he's still in my chair,” says Clara. “I shall have to learn to like the other one.”",opts:[
     {line:'chair_fight',t:'“Get there first tomorrow.”',r:"“At six,” she says. “With the atlas.” Mr. Tibbs doesn't know what's coming."},
     {line:'chair_share',t:'“Come and sit with me instead.”',chk:['cha',10],r:"“That,” says Clara, “is a much better chair.” She hears what she's said, and looks at something else."},
     {line:'chair_like',t:'“What’s wrong with the other one?”',r:"“It faces Mr. Tibbs,” she says."}]}}},
 {no:['alone'],about:['mind','you'],txt:"“Do you change your mind?” says Clara. “I ask everyone. Most people say yes, and then can't think of a time.”",opts:[
   {line:'mind_chicago',to:'a',t:'“About this city. I hated it for a month.”',r:"“And what did it?” she says. She really wants to know."},
   {line:'mind_no',to:'b',t:'“No.”',r:"“That's honest,” says Clara. “It's alarming. But it's honest.”"},
   {line:'mind_you',to:'b',tags:['asks'],note:['glaciers','Enjoys finding out she was wrong. She was wrong about glaciers for six years.'],t:'“When did you last do it?”',r:"“Tuesday,” she says. “It was wonderful.”"},
   {line:'mind_about_you',to:'a',t:'“About you. I thought you were fierce.”',r:"“I AM fierce,” says Clara. “What changed it?”"}],
  tree:{
   a:{txt:"“I like to know what does it,” she says. “It's hardly ever a good argument. I'd like it to be. It's generally that somebody was kind, or it rained.”",opts:[
     {line:'whatdoes_yes',to:'a2',t:'“For me it was a person.”',r:"“It generally is,” says Clara. “I've had to put it in as a separate column.”"},
     {line:'whatdoes_breakfast',to:'a2',t:'“For me it was a good breakfast.”',r:"She laughs. “Never argue with a man before eight,” she says. “I ought to write that down.” She does."},
     {line:'whatdoes_silly',to:'z',t:'“People ought to use their heads.”',r:"“They ought,” she says. “I've met them, though.”"}]},
   b:{txt:"“On Tuesday I found out I'd been wrong about glaciers,” says Clara. “For six years! I'd TAUGHT it. There are two hundred children in Chicago who are wrong about glaciers, and it's my doing.”",opts:[
     {line:'glacier_write',to:'b2',t:'“Will you tell them?”',r:"“I've told the ones I could find,” she says. “I stopped one in the street. He's a butcher now.”"},
     {line:'glacier_harm',to:'b2',t:'“How were you wrong?”',r:"She shows you, with your hat and your watch. People turn round to look."},
     {line:'glacier_nobody',to:'z',t:'“I don’t suppose it matters much.”',r:"“It matters to the glaciers,” says Clara."}]},
   a2:{txt:"“I changed my mind about you,” says Clara. “I'd put you down as a man who'd nod.”",opts:[
     {line:'nod_nod',to:'z',t:'Nod.',chk:['hum',10],r:"She tries very hard to look severe. “I'll change it back,” she says."},
     {line:'nod_when',to:'z',t:'“When did it change?”',r:"“The first time you told me I was wrong,” says Clara. “I went home extremely cheerful.”"}]},
   b2:{txt:"“I worry sometimes about what I'm wrong about now,” she says. “It must be something. It feels exactly the same as being right.”",opts:[
     {line:'wrongnow_tell',to:'z',t:'“I’ll tell you if I see it.”',r:"“Would you?” says Clara. “At once? Not after thinking about how to put it?” You say at once."},
     {line:'wrongnow_same',to:'z',t:'“That’s a frightening thought.”',r:"“Isn't it?” she says. She looks delighted."}]},
   z:{txt:"“I ask people if they change their minds,” says Clara, “because I couldn't be long with someone who doesn't.”",opts:[
     {line:'minds_try',t:'“I’ll work on it.”',r:"“You've made a start,” she says."},
     {line:'minds_wrong',t:'“And if I change it about that?”',chk:['acu',11],r:"“That's circular,” says Clara, with real admiration."},
     {line:'minds_weather',t:'“What did it, the last time you changed somebody’s?”',r:"“It was raining,” says Clara. She laughs. “I had the umbrella.”"}]}}},
 {no:['indoors','races'],about:['words'],txt:"“I'm reading a novel,” says Clara, as if it were a cold. “It was the only thing left in the house. I'm trying not to get attached.”",opts:[
   {line:'clanovel_too_late',to:'a',t:'“Is it too late?”',r:"“There's a dog in it,” she says. “I've read ahead to see that it's all right.”"},
   {line:'clanovel_why_not',to:'a',t:'“What’s wrong with being attached?”',r:"“They're not TRUE,” says Clara. “I was up till one over a person who doesn't exist.”"},
   {line:'clanovel_borrow',to:'b',t:'“I’ll lend you something with facts in it.”',r:"“Would you?” she says. “Not yet. I've forty pages to go.”"},
   {line:'clanovel_like',to:'b',tags:['asks'],note:['almanac','Read the almanac as a child, and learned the tides by heart.'],t:'“What did you read as a child?”',r:"“The almanac,” says Clara. “I knew the tides for Boston. We were sixty miles from the sea.”"}],
  tree:{
   a:{txt:"“The heroine's a fool,” says Clara. “She's been told where the letter is by three separate people. I said so. Out loud. Mrs. Abernathy came up.”",opts:[
     {line:'heroine_letter',to:'a2',t:'“Where’s the letter?”',r:"“In the CLOCK,” she says. “Anyone could see it was in the clock.”"},
     {line:'heroine_shout',to:'a2',t:'“You were shouting at a book.”',chk:['hum',10],r:"“I was advising it,” says Clara."},
     {line:'heroine_mock',to:'z',t:'“And you a teacher.”',r:"“Yes,” she says. “It's a disease, I believe. It wears off.”"}]},
   b:{txt:"“There's something in how this novel's done,” says Clara, frowning. “She tells you almost nothing about the man, and I'd know him if he came in. I can't see where she's put it.”",opts:[
     {line:'how_done_look',to:'b2',t:'“It’s in what he doesn’t say.”',chk:['acu',11],r:"She stops on the spot. “Say that again,” says Clara. She's looking for her pencil."},
     {line:'how_done_read',to:'b2',t:'“Read me the bit.”',r:"She reads you a page. She does it very flatly, and then, about halfway down, she doesn't."},
     {line:'how_done_only',to:'z',t:'“It’s only a story.”',r:"“That's what I'd have said,” she says. “Last week.”"}]},
   a2:{txt:"“I'll tell you the worst,” says Clara. “The letter's in the clock, and I didn't want it to be. I wanted her to have been right to wait.”",opts:[
     {line:'wait_soft',to:'z',t:'“That’s not foolish.”',r:"“It's not like me,” she says. She sounds more interested than sorry."},
     {line:'wait_tell',to:'z',t:'“I won’t tell the school board.”',r:"“They'd put it on the form,” says Clara. “‘Inclined to novels.’”"}]},
   b2:{txt:"“It's the same work, really,” she says. “You leave things out, until what's left stands up by itself. I'd thought only we did that.”",opts:[
     {line:'same_work',to:'z',t:'“Who’s ‘we’?”',r:"“People who write things down,” says Clara. She changes the subject to the weather. She's not good at it."},
     {line:'same_true',to:'z',t:'“Then it’s true after all.”',r:"“Bother,” says Clara. “I think it may be.”"}]},
   z:{about:['words','rocks'],txt:"“I finish it tonight,” she says. “And after that I'm going back to rocks.”",opts:[
     {line:'rocks_miss',t:'“You’ll miss them all.”',r:"“I shan't,” says Clara. She shall."},
     {line:'rocks_talk',t:'“Tell me how it ends.”',r:"“Would you like to be surprised, or informed?” she says. You can see she hopes you'll say informed."},
     {line:'rocks_another',t:'“I’ll find you another.”',r:"“Don't you dare,” says Clara. Then: “Is there one with a railway in it?”"}]}}},
 {no:[],about:['mind'],txt:"“I'm learning to ride a bicycle,” says Clara. “I've read two books about it. I understand it perfectly. I can't do it at all.”",opts:[
   {line:'bicycle_hold',to:'a',t:'“Shall I hold the seat?”',r:"“You'd have to promise not to let go,” she says. “And then you'd have to let go. That's how it's done. I've read about it.”"},
   {line:'bicycle_fell',to:'a',t:'“How many times have you fallen off?”',r:"“Eleven,” says Clara. “I'm keeping a chart. It's not improving, but it's very clear.”"},
   {line:'bicycle_ladies',to:'b',t:'“Is it allowed, for a teacher?”',r:"“It isn't mentioned,” she says. “I looked. I didn't draw their attention to it.”"},
   {line:'bicycle_why',to:'b',tags:['asks'],note:['bicycle','Is teaching herself to ride a bicycle, so she can go where she likes.'],t:'“Why do you want to?”',r:"“It's four miles to the good quarry,” says Clara. “I could be there and back by dinner. I wouldn't have to ask anyone.”"}],
  tree:{
   a:{txt:"“It's perfectly simple,” she says. “You fall to the left, so you steer to the left. It's the body that won't believe it.”",opts:[
     {line:'believe_shut',to:'a2',t:'“Try not thinking about it.”',chk:['hum',10],r:"“I don't know how that's done,” says Clara."},
     {line:'believe_far',to:'a2',t:'“Look where you’re going, not at the wheel.”',chk:['acu',11],r:"“That's not in either book,” she says. She's already seeing it. “That's VERY good.”"},
     {line:'believe_stop',to:'z',t:'“You could always take the cable car.”',r:"“It doesn't go to the quarry,” says Clara patiently."}]},
   b:{txt:"“There was a man at the corner who shouted that I'd never be able to have children,” she says. “From a bicycle. I'd gone eight feet.”",opts:[
     {line:'eightfeet_what',to:'b2',t:'“What did you say?”',r:"“I had nothing to say,” says Clara. “I was steering.”"},
     {line:'eightfeet_good',to:'b2',t:'“Eight feet’s good.”',r:"“It IS good,” she says. “It's the farthest I'd been.” No one else had said that."},
     {line:'eightfeet_look',to:'z',t:'“You must have looked a sight.”',r:"“I expect I did,” says Clara. She changes her bag to the other arm."}]},
   a2:{txt:"“You haven't told me what you think of it,” she says. “A teacher, on a bicycle.” She's watching your face.",opts:[
     {line:'undignified_brave',to:'z',t:'“I think it’s brave.”',r:"“It's only a bicycle,” says Clara. She's very pleased."},
     {line:'undignified_very',to:'z',t:'“It’s undignified. I’d like to see it.”',r:"“You may,” she says, “if you bring the arnica.”"}]},
   b2:{txt:"“I finished up in a hedge,” says Clara. “I sat there for a bit, and I thought: I could go anywhere. As soon as I can turn right.”",opts:[
     {line:'turnright_first',to:'z',t:'“Where would you go first?”',r:"“The quarry,” she says. “And then west, I think. To see the edge of something.”"},
     {line:'turnright_left',to:'z',t:'“You could go left the whole way round.”',r:"Clara considers it as geometry. “One would get there,” she says."}]},
   z:{about:['house'],txt:"“If you tell Mrs. Abernathy,” says Clara, “I'll deny it. She thinks the bruises are from chess.”",opts:[
     {line:'bruises_chess',t:'“From chess? And she believed that?”',r:"“She said it didn't surprise her,” says Clara."},
     {line:'bruises_quiet',t:'“I won’t say a word.”',r:"“I know you won't,” she says. She sounds as if she's only just noticed that she knew it."},
     {line:'bruises_careful',t:'“Mind yourself, all the same.”',r:"“I'm using a pillow,” says Clara. “Don't ask where.”"}]}}},
 {no:['watching','dance','races','dig'],about:['mind','you'],txt:"“I have a free hour on Thursdays,” says Clara. “A whole one. I've had it for a month, and I still don't know what to do with it.”",opts:[
   {line:'freehour_what',to:'a',t:'“What have you tried?”',r:"“Resting,” she says. “I lay down. I was up again in four minutes. I'd thought of something.”"},
   {line:'freehour_nothing',to:'b',t:'“Do nothing with it.”',r:"“What, exactly?” says Clara. She has her pencil out."},
   {line:'freehour_me',to:'c',t:'“Spend it with me.”',chk:['ner',10],r:"“I'd thought of that,” she says. “I was waiting to see if you would.”"},
   {line:'freehour_when_small',to:'a',tags:['asks'],note:['field','Was happiest as a child lying in a field, counting things.'],t:'“What did you do with an hour when you were small?”',r:"“I lay in a field and counted things,” says Clara. “I was a very happy child. I don't think anyone knew.”"}],
  tree:{
   a:{txt:"“An empty hour feels like stealing,” she says. “If I'm not doing something, I think someone will come in and ask me what I'm for.”",opts:[
     {line:'whatfor_me_too',to:'a2',t:'“I know that feeling.”',r:"“Do you?” says Clara. “I thought it was only teachers.”"},
     {line:'whatfor_answer',to:'a2',t:'“What would you tell them?”',r:"“That I'm on my way somewhere,” she says. “It's what I always say. I'm generally not.”"},
     {line:'whatfor_busy',to:'z',t:'“It’s good to keep busy.”',r:"“So they say,” says Clara. She looks rather tired."}]},
   b:{txt:"“When I stop,” says Clara, “it all comes in at once. Everything I've put off thinking about. It's like opening the hall cupboard.”",opts:[
     {line:'cupboard_what',to:'b2',t:'“What’s in the cupboard?”',r:"“An umbrella,” she says. “My father's voice. Whether I left the stove on.” She tries to smile."},
     {line:'cupboard_shut',to:'b2',t:'“Lean on the door.”',chk:['hum',11],r:"“I DO lean on it,” says Clara. “I've been leaning on it since 1881. There's an umbrella sticking out.”"},
     {line:'cupboard_tidy',to:'z',t:'“You think too much.”',r:"“Yes,” she says. “I'd hoped you wouldn't say that.”"}]},
   c:{txt:"“I ought to warn you,” says Clara. “I'm no good at doing nothing. I've had no practice.”",opts:[
     {line:'nopractice_now',to:'a2',t:'“We could practice now.”',r:"“Now?” she says. She folds her hands, and waits for it to start."},
     {line:'nopractice_walk',to:'a2',t:'“We could walk, and not go anywhere.”',r:"“Where to?” says Clara. Then: “Oh. I see. Nowhere.”"},
     {line:'nopractice_work',to:'z',t:'“Bring your work with you.”',r:"“I would, too,” she says. “I'd bring forty slates.” She doesn't sound as if she wants to."}]},
   a2:{txt:"Clara looks at her watch. “I've done four minutes of nothing at all,” she says. “That's my record. Shall we see?”",opts:[
     {line:'wall_sit',to:'z',t:'Sit, and don’t say anything.',r:"She lasts nine. You know, because she tells you. She hadn't thought of anything at all."},
     {line:'wall_count',to:'z',t:'“You can count things, if it helps.”',r:"She picks something, and won't tell you what. She gets to twenty-six, and doesn't look at her watch once."}]},
   b2:{txt:"“You're not supposed to hear that sort of thing,” says Clara. “I'm supposed to be extremely capable.”",opts:[
     {line:'capable_both',to:'z',t:'“You are. I’ve seen you.”',r:"“Well,” she says. She takes your arm as if she were only steadying herself. “That's all right, then.”"},
     {line:'capable_umbrella',to:'z',t:'“I didn’t hear a thing. Was it about an umbrella?”',r:"Clara gives a great snort of laughter, and covers her mouth. “Yes,” she says. “It was a very sad umbrella.”"}]},
   z:{txt:"“I think I'll keep the hour,” says Clara. “I may not do anything with it. I'd just like to know that it's there.”",opts:[
     {line:'keep_good',t:'“That’s a good use of it.”',r:"“It isn't a use,” she says. “That's what I like.”"},
     {line:'keep_lend',t:'“Can I borrow it sometime?”',r:"“Ask me on a Wednesday,” says Clara."},
     {line:'keep_guard',t:'“If anyone asks what it’s for, send them to me.”',chk:['cha',11],r:"“And what would you say?” she says. You tell her. She doesn't say anything clever at all."}]}}}
];
function claraMeet(){
  const w=S.women.clara;w.met=true;addNote(w,'where',AWAY.clara.where());
  runScene('clara',[
   {learn:["fossils","Hunts fossils on the lakeshore. Doesn't care what it does to her dress."],txt:"Down by the water, a woman in a sensible gray dress is on her knees in the gravel, skirts muddied, peering at a rock through a magnifying glass.",opts:[
     {line:'lost_something',t:'“Lost something?”',r:"“Found something. Three hundred million years old.” She doesn't look up."},
     {line:'is_that_a_fossil',t:'“Is that a fossil?”',r:"She looks up, surprised. “A crinoid. A sea lily. Most people just walk past.”"},
     {line:'a_crinoid_isnt_it_from',t:'“A crinoid, isn’t it? From when all this was sea.”',chk:['acu',12],note:['crinoid','Thrilled that I knew what a crinoid was.'],r:"She sits back on her heels and stares at you. “Who ARE you?”"},
     {line:'youll_ruin_that_dress_down',t:'“You’ll ruin that dress down there.”',r:"“It's a dress. It's for wearing.” Frosty."}]},
   {learn:["teacher","Teaches at a school on Wells Street. Came west alone from New England."],txt:"She stands and brushes off her knees. “Clara Whitfield. I teach at the Wells Street school. Came out from Massachusetts on my own.” She looks at you frankly. “And you are?”",opts:[
     {line:'introduce_yourself_plainly',t:'Introduce yourself plainly.',r:"“Well. How do you do.” A firm handshake."},
     {line:'a_man_who_knows_nothing',t:'“A man who knows nothing about rocks, but would like to.”',r:"“That's the correct order of things. Ignorance, then curiosity.”"},
     {line:'make_your_work_sound_grander',t:'Make your work sound grander than it is.',r:"Her eyebrow climbs. She doesn't believe a word, and lets you see it."},
     {line:'someone_wholl_be_back_next',t:'“Someone who’ll be back next Saturday to see what you dig up.”',chk:['hum',12],r:"“Bring a trowel, then.”"}]},
   {txt:"She tucks the magnifying glass away. “I should get back before Mrs. Abernathy sends out a search party.”",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"She considers. “Sunday afternoon. Mrs. Abernathy will be watching. She always is.”":"“I don't know you yet. Come and dig sometime.”"},
     {t:'Wish her good hunting and go.',r:"“Good afternoon.” She's already back on her knees."}]}
  ],()=>afterCasual('clara'));
}
function claraRepeat(){runScene('clara',[...usualTalk('clara'),giftStage('clara'),{txt:"She closes her notebook. “Well?”",opts:[
  {t:askLine('clara','“May I call on you?”'),tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.called?askReply(w):w.canAsk?"“Sunday afternoon. Mrs. Abernathy will be watching.”":notSure('clara')},
  {t:'“Same time next Saturday?”',r:"“The rocks aren't going anywhere.”"}]}],()=>afterCasual('clara'))}
function claraDate(d){
  const w=S.women.clara;
  if(d.kind==='call')return [
   {learn:["abernathy","Her landlady Mrs. Abernathy watches every caller. The parlor door stays open."],txt:"Mrs. Abernathy opens the door and looks you up and down like a suspicious hen. “Miss Whitfield receives callers in the front parlor. The door stays open.”",opts:[
     {t:'“Of course, ma’am.”',fam:'of_course_maam',r:"She sniffs, which seems to be approval."},
     {line:'compliment_her_parlor_sincerely_and',t:'Compliment her parlor, sincerely and specifically.',chk:['cha',11],fam:'compliment_her_parlor_sincerely_and',r:"Mrs. Abernathy thaws by several degrees. Behind her, Clara is trying not to laugh."},
     {line:'is_that_really_necessary',t:'“Is that really necessary?”',fam:'is_that_really_necessary',r:"“In my house, it is.”"},
     {line:'tip_your_hat_and_say',t:'Tip your hat and say nothing.',r:"She lets you in. Barely."}]},
   {learn:["chess","Plays chess. Ruthlessly."],txt:"Clara has a chessboard set up by the window. “Do you play?”",opts:[
     {line:'play_to_win',t:'Play to win.',chk:['acu',12],r:"It takes her forty minutes to beat you. She looks delighted that it took that long."},
     {line:'teach_me',t:'“Teach me.”',r:"She's a patient teacher and a merciless opponent."},
     {line:'play_badly_on_purpose_so',t:'Play badly on purpose so she wins.',r:"She sees it on the third move. “Don't you dare.”"},
     {line:'chess_is_for_old_men',t:'“Chess is for old men.”',r:"“Then I'm an old man.” She plays alone."}]},
   {learn:["work","Believes a married woman should be allowed to keep working."],txt:"She sets the pieces back in their rows. Without looking up: “Do you think a married woman should keep working?”",opts:[
     {line:'if_she_wants_to_yes',t:'“If she wants to, yes.”',r:"She looks up. Something in her face goes very still."},
     {line:'a_wifes_place_is_at',t:'“A wife’s place is at home.”',r:"“Then I'll never be anyone's wife.” She means it."},
     {line:'that_depends_on_her_husband',t:'“That depends on her husband.”',r:"“Does it.”"},
     {line:'what_do_you_think',t:'“What do you think?”',r:"She tells you, at length, and with footnotes."}]},
   giftStage('clara'),partStage('clara')];
  const lec=d.venue==='lecture';
  const first=lec?{learn:["lectures","Never misses a public lecture. Takes notes faster than anyone."],about:['mind'],txt:`The lecture hall is packed for a talk on ${LECTURES[lectureOn()]}. Clara takes notes as if her life depends on it.`,opts:[
     {line:'ask_the_speaker_a_sharp',t:'Ask the speaker a sharp question at the end.',chk:['acu',12],r:"The speaker fumbles. Clara squeezes your arm in triumph."},
     {line:'take_notes_for_her_when',t:'Take notes for her when her pencil breaks.',r:"She reads your notes and corrects two of them. Fondly."},
     {line:'whisper_jokes_about_the_speakers',t:'Whisper jokes about the speaker’s mustache.',r:"“Hush.” But her shoulders shake."},
     {line:'doze_off',t:'Doze off.',r:"You wake to her cold stare."}]}
   :{learn:["dig","Digs with a proper trowel and a field notebook, like a real geologist."],about:['rocks'],txt:"Back on the lakeshore. She hands you a trowel. “Make yourself useful.”",opts:[
     {line:'dig_carefully_where_she_points',t:'Dig carefully where she points.',r:"You find nothing. She finds three things. You're having a wonderful time."},
     {line:'spot_something_she_missed',t:'Spot something she missed.',chk:['acu',12],r:"“A trilobite! You absolute— give it here.” She's beaming."},
     {line:'complain_about_the_cold',t:'Complain about the cold.',r:"“Then go home.”"},
     {line:'ask_her_how_she_learned',t:'Ask her how she learned all this.',r:"Library books, alone, by lamplight, in a boarding house in Worcester. She tells it without self-pity."}]};
  return [
   ...outingTalk('clara',d.venue,first,{between:(sofar,before)=>!hasNote(w,'secret')?shareOf(pickTopic('clara',[C_TOPICS[2]],before)):{about:['words'],txt:"“Do you know what C. W. Hale earns for an article?” she says. “Half what a man would. And no one knows she exists.”",opts:[
     {line:'one_day_sign_them_with',t:'“One day, sign them with your own name.”',r:"“One day.” She says it like trying a word in a foreign language."},
     {line:'isnt_the_pen_name_enough',t:'“Isn’t the pen name enough?”',r:"“Would it be enough for you?”"},
     {line:'i_know_she_exists',t:'“I know she exists.”',chk:['cha',12],r:"She doesn't answer. She just takes your arm, and keeps it."},
     {line:'change_the_subject',t:'Change the subject.',r:"She lets you. She notices."}]}}),
   giftStage('clara'),heartStage('clara'),partStage('clara')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.clara={
 looking:{learn:['lookingfor',"Wants someone who’ll argue with her for fifty years and never once tell her to stop working."],txt:[{no:[],txt:"“I've been asked what I require in a husband,” Clara says. “By Mrs. Abernathy, over the turnips. I said I'd never drawn up a specification.” She takes off her spectacles. “I've thought about it since. I require someone who'd be sorry if I stopped.”"}],opts:[
  {line:'look_stopped_what',t:"“Stopped what?”",r:[{no:[],txt:"“Working. Arguing. Any of it.” She puts the spectacles back on to look at you properly."}]},
  {line:'look_id_be_sorry_in_the',t:"“I’d be sorry in the first ten minutes.”",r:[{no:[],txt:"“You'd have the washing-up to distract you,” says Clara. But she has gone quite pink."}]},
  {line:'look_turnips',t:"“Turnips?”",r:[{no:[],txt:"“Every Thursday,” says Clara. “It's a form of theology.”"}]},
  {line:'look_youll_feel_differently_once_youve',t:"“You’ll feel differently once you’ve children.”",r:[{no:[],txt:"“People do say so,” she says. “It's generally people who haven't asked.”"}]}]},
 h:{note:"Notices how I look, against her better judgment.",txt:[{no:[],txt:"“I've been trying to work out why I look at you so much,” Clara says. “I had several theories. I'm afraid it's only the obvious one.”"}]},
 c:{note:"Likes that I talk to her as an equal.",txt:[{no:[],txt:"“You don't lower your voice when you explain a thing to me,” Clara says. “You don't raise it, either. You've no idea how rare the specimen is.”"}]},
 f:{note:"Likes that I make her laugh in the middle of being serious.",txt:[{no:[],txt:"“I laughed in front of the fourth grade,” Clara says. “I'd remembered something you said. They were terrified.”"}]},
 answers:{more:[{no:[],txt:"“I haven't finished collecting,” says Clara. “I'll let you know when I publish.”"}],back:[{no:[],txt:"You give her three reasons, with examples. She takes them very seriously. She writes one down."}],head:[{no:[],txt:"“That can't be measured,” says Clara, “but I'd support the hypothesis.”"}],shrug:[{no:[],txt:"“It's a result,” says Clara. “One doesn't argue with a result.”"}]}
};
/* How she gets from one subject to the next. school: her class. rocks: what she digs up. words: what she reads and writes. house: Mrs.
   Abernathy's. mind: what people know, and how. you: you. */
FLOW.clara={
 links:{
  school:[{no:[],txt:"She's still thinking about school."},{no:[],txt:"Her mind's on her class."}],
  rocks:[{no:['indoors'],txt:"She's picked up a stone. She looks at both sides of it."},{no:[],txt:"She's still thinking about rocks."}],
  words:[{no:[],txt:"She's got her pencil out again."},{no:[],txt:"She's thinking about something she's read."}],
  house:[{no:[],txt:"She's still thinking about Mrs. Abernathy's."},{no:[],txt:"She sighs, the way she does about the boarding house."}],
  mind:[{no:[],txt:"She's quiet for a moment. You can see her working something out."},{no:[],txt:"She thinks about that with her head on one side."}],
  you:[{no:[],txt:"She looks at you over her spectacles."},{no:[],txt:"She considers you."}]},
 pauses:[
  {no:['away'],txt:"She writes something down."},
  {no:['away'],txt:"She dries her hands on her skirt."},
  {no:['away'],txt:"She looks out at the lake."},
  {no:['here'],txt:"Neither of you says anything for a minute. She doesn't seem to mind."},
  {no:['here'],txt:"She pushes her spectacles up her nose."},
  {no:['here'],txt:"She looks about her, at everything."}],
 points:{
  books:{no:[],about:['words'],txt:"“I always ask people what they read,” says Clara. “It saves such a lot of time.” You get to talking about books."},
  clothes:{no:[],about:['house','you'],txt:"“I own two dresses,” says Clara. “It makes mornings very simple.” You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['house'],txt:"“It was mutton again last night,” says Clara. You get to talking about food."},
  home:{no:[],about:['house','you'],txt:"“I've had the same room for two years,” says Clara. “I know every creak in it.” You get to talking about home."},
  evenings:{no:[],about:['school'],txt:"“I mark slates till ten, most nights,” says Clara. You get to talking about evenings out."},
  parks:{no:[],about:['rocks'],txt:"“I'd be out of doors all day, if they'd let me,” says Clara. You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.clara={
 lecture:[
  {on:'electricity',about:['mind'],txt:"The lecturer says something about iron, very confidently. Clara's pencil stops. “That isn't so,” she says, not quite under her breath. The row in front turns round.",opts:[
    {line:'iron_louder',t:'“Say it louder.”',chk:['ner',11],r:"She does. There's a silence. “Quite right,” says the lecturer. “I beg your pardon, madam.” Clara sits down with her ears scarlet."},
    {line:'iron_hush',t:'“Not now.”',r:"She shuts her mouth and writes it down so hard that the pencil breaks."},
    {line:'iron_what',tags:['asks'],note:['corrects','Will correct a lecturer if he gets something wrong.'],t:'“What’s the right answer?”',r:"She writes it on your program, with a small diagram. The man in front holds out his hand for it when you've finished."}]},
  {on:'electricity',about:['mind'],txt:"They bring out a machine that makes sparks, and ask for a volunteer. Clara's hand goes up before he's finished the sentence.",opts:[
    {line:'sparks_hair',t:'Watch.',r:"Every hair on her head stands up. She looks at you across the whole hall, enchanted."},
    {line:'sparks_both',t:'Go up with her.',chk:['ner',10],r:"You take hands, as instructed. It goes through both of you. “Did you FEEL that?” says Clara. She hasn't let go."},
    {line:'sparks_why',tags:['asks'],note:['onlynew','Isn’t afraid of new things. She says they’re only new.'],t:'“Aren’t you nervous?”',r:"“Of what?” she says over her shoulder. “It's only new.”"}]},
  {late:1,about:['mind'],txt:"Coming out, two men are arguing about whether any of it will ever be of use to anybody. Clara walks behind them on purpose, to hear.",opts:[
    {line:'ofuse_join',t:'“Ask her. She followed it.”',r:"They do, rather amused. Four minutes later they aren't amused. One of them is taking notes."},
    {line:'ofuse_think',tags:['asks'],note:['onewaits','Thinks you should give a new idea time before you ask what use it is.'],t:'“Will it?”',r:"“A baby isn't of use,” says Clara. “One waits.”"},
    {line:'ofuse_dinner',t:'“I’d like to know if there’s supper.”',r:"“That,” she says, “is a use.”"}]},
  {on:'fossils',about:['rocks'],txt:"“That's upside down,” says Clara. He's got a slide up of a sea lily, turned to stone, and it's standing on its head. She waits. He goes on talking. “It's UPSIDE DOWN,” she tells you, in real distress.",opts:[
    {line:'sealily_sir',t:'“Sir, it’s upside down.”',chk:['ner',10],r:"He looks. He turns it round. “I've shown it like that for six years,” he says faintly. “Thank you,” says Clara. She says it to you."},
    {line:'sealily_head',t:'Put your own head upside down.',r:"She looks at you. She tries it. “Oh, that IS better,” says Clara. The people behind you change seats."},
    {line:'sealily_tell',tags:['asks'],note:['sealily','Can do an impression of a sea lily.'],t:'“How can you tell?”',r:"“Its arms go up,” she says. “It's waiting for its supper to fall in.” She shows you, with her own. The lady behind has to move her hat."}]},
  {on:'fossils',late:1,about:['rocks','words'],txt:"“A girl of twelve found the first one,” says Clara, going down the steps very fast. “The great sea lizard. She dug it out herself. And a gentleman bought it, and it's HIS name on the card.”",opts:[
    {line:'hername_what',t:'“What was hers?”',r:"“Mary Anning,” she says. She stops. “Say it.” You say it. “Good,” says Clara. “That's one more.”"},
    {line:'hername_write',t:'“Somebody should write that down.”',r:"She looks at you rather sharply. “Somebody may,” says Clara."},
    {line:'hername_yours',tags:['asks'],note:['inkname','Writes her name in ink on the back of every fossil she finds.'],t:'“Do you put your name on yours?”',r:"“On the back,” she says. “In ink. With the date.” She pats her bag. “I'd like to see a gentleman get THAT off.”"}]},
  {on:'astronomy',about:['school'],txt:"He asks if anybody can tell him why the moon changes shape. There's a long silence. Clara's holding her own right hand down with her left. “I teach it,” she says through her teeth. “It isn't fair to the others.”",opts:[
    {line:'holdshand_you',t:'Answer it yourself.',chk:['acu',11],r:"You do it with your hat for the earth. “Quite right, sir,” he says. Clara's looking at you as though there were nobody else in the hall."},
    {line:'holdshand_let',t:'“They’ve had their chance.”',r:"Up it goes. She does it in four sentences. He puts down his chalk. “Would you care to do the next part, too?” he says. She would."},
    {line:'holdshand_how',tags:['asks'],note:['turnip','Teaches the phases of the moon with a lamp and a turnip.'],t:'“How do you teach it?”',r:"“With a lamp and a turnip,” says Clara. “Somebody has to walk the turnip round. They fight over it.”"}]},
  {on:'astronomy',late:1,about:['mind'],txt:"“There was a lady on Nantucket who watched the sky every night from her father's roof,” says Clara. You're walking. “For years. And then one night there was a comet, and it was hers. The King of Denmark sent her a medal.”",opts:[
    {line:'nantucket_look',t:'Look up.',r:"So does she. You stand there, two people with their mouths open. “Not tonight,” says Clara. “One has to put in the years.”"},
    {line:'nantucket_king',t:'“What does the King of Denmark get out of it?”',chk:['hum',10],r:"She laughs, which she doesn't do for just anybody. “He'd offered it to whoever was first,” says Clara. “I don't believe he was expecting a librarian.”"},
    {line:'nantucket_you',tags:['asks'],note:['metastronomer','Met a famous lady astronomer when she was nine, and asked her a question.'],t:'“Would you have liked that?”',r:"“I met her, once,” says Clara. “I was nine. I asked her what she did when it was cloudy. She said, ‘The mending.’”"}]},
  {on:'telephone',about:['words'],txt:"He's explaining how a voice goes down a wire, and he's explaining it badly. Clara's crossing out everything that he's said. She's writing it again underneath.",opts:[
    {line:'crossout_have',t:'“Can I have yours?”',r:"She tears it out and gives it to you. It's eleven lines long. You understand it. “There,” says Clara."},
    {line:'crossout_nervous',t:'“I think he’s only nervous.”',r:"She looks at him over her spectacles. Her face changes. The next time he looks up she nods at him. He gets a good deal better."},
    {line:'crossout_always',tags:['asks'],note:['plainly','Writes a thing out in plain words until she’s sure that she understands it.'],t:'“Do you always do that?”',r:"“It's how I listen,” she says. “If I can't say it plainly, I haven't understood it.”"}]},
  {on:'telephone',late:1,about:['school'],txt:"“The man who made it teaches the deaf,” says Clara. She's walking slowly. “His mother can't hear, and nor can his wife. And he's made a machine that neither of them can use. I can't decide if that's sad.”",opts:[
    {line:'cantuse_miss',t:'“He was trying to make something for them.”',r:"“Yes,” she says. “And he missed, and he hit this.” She thinks it over for the whole length of the block. “A great many things are like that.”"},
    {line:'cantuse_wife',t:'“What does his wife say about it?”',r:"Clara stops dead. “Nobody ASKED her,” she says. “He never even told us her name.” She gets out the notebook."},
    {line:'cantuse_teach',tags:['asks'],note:['peter','Had a deaf pupil called Peter. She stopped talking to the blackboard because of him.'],t:'“Have you ever taught anyone deaf?”',r:"“Peter,” she says. “He sat at the front and watched my mouth. I'd had no idea how much I say to the blackboard.”"}]},
  {on:'arctic',about:['mind'],txt:"“It was all wrong, you know,” Clara whispers happily. “They thought that there was warm water at the top. An open sea! It was on the CHARTS. They sent ships to it for years, and it was never there.”",opts:[
    {line:'opensea_who',t:'“Who put it on the charts?”',r:"“Somebody who'd never been,” she says. “It's always somebody who's never been.”"},
    {line:'opensea_pleased',t:'“You sound pleased.”',r:"“They went and LOOKED,” says Clara. “That's the only way that anybody ever stops being wrong.”"},
    {line:'opensea_you',tags:['asks'],note:['tidier','Thought that Chicago would be finished when she got here.'],t:'“What have you been wrong about like that?”',r:"She thinks. “Chicago,” she says. “I'd understood that it was finished.”"}]},
  {on:'arctic',late:1,about:['words'],txt:"“They wrote it all down,” says Clara outside. “How cold it was, and where the wind was, every day, right to the end. They could hardly hold the pencil.” She's got her own notebook against her chest. “Nobody would have known, if they'd missed one.”",opts:[
    {line:'everyday_you',t:'“You wouldn’t have missed one either.”',r:"“No,” she says. She doesn't say it proudly. “I'd have wanted somebody to be able to use it.”"},
    {line:'everyday_skip',t:'“I’d have missed one.”',r:"“You'd have meant to,” says Clara. “I'd have come round with the pencil.”"},
    {line:'everyday_what',tags:['asks'],note:['checkable','Writes down what she saw, and when, so that someone can tell if she was wrong.'],t:'“What do you put in yours?”',r:"“What I saw, and what time it was,” she says. “Then if I'm wrong, somebody will be able to tell.”"}]}],
 dig:[
  {about:['rocks'],txt:"Clara has marked out a square with string. “That's yours,” she says. “This one's mine. You're not to come over the string.”",opts:[
    {line:'string_over',t:'Put one finger over the string.',r:"She raps it with the trowel, not hard. “I saw that,” says Clara. A minute later her own elbow's well over yours."},
    {line:'string_yours',t:'Find something, and put it in her square.',r:"“That's cheating,” she says. She writes it down under your name. She's very strict about that."},
    {line:'string_why',tags:['asks'],note:['string','Marks her digging with string, so she’ll know where she hasn’t looked.'],t:'“Why the string?”',r:"“So I'll know what I didn't look at,” says Clara. “That's the part people leave out.”"}]},
  {about:['rocks'],txt:"Three boys have come down to watch. The smallest one holds out his hand. There's a bottle cap in it. Clara takes out her magnifying glass.",opts:[
    {line:'cap_date',t:'“What period, would you say?”',chk:['hum',10],r:"“Very late,” she tells the boy gravely. “It's in excellent condition.” He walks off with it in both hands."},
    {line:'cap_show',t:'Help him look through the glass.',r:"He looks at the cap, and then at your thumb, and then at everything. It's a while before she gets it back."},
    {line:'cap_first',tags:['asks'],note:['firstfossil','Found her first fossil when she was seven, and took it to church.'],t:'“How old were you, when you found your first one?”',r:"“Seven,” says Clara. “I took it to church. I got it out during the sermon. It was a mistake.”"}]},
  {late:1,about:['rocks'],txt:"It's too dark to see. Clara goes on for a while with her fingers. “I can tell by the feel,” she says. “That's a stone. That's a stone. That's your boot.”",opts:[
    {line:'toodark_match',t:'Strike a match for her.',r:"You use up the whole box, one at a time. She finds it on the last one."},
    {line:'toodark_home',t:'“Come on. It’ll be here tomorrow.”',r:"“It's been here three hundred million years,” says Clara, getting up at last. “I suppose it can manage a night.”"},
    {line:'toodark_long',tags:['asks'],note:['policeman','Once dug so late that a policeman came looking for her. He held the lantern.'],t:'“What’s the longest you’ve stayed out?”',r:"“Till they sent a policeman,” she says. “He held the lantern.”"}]}],
 park:[
  {about:['mind'],txt:"There's a chess table under the trees, and two old men who've been at the same game for an hour. Clara stops to look. You can see that it's hurting her.",opts:[
    {line:'oldmen_wait',t:'Wait with her till somebody moves.',r:"The old man on the left reaches for the wrong piece. Clara breathes in. He looks at her, and picks up the other one."},
    {line:'oldmen_play',t:'“Would you gentlemen like a game?”',chk:['ner',10],r:"She beats them both in twenty minutes. They want to know when she's coming back."},
    {line:'oldmen_who',tags:['asks'],note:['bothsides','Taught herself chess from a book, and played both sides.'],t:'“Who taught you?”',r:"“A book,” says Clara. “I played both sides. I got very good at pretending not to know what I was up to.”"}]},
  {about:['words'],txt:"A keeper has put up a sign with the name of a tree on it. Clara reads it, looks at the tree, and looks at the sign again. “Oh dear,” she says.",opts:[
    {line:'treesign_fix',t:'Keep watch while she corrects it.',r:"It takes her four seconds, in pencil. You stroll away together looking as innocent as you can."},
    {line:'treesign_nice',t:'“It’s a nice sign, though.”',r:"“It's a beautiful sign,” she says. “It's just next to the wrong tree.”"},
    {line:'treesign_how',tags:['asks'],note:['trees','Knows every tree in the park, and notices if the sign is wrong.'],t:'“How can you tell?”',r:"She shows you on the leaf buds, and makes you do the next three yourself. You get two."}]},
  {late:1,about:['mind','you'],txt:"Clara is walking quite slowly for once. “I only ever come here to look at something,” she says. “It's odd. I don't seem to have brought anything.”",opts:[
    {line:'justwalk_good',t:'“You brought me.”',chk:['cha',10],r:"“So I did,” says Clara. She looks at you for some time, as she would at anything else she'd come to see."},
    {line:'justwalk_slow',t:'Slow down as well.',r:"You go once round the pond. A duck overtakes you. She doesn't say what kind it is."},
    {line:'justwalk_when',tags:['asks'],note:['justwalk','Hardly ever goes for a walk without a reason.'],t:'“When did you last just walk?”',r:"“I believe I was eleven,” she says."}]}],
 ice:[
  {about:['words'],txt:"The menu has a mistake in it. Clara gets out her red pencil, remembers where she is, and puts it away again. It clearly costs her something.",opts:[
    {line:'menu_do',t:'Hold the menu up so that nobody can see.',r:"“‘Strawbery,’” she whispers, putting in the R. “I'll be able to taste it now.”"},
    {line:'menu_leave',t:'“You’re not at school.”',r:"“No,” says Clara. She sits on her hands. “It has only one R,” she says, after a bit."},
    {line:'menu_carry',tags:['asks'],note:['redpencil','Carries a red pencil everywhere, in case she sees a mistake.'],t:'“Do you always carry that?”',r:"“You never know when there'll be a word,” she says."}]},
  {about:['school'],txt:"At the next table there's a little girl eating with great care, in a clean pinafore. She sees Clara, and freezes with the spoon in her mouth. “Good afternoon, Ida,” says Clara.",opts:[
    {line:'pupil_wave',t:'Wave to her.',r:"Ida slides down until only her eyes are showing. “It'll be all over the third row by Monday,” says Clara. She doesn't seem to mind very much."},
    {line:'pupil_hide',t:'“Shall I get under the table?”',r:"“It's too late,” says Clara, hardly moving her lips. “She can count.”"},
    {line:'pupil_good',tags:['asks'],note:['ida','Her best pupil is a girl called Ida.'],t:'“Is that a good one?”',r:"“That's my best one,” she says, low. “Don't look round. She'd be mortified. So would I.”"}]},
  {late:1,about:['you'],txt:"“I've stopped thinking about the salt,” says Clara. Her dish is empty. She sounds surprised. “I just ate it. It was very nice.”",opts:[
    {line:'salt_again',t:'Order her another.',r:"“For purposes of comparison,” she says. She doesn't compare anything."},
    {line:'salt_teach',t:'“You’ll be dancing next.”',r:"“Let's not lose our heads,” says Clara."},
    {line:'salt_often',tags:['asks'],note:['enjoys','Has started to enjoy things without studying them first.'],t:'“How often do you just enjoy something?”',r:"She gives it proper thought. “More than I used to,” she says. “I've noticed it's generally when you're there.”"}]}],
 dawn:[
  {about:['mind'],txt:"Clara has written down the time that the sun ought to come up. She holds her watch where you can both see it. “Now,” she says.",opts:[
    {line:'sunrise_late',t:'“It’s late.”',r:"“I'll speak to it,” says Clara. Then the edge comes up, red as a coal, and she forgets to look at the watch."},
    {line:'sunrise_look',t:'Look at her instead.',chk:['ner',10],r:"She says “There,” and turns to see if you saw it. She finds out that you didn't. She gets very busy with the watch."},
    {line:'sunrise_how',tags:['asks'],note:['sunrise','Works out the time of the sunrise before she goes to see it.'],t:'“How did you work it out?”',r:"“It's in the almanac,” she admits. “I did check it, though.”"}]},
  {txt:"A fisherman is hauling a net up onto the stones. Clara asks if she might see what's in it. He looks at her boots and decides she means it.",opts:[
    {line:'net_hold',t:'Hold the other end for him.',r:"You're wet to the elbow, and it smells terrible. Clara's calling out names in Latin. The fisherman's answering in Norwegian. They seem to agree."},
    {line:'net_back',t:'Stand well back.',r:"“You're missing the sculpin!” she calls. You can see it from here."},
    {line:'net_eat',tags:['asks'],note:['fishnames','Knows the Latin names of the fish in the lake.'],t:'“Which one’s breakfast?”',r:"“That's what HE asked,” says Clara. He gives you two of them in a newspaper. She reads the newspaper."}]},
  {late:1,about:['school'],txt:"“There's always one star that stays too long,” says Clara. She points. It takes you a while to see it. “I look out for it on my way to school.”",opts:[
    {line:'star_which',t:'“Which is it?”',r:"“It isn't one,” she says. “It's Venus. I didn't want to spoil it.”"},
    {line:'star_wish',t:'Make a wish on it.',r:"“That's nine thousand kinds of nonsense,” says Clara. Then: “What did you wish?”"},
    {line:'star_early',tags:['asks'],note:['stove','Gets to school before light to warm the room for the children.'],t:'“You walk to school in the dark?”',r:"“I light the stove,” she says. “They can't hold the chalk until it's warm.”"}]}],
 dance:[
  {about:['mind'],txt:"Clara has been watching the feet. “It's a pattern of six,” she says. “They come back to where they started. I could draw it for you.”",opts:[
    {line:'pattern_draw',t:'“Draw it.”',r:"She does it on the back of the bill, with arrows. A stout man leans over, looks, and says he's been doing it wrong since 1870."},
    {line:'pattern_try',t:'“Shall we test it?”',r:"It holds for eleven bars. Then somebody's elbow comes into it. “A flaw in the material,” says Clara, breathless. “Not the design.”"},
    {line:'pattern_wrong',tags:['asks'],note:['dancepattern','Can work out a dance on paper, but not on her feet.'],t:'“You’re supposed to feel it.”',r:"“Feel it where?” says Clara."}]},
  {txt:"A man asks Clara to dance. “No, thank you,” she says. “I'm counting.” He waits to be told what. She doesn't tell him.",opts:[
    {line:'counting_what',t:'“What are you counting?”',r:"“Nothing at all,” she says. “I find they don't argue with it.”"},
    {line:'counting_too',t:'“I’m counting as well.”',chk:['hum',10],r:"“How far have you got?” says Clara. You tell her a hundred and four. “I make it a hundred and six,” she says."},
    {line:'counting_rather',tags:['asks'],note:['loudrooms','Finds loud rooms hard, and would rather sit on the stairs.'],t:'“Would you rather go somewhere quiet?”',r:"“Would you mind?” she says, very fast. You sit on the stairs with the door shut. You can still hear the tuba."}]},
  {late:1,about:['you'],txt:"The band stops to mop itself. In the quiet, Clara says: “I'm not having a bad time. I want you to know that. It's only that I'm not having it here.”",opts:[
    {line:'badtime_where',t:'“Where are you having it?”',chk:['cha',10],r:"“About here,” says Clara. She puts her hand flat between the two of you, on the bench."},
    {line:'badtime_kind',t:'“You’re a good sport.”',r:"“I'm a terrible sport,” she says. “I'm good company. It's different.”"},
    {line:'badtime_never',tags:['asks'],note:['hymnpiano','Grew up in a house where the piano was only for hymns.'],t:'“Did you never dance at home?”',r:"“We'd a piano,” says Clara. “It was for hymns.”"}]}],
 races:[
  {txt:"The bell goes. Everybody shouts but Clara, who's looking at the horse that came last. “Someone should tell him it's over,” she says. “He's still trying.”",opts:[
    {line:'lasthorse_cheer',t:'Cheer him home.',r:"He comes in to two people shouting. One of them's Clara. She's lost her pencil. “WELL done!” she calls."},
    {line:'lasthorse_glue',t:'“He’s for the glue pot.”',r:"Clara turns round slowly. “I beg your pardon?” she says."},
    {line:'lasthorse_name',tags:['asks'],note:['lasthorse','Looks out for whoever comes in last.'],t:'“What’s he called?”',r:"She looks in the program. “Lightning,” she says. She can't go on for a moment."}]},
  {about:['mind'],txt:"A man with a ledger is taking bets, and doing it all in his head. Clara edges closer. “He's never once wrong,” she says. “He ought to have been a professor.”",opts:[
    {line:'bookie_ask',t:'“Ask him how he does it.”',r:"He shows her, between customers. She shows him a quicker way. They shake hands on it."},
    {line:'bookie_better',t:'“He’s better paid here.”',r:"“That's the most depressing thing I've heard all day,” says Clara. She laughs, though."},
    {line:'bookie_you',tags:['asks'],note:['bookmaker','Admires anyone who’s quick with numbers, wherever she meets them.'],t:'“Could you do it?”',r:"“The sums? Easily,” she says. “I couldn't take the money. They all look so hopeful.”"}]},
  {late:1,about:['school'],txt:"“May I tell you something dreadful?” says Clara. “I've put a dime on one. It was the name. I'm deeply ashamed.”",opts:[
    {line:'adime_which',t:'“Which one?”',r:"“Archimedes,” she says. He comes in fourth. She's as proud as if he'd won."},
    {line:'adime_tell',t:'“I’ll never tell the third row.”',r:"“You'd ruin me,” says Clara happily. She gets out her program to see when he runs again."},
    {line:'adime_did',tags:['asks'],note:['adime','Bet a dime on a horse once, because of its name.'],t:'“Did you like it?”',r:"“I couldn't breathe,” she says. “Is that liking it? I'd have to do it again to be sure. I don't think I will.”"}]}],
 show:[
  {about:['mind'],txt:"The strong man lifts a pony. Clara leans over. “It's all in the straps,” she says. “You could do it. I could do it. It's a lever.”",opts:[
    {line:'strongman_you',t:'“Go on, then.”',r:"“In these shoes?” says Clara. But you catch her looking at the straps."},
    {line:'strongman_pony',t:'“The pony looks bored.”',r:"“The pony knows it's a lever,” she says."},
    {line:'strongman_how',tags:['asks'],note:['levers','Can’t watch a trick without working out how it’s done.'],t:'“Show me.”',r:"She does, with two pencils and your hat. It goes up. You're both a good deal too pleased about it."}]},
  {about:['school'],txt:"A comedian does a schoolmarm: ruler, spectacles, a voice like a gate. The whole house roars. Clara sits perfectly still.",opts:[
    {line:'marm_sorry',t:'“You’re nothing like that.”',r:"“I know,” she says. “I was only wondering who she was. He's got the hands exactly right.”"},
    {line:'marm_laugh',t:'Laugh along.',r:"“It's quite well done,” says Clara. She doesn't say much else for a while."},
    {line:'marm_your',tags:['asks'],note:['misspruitt','Had a teacher who frightened her, and decided to be a different sort.'],t:'“Did you have one like her?”',r:"“Miss Pruitt,” she says. “She hit us with a globe. I learned a lot of geography.”"}]},
  {late:1,txt:"On the way out Clara's humming. She stops as soon as she hears it. It was the tenor's song, the silly one, about the moon.",opts:[
    {line:'humming_second',t:'Sing the next line.',chk:['hum',10],r:"She looks up and down the street. There's nobody about. She sings the one after that."},
    {line:'humming_caught',t:'“I heard that.”',r:"“You heard the acoustics,” says Clara."},
    {line:'humming_like',tags:['asks'],note:['thedog','Liked the trained dog best of the whole show.'],t:'“What did you like best?”',r:"“The dog,” she says. “He was the only one who looked as if he'd thought of it himself.”"}]}],
 opera:[
  {about:['words'],txt:"The tenor has sworn to die for her in Italian. Clara has the libretto, and a pencil. “That's not what he said,” she whispers. “It's better in the Italian.”",opts:[
    {line:'libretto_what',t:'“What did he really say?”',chk:['cha',10],r:"She tells you, with her mouth close to your ear. It takes her two goes. “Something like that,” says Clara."},
    {line:'libretto_correct',t:'“You’re not correcting the opera.”',r:"“Only the translation,” she says. She turns a page."},
    {line:'libretto_italian',tags:['asks'],note:['italian','Taught herself to read Italian.'],t:'“You read Italian?”',r:"“It's only Latin with the corners worn off,” says Clara."}]},
  {about:['mind'],txt:"At the interval everybody goes down to be looked at. Clara stays where she is, leaning over the rail. “Look at the ropes,” she says. “There's a man up there who works the moon.”",opts:[
    {line:'moon_wave',t:'Wave to him.',r:"He waves back. In the third act the moon dips, just once, over a duet. Clara grips your hand very hard."},
    {line:'moon_down',t:'“Don’t you want to see the dresses?”',r:"“I can see them from here,” says Clara. “They're much the same from the top.”"},
    {line:'moon_job',tags:['asks'],note:['themoon','Would rather work the ropes than sing on the stage.'],t:'“Would you rather have his job than hers?”',r:"“His,” she says immediately. “She has to do it the same way every night. He could try things.”"}]},
  {late:1,txt:"She hasn't written anything down since the second act. When the curtain falls Clara just sits there, with the pencil in her hand. “I haven't a single note,” she says.",opts:[
    {line:'nonote_good',t:'“Good.”',r:"“Is it?” says Clara. She looks for something to argue with, and can't find it. “Yes. All right.”"},
    {line:'nonote_mine',t:'“You can borrow mine. ‘Loud. Sad. Good moon.’”',chk:['hum',11],r:"She laughs until the people behind you have to climb over. “I'll cite you,” she says."},
    {line:'nonote_stop',tags:['asks'],note:['stopped','Stopped taking notes halfway through an opera.'],t:'“When did you stop?”',r:"“When she knew he wasn't coming,” says Clara. “I found I didn't want to be doing anything else.”"}]}]
};
SENT_AWAY.clara={txt:"Clara opens the door herself, and adjusts her spectacles. “Oh dear,” she says. “I don't mind mud. You know I don't. But Mrs. Abernathy is directly behind me, and she writes to the school board.”",
 sorry:"“Thank you,” she says. “Saturday would be better. And soap.” She almost smiles.",work:"“That's to your credit,” says Clara. “It isn't to your collar's.” Behind her, Mrs. Abernathy coughs.",go:"“Sensible,” you hear her say through the door. It's not clear to whom."};
VIEWS.clara={
 park:{about:['rocks'],txt:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Clara keeps leaving the path to look at things. You've met four beetles.",opts:[
   {line:'at_park_fifth',t:'“Introduce me to the fifth.”',r:"“Carabus,” says Clara, holding it out. “He bites. He doesn't mean it.”"},
   {line:'at_park_find',t:'Find her one that she hasn’t seen.',chk:['acu',11],r:"“Oh, WELL done,” she says. She gets down on her knees, on the path, in front of everybody."},
   {line:'at_park_walk',t:'“Could we just walk?”',r:"She comes back to the path. She's looking at the grass on both sides."}]},
 ice:{about:['mind'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. “It's a question of the salt lowering the freezing point,” Clara says, and eats hers with tremendous attention.",opts:[
   {line:'at_ice_salt',t:'“Why salt?”',r:"She tells you. She draws it on the marble, with the handle of her spoon. By the end you do understand it."},
   {line:'at_ice_berries',t:'“It’s also a question of the strawberries.”',chk:['hum',11],r:"“I'll allow it,” says Clara. “As a second cause.”"},
   {line:'at_ice_melts',t:'“Eat it before it melts.”',r:"“It's only melting at the edges,” she says. “It's quite regular.”"}]},
 dawn:{about:['mind'],txt:"The lakefront at dawn, empty and gray and enormous. Clara has forgotten you're there, and then she remembers, and looks glad about it.",opts:[
   {line:'at_dawn_morning',t:'“Good morning.”',r:"“Is it?” says Clara. She looks. “Yes. It is, rather.”"},
   {line:'at_dawn_stand',t:'Say nothing. Stand and look at it with her.',r:"It's a good five minutes. “Thank you,” she says. “People generally talk.”"},
   {line:'at_dawn_forgot',t:'“You’d forgotten I was here.”',r:"“Completely,” says Clara. She thinks about it. “I don't do that with everybody.”"}]},
 dance:{about:['mind'],txt:"Turner Hall on a Wednesday night: a loud band, a louder crowd. Clara stands with her back against the wall like a woman waiting for a train. “Is it always this circular?” she asks.",opts:[
   {line:'at_dance_walls',t:'“It’s the walls. They’d go straight on otherwise.”',chk:['hum',11],r:"She laughs out loud, with her back still against the wall."},
   {line:'at_dance_come',t:'“Come and find out.”',r:"She counts under her breath the whole way round. “Thirty-one steps,” says Clara. “I believe I trod on you for nine of them.”"},
   {line:'at_dance_enjoy',t:'“Everyone else seems to enjoy it.”',r:"“Everyone else isn't thinking about it,” she says."}]},
 races:{about:['mind'],txt:"Washington Park on race day: silks, dust, ten thousand people shouting. Clara has worked out the odds on the back of her program. “They've arranged it so that everyone loses,” she says. “Does no one mind?”",opts:[
   {line:'at_races_else',t:'“They all think that it’ll be somebody else.”',r:"“All ten thousand?” says Clara. She writes that down."},
   {line:'at_races_check',t:'Check her sums.',chk:['acu',12],r:"You find one thing, and it makes it worse. “So it DOES,” she says."},
   {line:'at_races_fun',t:'“It’s only a bit of fun.”',r:"“I could have it for nothing, at home, with a pencil,” says Clara."}]},
 show:{about:['mind'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Clara explains, quietly, how the mind reader does it. She's right. The man in front asks her to stop.",opts:[
   {line:'at_show_rest',t:'“I’d like to hear the rest of it.”',r:"She tells you the rest, in your ear."},
   {line:'at_show_watch',t:'“How did he know about the lady’s watch?”',r:"“His assistant touched her own ear,” whispers Clara. “Twice, for a watch.”"},
   {line:'at_show_secret',t:'“I liked it better when it was a secret.”',r:"“Did you?” she says. She can't see why. She looks sorry, all the same."}]},
 opera:{about:['mind'],txt:"The opera house: two gallery seats, gilt and velvet far below you. Clara spends the overture studying the chandelier. “Gas and electric both,” she whispers. “They don't trust it yet.”",opts:[
   {line:'at_opera_trust',t:'“Do you?”',r:"“Entirely,” says Clara. She looks up again. “I'd not sit under it.”"},
   {line:'at_opera_stage',t:'“Shall we look at the stage as well?”',chk:['hum',10],r:"“There's a stage?” she says. You're nearly sure that she's joking."},
   {line:'at_opera_point',t:'“Don’t point. People are looking.”',r:"She puts her hand down."}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.clara={
 h:[{no:[],txt:"“You're agreeable to look at,” says Clara. “But I'd be a poor scientist if I stopped there.”"},{no:[],txt:"“I find you handsome,” Clara says. “It's a nuisance. It keeps getting in the way of finding out what you think.”"}],
 c:[{no:[],txt:"“You talk to me sensibly,” says Clara. “I'm not certain yet that you'd go on doing it once you'd got what you came for.”"},{no:[],txt:"“I like the way you ask things,” she says. “I'm still waiting to see whether you mind the answers.”"}],
 f:[{no:[],txt:"“You're very funny,” says Clara. “I can't always tell when you've stopped. I'd like to be sure you take some things seriously.”"},{no:[],txt:"“I laugh a good deal around you,” Clara says, frowning. “It isn't evidence. I wish it were.”"}],
 none:[{no:[],txt:"“I haven't enough to go on,” says Clara. “A name and an opinion about the weather. You must see that.”"}]
};
const CLARA_LIBRARY=[
 {txt:"The reading room's nearly empty. Clara slides a book across the table and puts her finger on a paragraph. “Read that,” she whispers, “and tell me what's wrong with it.”",opts:[
   {line:'lib_find_the_fault',t:'Read it, and find the fault.',chk:['acu',12],r:"You put your finger on it. “YES,” says Clara, out loud. Somebody says shh."},
   {line:'lib_what_did_you_see',tags:['asks'],note:['margins','Argues with books in the margins. She only does it to her own.'],t:'“What did you see in it?”',r:"She shows you. He's counted the same thing twice. “I'd have written it in the margin,” says Clara, “if it were mine. All of mine are covered.”"},
   {line:'lib_he_must_know',t:'“I expect the author knows best.”',r:"“I expect he thinks so,” says Clara, and takes the book back."},
   {line:'lib_whisper_joke',t:'Whisper: “It’s upside down.”',chk:['hum',11],r:"She looks. She actually looks. She has to put her forehead down on the table until she's stopped laughing."}]},
 {txt:"Clara's got a stack of forty copybooks at her elbow and red ink on her chin. She doesn't know about the chin.",opts:[
   {line:'lib_help_mark',t:'Take half the stack.',r:"She watches you do the first three before she'll look at her own. “You're too kind to them,” says Clara. She lets you go on."},
   {line:'lib_worst_one',tags:['asks'],note:['pupils','Keeps the worst speller in the school after class. She says he’s the cleverest one she has.'],t:'“Which one’s the worst?”',r:"She has it on top. There isn't a word in it spelled right. “He's the cleverest child I've ever taught,” says Clara. “I keep him after school. He thinks that it's a punishment.”"},
   {line:'lib_ink_on_chin',t:'Tell her about the ink.',r:"“Thank you,” says Clara. She rubs at it, and now it's on her cheek as well."},
   {line:'lib_give_it_up_soon',t:'“You’ll be glad to give this up one day.”',r:"The pen stops. “Shall I,” says Clara."}]},
 {txt:"“There's a geology they won't let me take out,” Clara whispers. “It's reference. I've been copying it. I'm up to the letter M.”",opts:[
   {line:'lib_read_it_out',t:'Read it out to her while she writes.',r:"You do four pages, very low, with your heads close together over the lamp. It's all about gravel."},
   {line:'lib_why_copy',tags:['asks'],note:['copying','Copying out a geology by hand, because the library won’t lend it. She means to write her own.'],t:'“What will you do when you get to Z?”',r:"“Write a better one,” says Clara. She looks surprised that she said it out loud. She doesn't take it back."},
   {line:'lib_under_my_coat',t:'“I could get it out under my coat.”',chk:['ner',12],r:"She's tempted. You can see it. “It's nine pounds,” she says at last. “They'd notice.”"},
   {line:'lib_sounds_dull',t:'“Isn’t there anything livelier?”',r:"“Than the age of the earth?” says Clara."}]}
];
AWAY.clara={where:()=>'Hunts fossils on the Lincoln Park lakeshore, Saturday afternoons.',
 learn:["teacher", "Teaches at a school on Wells Street. Came west alone from New England."],
 who:"“Clara Whitfield,” she says. “I teach at the Wells Street school. I came out from Massachusetts, on my own.” She waits, in case you'd like to say something about that.",
 end:"Clara shuts her notebook. “Well?” she says.",
 yes:"“Sunday afternoon,” says Clara. “Mrs. Abernathy will be watching. She always is.”",
 bye:"“Good day,” says Clara. By the time you look back she's writing again.",
 hello:[
   {line:'hello_why_chicago',t:'“What made you pick Chicago?”',r:"“It needed teachers,” says Clara. “And it had a lake. Nobody mentioned the smell.”"},
   {line:'hello_was_brave',t:'“That was brave.”',r:"“It was a train,” says Clara. “I sat down, and it did the rest.”"},
   {line:'hello_family_mind',t:'“Didn’t your family mind?”',r:"“Some of them still do,” says Clara. “They write to me about it.”"}],
 spots:{
  "Decoration Day":{corner:'bandstand',look:'The woman in spectacles, writing in a notebook',first:"A band's playing for the old soldiers, and the park smells of cut lilac. A young woman in spectacles sits very straight on a bench at the back, writing something in a small notebook.",
   again:"The band's playing for the old soldiers. Clara's on a bench at the back with her notebook. She moves her bag so that you can sit.",
   opts:[
     {line:'away_taking_notes',t:'“Are you taking notes?”',r:"“Observations,” says Clara. “Crowds are very regular, if you watch them long enough. They'd be appalled to know.”"},
     {line:'away_slow_march',t:'“They’re playing that very slowly.”',r:"“It's for marching to,” says Clara. “Some of them have a cane, now. I think it's rather good of the band.”"},
     {line:'away_nose_in_it',t:'“You’ll miss the band, with your nose in that.”',r:"“I can hear it from here,” says Clara. She doesn't look up."}]},
  "Independence Day":{corner:'fireworks',look:'The woman in spectacles, looking at her watch',first:"It's nearly dark, and the whole park is looking up. A young woman in spectacles is looking at her watch instead. “Eleven seconds between them,” she remarks, possibly to you.",
   again:"It's nearly dark. Clara's timing the fireworks with her watch. “Eleven seconds,” she says, by way of good evening.",
   opts:[
     {line:'away_count_along',t:'Count the next one with her.',r:"You both count under your breath. It's twelve. “He's getting tired,” says Clara, and writes it down."},
     {line:'away_how_often',t:'“You’re missing the fireworks.”',r:"“I've seen them,” she says. “They go up. I wanted to know how often.”"},
     {line:'away_just_enjoy',t:'“Can’t you just enjoy it?”',r:"“I was,” says Clara."}],
   bye:"“Good night,” says Clara. By the time you look back she's got her watch out again."},
  library:{corner:'readingroom',first:"There's one lamp still lit at the long table in the reading room, and a young woman in spectacles behind a wall of books. She's reading two of them at once.",topics:CLARA_LIBRARY,note:'Reads at the Public Library on Tuesday evenings.',
   opts:[
     {line:'away_room_for_one',t:'“Is there room behind there for one more?”',r:"She moves eleven books to make a gap. “Mind the Germans,” whispers Clara. “They're in order.”"},
     {line:'away_which_book',t:'“Which of the two is better?”',r:"“They disagree,” says Clara, very low. “I'm waiting to see who loses his temper first.”"},
     {line:'away_ruin_eyes',t:'“You’ll ruin your eyes.”',r:"“So I'm told,” she says. “I'd like to finish the page first.”"}],
   end:"They've begun to put out the lamps. Clara shuts both of her books. “Well?” she whispers.",
   bye:"“Good night,” whispers Clara. By the time you look back she's opened one of them again."}}
};
