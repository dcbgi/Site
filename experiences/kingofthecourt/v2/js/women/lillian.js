/* ---------- Lillian ---------- */
const L_TOPICS=[
 {no:['watching','alone'],about:['books'],txt:"“As Plato said,” she announces, “‘the unexamined life is not worth... eating?’”",opts:[
   {line:'correct_her_gently',to:'a',t:'Correct her, gently.',r:"“Living! Of course. Thank you.” She writes it on her cuff."},
   {line:'correct_her_smugly',to:'b',t:'Correct her, smugly.',r:"She goes quiet for a long while."},
   {line:'let_it_go',to:'b',t:'Let it go.',r:"She sails on, mangling Aristotle next."},
   {line:'plato_was_famously_hungry',to:'a',t:'“Plato was famously hungry.”',chk:['hum',12],r:"She honks with laughter, then claps both hands over her mouth."},
   {line:'like_about_plato',to:'a',tags:['asks'],note:['quotes','Misquotes philosophers constantly. Likes that nobody laughs at Plato.'],t:'“What do you like about him?”',r:"“That nobody laughs at him,” says Lillian. Then she thinks about it. “Out loud.”"}],
  tree:{
   a:{txt:"She consults her cuff. It's covered in small writing. “‘Know thy shelf,’” reads Lillian. She holds it up to the light. “I don't think that can be right, either.”",opts:[
     {line:'thyshelf_do',t:'“I know mine. It’s got a cup on it.”',chk:['hum',10],r:"“MINE'S got a stuffed owl,” she says. “I know him extremely well.” She's laughing so hard that she's smudged Socrates."},
     {line:'thyshelf_self',t:'“‘Self,’ I think. But I like yours.”',r:"“Do you?” says Lillian. She looks at the cuff again. She leaves it as it is."},
     {line:'thyshelf_cuff',t:'“Do you wash your cuffs, or start a library?”',r:"“Bridget irons them flat,” she says. “She's got as far as Kant.”"}]},
   b:{txt:"“Anyway,” says Lillian. She's lost her place. She does look very tired of Plato, just for a moment. “I'm sure it's all very true.”",opts:[
     {line:'verytrue_what',t:'“What do YOU think?”',r:"She looks about to see who you mean. “I think,” she says slowly, “that he can't have had many people in to dinner.”"},
     {line:'verytrue_buns',t:'“Shall we find you a bun?”',r:"“OH,” says Lillian. That's the end of Plato. She buys two, and she gets a cent off."},
     {line:'verytrue_read',t:'“You should read him in order.”',r:"“There's an ORDER?” she says. She sags."}]}}},
 {when:w=>likes(w,'level6')&&!hasNote(w,'books'),no:['watching','dance','dawn'],about:['numbers'],txt:[{no:['away'],txt:"She's scribbling figures on a napkin, fast. Freight rates. Hog prices. She sees you looking and crumples it."},
   {no:[],txt:"She's scribbling figures on a scrap of paper, fast. Freight rates. Hog prices. She sees you looking and crumples it."}],opts:[
   {line:'those_are_your_fathers_books',to:'a',tags:['asks'],note:['books','Secretly does her father’s accounts at Shaw Packing. Brilliant with numbers. Thinks it makes her unmarriageable.'],t:'“Those are your father’s books, aren’t they.”',chk:['acu',12],r:"She goes white. “If Mother finds out I'll be sent to a finishing school in Switzerland.” Then, very quietly: “I'm better at it than he is.”"},
   {line:'pretend_you_saw_nothing',to:'b',t:'Pretend you saw nothing.',r:"She seems relieved, and a little disappointed."},
   {line:'a_shopping_list',to:'b',t:'“A shopping list?”',r:"“Yes. Exactly. Hats.”"},
   {line:'youre_fast_at_that',to:'a',t:'“You’re fast at that.”',r:"She looks at you like no one has ever said that to her."}],
  tree:{
   a:{txt:"She smooths the paper out again. She can't help it. “It doesn't come out,” says Lillian. “There's nine dollars that's just — walked off. I've been after it since breakfast.”",opts:[
     {line:'ninedollars_look',t:'Look at it with her.',chk:['acu',11],r:"You find it together, down at the bottom, pretending to be a seven. “THERE you are!” she says to it."},
     {line:'ninedollars_shut',t:'Stand so nobody else can see.',r:"She looks up at your back, and then down. She does the whole column in the time it takes you to breathe in. “Got him,” says Lillian."},
     {line:'ninedollars_let',t:'“It’s only nine dollars.”',r:"“It's not the NINE DOLLARS,” she says. “It's where it THINKS it's going.”"}]},
   b:{txt:"“It's nothing,” says Lillian. The scrap's in her fist. Her lips are still moving. She's got to forty-four thousand.",opts:[
     {line:'stillmoving_wait',t:'Wait until she’s got to the end.',r:"It takes a minute or so. She breathes out. She looks at you, and knows perfectly well what you were doing. She doesn't say anything. She just goes a nice color."},
     {line:'stillmoving_carry',t:'“Carry the two.”',chk:['hum',11],r:"“I DID carry the—” says Lillian. She claps a hand over her mouth. Over the top of it her eyes are enormous, and laughing."},
     {line:'stillmoving_hats',t:'“That’s a long shopping list.”',r:"“It's a very large family,” she says."}]}}},
 {no:['watching','dance','alone','races'],about:['society'],txt:"Two Prairie Avenue girls walk past without a word. Lillian waves anyway, a beat too eagerly.",opts:[
   {line:'their_loss',to:'a',t:'“Their loss.”',r:"“Do you really think so?”"},
   {line:'why_do_you_keep_trying',to:'b',tags:['asks'],note:['snubbed','Old-money girls snub her. She keeps trying because her mother says she must.'],t:'“Why do you keep trying?”',r:"“Because Mother says I must.”"},
   {line:'make_a_remark_that_makes',to:'a',t:'Make a remark that makes her laugh at them.',chk:['cha',12],r:"A goose honk of laughter. The girls turn around. Lillian doesn't care, for once."},
   {line:'say_nothing',to:'b',t:'Say nothing.',r:"She pretends she didn't wave."}],
  tree:{
   a:{txt:"“That was Cora,” says Lillian. “She borrowed my gloves in March.” She watches them go. “They did suit her,” she adds. She's incurable.",opts:[
     {line:'coragloves_get',t:'“I’ll go and ask for them back.”',chk:['ner',10],r:"“Oh, DON'T,” she says, thrilled to the bone. You take three steps, and she's hanging on to your coattails, and honking."},
     {line:'coragloves_nice',t:'“You’re nicer than any of them.”',r:"“That's only because I've had to be,” says Lillian. She thinks. “No. I think I just am. Isn't that annoying?”"},
     {line:'coragloves_forget',t:'“Forget about them.”',r:"“I do try to,” she says. “They come by at the same time every day.”"}]},
   b:{txt:"Lillian's put her hand away. “I always go on one second too long,” she says. “I can feel it happening. There's a proper place to stop, and I see it go by.”",opts:[
     {line:'onesecond_wave',t:'Wave after them yourself, enormously.',r:"You use both arms. You shout ‘GOODBYE!’ They speed up. “That was MINUTES too long,” says Lillian, in raptures."},
     {line:'onesecond_like',t:'“That’s the second I like.”',r:"“Which?” she says. “The extra one.” She has to look inside her bag for something, for quite some time."},
     {line:'onesecond_so',t:'“Then stop sooner.”',r:"“Yes,” says Lillian. “I'll just stop sooner.” She sits on her hand."}]}}},
 {no:['outdoors'],about:['society','you'],txt:"Something you say makes her laugh, a loud honk, and she claps both hands over her mouth, scarlet.",opts:[
   {line:'laugh_at_the_laugh',to:'b',t:'Laugh at the laugh.',r:"She stops at once."},
   {line:'thats_the_best_laugh_in',to:'a',t:'“That’s the best laugh in Chicago.”',r:"“It's a dreadful laugh.” She's beaming."},
   {line:'pretend_nothing_happened',to:'b',t:'Pretend nothing happened.',r:"She's grateful, a little."},
   {line:'honk_back',to:'a',t:'Honk back.',chk:['ner',11],r:"Now everyone is staring at both of you. She's delighted."},
   {line:'why_cover',to:'a',tags:['asks'],note:['laugh','Laughs like a goose. Her mother calls it a farmyard.'],t:'“Why do you cover it up?”',r:"“Mother says it's a farmyard,” says Lillian through her fingers."}],
  tree:{
   a:{txt:"“I got it from my grandmother,” says Lillian. “She'd eleven children and one room. When she laughed in Omaha the dogs barked in Council Bluffs. She never covered it up in her LIFE.”",opts:[
     {line:'grandomaha_dogs',t:'“I thought I heard a dog.”',r:"She's off again. There IS a dog, somewhere outside, and it's joining in."},
     {line:'grandomaha_her',t:'“She’d be glad it’s still going.”',chk:['cha',11],r:"Lillian's hand had started up toward her mouth. It gets as far as her chin. She puts it down in her lap, and holds it there with the other one."},
     {line:'grandomaha_mother',t:'“What does your mother’s sound like?”',r:"“Exactly the same,” she says. “She has it in the cupboard under the stairs. I've heard the brooms fall over.”"}]},
   b:{txt:"Lillian's got it back under control. She looks very neat. “That's better,” she says. She doesn't sound better.",opts:[
     {line:'pianoshut_open',t:'“I’m sorry. I liked it the other way.”',r:"She looks at you through her eyelashes, to be sure. A very small honk gets out. It's just to see what you'd do."},
     {line:'pianoshut_tale',t:'Tell her the one about the bishop and the goat.',chk:['hum',12],r:"She holds out till the goat. She really tries. She's got her whole glove in her mouth. Then it gets to the font."},
     {line:'pianoshut_yes',t:'“Much more ladylike.”',r:"“Thank you,” says Lillian. She doesn't make another sound for some time."}]}}},
 {no:['watching','alone'],about:['yards'],txt:"“Everyone thinks the stockyards are disgusting,” she says quietly. “I loved it. Papa took me every Saturday.”",opts:[
   {line:'take_me_sometime',to:'a',t:'“Take me sometime.”',r:"“Truly? You'd go?” She looks about ten years old."},
   {line:'they_are_disgusting',to:'b',t:'“They are disgusting.”',r:"“Yes. Well.”"},
   {line:'what_did_you_love_about',to:'a',tags:['asks'],note:['stockyards','Loved going to the stockyards with her father as a child. Misses it.'],t:'“What did you love about it?”',r:"The noise, the trains, the numbers on the chalkboards. Especially the numbers."},
   {line:'talk_about_the_new_refrigerated',to:'a',t:'Talk about the new refrigerated railcars.',chk:['acu',11],r:"She forgets to be ladylike for a whole ten minutes."}],
  tree:{
   a:{txt:"“There was a man called Dutch,” she says. “He let me ring the bell. Opening bell, every Saturday. I had to stand on a bucket. And the whole place would just GO.” She's got her hand up, on a rope that isn't there.",opts:[
     {line:'openingbell_ring',t:'“Ring it.”',r:"She pulls. “CLANG!” says Lillian, out loud, in front of everybody. She stands there, with her chest going up and down. You'd swear you could hear hooves."},
     {line:'openingbell_dutch',t:'“Is Dutch still there?”',r:"“He sends me a card on my birthday,” she says. “It just says, ‘Ready when you are.’ He puts it every year.” She's never thought about that before. You can see her start."},
     {line:'openingbell_smell',t:'“And the smell?”',r:"“You stop noticing after a year,” says Lillian. “And then you go away, and you never stop.”"}]},
   b:{txt:"“Most people hold their noses,” says Lillian. “When we're introduced. They don't know they're doing it. It's only a tiny bit. Just here.” She shows you, on her own.",opts:[
     {line:'holdnoses_no',t:'Breathe in, as deep as you can.',chk:['ner',11],r:"“Violets,” you say. “And ink.” She doesn't know what to do with her face at all. “It's the ink,” she says faintly. “I'd a leaky pen.”"},
     {line:'holdnoses_bacon',t:'“They never hold them at breakfast.”',r:"“They have TWO HELPINGS!” says Lillian. She's never been so indignant, or enjoyed it so much."},
     {line:'holdnoses_well',t:'“Well, you can’t blame them.”',r:"“No,” she says. “I don't. I never have.”"}]}}},
 {no:[],about:['society','food'],txt:"“I gave a tea,” says Lillian. “Mother sent forty cards. I had on the pink.” She's smiling very hard. “There was such a lot of cake left over.”",opts:[
   {line:'fortycards_came',to:'a',t:'“How many came?”',r:"“Two,” she says. “One of them thought we were the Fields.”"},
   {line:'fortycards_cake',to:'b',t:'“What kind of cake?”',r:"“Three kinds!” says Lillian. Her face comes right up. “I chose them. There was a lemon one.”"},
   {line:'fortycards_fools',to:'a',t:'“Then the ones who didn’t come are fools.”',chk:['hum',10],r:"“That's ninety-five percent of them,” she says. She thinks it over. “It does seem high.”"},
   {line:'fortycards_try',to:'b',tags:['asks'],note:['thetea','Gave a tea for forty people. Two came.'],t:'“Maybe the cards went astray.”',r:"“Thirty-eight of them?” says Lillian. She'd like to believe it. She's too good at sums."}],
  tree:{
   a:{txt:"“Mother stood at the window,” she says. “From three until six. She kept saying it was the traffic. She'd had her hair done.” She isn't smiling now. “I didn't mind for me.”",opts:[
     {line:'traffic_mother',to:'a2',t:'“Nobody ever asks about your mother.”',r:"“No,” says Lillian. “They don't, do they? She used to do the accounts in a shed. She was so FUNNY. She doesn't do it here.”"},
     {line:'traffic_did',to:'a2',t:'“What did you do?”',r:"“I made her play cards,” she says. “We had two whole tables to ourselves. She cheats!” The goose gets out, a little."},
     {line:'traffic_again',to:'z',t:'“You’ll do better next time.”',r:"“Yes,” says Lillian. “I'll have to find out what I did.”"}]},
   b:{about:['food'],txt:"“I ate the lemon cake,” says Lillian. “I didn't mean to. I sat down next to it, only to be company, and then there was just the plate.”",opts:[
     {line:'lemonplate_good',to:'b2',t:'“And how was it?”',r:"“It was HEAVEN,” she says, with her whole heart. “I'd do it again. I'd ask nobody.”"},
     {line:'lemonplate_whole',to:'b2',t:'“I’d have brought a fork.”',r:"“There were eighty,” says Lillian. “I'd counted them out.” She looks at you as if she were laying one more."},
     {line:'lemonplate_all',to:'z',t:'“The whole cake?”',r:"She shuts her mouth. “It was quite a small one,” she says."}]},
   a2:{txt:"“When we lived by the yards everyone came,” she says. “They'd just walk in. They sat on the coal box. Nobody'd got a card. I don't think that anybody would have known what to do with one.”",opts:[
     {line:'coalbox_ask',to:'z',t:'“Ask THEM.”',chk:['acu',10],r:"Lillian stares at you. “To Prairie Avenue?” she says. “In their BOOTS?” You can see it getting hold of her. “Mrs. Kolar would bring her own chair,” she whispers."},
     {line:'coalbox_me',to:'z',t:'“I’ve never had a card in my life.”',r:"She finds one in her bag, and writes your name on it. She thinks, and underneath she puts, ‘Any time.’"}]},
   b2:{txt:"“I'd put out place cards,” says Lillian. “I do them very well. I went round afterward and collected them up, and I read them all out loud. ‘Mrs. Palmer. How GOOD of you to come.’”",opts:[
     {line:'placecards_do',to:'z',t:'“‘My dear Miss Shaw, such cake.’”',chk:['hum',11],r:"She honks. She takes your hand like a duchess. “Mrs. Palmer! You've grown a mustache.”"},
     {line:'placecards_keep',to:'z',t:'“Did you keep them?”',r:"“They're in a drawer,” she says. “They might be wanted.” She looks up. “I made one for you. It's quite recent.”"}]},
   z:{about:['society'],txt:"“I'll tell you the worst thing,” says Lillian. “I'd practiced what to say when it got too crowded.”",opts:[
     {line:'toocrowded_say',t:'“Tell me. I’ll crowd you.”',r:"You stand a little nearer. She's forgotten every word of it."},
     {line:'toocrowded_day',t:'“You’ll need it one day.”',r:"“Do you think so?” she says. She's looking at you to see if you're being kind. You're not. You do think so."},
     {line:'toocrowded_cake',t:'“There’s none of the cake left, I suppose.”',r:"“There's a BIT,” says Lillian. “I was saving it for somebody who'd come.”"}]}}},
 {no:[],about:['society'],txt:"“I walked all the way down State Street with a price ticket on my hat,” says Lillian. “Eleven dollars. Four people told me. They were all so NICE about it.”",opts:[
   {line:'hatticket_cheap',to:'a',t:'“You’re worth more than that.”',r:"“The hat was,” she says. “It was marked down from fifteen.” She'd have stopped there, if you weren't laughing. So she honks as well."},
   {line:'hatticket_who',to:'b',t:'“Who were the four?”',r:"“Three ladies, and a horse,” says Lillian. “He only chewed it. I think it was meant well.”"},
   {line:'hatticket_feel',to:'b',tags:['asks'],note:['valued','Walked down State Street with the price ticket on her hat.'],t:'“What did you do?”',r:"“I said I was having it valued,” she says. She's amazed at herself, all over again. “I SAID that. Out loud!”"},
   {line:'hatticket_always',to:'a',t:'“These things always happen to you.”',r:"“They do,” says Lillian. “I keep a sort of list.”"}],
  tree:{
   a:{txt:"“I went back and I worked it out,” she says. “I've been embarrassed for about a third of my life. That's counting nights.” She has a think. “I don't seem to die of it.”",opts:[
     {line:'athird_nights',to:'a2',t:'“What happens at night?”',r:"“I go over it again,” says Lillian. “In case I missed any.”"},
     {line:'athird_mine',to:'a2',t:'“I once waved for a full minute at a man who was waving at somebody else.”',chk:['hum',10],r:"She takes hold of your arm. “What did you DO?” she says. “I went and got on his train.” She can't get her breath."},
     {line:'athird_try',to:'z',t:'“You shouldn’t care so much what they think.”',r:"“I know,” says Lillian. “I'm embarrassed about that, too.”"}]},
   b:{txt:"“I told Mrs. Armour I was having the hat valued,” says Lillian, “and she LAUGHED. Not at me. It was a real one. She's got a sort of whistle in it. I never knew! She put up her hand, just like I do.”",opts:[
     {line:'armourwhistle_all',to:'b2',t:'“Maybe they’re all hiding one.”',chk:['cha',11],r:"Lillian's mouth opens slowly. She's seeing the whole of Prairie Avenue, with its hand up. “Oh,” she says. “Oh, the poor things.”"},
     {line:'armourwhistle_do',to:'b2',t:'“Do the whistle.”',r:"She does it. It's a kettle, and then it's a goose, and then it's a kettle and a goose."},
     {line:'armourwhistle_friend',to:'z',t:'“You could be useful friends.”',r:"“Useful,” says Lillian. She turns it over. “That's what Mother said.”"}]},
   a2:{txt:"“I had a governess who said a lady should pass through a room and leave no trace,” says Lillian. “Like a ghost, she meant. I got my sash shut in the door. It took the door off.”",opts:[
     {line:'notrace_trace',to:'z',t:'“I like a trace.”',r:"She looks behind her. There's a glove, and two hairpins, and the other glove. “There's rather a LOT,” she says."},
     {line:'notrace_door',to:'z',t:'“It must have been a bad door.”',r:"“It was oak,” says Lillian. “It was a very good sash.”"}]},
   b2:{txt:"“I said, ‘I think your laugh's lovely,’” she says. “It was out before I'd looked at it. She went pink. She's sixty! She said that nobody had ever told her so.”",opts:[
     {line:'sixtypink_good',to:'z',t:'“You’ve made her year.”',r:"“Have I?” says Lillian. She's never thought of herself as someone who could."},
     {line:'sixtypink_you',to:'z',t:'“I know another one like that.”',chk:['ner',11],r:"She waits for you to say who. It takes far longer than it should. Then up go both hands. You take them down again."}]},
   z:{txt:"“I've left the ticket on,” says Lillian. She shows you. It's tucked under the ribbon. “It's to remind me that I didn't die of it.”",opts:[
     {line:'leftticket_good',t:'“Don’t you ever take it off.”',r:"“I shan't,” she says. She tips the hat at you. She's never had the nerve for that hat before."},
     {line:'leftticket_offer',t:'“I’ll give you twelve.”',r:"“SOLD,” says Lillian. It comes out like a man in a yard. She doesn't even cover her mouth."},
     {line:'leftticket_mother',t:'“What will your mother say?”',r:"“She'll say eleven was too much,” she says. “She'd have got them down to nine.”"}]}}},
 {no:['watching','alone'],about:['society'],txt:"“I've been learning how to come into a room,” says Lillian. “There's a man. It's two dollars an hour. You're supposed to think of a lily.”",opts:[
   {line:'thelily_show',to:'a',t:'“Show me.”',r:"She goes back a few steps, and thinks of a lily. She comes in. She's walked into a post."},
   {line:'thelily_think',to:'b',tags:['asks'],note:['lily','Takes lessons in how to come into a room. She’s supposed to think of a lily.'],t:'“What do you really think of?”',r:"“My feet,” she says. “Then I think, ‘Don't think of your feet.’ And then there isn't anything else.”"},
   {line:'thelily_two',to:'b',t:'“Two dollars an HOUR?”',r:"“I KNOW,” says Lillian. “You could get a whole ham.”"},
   {line:'thelily_need',to:'a',t:'“I expect it’ll help.”',r:"“That's what everybody says,” she says. She practices being a lily for a bit. It makes her look ill."}],
  tree:{
   a:{txt:"“He says that I arrive too much,” she says. “I'm to do it as if I'd always been there. But I haven't! I've just COME!”",opts:[
     {line:'arrivetoomuch_more',to:'a2',t:'“I like it when you arrive.”',r:"“Do you?” says Lillian. “You can hear me from the corner, Papa says.” “I listen for it,” you say. She doesn't know where to look."},
     {line:'arrivetoomuch_he',to:'a2',t:'“How does HE come into a room?”',r:"She does him. He comes in sideways, as if he were looking for his umbrella. It's very good, and quite cruel, and she's shocked at herself."},
     {line:'arrivetoomuch_quiet',to:'z',t:'“You could come in a bit quieter.”',r:"“Yes,” says Lillian, quietly."}]},
   b:{about:['yards'],txt:"“You know who comes into a room?” says Lillian. “Papa. He just opens it. He says, ‘WELL!’ And everyone looks round, and they're glad. Nobody taught him a lily.”",opts:[
     {line:'wellpapa_try',to:'b2',t:'“Try it his way.”',chk:['ner',9],r:"She looks round. She squares up to it. “WELL!” says Lillian. Everybody looks up. A man lifts his hat to her. She's got both hands on her cheeks. “They looked GLAD,” she says."},
     {line:'wellpapa_like',to:'b2',t:'“You’re like him.”',r:"“That's what they say when I've done something wrong,” she says. You tell her that isn't how you meant it. She holds on to that."},
     {line:'wellpapa_man',to:'z',t:'“It’s different for a man.”',r:"“I've noticed,” says Lillian."}]},
   a2:{about:['yards'],txt:"“When I was small, and Papa had been away buying, I used to hear his boots,” she says. “And I'd go down those stairs so fast that I never touched them. I didn't think of a lily.” She sighs. “I'm not supposed to run to people now.”",opts:[
     {line:'runtopeople_do',to:'z',t:'“You could run to me.”',r:"She laughs. She sees you mean it. “I'd knock you down,” says Lillian. She's thinking about it, though."},
     {line:'runtopeople_him',to:'z',t:'“I’ll bet he misses it.”',chk:['cha',11],r:"“I never thought of that,” says Lillian. “I thought that I was too big.” She's quite still. “He's stopped shouting ‘I'm home.’ I think he must have got tired of nobody coming.”"}]},
   b2:{txt:"“I'll tell you a secret about the lily,” she says. “I looked it up. They're poisonous. And they can only stand up if they've got a stick.”",opts:[
     {line:'liliesstick_what',to:'z',t:'“So what are you?”',r:"She gives it a great deal of thought. “A potato,” says Lillian. Then she's horrified, and then she's honking. “You can do ANYTHING with a potato.”"},
     {line:'liliesstick_no',to:'z',t:'“You never needed a stick.”',r:"She tries to make a joke of that one. It won't go. “Thank you,” she says to her gloves."}]},
   z:{about:['society'],txt:"“I'm to come into the Fields' ballroom, on Friday,” says Lillian. “There's a staircase. There are thirty-one steps, and everybody looks. I've been to count them.”",opts:[
     {line:'ballroomstair_bottom',t:'“I’ll be thinking of you on every one.”',r:"“Think hard at nineteen,” she says. “It's got a loose rod.”"},
     {line:'ballroomstair_well',t:'“When you get to the bottom, shout ‘GOOD EVENING!’”',r:"“They'd DIE,” breathes Lillian. She's gone bright pink with the wickedness of it. You wouldn't bet against it."},
     {line:'ballroomstair_potato',t:'“Think of your supper.”',r:"“Potatoes,” she says. “With BUTTER.” And all at once she isn't frightened any more."}]}}},
 {no:['dawn'],about:['numbers'],txt:"“I made fourteen dollars this morning,” says Lillian. “By accident. I only said that wheat looked tired. Papa's friend took his hat and RAN.”",opts:[
   {line:'wheattired_how',to:'a',t:'“How did you know?”',r:"“It'd gone up for nine days on no news,” she says. “It was just hoping.” She covers her mouth. “Sorry.”"},
   {line:'wheattired_sorry',to:'b',tags:['asks'],note:['wheat','Can tell which way prices are going, and says sorry for it.'],t:'“What are you sorry for?”',r:"“It's not very pretty,” says Lillian. “Knowing things.”"},
   {line:'wheattired_hogs',to:'a',t:'“How do hogs look?”',r:"“Hogs look WONDERFUL,” she says, and claps her hand over it, and then takes the hand away. “They do, though.”"},
   {line:'wheattired_luck',to:'b',t:'“Beginner’s luck.”',r:"“I expect so,” says Lillian. “That's eleven times now.”"}],
  tree:{
   a:{txt:"“It's not that I'm clever,” she says. “It's just that they TALK. The numbers. If you've got enough of them in a row they start telling you what they're worried about. Is that mad?”",opts:[
     {line:'numberstalk_what',to:'a2',t:'“What are they worried about today?”',r:"“Rain, in Kansas,” says Lillian. “And there's a man called Hutchinson, and he's lying to somebody.” She's got her glove off, she's doing it on her fingers. She's forgotten you're there. She's lovely."},
     {line:'numberstalk_not',to:'a2',t:'“No. It’s what a good trader would give his arm for.”',r:"“An ARM?” she says. “What's he getting for it?” It takes her a moment. The honk comes all the way from her boots."},
     {line:'numberstalk_odd',to:'z',t:'“It’s a bit unusual, for a girl.”',r:"“Yes,” says Lillian. “So they tell me. It's mostly girls who tell me.”"}]},
   b:{txt:"“Mother says that men don't like it when I know things,” she says. “They like to explain. So when Mr. Leiter told me what a freight rate was, I said, ‘GOODNESS.’ It took him an hour. He'd got it wrong.”",opts:[
     {line:'goodness_him',to:'b2',t:'“How wrong?”',r:"“Four cents a hundredweight,” says Lillian. “I lay awake. He's going to lose his HOUSE.”"},
     {line:'goodness_me',to:'b2',t:'“Explain it to me. I don’t know.”',chk:['acu',9],r:"She checks your face for a trick. There isn't one. She explains it with a glove and six hairpins. It's the clearest thing you ever heard. “So THERE,” she finishes, to the glove."},
     {line:'goodness_men',to:'z',t:'“Most men do like that.”',r:"“Goodness,” says Lillian."}]},
   a2:{txt:"“I'd like to have a desk,” says Lillian. “Not a little one, with a drawer for ribbon. A big ugly one with ink on. And there'd be a man at the door, who says, ‘Miss Shaw's busy.’”",opts:[
     {line:'uglydesk_busy',to:'z',t:'“‘Miss Shaw’s busy.’”',r:"You say it with your arms folded, to nobody. She hugs herself. “Say it again,” she says. “Say it as if he'd come about LARD.”"},
     {line:'uglydesk_get',to:'z',t:'“Get the desk.”',r:"“Where'd I put it?” she says. You can see that it isn't a no. She's measuring something, between her hands."}]},
   b2:{txt:"“I'm going to tell Mr. Leiter,” says Lillian. “I'll write him a letter. I'll say I heard it from Papa. I can't let him lose a house just because I said ‘goodness.’”",opts:[
     {line:'tellleiter_own',to:'z',t:'“Say you heard it from you.”',chk:['ner',10],r:"She goes quite pale. She gets out her pencil. She crosses out two words, and puts in one. “‘I think,’” she reads. “It looks so BARE.”"},
     {line:'tellleiter_kind',to:'z',t:'“You’re a kind person.”',r:"“I'm soft,” she says. “Papa says so. He says it as if he'd got a pain.” She's going to do it, though."}]},
   z:{txt:"“Mother's going to ask what we talked about,” says Lillian. “What did we talk about?”",opts:[
     {line:'talkedabout_hats',t:'“Hats.”',r:"“Hats,” she says. “They're up nine cents.” It's a while before either of you can say anything else."},
     {line:'talkedabout_truth',t:'“Wheat.”',r:"“She'll have the DOCTOR,” says Lillian. But you can see that she's thinking of saying it."},
     {line:'talkedabout_you',t:'“You. It was the best talk I’ve had all week.”',r:"She thinks you must have left something off the end. You haven't. “Mine, too,” says Lillian."}]}}},
 {no:['watching','dance','races','alone'],about:['books'],txt:"Lillian's reading something under the edge of her muff. She looks up. “It's improving,” she says. It's got a pirate on the front.",opts:[
   {line:'muffpirate_him',to:'a',t:'“Is HE improving?”',r:"“Not so far,” she says. “I've got as far as page ninety. He's getting worse and worse.” She couldn't be happier."},
   {line:'muffpirate_other',to:'b',tags:['asks'],note:['pirates','Holds philosophy books. Reads ones with pirates in.'],t:'“What happened to the philosophers?”',r:"“I hold those,” says Lillian. “I read these.”"},
   {line:'muffpirate_aloud',to:'a',t:'“Read me the good part.”',r:"“They're ALL good parts,” she says. She finds you one. She does the pirate in Papa's voice."},
   {line:'muffpirate_trash',to:'b',t:'“Isn’t that a servant’s book?”',r:"“It's Cook's,” says Lillian. “She's let me have it until Friday. She's got a waiting list.”"}],
  tree:{
   a:{txt:"“There's a girl in it,” she says. “She's a stowaway. She's in a barrel. She has got a sharp tongue, and a little waist, and she's never been sorry for anything.” She looks down at herself. “I shouldn't fit in the barrel.”",opts:[
     {line:'barrelgirl_you',to:'a2',t:'“I’d sooner have you aboard.”',r:"“I'd be sick,” says Lillian. “I'd be so sick! I'd say sorry to the bucket.” She's glowing."},
     {line:'barrelgirl_books',to:'a2',t:'“You’d be running the ship’s accounts in a week.”',r:"She starts to honk, and it stops, because she's thinking. “They'd be losing it on the rum,” she says. “You'd have to split the shares by the WATCH.”"},
     {line:'barrelgirl_waist',to:'z',t:'“They always have a little waist.”',r:"“Yes,” says Lillian. She turns down the corner of her page."}]},
   b:{txt:"“I've got Schopenhauer in my bag as well,” says Lillian. “The trouble is that you can't want to know what happens. Nothing HAPPENS. He's sad on page one, and he's sad at the end. Nobody even falls overboard.”",opts:[
     {line:'nooverboard_push',to:'b2',t:'“Someone should push him.”',chk:['hum',11],r:"“Mrs. Kolar would,” she says. “She'd say, ‘Cheer up, Arthur.’” She has to give you the muff to hold."},
     {line:'nooverboard_why',to:'b2',t:'“Then why carry him?”',r:"“So that people will think I'm clever,” says Lillian. “It doesn't work. I think they can see the pirate.”"},
     {line:'nooverboard_deep',to:'z',t:'“You have to dig a bit, with philosophy.”',r:"“I dug,” she says. “It was all him.”"}]},
   a2:{txt:"“I write them, sometimes,” says Lillian. It's hardly any sound. “In the bath. I don't write it DOWN. There's a girl in it who's rather large, and she has a very loud laugh. It's how they find each other in the fog.”",opts:[
     {line:'inthefog_down',to:'z',t:'“Write it down.”',r:"She doesn't say she will. But she looks at you as if you'd got a secret together."},
     {line:'inthefog_find',to:'z',t:'“Does he get there in time?”',r:"“He follows it,” she says. “It goes on for HOURS. All the others are ashamed of her. And he's in a little boat, and he says, ‘Don't stop.’”"}]},
   b2:{txt:"“You're the only person I haven't pretended at,” she says. “Not for days. It's made me quite light-headed. I nearly told the butler that I don't like oysters.”",opts:[
     {line:'notpretended_oysters',to:'z',t:'“Nobody likes oysters.”',r:"“NOBODY?” says Lillian. She thinks of all those dinners. All those faces. “Then why are we all DOING it?”"},
     {line:'notpretended_more',to:'z',t:'“What else don’t you like?”',r:"It turns out to be a long list. It's got Venice on it. She's quite pink and breathless by the end of it, as if she'd been let out for a run."}]},
   z:{txt:"“I'd better give it back to Cook by Friday,” she says. “She's strict. She fined Mother.”",opts:[
     {line:'cookstrict_mother',t:'“Your MOTHER reads them?”',r:"“She thinks I don't know,” says Lillian. “She's got hers inside a sermon.”"},
     {line:'cookstrict_list',t:'“I’ll read it after Cook.”',r:"“You're after the coachman,” she says. “He's slow. He moves his lips.” She looks at you. “I could read it to you.”"},
     {line:'cookstrict_end',t:'“Tell me how it comes out.”',r:"“I'll run,” says Lillian. “I'll come straight to you, and tell you the minute I know.”"}]}}},
 {no:['alone'],about:['society'],txt:"“I've fallen out with my hair,” says Lillian. There's a great deal of it, and it's going several ways. “It takes the maid two hours. By eleven it's got OUT.”",opts:[
   {line:'fallenhair_like',to:'a',t:'“I like it out.”',r:"She puts up a hand to it. “You can't,” she says. “It looks like something that's come off a sofa.”"},
   {line:'fallenhair_wants',to:'a',t:'“Where does it want to go?”',chk:['hum',10],r:"“Up,” says Lillian. “I think that it's hoping to be a tree.”"},
   {line:'fallenhair_two',to:'b',tags:['asks'],note:['states','Says the states and their principal exports while her hair’s being done.'],t:'“Two HOURS? What do you do?”',r:"“I say things over to myself,” she says. “Bridget thinks I'm praying.”"},
   {line:'fallenhair_pin',to:'b',t:'“There’s a pin coming loose.”',r:"“There's always a pin coming loose,” says Lillian. She looks for it. That's the end of the rest of them."}],
  tree:{
   a:{about:['yards'],txt:"“When I was little it was in two plaits,” she says. “Mrs. Kolar did them on the step. She did all of us, nine of us, in a row. She smelled of onions. It took a minute, and it stayed in until SUNDAY.”",opts:[
     {line:'twoplaits_now',to:'a2',t:'“Do it like that now.”',chk:['ner',10],r:"She does one side of it, then and there. It's a plait, very quick, tied with string from your pocket. On that side she looks fifteen, and as if she might hit someone. “There I am,” says Lillian."},
     {line:'twoplaits_nine',to:'a2',t:'“Who were the nine?”',r:"She knows every name. She knows who married whom, and who's got a shop. “They'll have forgotten me,” she says. “I moved to where you need a card.”"},
     {line:'twoplaits_lady',to:'z',t:'“You couldn’t wear it like that now.”',r:"“No,” says Lillian. “I couldn't.” She puts back a pin."}]},
   b:{about:['numbers'],txt:"“When it's being done I say the states, and what they export,” says Lillian. “Missouri. Mules, and lead. I always feel sorry for Missouri. It's like the presents that I get.”",opts:[
     {line:'missourimules_mule',to:'b2',t:'“I’d like a mule.”',r:"“Would you?” she says. “They're a hundred and forty.” She waits. “I could get you one for a hundred and ten.”"},
     {line:'missourimules_present',to:'z',t:'“What do they give you?”',r:"“Fans,” says Lillian. “I've got sixty-one. I'm never HOT.”"},
     {line:'missourimules_illinois',to:'b2',t:'“What does Illinois export?”',r:"“Us,” she says promptly. “Pork. Papa and me.” She's going to cover her mouth. She doesn't."}]},
   a2:{txt:"“Do you know what I miss?” says Lillian. “Being told off. Mrs. Kolar used to shout, ‘Lilka! Off the WALL!’ And now it's, ‘Perhaps not, Miss Shaw.’ It's a whole house of ‘Perhaps not, Miss Shaw.’”",opts:[
     {line:'lilkawall_call',to:'z',t:'“Lilka! Off the wall!”',r:"She actually jumps. She looks at you with her eyes filling. “Nobody's called me that,” she says. She looks round for a wall, straight away, so that you'll have to do it again."},
     {line:'lilkawall_back',to:'z',t:'“She’s still there, isn’t she? Mrs. Kolar?”',r:"“Forty-Fifth and Loomis,” says Lillian. “It's twenty minutes.” She seems to hear it. “It's only twenty MINUTES,” she says."}]},
   b2:{txt:"“People give me fans,” she says. “I gave the last one to Bridget, who does my hair. She does all her courting with it. She's got a young man from the fire brigade, just from doing this.” She shows you ‘this.’ She's hit herself in the eye.",opts:[
     {line:'fanineye_see',to:'z',t:'“Let me look.”',r:"You look. It takes rather a while to be sure. “Is it still there?” says Lillian. She doesn't mean the eye any more."},
     {line:'fanineye_try',to:'z',t:'“It worked. I’m courted.”',r:"“It's a very old signal,” she says, with streaming dignity. “It means ‘help.’”"}]},
   z:{about:['you'],txt:"She's given up on the pins. She hands them to you, one after another. There are thirty-four. “I feel like a building site,” says Lillian.",opts:[
     {line:'givepins_pocket',t:'Put them in your pocket, and say nothing.',r:"It all comes down. People do look round, and she sees them do it, and she forgets to mind."},
     {line:'givepins_site',t:'“It’s going to be a fine building.”',r:"“It's got a very good view already,” she says. She's looking at you. She's appalled. She's PLEASED."},
     {line:'givepins_count',t:'“You’re three short.”',r:"“They're in the soup,” says Lillian. “They were in the soup at lunch.”"}]}}},
 {no:['alone'],about:['society'],txt:"“Papa's bought me a horse,” says Lillian. “He's enormous. He's called Emperor, and he's afraid of leaves. We had to come home by the alleys.”",opts:[
   {line:'emperor_leaves',to:'a',t:'“All leaves?”',r:"“Only the ones that move,” she says. “I tell him, ‘It's all right. I'm like that with Mrs. Potter.’”"},
   {line:'emperor_fond',to:'b',tags:['asks'],note:['emperor','Has a horse called Emperor who’s afraid of leaves. She takes him home by the alleys.'],t:'“You like him.”',r:"“He leans on me,” says Lillian. “When it's windy. He's sixteen hundred pounds. I don't say anything, I just get leaned on.”"},
   {line:'emperor_name',to:'a',t:'“He sounds like a Kevin.”',chk:['hum',11],r:"She tries it on him, in her mind. “KEVIN,” says Lillian. It's too much for her. People look round to see what's happened."},
   {line:'emperor_change',to:'b',t:'“Your father should change him for a braver one.”',r:"“You can't change someone for being FRIGHTENED,” she says. She's nearly cross. It's the first time."}],
  tree:{
   a:{txt:"“Everybody else's horses dance,” says Lillian. “They arch their necks. Emperor stopped dead in front of the whole of Michigan Avenue, and put his head under my arm. The Potter girls said, ‘Is he ILL?’”",opts:[
     {line:'underarm_said',to:'a2',t:'“What did you say?”',r:"“I said, ‘He's shy,’” she says. “And one of them, the small one, she said, ‘So am I.’ And then she looked as though she'd dropped something.”"},
     {line:'underarm_right',to:'a2',t:'“He knew where to go.”',r:"Lillian looks at the place under her arm. “Yes,” she says. “He did, didn't he?”"},
     {line:'underarm_sorry',to:'z',t:'“You must have been mortified.”',r:"“I was,” she says. “I'd forgotten.” She's remembered now."}]},
   b:{txt:"“They wanted to beat it out of him,” says Lillian. “At the stable. I said no. I said it in the big voice. I didn't know that I'd GOT a big voice. They all stood up.”",opts:[
     {line:'bigvoice_hear',to:'b2',t:'“I’d like to have heard that.”',r:"“You'd have stood up,” she says. She's scared of it still, a little."},
     {line:'bigvoice_use',to:'b2',t:'“Who else needs to hear it?”',chk:['acu',10],r:"There's a long pause. You can see them going past, one by one. She stops at one in particular. “Mother,” says Lillian."},
     {line:'bigvoice_calm',to:'z',t:'“You mustn’t get worked up.”',r:"“No,” she says. She says it in the small one."}]},
   a2:{txt:"“I've been taking the small one out,” says Lillian. “Edith Potter. We go by the alleys. She doesn't say much. Yesterday she said, ‘That's a nice bin.’ I think that we might be friends.”",opts:[
     {line:'nicebin_was',to:'z',t:'“Was it a nice bin?”',r:"“It was a LOVELY bin,” she says. “It'd got a cat on it.” She's so happy that she has to stop talking."},
     {line:'nicebin_you',to:'z',t:'“I think you already are.”',r:"Lillian hadn't let herself look at it straight on. “Do you think THAT'S what it is?” she says."}]},
   b2:{txt:"“I led him past a tree,” says Lillian. “With my coat over his head. It took us an hour and ten minutes. When we got to the other side he looked back at it, and he looked at me, and he was so SURPRISED.”",opts:[
     {line:'pasttree_you',to:'z',t:'“Who puts the coat over yours?”',chk:['cha',12],r:"She's got an answer ready, and it isn't the true one. She throws that away. “I think you do,” she says. “I think you've been doing it for weeks.”"},
     {line:'pasttree_next',to:'z',t:'“What’s next?”',r:"“A HEDGE,” says Lillian. “We're not telling him until Thursday.”"}]},
   z:{about:['you'],txt:"“Would you like to meet Emperor?” she says. “He'll be frightened of you. You mustn't mind. He was frightened of an egg.”",opts:[
     {line:'meetemperor_yes',t:'“I’ll come as quiet as I can.”',r:"“He'll look at you over my shoulder,” says Lillian. “For ages. And then he'll lean on you. You have to stand quite firm.”"},
     {line:'meetemperor_egg',t:'“What did the egg do?”',r:"“It rolled,” she says darkly."},
     {line:'meetemperor_apple',t:'“What does he like?”',r:"“Mints,” says Lillian. “And being told that it's nearly over.”"}]}}},
 {no:['watching'],about:['yards','numbers'],txt:"“Do you ever think about what you'd be sold as?” says Lillian. “If you were a hog. I would be ‘Heavy, Mixed.’ I looked it up.”",opts:[
   {line:'heavymixed_no',to:'a',t:'“I’d be ‘Common to Fair.’”',r:[{no:['seated'],txt:"“You would NOT,” she says. She walks right round you, with her head on one side. “You're Choice,” says Lillian. She hears it. She has gone the whole length of scarlet."},
     {no:[],txt:"“You would NOT,” she says. She looks you over from one side, and then from the other. “You're Choice,” says Lillian. She hears it. She has gone the whole length of scarlet."}]},
   {line:'heavymixed_who',to:'b',tags:['asks'],note:['forsale','Knows a sale yard when she’s in one. She says that’s what the dances are.'],t:'“Who’s been putting a price on you?”',r:"She'd thought it was a joke. She stops. “Well, everyone,” she says. “That's what the dances ARE.”"},
   {line:'heavymixed_top',to:'a',t:'“You’d top the market.”',r:"“At four-ten?” says Lillian. It's out of her mouth like a shot. Then she honks so hard that you have to hit her on the back."},
   {line:'heavymixed_odd',to:'b',t:'“That’s an odd thing to think about.”',r:"“Is it?” she says. “I thought about it all through the fish.”"}],
  tree:{
   a:{about:['yards'],txt:"“Papa can tell just by looking,” she says. “He walks down the pens, and he says, ‘That one's sad.’ He won't buy a sad one. They all think he's hard. He's got a pig he's kept nine years, because it LIKES him.”",opts:[
     {line:'sadpig_name',to:'a2',t:'“What’s it called?”',r:"“Mr. Swift,” says Lillian. “After the competition.”"},
     {line:'sadpig_like',to:'a2',t:'“I’m starting to like your father.”',r:"“Are you?” she says. “People don't get past the shouting. It's only because he worked by the engines. He thinks that's how loud you ARE.”"},
     {line:'sadpig_soft',to:'z',t:'“That’s no way to run a business.”',r:"“It's eleven million a year,” says Lillian."}]},
   b:{about:['society'],txt:"“They all walk round you,” she says. “They're ever so polite. And there's always somebody's mother, saying, ‘What do they GIVE with her?’ She doesn't even whisper. I know what it is to the dollar. I did the sum myself.”",opts:[
     {line:'givewith_without',to:'b2',t:'“And without it?”',r:"“Oh,” says Lillian. “I don't know. I've never been up on my own.”"},
     {line:'givewith_theirs',to:'b2',t:'“Did you do the sum on them?”',r:"A slow, terrible delight comes over her. “I DID,” she says. “Two of them couldn't buy the CARRIAGE they came in.”"},
     {line:'givewith_lucky',to:'z',t:'“There are worse things to come with.”',r:"“Yes,” says Lillian. “I'm very lucky. I do say so.” She does. You can hear how often."}]},
   a2:{txt:"“He took me round the pens the night before we moved,” she says. “He said, ‘Lil, they'll be looking at our boots. You look at their FACES.’ And I forgot! I've been looking at my boots for six years!”",opts:[
     {line:'theirfaces_now',to:'z',t:'“What do you see?”',r:"She lifts up her head. She has a good look at you. It goes on and on. “Not for sale,” says Lillian softly."},
     {line:'theirfaces_potter',to:'z',t:'“Try it on Mrs. Potter.”',r:"She shuts her eyes, and pictures it. They fly open. “She's got a TOOTHACHE!” she says. “She's not cross! It's a back one!”"}]},
   b2:{txt:"“I had a dream I was in the ring,” says Lillian. “With a number on. And everybody'd gone home, it was raining, and there was just one man left, and he hadn't got a catalog. He said, ‘What's your name?’”",opts:[
     {line:'nocatalog_name',to:'z',t:'“What’s your name?”',chk:['ner',11],r:"She can't say anything at first. “Lillian,” she says. “It's Lillian.” You tell her that it's very nice to meet her."},
     {line:'nocatalog_what',to:'z',t:'“What was he wearing?”',r:"“An awful hat,” she says. She looks up. She looks at your hat. “Oh, my goodness,” says Lillian."}]},
   z:{about:['yards'],txt:"“I shouldn't talk about hogs,” says Lillian. “I'd got right through to Thursday without one.”",opts:[
     {line:'nohogs_miss',t:'“I missed them.”',r:"“Did you REALLY?” she says. Out it all comes. There's been a week of it."},
     {line:'nohogs_choice',t:'“What would I fetch?”',r:"“I'd put you at six dollars,” says Lillian into her collar. “It's never been done.”"},
     {line:'nohogs_mother',t:'“I won’t tell your mother.”',r:"“She used to be able to lift one,” says Lillian. “I wish you'd known her THEN.”"}]}}}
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
  const first={on:'philosophy',learn:["naps","Insists on philosophy lectures. Falls asleep in them."],about:['books'],txt:"Lillian insisted on a philosophy lecture. Twenty minutes in, she's asleep on your shoulder, snoring faintly.",opts:[
     {line:'let_her_sleep_take_notes',t:'Let her sleep. Take notes for her.',r:"She wakes, horrified, and reads your notes with enormous gratitude."},
     {line:'wake_her',t:'Wake her.',r:"“I was resting my eyes.” She wasn't."},
     {line:'write_her_a_summary_she',t:'Write her a summary she can pretend she followed.',chk:['acu',12],r:"She quotes it back to you, and gets it almost right."},
     {line:'laugh',t:'Laugh.',r:"She wakes to your laughter and is mortified."}]};
  return [
   ...outingTalk('lillian','lecture',first,{between:()=>hasNote(w,'books')&&!S.flags.lBooks?{about:['yards','numbers'],txt:"“If I were a man,” she says suddenly, “Papa would make me partner. Instead he'll make me marry someone.”",opts:[
     {line:'then_marry_someone_wholl_let',t:'“Then marry someone who’ll let you run it.”',tags:['lasting'],fx:()=>{S.flags.lBooks=1},r:"She looks at you a long time. She doesn't laugh."},
     {line:'tell_him_you_keep_his',t:'“Tell him you keep his books.”',tags:['lasting'],fx:()=>{S.flags.lBooks=1},r:"“He'd die. Or he'd be proud. I don't know which frightens me more.”"},
     {line:'some_things_just_arent_done',t:'“Some things just aren’t done.”',tags:['lasting'],fx:()=>{S.flags.lBooks=1},r:"“I know,” she says. “I know.”"}]}:null}),
   giftStage('lillian'),heartStage('lillian'),partStage('lillian')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.lillian={
 looking:{learn:['lookingfor',"Wants someone who’d be proud of her out loud, honk and all."],txt:[{no:[],txt:"“Mother says I should want a name,” Lillian says. “Papa says I should want a railroad.” She's folding something very small. It's her program, or a napkin. “I'd only like it if somebody was glad when I came into a room. Before I'd done anything.”"}],opts:[
  {line:'look_i_am_every_time',t:"“I am. Every time.”",r:[{no:[],txt:"She looks over her shoulder. There's nobody there. “Oh,” says Lillian. “Me.”"}]},
  {line:'look_you_could_do_both_come',t:"“You could do both. Come in, and buy the railroad.”",r:[{no:[],txt:"“At today's price?” says Lillian, quite without thinking. Then she honks."}]},
  {line:'look_what_do_you_do_that',t:"“What do you do that people aren’t glad about?”",r:[{no:[],txt:"“Oh, talk,” she says. “Laugh. Eat. Know things.” She ticks them off quite cheerfully. It's a terrible list."}]},
  {line:'look_a_railroads_nothing_to_sneeze',t:"“A railroad’s nothing to sneeze at.”",r:[{no:[],txt:"“No,” she says. She puts the little folded thing away. “I expect you're right.”"}]}]},
 h:{note:"Thinks I’m handsome and can hardly look at me.",txt:[{no:[],txt:"“I had to tell you,” Lillian says to her shoes, “or I'd have burst. I think you're the handsomest man in Illinois. I've been to most of it. There. You needn't say anything.”"}]},
 c:{note:"Likes that I never make her feel stupid.",txt:[{no:[],txt:"“When I say something wrong,” Lillian says, “you wait. As if I might be about to say something right.” She takes a breath. “And then I sometimes do.”"}]},
 f:{note:"Likes that I laugh with her.",txt:[{no:[],txt:"“I wasn't sorry,” Lillian says. “On Tuesday, when I laughed. I got home, and I went to be sorry about it, as I always do, and I wasn't.”"}]},
 answers:{more:[{no:[],txt:"“I've got notes,” says Lillian. She has. They're on her cuff. “‘Hands,’” she reads. “‘Doesn't mind about the pigs.’ I can't read this one. I think it says ‘everything.’”"}],back:[{no:[],txt:"You tell her. She asks you to say the second one again, more slowly, so that she can get it down."}],head:[{no:['alone'],txt:"She honks. Two people turn around. She doesn't cover it up."},
   {no:['indoors'],txt:"She honks. A gull goes up off the water. She doesn't cover it up."}],shrug:[{no:[],txt:"“Oh,” says Lillian. “No. Of course. I only thought —” She's pulling at a glove button."}]}
};
/* How she gets from one subject to the next. yards: the old street and the stockyards. numbers: prices. society: how she's meant to behave.
   food, books: those. you: you. */
FLOW.lillian={
 links:{
  yards:[{no:[],txt:"She's thinking about the old street."},{no:['watching','library'],txt:"She says something in Papa's voice. It's very loud."}],
  numbers:[{no:[],txt:"Her fingers are moving. She's adding something up."},{no:['outdoors'],txt:"She's looking at the ceiling, and her lips are moving."}],
  society:[{no:['standing'],txt:"She sits up very straight, and then she forgets to."},{no:[],txt:"She checks her hair, her gloves and her hat, in that order."}],
  food:[{no:[],txt:"She sighs. It's a hungry sort of sigh."},{no:[],txt:"“I'm not hungry,” says Lillian. Nobody had asked."}],
  books:[{no:[],txt:"She moves her lips, as if she were reading."},{no:[],txt:"She looks at her cuff, in case there's anything on it."}],
  you:[{no:[],txt:"She looks at you, and forgets to look away."},{no:[],txt:"She goes a bit pink, for no reason that you can see."}]},
 pauses:[
  {no:['away'],txt:"She has another spoonful, to think."},
  {no:['away'],txt:"The door opens, and she looks up to see who it is."},
  {no:['here'],txt:"She starts to say something, and starts again."},
  {no:['here'],txt:"She opens her mouth, shuts it, and opens it again."}],
 points:{
  books:{no:[],about:['books'],txt:"“I've got six books by my bed,” says Lillian. “Four of them are for show.” You get to talking about books."},
  clothes:{no:[],about:['society'],txt:"“Mother chooses all my dresses,” says Lillian. “She likes a bow.” You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['food'],txt:"“I'd soup for lunch,” says Lillian. “It was CLEAR.” You get to talking about food."},
  home:{no:[],about:['yards','society'],txt:"“There are forty-one rooms,” says Lillian. “I counted. I use three.” You get to talking about home."},
  evenings:{no:[],about:['society'],txt:"“Mother has me out four nights a week,” says Lillian. “I'm never asked where.” You get to talking about evenings out."},
  parks:{no:[],about:['you','yards'],txt:"“There wasn't a tree on our old street,” says Lillian. “I still look at them twice.” You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.lillian={
 lecture:[
  {on:'philosophy',about:['books'],txt:"“I'm NOT going to sleep,” says Lillian. She's sitting bolt upright, with a hatpin in her hand. “I've got a system. Every time he says ‘whereas,’ I prick myself in the thumb.”",opts:[
    {line:'hatpin_count',t:'“How many so far?”',r:"She holds up the thumb. “He's only on the first PAGE,” she says."},
    {line:'hatpin_take',t:'Take the pin, and give her your shoulder instead.',r:"“But I'll miss it,” says Lillian. “I’ll wake you if anything happens,” you say. She looks at the professor. She looks at the shoulder. It isn't much of a contest."},
    {line:'hatpin_go',tags:['asks'],note:['hatpin','Goes to lectures so as to be the sort of person who goes.'],t:'“Why do you make yourself come?”',r:"“So I'll be the sort of person who came,” she says. She's pricked herself again. “It hasn't happened yet.”"}]},
  {on:'electricity',about:['numbers'],txt:"He's written a sum up on the blackboard, for the voltage. There's a small noise from Lillian. “It's wrong,” she says, without moving her lips. “It's a four. He's left out the four. Oh, somebody TELL him.”",opts:[
    {line:'leftfour_shout',t:'“Tell him yourself.”',chk:['ner',11],r:"“It's a FOUR!” says Lillian. It fills the place. He looks. He rubs it out. He says, “The young lady is quite correct,” and three hundred people turn round. For once she looks straight back."},
    {line:'leftfour_note',t:'Pass a note up.',r:"It goes hand to hand, right along the rows. He reads it out. “‘With best wishes, it is a four.’” “I didn't like to be abrupt,” says Lillian."},
    {line:'leftfour_leave',tags:['asks'],note:['leftfour','Can’t sit still if there’s a wrong sum on the board.'],t:'“It doesn’t matter.”',r:"“It'll blow UP,” she says. It does. It's only a small one."}]},
  {on:'electricity',late:1,about:['numbers'],txt:"“I liked that,” says Lillian. She's astonished. You're out on the pavement. “I was awake for ALL of it. I kept thinking, ‘I'd run it along the tracks. The poles are there already. You'd halve the cost.’” She puts her hand to her mouth. “Did I say that out loud, in there?”",opts:[
    {line:'alongtracks_write',t:'“Who do we write to?”',chk:['acu',10],r:"“You don't think it's stupid?” she says. You've got a pencil out. It takes the back of the program, both cuffs and part of your collar. They're using it in Indiana by the spring."},
    {line:'alongtracks_all',t:'“You did. The man in front was taking notes.”',r:"“Was he?” says Lillian. She doesn't look sorry. She looks like Papa. “I hope he got the bit about the POLES.”"},
    {line:'alongtracks_philosophy',tags:['asks'],note:['dosomething','Likes things that do something better than philosophy.'],t:'“So it’s wires you like, and not Plato.”',r:"She's quiet. “It's things that DO something,” she says. “Is it all right to like those better?” It's quite clear that she'd always thought it wasn't."}]},
  {on:'philosophy',late:1,about:['books'],txt:"“I've got it,” says Lillian, on the way out. “I THINK that I've got it. They're all in a cave, looking at the wall.” She stops. “Why doesn't somebody turn ROUND?”",opts:[
    {line:'turnround_one',t:'“One of them does.”',r:"“Does he?” she says. “What happens?” You tell her that he goes outside, and that they all laugh at him when he comes back. She's quiet for half a block. “I'm glad he went,” says Lillian."},
    {line:'turnround_question',t:'“That’s the whole question.”',r:"“Is it?” she says. “I asked the QUESTION?” She walks along looking like someone who asked the question."},
    {line:'turnround_part',tags:['asks'],note:['thestart','Likes the start of a philosophy lecture best. She’s awake for it.'],t:'“Which part did you like best?”',r:"“The start,” says Lillian. “I was awake for it.” She honks. She puts up a hand to cover it, and then she takes the hand away again."}]},
  {on:'fossils',about:['yards'],txt:"There's a whole skeleton up on the stage. Lillian's lips are moving. “Eleven hundred pounds, dressed,” she says. Then she hears it. “Oh, I didn't say that. I'm SORRY.”",opts:[
    {line:'dressed_pound',t:'“What’s it worth a pound?”',r:"She looks round. She leans in. “It'd be terribly tough,” she whispers. “You'd have to can it.”"},
    {line:'dressed_tell',t:'“Tell the professor.”',chk:['ner',11],r:"She does, in about the smallest voice there is. He works it out on the board, the long way. It takes him ten minutes. “Eleven hundred,” he says. “And FORTY,” says Lillian."},
    {line:'dressed_how',tags:['asks'],note:['douglas','Can tell what an animal weighed from its bones. Her father taught her.'],t:'“How did you get that?”',r:"“You count the ribs, and you look at the hip,” she says. “Papa taught me, on a bull called Douglas.”"}]},
  {on:'fossils',late:1,about:['society'],txt:"“They were ENORMOUS,” says Lillian in the street. “They ran everything. And then one day there weren't any.” She's looking along at all the big houses. “It does make one feel better about Mrs. Ashford.”",opts:[
    {line:'weremore_skeleton',t:'“She’ll make a lovely skeleton.”',chk:['hum',10],r:"There's a honk. It goes right down the street and comes back. She doesn't cover it up until the second half."},
    {line:'weremore_what',t:'“What finished them off?”',r:"“He doesn't know,” says Lillian. “I think they wouldn't change. Papa says that it's always that.”"},
    {line:'weremore_worry',tags:['asks'],note:['doessums','Does sums in bed, instead of worrying about Mrs. Ashford.'],t:'“Do you still worry about her?”',r:"“Not so much,” she says. “I used to lie there and go over what I'd said. Now I do sums.”"}]},
  {on:'astronomy',about:['numbers'],txt:"He's writing up how far it is to the nearest star. He's still writing. There are a great many noughts. Lillian's on the edge of her seat. “Oh, that's a BEAUTIFUL one,” she breathes.",opts:[
    {line:'noughts_say',t:'“How do you even say that?”',r:"“Twenty-five TRILLION,” says Lillian. She says it again, more slowly. “Papa's never had one of those.”"},
    {line:'noughts_train',t:'“How long is that by train?”',chk:['acu',10],r:"She has it before he's put down the chalk. “Fifty-seven million years,” she says. “You'd want a sandwich.”"},
    {line:'noughts_what',tags:['asks'],note:['belongs','Likes a number that isn’t somebody’s money.'],t:'“What do you like about it?”',r:"“It isn't anybody's,” says Lillian. “Most numbers are somebody's money.”"}]},
  {on:'astronomy',late:1,about:['society'],txt:"“I felt so SMALL in there,” says Lillian, outside. She sounds surprised. “I liked it. Nobody's ever told me that I was small.”",opts:[
    {line:'feltsmall_suits',t:'“It suits you.”',r:"“I'm going to be small until Tuesday,” she says. She walks along taking up no room at all. Then she honks at a dog."},
    {line:'feltsmall_not',t:'“You don’t have to be small.”',r:"She looks at you sideways. “No,” says Lillian slowly. “I suppose not. It was only nice to visit.”"},
    {line:'feltsmall_who',tags:['asks'],note:['inyards','The dressmaker calls out her measurements, in yards. She minds it.'],t:'“Who tells you that you’re not?”',r:"“The dressmaker,” she says. “She calls it out. In yards.”"}]},
  {on:'telephone',about:['yards'],txt:"He's showing you how to speak into it. You're to use your ordinary voice. “Papa doesn't,” Lillian whispers. “He SHOUTS. He thinks that's what pushes it along.”",opts:[
    {line:'papashouts_far',t:'“How far can they hear him?”',chk:['hum',10],r:"“Indiana,” she says, “WITHOUT the telephone.” She's set herself off. The professor stops, and he asks if somebody's brought a goose."},
    {line:'papashouts_hear',t:'“I’d like to hear him try.”',r:"“Stand on our front steps at about nine,” says Lillian."},
    {line:'papashouts_you',tags:['asks'],note:['fourhundredhams','Ordered four hundred hams by telephone. She’d meant four.'],t:'“Do you ever use it?”',r:"“They don't let me,” she says. “I ordered four hundred hams. I'd meant FOUR. It was a very bad line. The orphans were very nice about it.”"}]},
  {on:'telephone',late:1,about:['numbers'],txt:"“It's going to be everywhere,” says Lillian on the steps. “It's bound to be. A man with a telephone will always beat a man with a letter. I'd buy the company.” She sees your face. “I mean, it's a very interesting toy.”",opts:[
    {line:'buyit_first',t:'“No. Say the first thing again.”',r:"She looks about. “I'd buy the company,” says Lillian. It's louder. “I'd buy ALL of it!” A man on the steps takes the cigar out of his mouth."},
    {line:'buyit_much',t:'“How much would you put in?”',r:"“Ninety dollars, to begin with,” she says at once. “And I'd double it every time a town got a second bank.” She clears her throat. “Somebody told me that.”"},
    {line:'buyit_back',tags:['asks'],note:['explainit','Has been told to let men explain money to her.'],t:'“Why did you take it back?”',r:"“Mother says that a man doesn't like a girl to know a figure,” says Lillian. “I'm to ask him to explain it to me.”"}]},
  {on:'arctic',about:['yards'],txt:"“It was the CANS,” says Lillian. She's got hold of your sleeve. He's showing a heap of them, left behind on the ice. “Look at that seam. That's bad solder. Oh, they ATE out of those!”",opts:[
    {line:'badsolder_tell',t:'“Tell him.”',chk:['ner',11],r:"She's up. She does solder, for four minutes. He asks her what firm she's with. “I'm only Lillian,” she says."},
    {line:'badsolder_yours',t:'“Would your father’s have done that?”',r:"“PAPA'S?” says Lillian. It fills the hall. “We open one in every fifty! He'd have gone up there himself, with a COW!”"},
    {line:'badsolder_know',tags:['asks'],note:['theline','Used to sit with the girls on the canning line. She was fast.'],t:'“How do you know about seams?”',r:"“I used to sit with the girls on the line,” she says. “When I was ten. They let me do a hundred. I was FAST.”"}]},
  {on:'arctic',late:1,about:['food'],txt:"“There was one who went out for shrimps,” says Lillian. You're halfway home. “Every day, for miles, so that the others could have a spoonful. He only said it the ONCE.” She blows her nose. “I'd have started with that.”",opts:[
    {line:'shrimps_name',t:'“What was his name?”',r:"“He never SAID,” she says. You look at each other. You go back. It was Brainard, and he got home. Lillian cries all over the program. She's so relieved."},
    {line:'shrimps_tickets',t:'“It wouldn’t sell tickets.”',r:"“It'd sell ME one,” says Lillian."},
    {line:'shrimps_you',tags:['asks'],note:['withalist','Can do anything, so long as somebody gives her a list.'],t:'“Would you have gone?”',r:"“I'd have been frightened to death,” she says. “But if somebody'd given me a LIST.”"}]}],
 park:[
  {about:['food'],txt:"There's a string quartet by the water. Everybody has their eyes shut, and looks spiritual. “I can't do it,” whispers Lillian. “When I shut mine I just see sandwiches.”",opts:[
    {line:'sandwiches_what',t:'“What kind?”',r:"“Tongue,” she says. She shuts them again. “And there's one with egg.” She's got the most beautiful expression. A lady points her out to her daughter."},
    {line:'sandwiches_get',t:'Go and get some.',r:"You're back before the slow part. You eat them behind a tree with the music coming round both sides of it. “THIS is how you do it,” says Lillian with her mouth full."},
    {line:'sandwiches_same',tags:['asks'],note:['sandwiches','Sees sandwiches when she shuts her eyes at a concert.'],t:'“So do I.”',r:"She opens one eye. “Do you, honestly?” she says. “Ham,” you say. She looks along all the rows of holy faces. “I wonder what THEY'VE got,” says Lillian."}]},
  {about:['numbers'],txt:"There's an auction, of all things, by the bandstand: the park's selling off some old boats. Lillian's gripping the rail. “Don't let me,” she says. “I get so EXCITED. I bought a windmill once.”",opts:[
    {line:'parkauction_let',t:'Let go of her.',r:"She gets four rowing boats for the price of one. She does it with her eyebrows. The auctioneer asks her if she's ever thought of doing it for a living."},
    {line:'parkauction_hold',t:'Hold on to her hands.',r:"You can feel them bidding. “NINE,” she says, through her teeth. “Oh, he should have gone to nine!” It's over at last. She hasn't noticed that you've still got them. You have."},
    {line:'parkauction_mill',tags:['asks'],note:['windmill2','Bought a windmill at an auction. She’s never seen it.'],t:'“What did you do with the windmill?”',r:"“It's in Nebraska,” says Lillian. “I've never been. I get a dollar a month, and a letter from a man called Sven, saying that it's windy.”"}]},
  {late:1,about:['you'],txt:"You're sitting by the lily pond. It's getting late. Lillian's leaning over, looking at her own face in the water between the leaves. “I'm not so bad upside down,” she says.",opts:[
    {line:'upsidedown_lean',t:'Lean over beside her.',r:"There are two of you now, wobbling. A frog gets in between. “He'll have to go in the middle,” says Lillian. She doesn't move back when he's gone."},
    {line:'upsidedown_right',t:'“You’re not so bad the right way up.”',r:"“Say that again,” she says. “Just as you did. As if you hadn't been going to.” You find that you can't do it on purpose. She doesn't mind."},
    {line:'upsidedown_what',tags:['asks'],note:['trying','Thinks her own reflection looks like someone who’s trying.'],t:'“What do you see, when you look?”',r:"She takes it as a real question. “Somebody who's trying,” says Lillian. She gives the water a little pat. “She tries so HARD, poor thing.”"}]}],
 ice:[
  {about:['food'],txt:"The large has come. It's in a dish with a foot, and it has a flag in it. Lillian looks at it with her hands clasped. Then she looks at the table by the wall, where three girls are sharing a small.",opts:[
    {line:'theflag_salute',t:'Stand up and salute the flag.',r:"She's up too, before she can think. You both do it, hand on heart. The three girls have stopped with their spoons in the air. One of them looks as though she'd give anything to be over here."},
    {line:'theflag_eat',t:'“It’s melting.”',r:"“Oh!” says Lillian. She forgets about the wall. She forgets about it right down to the glass."},
    {line:'theflag_share',tags:['asks'],note:['thelarge','Always has the large, and hopes that no one’s looking.'],t:'“You could have had a small one.”',r:"“Yes,” she says. She has two spoonfuls, and says that she's quite full."}]},
  {about:['numbers'],txt:"“Five cents a dish,” says Lillian. “Say it's four hundred on a Saturday. The ice is a penny, and there's a girl, and the gas.” She has gone quite glassy. “He's making a FORTUNE. He's just making it in the wrong place.”",opts:[
    {line:'wrongplace_where',t:'“Where’s the right place?”',chk:['acu',9],r:"“By the factory gates!” she says. “At six o'clock! On a cart! They'd come out all hot, and there it'd BE!” She's drawn it on the marble in strawberry. It has got a striped roof."},
    {line:'wrongplace_tell',t:'“You should tell him.”',r:"She does. He's an old man called Gino. He listens with his hands in his apron, and then he goes away and gets his wife. They won't let Lillian pay again, ever."},
    {line:'wrongplace_off',tags:['asks'],note:['ginocart','Can’t sit in a shop without working out what it makes.'],t:'“Do you ever stop?”',r:"“I tried to, at Lent,” says Lillian. “I got as far as the candles.”"}]},
  {late:1,about:['food'],txt:"They're putting the chairs up. Lillian's finger is going round the inside of the dish. She sees you looking. She doesn't stop. “I'm not even going to say sorry,” she says, amazed.",opts:[
    {line:'fingerdish_too',t:'Do yours.',r:"It squeaks. Hers squeaks lower. You get most of the way through ‘Yankee Doodle’ before the old man who runs the place takes them off you."},
    {line:'fingerdish_good',t:'“You haven’t said it all afternoon.”',r:"She goes back through it. You see her looking. “I haven't,” says Lillian. “I haven't, have I? Not ONCE!”"},
    {line:'fingerdish_nose',tags:['asks'],note:['nosorry','Got through a whole afternoon without saying sorry.'],t:'“You’ve got some on your chin.”',r:"“Where?” she says. She's put up her face for you to see to it. She has got her eyes shut. She's thinking about something, and it isn't sandwiches."}]}],
 dawn:[
  {about:['yards'],txt:"“Four in the morning,” says Lillian. “The hogs'd be coming in now.” She turns round to the south, with her nose up. “You can just get it, when there's no wind. There. That's HOME.”",opts:[
    {line:'homesmell_breathe',t:'Turn round, and get it too.',r:"It's faint, and it's terrible. You stand and smell it together. “It's stronger in August,” she says fondly."},
    {line:'homesmell_go',tags:['asks'],note:['homesmell','Can smell the stockyards from the lake at four in the morning. It’s home.'],t:'“It’s a long way from Prairie Avenue.”',r:"“Four miles,” says Lillian. “It took us eleven years. And you can hear Mother shut the windows.”"},
    {line:'homesmell_lake',t:'“The lake smells better.”',r:"“Yes,” she says. “It's very clean.” She goes on facing the other way."}]},
  {about:['society'],txt:"“Can I tell you a thing about gulls?” says Lillian. There are about two hundred of them, and they've all got something to say. “They've ALL got it. Listen. Every single one of them honks.”",opts:[
    {line:'gulls_answer',t:'“Go on. Tell them.”',r:"She does. There's a silence. Two hundred heads turn. Then the whole lot go up at once, shouting. “They LIKED it!” she cries, with her arms up, and feathers all over her."},
    {line:'gulls_society',t:'“That one by the post is Mrs. Potter.”',chk:['hum',10],r:"“It IS,” says Lillian. “She's got the walk.” Mrs. Potter's found a fish head. She's run off with it."},
    {line:'gulls_none',tags:['asks'],note:['gulls','Was cheered up by gulls. Every one of them honks.'],t:'“And none of them mind.”',r:"She leans on the rail to look at them. “No,” she says. “They just open their mouths.” She's trying to see how it's done."}]},
  {late:1,about:['you'],txt:"Lillian has got to be back before the maids are up. She isn't going. She's holding your sleeve by the edge, between two fingers, as if you mightn't have noticed.",opts:[
    {line:'twofingers_hold',t:'Take the whole hand.',r:"“Oh, good,” she says. It's a great sigh, right up from her shoes. “I'd been trying to think how to get from the sleeve.”"},
    {line:'twofingers_late',t:'“You’ll be caught.”',r:"“I'll say that I was at early service,” says Lillian. “I'll say it was a very WET one.”"},
    {line:'twofingers_when',tags:['asks'],note:['goodway','Lies awake going over things. Lately it’s the good ones.'],t:'“What’s the first thing you’ll do?”',r:"“Go to bed, and lie there with my boots on,” she says, “and go through it all again from the beginning. The good way.” It's usually the other way."}]}],
 dance:[
  {about:['society'],txt:"They're doing a schottische. Lillian's feet have gone ahead without her: perfect, tiny, exact. She's looking down at them. “They've been doing that for YEARS,” she says. “On the back stairs. They've never been let out.”",opts:[
    {line:'letout_floor',t:'Take her out onto the floor.',r:"A circle opens up. She's marvelous. She's got her tongue between her teeth. When it stops they all stamp, and she looks behind her to see who it's for."},
    {line:'letout_stairs',tags:['asks'],note:['backstairs','Learned every dance on the back stairs, from the maids.'],t:'“Who taught you?”',r:"“Bridget, and the coachman,” says Lillian. “We'd have the scullery door open, for the barrel organ. I was the best. They said so, and I PAY them, but I think it was true.”"},
    {line:'letout_nerve',t:'“Don’t think about your feet.”',r:"She thinks about her feet. They stop. “Oh,” she says. “Oh, you SAID it.”"}]},
  {about:['yards'],txt:"The caller's got a cold. He's lost his voice altogether, and forty couples are standing there with nobody to tell them what's next. “It's ‘Hands across,’” Lillian says under her breath. “It's ‘Hands across, and down the MIDDLE.’”",opts:[
    {line:'caller_lift',t:'Lift her up onto a chair.',chk:['ner',11],r:"“HANDS ACROSS!” says Lillian. It's Papa's voice, it's the yards on a Saturday. The windows ring. She calls the whole night. They carry her round the hall."},
    {line:'caller_louder',t:'“They can’t hear you.”',r:"“I don't want to be heard,” she says. Then: “Yes, I DO.” She says it again, up a notch, and the front row goes. Then the second. Soon the whole hall's moving, and she's got hold of your arm, calling."},
    {line:'caller_wait',tags:['asks'],note:['caller','Has a voice that fills a hall, and mostly swallows it.'],t:'“Somebody will do it.”',r:"Somebody does. He gets it wrong. She has to stand there and listen to him get it wrong."}]},
  {late:1,about:['society'],txt:"Lillian's sitting on a beer crate with her shoes in her lap. There's a hole in each stocking. A girl from the bottling works has plumped down beside her, and said, “Ain't it murder?” “It's MURDER,” says Lillian blissfully.",opts:[
    {line:'aintmurder_shift',t:'Go and get them both a lemonade. Slowly.',r:"When you come back they've got their heads together. She's called Tess. She's never asked for a last name, and Lillian's never said it. She looks at you over Tess's head as if she'd robbed a bank."},
    {line:'aintmurder_feet',t:'“Let me see the damage.”',r:"It's considerable. You blow on them. “OH,” says Lillian, and hides behind a shoe."},
    {line:'aintmurder_ask',tags:['asks'],note:['tess','Made friends with a girl from the bottling works, who never asked her last name.'],t:'“What did you two talk about?”',r:"“Feet,” she says. “And her sister, and a man called Stan. She said, ‘You're all right, you are.’” She's quiet for a bit. “She didn't know anything. She just thought so.”"}]}],
 dig:[
  {about:['you'],txt:"The crab has got hold of Lillian's glove, and she's trying to reason with it. “I'm sure that you've had a very hard day,” she's telling it. “I'm so sorry. It's just that they're a pair.”",opts:[
    {line:'crabglove_let',t:'“Let him keep it.”',r:"“Then I'd have the ONE,” she says. She looks at the crab, waving it. She takes the other one off, and lays it down beside him. “There,” says Lillian. “Now it's a present.”"},
    {line:'crabglove_get',t:'Get him off, gently.',r:"You put him down the right way up. She says that you did it exactly as if he were somebody. “He is,” she says. “He's a crab.”"},
    {line:'crabglove_price',tags:['asks'],note:['crab','Says sorry to crabs.'],t:'“What are they fetching?”',r:"“Eleven cents the dozen,” says Lillian. She covers the place where his ears would be."}]},
  {about:['society'],txt:"Everyone has a little hammer. They all go ‘tink.’ Lillian lifts hers, and it goes CRACK, and there's half the cliff on the ground. The professor's running over. “I've broken it,” she says. “I've broken GEOLOGY.”",opts:[
    {line:'brokecliff_look',t:'“Lillian. Look.”',r:"There's a whole fish in there, as long as your arm, with every scale on. The professor's gone down on his knees. “They told me I was heavy-handed,” she says in wonder."},
    {line:'brokecliff_blame',t:'“It was me, sir. Sorry.”',r:"You've hidden your hammer behind you. It's the little one. He looks at it. He looks at the cliff. “It was so NICE of you,” she says after. “It was so silly.”"},
    {line:'brokecliff_run',tags:['asks'],note:['brokecliff','Broke half a cliff with a very small hammer.'],t:'“Run.”',r:"You run. You're round the point before you stop. She's laughing so loudly that there's another bit comes down."}]},
  {late:1,about:['you'],txt:"Lillian's hem weighs about nine pounds. There's sand in her ears. “I've hated every minute,” she says. She thinks about that. “I haven't, though. I've hated every minute except for the ones that had you in them.” She works it out. “It comes to four hours.”",opts:[
    {line:'fourhours_sum',t:'“How long have we been here?”',r:"“Four hours,” says Lillian. It dawns on her. “OH,” she says. “I've done it again. I've gone and SAID one.”"},
    {line:'fourhours_wring',t:'Kneel down and wring out her hem.',r:"You get about a pint out of it. And a shell. She stands there above you with her hands in the air. She's never known what to do when somebody's kind to her."},
    {line:'fourhours_next',tags:['asks'],note:['hatesmud','Hates mud and wind, but will put up with it for company.'],t:'“Next time we’ll go where there are chairs.”',r:"“And NAPKINS,” she says. She takes your arm. The hem goes ‘slap’ at every step, and she doesn't say sorry for it once."}]}],
 races:[
  {about:['numbers'],txt:"Lillian has a pencil behind each ear. There are men leaning in to hear her. She's told them the third race, and the fourth, and now there's a small crowd. “I'm not SURE,” she keeps saying. “It's just the weights!”",opts:[
    {line:'twopencils_hat',t:'Go round with your hat.',r:"There's nineteen dollars in it. A man in checks kisses her hand. “I've never been so popular,” she says to you. “I don't have to do ANYTHING. I've just got to be right!”"},
    {line:'twopencils_back',t:'“Give the lady some air.”',r:"They step back. She gets her breath. She gives you one of the pencils to hold. “You do the odds,” says Lillian, “and I'll do the rest.”"},
    {line:'twopencils_hush',tags:['asks'],note:['theweights','Can pick a winner from the weights. Strangers ask her for tips.'],t:'“People are looking.”',r:"“Yes,” she says. For once she'd not minded. Now she does. She takes the pencils out, one at a time."}]},
  {about:['numbers'],txt:"Number four comes in by a length. Everybody round you has thrown his hat up. Lillian hasn't moved. She's got a ticket in her hand for thirty-one dollars, and she's crying. “I DID that,” she says. “It's not from Papa. I did it.”",opts:[
    {line:'didthat_yes',t:'“You did.”',r:"She looks at it some more. “I've had thirty thousand,” she says. “I've never had thirty-ONE.” She doesn't cash it. It's in a frame, over her bed."},
    {line:'didthat_spend',tags:['asks'],note:['thirtyone','Won thirty-one dollars by herself, and cried.'],t:'“What’ll you spend it on?”',r:"It's like asking a child in a shop. “A desk,” says Lillian. It surprises her. “A secondhand one.”"},
    {line:'didthat_hat',t:'Throw her hat up.',r:"It comes down on a jockey. She's laughing and crying both together, and neither of them's quiet. People cheer her for it."}]},
  {late:1,about:['society'],txt:"The Potters' carriage has gone by with its nose in the air. Lillian watches it get stuck in the gate. “They've backed the favorite,” she says. “They always do. They'll have lost sixty.” She's trying so hard not to be pleased.",opts:[
    {line:'favorite_be',t:'“You’re allowed.”',r:"“AM I?” she says. She lets out one honk, just one, a beauty. She folds her hands. “Thank you,” says Lillian. “I'm quite all right now.”"},
    {line:'favorite_push',t:'“Shall we give them a push?”',r:"You do, the two of you, with your shoulders. You're plastered with mud. Mrs. Potter puts down the window, and says, “Miss SHAW.” It isn't the usual way she says it."},
    {line:'favorite_why',tags:['asks'],note:['favorites','Never backs the favorite.'],t:'“Why do they back the favorite?”',r:"“So nobody'll laugh, if it loses,” she says. She thinks about it. “Imagine having all that money, and only ever betting on what everybody thinks.”"}]}],
 show:[
  {about:['society'],txt:"Lillian's got to the chorus a full word early. The tenor's looking up here. There wasn't supposed to BE any sound coming out. “I think it got away,” she says through her fingers.",opts:[
    {line:'chorusaway_sing',t:'Sing it with her.',r:"The people behind you come in, and the row behind them. By the last verse he's just waving his arms and letting the gallery have it. “It's going without me!” says Lillian. She's the loudest one there."},
    {line:'chorusaway_quick',t:'“You’re only quicker than he is.”',r:"“I know what he's going to say,” she whispers. “It's always ‘moon.’” It's ‘moon.’ She does the next nine for you. She doesn't miss one."},
    {line:'chorusaway_shush',tags:['asks'],note:['choruses','Knows every chorus, and sings them without any sound.'],t:'“Shh.”',r:"She shuts her mouth so fast that you hear her teeth. She doesn't move her lips again. Not even for the dog."}]},
  {about:['numbers'],txt:"It's the fat lady's turn. She comes on, sits on a chair, and it breaks. The whole place roars. She's done it on purpose. She does it with nine chairs. Lillian isn't laughing. She's leaning forward.",opts:[
    {line:'ninechairs_see',t:'“What do you see?”',chk:['acu',11],r:"“She's getting forty dollars a week,” says Lillian slowly. “And she decides WHEN.” She watches the tenth go. “I've been doing it for nothing.”"},
    {line:'ninechairs_sad',t:'“We can go, if it’s cruel.”',r:"“It isn't,” she says. “I thought it was going to be. Look at her FACE.” The lady's got the tenth leg over her shoulder. She's having a lovely time."},
    {line:'ninechairs_laugh',tags:['asks'],note:['decideswhen','Admired the fat lady at the vaudeville. She gets to decide when.'],t:'“Look at her go!”',r:"“Yes,” says Lillian. She's looking at you now. She's just checking which sort of laugh it is."}]},
  {late:1,about:['society'],txt:"You're going down the gallery steps in the crush. Someone treads on Lillian's train. There's a long, slow, expensive noise. She looks round. She's got a skirt to the knee now, and eleven yards of silk are going down the stairs on their own.",opts:[
    {line:'longtear_catch',t:'Go after it.',r:"You get it from a man who's already wearing it. She puts it round her neck, like a boa, twice. “I can WALK!” says Lillian. “I've got LEGS! Have they always been there?”"},
    {line:'longtear_coat',t:'Put your coat round her waist.',r:"You tie the sleeves. You do it from behind, and rather quickly. She's gone absolutely silent. “That's better,” you say. “Is it?” says Lillian. “I thought it was quite nice before that.”"},
    {line:'longtear_dear',tags:['asks'],note:['thetrain','Lost eleven yards of silk on the stairs, and liked her legs.'],t:'“What’ll your mother say?”',r:"“It's four hundred dollars,” she says. She works it out. “That's thirty-six dollars a yard. It'd come to ninety-one hogs.” She gives it a wave. “Goodbye,” says Lillian to the hogs."}]}],
 opera:[
  {about:['you'],txt:"Lillian's got tears running down her neck. “She's going to TELL him,” she says. “She's going to tell him that she's his sister, and it's too LATE, he's had the poison!” Nobody's told her that you're supposed to look bored.",opts:[
    {line:'thepoison_hold',t:'Give her your hand to hold on to.',r:"She's got it in both of hers. When he finally dies, she kisses it by mistake. She stares at it. “I thought that was mine,” says Lillian."},
    {line:'thepoison_too',t:'Cry, too.',chk:['cha',10],r:"You weren't going to. It's just that she minds so MUCH. She passes you the dry end of the handkerchief. There isn't one, really."},
    {line:'thepoison_doctor',tags:['asks'],note:['weeps','Cries at the opera with her whole face, and doesn’t care who sees.'],t:'“Couldn’t someone fetch a doctor?”',r:"“That's him in the CHORUS!” she says. “He's been there since the first act! He's holding a SPEAR!”"}]},
  {about:['society'],txt:"In the interval a lady says to Lillian, “And how are you finding the Verdi?” Lillian opens her mouth. You can see the cuff coming up. There's nothing on it. She's forgotten to write anything down.",opts:[
    {line:'nocuff_true',t:'Catch her eye, and nod.',chk:['ner',10],r:"She looks at you. She puts the cuff down. “I LOVE it,” says Lillian. “I think he should've just asked her name.” The lady's very quiet. “Do you know,” she says, “so do I.”"},
    {line:'nocuff_help',t:'“Miss Shaw was just saying that the brass is too forward.”',r:"“AM I?” says Lillian. “I mean, it is. It's dreadfully forward. It's practically in our LAPS.” The lady says that she'd noticed that."},
    {line:'nocuff_wait',tags:['asks'],note:['nocuff','Writes down clever things to say at the opera, on her cuff.'],t:'Let her find it herself.',r:"It takes a long time. “It's very long,” says Lillian. The lady moves off."}]},
  {late:1,about:['books'],txt:"Everybody's gone but the cleaners. Lillian's got the program out on her knee, and she's altering the end of it in pencil. “She's not dead,” she says. “She's only fainted. And he's got a brother with a boat.”",opts:[
    {line:'brotherboat_then',t:'“Then what?”',r:"“They go to Omaha,” says Lillian. “They've a hat shop. She does the books.” She looks up. She's got pencil on her nose. “Is that a good ending?”"},
    {line:'brotherboat_same',t:'“That’s how I’d have it.”',r:"She writes the whole thing out neatly, folds it, and leaves it on the conductor's stand. “In case he'd like it for Thursday,” she says."},
    {line:'brotherboat_hum',tags:['asks'],note:['happyend','Changes the end of every opera in pencil, so that nobody dies.'],t:'Hum the tune, and offer her your arm.',r:"You go down the great staircase like that, with nobody there. There are forty steps. She hasn't thought about her feet, or who's looking, or anything at all."}]}]
};
SENT_AWAY.lillian={txt:"Lillian opens the door before the butler can. Her face does three things at once. “It's only that there's a carpet,” she says desperately. “It's from Persia. She's got a man with a brush following people. It's not ME! I grew up in a stockyard! It's the carpet!”",
 sorry:"“You mustn't be sorry! I'm sorry!” says Lillian. “We'll both be sorry, and you'll come next week.” She's still waving when the butler shuts the door.",work:"“Did you?” says Lillian, wistful. “Papa used to come in like that. I used to run and —” Someone coughs in the hall. The door closes.",go:"“Was I rude?” you hear her asking the butler. “Was that rude? I was rude, wasn't I?”"};
VIEWS.lillian={
 park:{about:['numbers'],txt:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Lillian has told you the price of every carriage horse that's gone by. She's covered her mouth after each one.",opts:[
   {line:'at_park_gray',t:'“And the gray?”',r:"“Three hundred,” she says, straight off. “He's got a cough.” This time she forgets about her mouth."},
   {line:'at_park_guess',t:'Guess the next one before she can.',chk:['acu',12],r:"You're ten dollars out. “TEN DOLLARS,” says Lillian. She's never had anybody to play with."},
   {line:'at_park_neednt',t:'“You needn’t tell me the prices.”',r:"“No,” she says. “Sorry.” Her lips go on moving."}]},
 ice:{about:['food'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. “I come here because no one can be grand with a spoon in their mouth,” Lillian says. She's having the large.",opts:[
   {line:'at_ice_large',t:'Order the large too.',r:"“Oh, GOOD,” says Lillian. “I thought I'd have to be the only one.”"},
   {line:'at_ice_grand',t:'Talk grandly with the spoon in your mouth.',chk:['hum',11],r:"Out it comes, the honk. The lady at the next table puts down her spoon. Lillian doesn't notice."},
   {line:'at_ice_all',t:'“Is that all for you?”',r:"She puts it down. “I thought we might share,” she says. She hadn't."}]},
 dawn:{about:['you'],txt:"The lakefront at dawn, empty and gray and enormous. There's nobody to be looked at by. Lillian lets out a honk, just to try it, and it goes all the way across the water.",opts:[
   {line:'at_dawn_back',t:'Do one back.',chk:['ner',10],r:"It isn't as good as hers. Something out on the lake answers the pair of you."},
   {line:'at_dawn_again',t:'“Do it again.”',r:"She looks round. There's nobody. She does it again, with her arms out."},
   {line:'at_dawn_hear',t:'“Someone might hear.”',r:"She puts her hand over her mouth. There's nobody for a mile."}]},
 dance:{about:['society'],txt:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Lillian knows every step. She's got them all off by heart, from the back stairs. It's only people she's not used to.",opts:[
   {line:'at_dance_stairs',t:'“Pretend I’m the stairs.”',chk:['hum',11],r:"She laughs so much that she forgets to be frightened. She's very good."},
   {line:'at_dance_count',t:'“You count, and I’ll follow.”',r:"“One, two,” says Lillian. By the second time round she isn't counting out loud."},
   {line:'at_dance_nobody',t:'“Nobody’s looking at you.”',r:"“Aren't they?” she says. She looks to see."}]},
 dig:{about:['you'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. There's a wet hem, and a wind, and then a very small crab. You both hear the noise she makes. So does Michigan.",opts:[
   {line:'at_dig_crab',t:'“It’s gone home to tell its wife.”',r:"“I didn't mean to FRIGHTEN it!” says Lillian. She's laughing by the end of it."},
   {line:'at_dig_move',t:'Take the crab away for her.',r:"You put it down ten yards off. She waves to it."},
   {line:'at_dig_only',t:'“It’s only a crab.”',r:"“I know,” she says. “It was only a scream.”"}]},
 races:{about:['numbers'],txt:"Washington Park on race day: silks, dust, ten thousand people shouting. Lillian has the whole card worked out in her head. “Number four is mispriced,” she says, and goes scarlet, and is right.",opts:[
   {line:'at_races_know',t:'“How did you know?”',r:"She tells you. It takes four minutes, and it's all feet and feed bills. It's the least shy that she's ever been."},
   {line:'at_races_next',t:'“What about the next race?”',r:"“Seven,” says Lillian. “But DON'T. Papa says never twice.”"},
   {line:'at_races_lucky',t:'“You got lucky.”',r:"“Yes,” she says. “I expect I did.” She hadn't."}]},
 show:{about:['you'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Lillian sings all the choruses without any sound coming out. She's a word ahead of the tenor.",opts:[
   {line:'at_show_sing',t:'Sing it out loud, so that she can too.',chk:['ner',11],r:"You're dreadful. Nobody could hear her over you. So she does."},
   {line:'at_show_know',t:'“You know all of it.”',r:"“I know all of all of them,” says Lillian."},
   {line:'at_show_ahead',t:'“You’re ahead of him.”',r:"“He's LATE,” she whispers. Then she looks shocked at herself."}]},
 opera:{about:['books'],txt:"The opera house: two gallery seats, gilt and velvet far below you. “That one's the baritone, and he's her brother, only she doesn't KNOW,” Lillian whispers. She's been ready for this for years.",opts:[
   {line:'at_opera_when',t:'“When does she find out?”',r:"“Act three,” whispers Lillian. “I cry BEFORE it. It saves time.”"},
   {line:'at_opera_dont',t:'“Don’t tell me!”',r:"She claps both hands over her mouth. Her eyes are enormous. She lasts until the interval."},
   {line:'at_opera_guessed',t:'“I’d guessed that.”',r:"“Oh,” she says. “Did everybody?”"}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.lillian={
 h:[{no:[],txt:"“You're so handsome,” says Lillian, and claps a hand over her mouth. “I mean — I don't know if you'd — people who look like you don't usually mean me.”"},{no:[],txt:"“You're very nice to look at,” Lillian tells your collar. “I keep thinking somebody's put you up to it.”"}],
 c:[{no:[],txt:"“You're so kind,” says Lillian. “I can't tell if you're only being kind. People are. It's hard to know the difference.”"},{no:[],txt:"“I like talking to you,” she says, all in a rush. “I'm just not sure it's me you're talking to. And not Papa. Not Shaw Packing.”"}],
 f:[{no:[],txt:"She honks, and stops short. “I do laugh with you,” says Lillian. “I'd just like to be certain it's with.”"},{no:[],txt:"“You're so funny,” says Lillian. “Would you still like me on a day when I wasn't laughing?”"}],
 none:[{no:[],txt:"“Oh! I don't — we haven't — Mother would ask what you're like,” says Lillian, “and I wouldn't know what to say.”"}]
};
AWAY.lillian={where:()=>'Comes to the ice cream parlor on Tuesday, Thursday and Saturday afternoons.',
 learn:["shaw", "Her father runs Shaw Packing at the stockyards. New money, and old money won't let her forget it."],
 who:"“Lillian Shaw,” she says. “Of the — yes. The packing Shaws. You can smell us from here if the wind's right.” She turns scarlet.",
 end:"A very large hat is coming toward you across the grass. “That's Mother,” says Lillian.",
 bye:"She waves. She goes on waving a little too long.",
 hello:[
   {line:'hello_like_bacon',t:'“I’ve always liked bacon.”',r:"She honks. She claps a hand over her mouth. “So have WE,” says Lillian through it."},
   {line:'hello_no_smell',t:'“I hadn’t noticed a thing.”',r:"“You're very kind,” she says. “It's Tuesdays, mostly.”"},
   {line:'hello_be_rich',t:'“Shaw? You must be rich.”',r:"“Papa is,” says Lillian. She looks at her gloves."}],
 spots:{
  "Independence Day":{see:'Look for some shade',first:"The society picnic's under the elms, all white linen. One very well-dressed girl is sitting just off the end of it, by herself, with a bag of peanuts she plainly bought from a cart.",
   again:"Lillian's sitting just off the end of the society picnic with a bag of peanuts. Her whole face lights up when she sees you.",
   opts:[
     {line:'away_share_it',t:'“Are you going to eat all of that yourself?”',r:"She looks at the bag in her hand. “I was,” says Lillian bravely, and holds it out to you."},
     {line:'away_sit_with_you',t:'“Do you mind if I sit here?”',r:"She looks at all of the empty places. “Here?” says Lillian. “No! Yes. I mean do.”"},
     {line:'away_wheres_everyone',t:'“Where are your friends?”',r:"“Oh, about,” says Lillian. “They're about.”"}]},
  Christmas:{see:'Stop at the chestnut cart',first:"A very well-dressed girl's standing by the chestnut cart in a fur too big for her. She's bought three bags, and seems to be trying to look like someone who's waiting for people.",
   again:"Lillian's by the chestnut cart, in a fur that's too big for her, with three bags of chestnuts. “I always buy too many,” she says. “It's in case.”",
   opts:[
     {line:'away_who_for',t:'“Who are the other two for?”',r:"“People,” says Lillian. She looks at you, and holds one out. “You're a person,” she says."},
     {line:'away_hold_bags',t:'“Let me hold some of those.”',r:"She gives you all three. Then she can't get at them. You have to hand them to her one at a time."},
     {line:'away_all_yours',t:'“Three bags? All for you?”',r:"“No!” she says. “Well. One's for later.” She puts two of them behind her back."}],
   end:"A very large hat is coming toward you through the snow. “That's Mother,” says Lillian."}}
};
