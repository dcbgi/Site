/* ---------- Hannah ---------- */
const H_TOPICS=[
 {about:['words'],no:['away'],txt:"She's in the coal queue again, counting sacks under her breath. “Tjugo... tjugoett... tjugotvå...”",opts:[
   {line:'count_along_with_her_in',to:'a',t:'Count along with her in English.',r:"She switches to English to keep pace with you, competitive about it."},
   {line:'ask_her_to_teach_you',to:'a',tags:['asks'],note:['swedish1','Counts things under her breath, in Swedish. Taught me “ett, två, tre.” She was a strict teacher.'],t:'Ask her to teach you the numbers.',r:"“Ett. Två. Tre.” She corrects your accent four times. She enjoys it."},
   {line:'make_her_lose_count_on',to:'b',t:'Make her lose count on purpose.',chk:['hum',12],r:"She swats your arm without looking and starts over, muttering what is certainly a curse."},
   {line:'interrupt_with_small_talk',to:'b',t:'Interrupt with small talk.',r:"“Now I must start again.” She does not hide her annoyance."}],
  tree:{
   a:{txt:"You both get to thirty. “Trettio,” says Hannah. The coal man says that it's twenty-eight. You and Hannah look at him, both together.",opts:[
     {line:'trettio_look',t:'Say nothing. Go on looking.',r:"He counts them again. He finds two behind his foot. “We're good at that,” says Hannah."},
     {line:'trettio_say',t:'“Trettio.”',r:"You say it very badly, and very firmly. “He says trettio,” Hannah tells the man."},
     {line:'trettio_let',t:'“It’s only two sacks.”',r:"“It's two sacks of heat,” she says. “You can have February without them.”"}]},
   b:{txt:"“So,” says Hannah. “I've lost it. Now I have to ask HIM how many.” The coal man looks very happy about it.",opts:[
     {line:'lostit_count',t:'“I had twenty-two.”',chk:['acu',10],r:"She stares at you. “You were COUNTING?” she says. You were. It's twenty-two."},
     {line:'lostit_sorry',t:'“Sorry. I’ll carry one to make up.”',r:"She gives you two. “One's for the talking,” says Hannah."},
     {line:'lostit_lars',t:'“Who’d know, if it was one short?”',r:"“Uncle Lars weighs it,” she says. “In his hand. He's never wrong.”"}]}}},
 {about:['words'],no:['away'],txt:"She squints at the coal man. “That varmint is cheating on the weight, I reckon.”",opts:[
   {line:'laugh',to:'b',t:'Laugh.',r:"Her face goes red. “Is this not how Americans say it?”"},
   {line:'you_reckon_right',to:'a',t:'“You reckon right.”',r:"She looks delighted, like a student who got the answer."},
   {line:'call_out_the_coal_mans',to:'a',t:'Call out the coal man’s crooked scale.',chk:['ner',11],r:"The coal man adds four pounds, sulking. Hannah nods at you like a sheriff to her deputy."},
   {line:'where_did_you_learn_your',to:'b',tags:['asks'],note:['western','Learned her English from Deadwood Dick, volumes one to eleven. Says “reckon” and “varmint.”'],t:'“Where did you learn your English?”',r:"“Deadwood Dick. Volumes one to eleven. Twelve is coming in the post.”"}],
  tree:{
   a:{txt:"She hooks her thumbs in her belt. It's an apron. “This town,” says Hannah to the coal man, “is not large enough.” She turns to you. “For what is it not large enough? They never say.”",opts:[
     {line:'notlarge_both',t:'“For the both of you.”',chk:['hum',10],r:"“Ah!” she says. She turns back. “For the both of us! I'll be here Thursday.” He says that he knows, ma'am."},
     {line:'notlarge_draw',t:'Drop your hand to your hip.',r:"The coal man looks from one of you to the other. He puts another shovel on. He'd never have done it for a Swede with a sack."},
     {line:'notlarge_easy',t:'“Easy. He’s got a family.”',r:"“He has a thumb,” says Hannah. “On the scale. Look.”"}]},
   b:{txt:"“When I came I had four words,” she says. “‘Yes,’ ‘no,’ ‘please’ and ‘varmint.’ You'd be surprised how far that goes.”",opts:[
     {line:'fourwords_far',t:'“You could run for mayor on that.”',r:"She counts them over on her fingers. “I'd leave out ‘please,’” says Hannah."},
     {line:'fourwords_hard',t:'“That took some nerve, coming with four words.”',r:"“I had a sandwich as well,” she says. Then she looks at you more seriously. “Yes. It did.”"},
     {line:'fourwords_say',t:'“You pick it up fast.”',r:"“I read slowly,” says Hannah. “It's not fast. It's only every day.”"}]}}},
 {no:['indoors'],about:['home'],txt:[{no:['away'],txt:"She's eating a roll with visible disappointment. “American bread is like eating a pillow. Except the German bakery. That one is acceptable.”"},
   {no:[],txt:"You've each bought a roll. Hannah eats hers with visible disappointment. “American bread is like eating a pillow. Except the German bakery. That one is acceptable.”"}],opts:[
   {line:'defend_american_bread',to:'b',t:'Defend American bread.',r:"She argues for five minutes, in two languages, and wins."},
   {line:'whats_swedish_bread_like',to:'a',tags:['asks'],note:['bread','Thinks American bread is “like eating a pillow.” Misses rye crispbread.'],t:'“What’s Swedish bread like?”',r:"She describes rye crispbread with the longing of an exile."},
   {line:'agree_completely',to:'a',t:'Agree completely.',r:"“Good. You have sense.”"},
   {line:'offer_her_a_bite_of',to:'b',t:'Offer her a bite of yours.',chk:['cha',11],r:"She tastes it, considers, and pronounces it “not terrible.” High praise."}],
  tree:{
   a:{txt:"“You hang it from the roof,” says Hannah. “On a stick. It has a hole in it, for that. In March you take down a bread from October, and it's the same bread. THAT is a bread.”",opts:[
     {line:'octbread_hit',t:'“You could shingle a house with it.”',r:"She's about to be offended. Then you can see that she's working out how many you'd need. “Four hundred,” she says."},
     {line:'octbread_make',t:'“Could we make it here?”',r:"“We?” says Hannah. She's got the hole measured between her finger and thumb already. “You need a very hot oven. And somebody to lift me up to the roof.”"},
     {line:'octbread_stale',t:'“So it’s stale.”',r:"“It's READY,” she says."}]},
   b:{txt:"She presses the rest of her roll flat between her hands. It stays flat. “You see?” says Hannah. “It doesn't fight.”",opts:[
     {line:'nofight_birds',t:'“It’d sink a duck.”',r:"“It would,” she says, with grim satisfaction. “He'd come up again. He'd be angry.”"},
     {line:'nofight_buy',t:'“I’ll bring you a rye loaf from the German’s.”',r:"“You're a good man,” says Hannah. “Knock on it first. It should sound like a door.”"},
     {line:'nofight_eat',t:'“You still finished it.”',r:"“It was paid for,” she says."}]}}},
 {when:w=>likes(w,'level6')&&!hasNote(w,'minnesota'),no:['watching','dance','races'],about:['home'],txt:[{no:['away'],txt:"She's sitting on a coal crate, reading a letter. When she sees you she folds it away very fast."},
   {no:[],txt:"You turn back to her and find her reading a letter. When she sees you she folds it away very fast."}],opts:[
   {line:'ask_what_it_is',to:'b',t:'Ask what it is.',r:"“Nothing. From home.”"},
   {line:'say_nothing_sit_beside_her',to:'a',t:'Say nothing. Sit beside her.',r:"After a while she sighs, and doesn't put the letter away again."},
   {line:'bad_news',to:'a',tags:['asks'],note:['minnesota','Her father has promised her, by letter, to a farmer in Minnesota she has never met. She is meant to go in the spring.'],t:'“Bad news?”',chk:['cha',13],r:"She stares at nothing for a long time. “My father has found me a husband. In Minnesota. By post.” She laughs, not happily."},
   {line:'read_it_to_me',to:'b',t:'“Read it to me?”',r:"She looks at you as if you'd asked to read her diary."}],
  tree:{
   a:{txt:"You sit there, the two of you, close together. Somewhere a train goes by. “It's good that you don't say it'll be all right,” says Hannah.",opts:[
     {line:'onecrate_dont',t:'“I don’t know that it will.”',r:"“No,” she says. “I also don't.” It's a strange thing for it to make her feel better. It does."},
     {line:'onecrate_coat',t:'Move a little closer.',r:"She notices. She doesn't mention it. After a while she leans."},
     {line:'onecrate_ask',t:'“What are you going to do?”',r:"“Today?” says Hannah. “Carry coal.” She looks at the letter. “Tomorrow I'm going to think.”"}]},
   b:{txt:"“It's nothing,” says Hannah. She says it to her boots. She's folded the letter so small that it would go under a table leg.",opts:[
     {line:'folds_wobbly',t:'“Find a table with a wobble.”',r:"She looks at it. She does actually nearly smile. “It'd be the first use for it,” she says."},
     {line:'folds_here',t:'“Tell me on Thursday, then.”',r:"She nods several times. “Thursday,” says Hannah. “Maybe on Thursday.”"},
     {line:'folds_push',t:'“Come on. You can tell me.”',r:"“I CAN,” she says. “I can also not.”"}]}}},
 {no:[],about:['build','home'],txt:"Her knuckles are skinned raw. “The roof,” she explains. “Uncle Lars is too old and too proud. So I fixed it.”",opts:[
   {line:'you_fixed_a_roof',to:'b',t:'“You fixed a roof?”',r:"“With a hammer. Like a person.”"},
   {line:'show_me_sometime',to:'a',t:'“Show me sometime.”',r:"“If you hold the ladder and do not talk.”"},
   {line:'ever_thought_of_building_houses',to:'a',tags:['asks'],note:['build','Fixed her uncle’s roof herself. Wants to build houses.'],t:'“Ever thought of building houses?”',r:"She looks at you as if you've read her mind, and is suspicious of it."},
   {line:'offer_to_carry_her_coal',to:'b',no:['away'],t:'Offer to carry her coal sacks home.',chk:['mig',11],r:"She lets you carry one. She carries three."}],
  tree:{
   a:{about:['build'],txt:"“From up there you can see the whole city,” says Hannah. “All of the roofs. Half of them are wrong. I lay awake. I wanted to go round with a ladder.”",opts:[
     {line:'allroofs_go',t:'“I’ve got a Sunday free.”',r:"She laughs, and then she sees that you mean it. “We'd start with the church,” she says. “It'd be polite.”"},
     {line:'allroofs_which',t:'“Which one’s the worst?”',r:"“City Hall,” says Hannah immediately."},
     {line:'allroofs_like',t:'“What do you like about it, up there?”',r:"She thinks. She always really thinks. “That it was not there,” says Hannah, “and then it is. And people sleep under it, and they don't know.”"}]},
   b:{about:['home'],txt:"“Lars held the ladder,” she says. “He didn't say a word for four hours. Then he said, ‘Your grandmother built the barn.’ I never knew it. He never told me!”",opts:[
     {line:'grandbarn_tell',t:'“So that’s where you get it.”',r:"“I thought that it was only me,” says Hannah. She looks at her skinned hands, as though they were somebody else's. She likes them."},
     {line:'grandbarn_stand',t:'“Is it still standing?”',r:"“It'll be standing when Sweden has gone,” she says."},
     {line:'grandbarn_hands',t:'“You should wear gloves for that.”',r:"“You can't feel the nail,” says Hannah."}]}}},
 {no:['away'],about:['build'],txt:"“I have bought a door,” says Hannah. She is leaning on it. “It was cheap. There is no house for it yet.”",opts:[
   {line:'door_good',to:'a',t:'Knock on it.',r:"She listens to it. “Oak,” she says. “You hear? The other doors in this city, they sound like boxes.”"},
   {line:'door_why',to:'b',tags:['asks'],note:['door','Bought an oak door. She hasn’t got a house to put it on yet.'],t:'“Why buy the door first?”',r:"“Because it was there on Monday,” says Hannah. “The house will also be somewhere. One thing at a time.”"},
   {line:'door_home',to:'a',t:'“How are you getting it home?”',r:"“I had it on my back until I met you,” she says. “Now I have it by one end.”"},
   {line:'door_back',to:'b',t:'“You could sell it on.”',r:"She puts her hand flat on it. “No,” says Hannah. That is the whole conversation, about selling."}],
  tree:{
   a:{txt:"You have an end each. It's heavier than it looks. People get off the sidewalk. After two streets Hannah says, “You are not talking. Good. Is it your arms, or is it manners?”",opts:[
     {line:'twostreets_arms',to:'a2',t:'“Arms.”',chk:['hum',10],r:"“Honest,” she says. “We change ends.” The other end is worse. She'd had it all this time."},
     {line:'twostreets_on',to:'a2',t:'“Tell me when you’re tired.”',chk:['mig',11],r:"“I will tell you in Bridgeport,” says Hannah. She doesn't tell you in Bridgeport either."},
     {line:'twostreets_cab',to:'z',t:'“Let me pay for a cart.”',r:"“We are nearly there,” says Hannah. You're not. She takes your end as well."}]},
   b:{txt:"“In my head it is a red house,” she says. “Two floors. The kitchen looks east. I know where every nail is. Only, somebody has built a shoe shop on it.”",opts:[
     {line:'redhouse_draw',to:'b2',t:'“Draw it for me.”',r:"She does it on the door, with a bit of coal. She rubs out the stairs twice. “So,” says Hannah. You're looking at a real house."},
     {line:'redhouse_shoes',to:'b2',t:'“You’d never be short of shoes.”',r:"She thinks about it. “A house that has already shoes in it,” she says. “No. It is practical, but no.”"},
     {line:'redhouse_buy',to:'z',t:'“Houses cost a lot of money.”',r:"“So does a door,” says Hannah. “I have the door.”"}]},
   a2:{txt:"You put it down against her uncle's fence. Lars comes out. He looks at it for a long time. He opens it, and walks through it, and shuts it behind him, and goes in.",opts:[
     {line:'larsdoor_said',to:'z',t:'“What did that mean?”',r:"“He likes it,” says Hannah. She's looking after him. “He has never walked through a thing I made before.”"},
     {line:'larsdoor_through',to:'z',t:'Go through it yourself.',chk:['hum',11],r:"“And what is it like, inside?” she says. You tell her: very airy. She laughs so that the door shakes."}]},
   b2:{txt:"“The men at the lumber yard say, ‘Who is it for?’” says Hannah. “Always. I say it's for me. Then they look behind me, for him.”",opts:[
     {line:'lookbehind_mad',to:'z',t:'“What do you tell them?”',r:"“I say that he is very small,” she says."},
     {line:'lookbehind_you',to:'z',t:'“They should look at the door.”',r:"“Yes!” says Hannah. She hits the door with her hand. “It is a GOOD door. Why do they not look at the door?”"}]},
   z:{txt:"“A door must stand upright,” she says. “If it lies down it will forget what it is.” She has a look round for where.",opts:[
     {line:'upright_help',t:'Find it a dry place, and prop it square.',r:"She checks it with a string and a stone. She looks up. “It is square,” says Hannah. She doesn't often sound surprised."},
     {line:'upright_handle',t:'“It wants a handle.”',r:"“I have the handle,” she says. It's been in her pocket. It's brass. She lets you hold it."},
     {line:'upright_visit',t:'“I’ll come by and knock.”',r:"“I will say ‘come in,’” says Hannah. “And you will come in, and be outside.”"}]}}},
 {no:['indoors'],about:['words'],txt:"Hannah has a piece of paper with English words on it. “This one,” she says. “‘Yonder.’ In the books they look at it all the time. Where is it?”",opts:[
   {line:'yonder_point',to:'a',t:'Point west.',chk:['hum',10],r:"She looks along your arm for quite a long time. “There?” she says. “That is the gasworks.”"},
   {line:'yonder_far',to:'a',t:'“It’s wherever you’re looking and haven’t got to.”',r:"“Oh,” says Hannah. She writes it down, all of it. “That is a good word. We don't have that one.”"},
   {line:'yonder_list',to:'b',tags:['asks'],note:['wordlist','Keeps a list of English words she wants to understand.'],t:'“What else is on the list?”',r:"“‘Critter,’ ‘ornery’ and ‘whereas,’” she says. “The last is from a letter about the rent.”"},
   {line:'yonder_nobody',to:'b',t:'“Nobody says that any more.”',r:"“I say it,” says Hannah. She doesn't cross it off."}],
  tree:{
   a:{txt:"“In Swedish I am quick,” she says. “I'm even funny. I make a whole table laugh. In English I come in with the joke when they have already their coats on.”",opts:[
     {line:'coatson_joke',to:'a2',t:'“Tell me one in Swedish.”',r:"It takes a minute and a half. There's a bishop in it, and she does his walk. You don't understand a word. You're both holding on to each other."},
     {line:'coatson_wait',to:'a2',t:'“I’ll keep my coat off.”',chk:['cha',10],r:"Hannah works that one through. You can see it land. “That is kind,” she says."},
     {line:'coatson_fine',to:'z',t:'“Your English is very good.”',r:"“It's very CORRECT,” says Hannah. “That's not the same.”"}]},
   b:{txt:"“‘Ornery,’” says Hannah. “I asked the coal man what it means. He said, ‘You.’ So I don't know if it is good.”",opts:[
     {line:'ornery_best',to:'b2',t:'“It’s the best thing he’s ever said about anyone.”',r:"“I thought so,” she says. She stands up a little taller. “I will tell him he's ornery also.”"},
     {line:'ornery_means',to:'b2',t:'“Like a mule that’s right.”',r:"“Ah,” says Hannah. “Yes. He knows me.”"},
     {line:'ornery_bad',to:'z',t:'“It isn’t a compliment.”',r:"“No,” she says. “I saw his face.” She folds up the paper."}]},
   a2:{txt:"“My sister writes, ‘Have you become quiet?’” says Hannah. “I have not become quiet! I'm standing here full of words. They are just the wrong ones.”",opts:[
     {line:'fullwords_swedish',to:'z',t:'“Say them anyway. I’ll listen.”',r:"She does. She says something long, and low, right at you. She doesn't say what it was. Her ears have gone red."},
     {line:'fullwords_teach',to:'z',t:'“Teach me ten. We’ll meet in the middle.”',chk:['acu',10],r:"“Ten,” she says. She's thinking hard about which. The first one's ‘hammer.’"}]},
   b2:{txt:"“I dreamed in English,” says Hannah. “On Friday. It was only about a bucket. But I woke, and I thought, now I live here.”",opts:[
     {line:'bucket_what',to:'z',t:'“What did the bucket say?”',r:"“‘Howdy,’” she says. She waits. It's you who comes in late with that one."},
     {line:'bucket_glad',to:'z',t:'“I’m glad you live here.”',r:"“Yes?” says Hannah. She looks down at her boots, and up. “So. I'm also glad. Since Friday.”"}]},
   z:{txt:"She has turned the paper over. There's room on the back. “Give me one,” says Hannah. “A good one. Not for coal.”",opts:[
     {line:'goodword_dusk',t:'“‘Dusk.’”',r:"“Dusk,” she says. She says it twice more on the way. “It sounds like what it is. Like when you put down something soft.”"},
     {line:'goodword_shindig',t:'“‘Shindig.’”',r:"“You have made that up,” says Hannah. You haven't. She doesn't believe you until she's asked a policeman."},
     {line:'goodword_sweet',t:'“‘Sweetheart.’”',chk:['ner',11],r:"She writes it down slowly. “I have this one from volume six,” says Hannah. “I didn't know that people said it.”"}]}}},
 {no:[],about:['build'],txt:"“There is a stove at my uncle's that smokes,” says Hannah. “Nine years. He says it is how it is. I took it to pieces on Sunday. All of it. Now it's on the floor.”",opts:[
   {line:'stove_find',to:'a',t:'“Did you find what’s wrong?”',r:"“A bird,” she says. “A very old bird.” She moves her hand slowly downward, for the bird."},
   {line:'stove_left',to:'b',tags:['asks'],note:['stove','Takes things apart to find out what’s wrong with them.'],t:'“Will it go back together?”',r:"“There are thirty-one pieces,” says Hannah. “I've found places for thirty.”"},
   {line:'stove_lars',to:'a',t:'“What did Lars say?”',r:"“He came in from church,” she says. “He looked. He went back to church.”"},
   {line:'stove_man',to:'b',t:'“There are men who fix stoves.”',r:"“Yes,” says Hannah. “One came. He said, ‘It is how it is.’ He took a dollar.”"}],
  tree:{
   a:{txt:"“But now I've seen inside,” she says. “It's so simple. Somebody thought about it. The smoke goes HERE, and then it wants to go THERE, and he has let it.” She's drawing it in the air for you.",opts:[
     {line:'smoke_see',to:'a2',t:'“Show me again. Slower.”',r:"She does it again. She takes your hand, and makes it be the smoke. It goes up her sleeve. “And out,” says Hannah. She's a little out of breath."},
     {line:'smoke_who',to:'a2',t:'“He’d have liked you to see it.”',r:"“I thought that!” she says. “His name is inside. J. Holm, 1861. I said hello to him.”"},
     {line:'smoke_just',to:'z',t:'“It’s a stove.”',r:"“It is a box that eats wood and doesn't kill you,” says Hannah. “You make one.”"}]},
   b:{txt:"She has one piece of the stove over, and nowhere to put it. She takes it out of her pocket. It's iron, as long as a finger, with a small hook. “He is important,” says Hannah. “I can feel it. He looks at me.”",opts:[
     {line:'hookpiece_guess',to:'b2',t:'Take it, and turn it over.',chk:['acu',11],r:"There's one side that's shiny. “Here,” you say. “This is where it’s been rubbing.” She grabs your wrist. “The DAMPER,” says Hannah."},
     {line:'hookpiece_ask',to:'b2',t:'“Have you asked him?”',r:"“He says nothing,” she says. “He's Swedish.”"},
     {line:'hookpiece_spare',to:'z',t:'“Maybe it’s a spare.”',r:"“Nobody makes a spare,” says Hannah. She puts it back in her pocket, and buttons the pocket."}]},
   a2:{txt:"“At home my father says, ‘Hannah, leave it,’” she says. “All the time. The clock, the pump, the plow. ‘Leave it, it works.’ It works! It works BADLY.”",opts:[
     {line:'leaveit_never',to:'z',t:'“Don’t leave it.”',r:"She gives you a good long look, up and down, as if she were deciding where you'd go. “No,” says Hannah. “I don't think I will.”"},
     {line:'leaveit_clock',to:'z',t:'“What happened to the clock?”',r:"“It goes backward,” she says. “But it's very exact.”"}]},
   b2:{txt:"“I'll have it burning by Thursday,” says Hannah. “Lars will sit in front of it, and he'll look for the smoke. I think that he's going to miss it.”",opts:[
     {line:'misssmoke_leave',to:'z',t:'“Leave him a little.”',r:"She laughs out loud, in one bark. “For his eyes,” she says. “So that he can complain. Yes. I'll leave a very small hole.”"},
     {line:'misssmoke_he',to:'z',t:'“He’ll be proud of you.”',r:"“He'll say, ‘It's warm,’” says Hannah. She thinks about it. “Yes. That's the same thing.”"}]},
   z:{txt:"She looks at her hands. They're black to the wrist, and she has only washed them twice. “You didn't say anything about these,” says Hannah.",opts:[
     {line:'blackhands_like',t:'“They look like they’ve been busy.”',r:"“They have,” she says. She doesn't put them behind her."},
     {line:'blackhands_show',t:'Hold yours up next to them.',r:"You compare. She wins on black, but you've got the better scar. She has to give you that."},
     {line:'blackhands_nose',t:'“It’s the nose I was wondering about.”',r:"She looks at the end of it. It makes her cross-eyed. “Since SUNDAY?” says Hannah."}]}}},
 {no:['watching','dance','races'],about:['words'],txt:"“In my book there's a woman with two pistols,” says Hannah. “She's called Hurricane Nell. She's cooking supper, and somebody comes. She doesn't put down the spoon.”",opts:[
   {line:'nell_spoon',to:'a',t:'“How does she shoot with a spoon?”',r:"“That is what I asked!” she says. “I tried it at home. It can't be done. You need three hands.”"},
   {line:'nell_you',to:'b',t:'“You’d get on with her.”',r:"“I'd tell her about the spoon,” says Hannah. But she's pleased."},
   {line:'nell_like',to:'b',tags:['asks'],note:['nell','Admires a woman in her books who has two pistols, and nobody asks her why.'],t:'“What do you like about her?”',r:"“That nobody asks her why,” she says. “She has a horse, and she goes. No one says, ‘Nell, where's your uncle?’”"},
   {line:'nell_real',to:'a',t:'“You know those are made up.”',r:"“Someone has made UP a stove also,” says Hannah. “It's still warm.”"}],
  tree:{
   a:{txt:"“I wrote to them,” she says. “To the book. I said, ‘In volume four she's shot in the left arm, and on the next page she's chopping wood.’ They wrote back.”",opts:[
     {line:'wroteback_said',to:'a2',t:'“What did they say?”',r:"“‘Dear Sir,’” says Hannah. She waits for you to have finished with that. “‘We are obliged to you.’”"},
     {line:'wroteback_right',to:'a2',t:'“You’d mend anything.”',r:"“If it's broken,” she says. “It was very broken. She'd have bled in the wood.”"},
     {line:'wroteback_why',to:'z',t:'“Who notices that?”',r:"“I notice that,” says Hannah."}]},
   b:{txt:"“I said to Lars that I wanted a horse,” she says. “He said, ‘For what?’ I thought about it all night. I had nine reasons. In the morning I said, ‘For sitting on.’”",opts:[
     {line:'forsitting_good',to:'b2',t:'“That’s the best reason.”',r:"“He couldn't find anything wrong with it,” says Hannah. “He looked for a whole day.”"},
     {line:'forsitting_name',to:'b2',t:'“What would you call it?”',chk:['hum',10],r:"“Horse,” she says. She sees your face. “In Swedish! It is ‘Häst.’ It is very nice in Swedish.”"},
     {line:'forsitting_city',to:'z',t:'“Where would you keep a horse in Chicago?”',r:"“That was reason against number one,” says Hannah. The horse is gone from her face."}]},
   a2:{txt:"“They've sent me volume twelve,” she says. “For nothing. Before it's in the shops.” She has it under her coat. You can see the corner. “I haven't opened it. I'm being strong.”",opts:[
     {line:'voltwelve_aloud',to:'z',t:'“Read me the first page.”',r:"She reads it to you right there, with her finger under the words. She does the horse as well. At the bottom of the page she looks up. “One more,” says Hannah."},
     {line:'voltwelve_strong',to:'z',t:'“How long can you hold out?”',r:"“Until you have gone round the corner,” she says."}]},
   b2:{txt:"“I think that I'd be good at it,” says Hannah. “The West. I can shoot, a little. I can sleep on the ground. I can cook beans.” She thinks. “I don't like beans.”",opts:[
     {line:'nobeans_carry',to:'z',t:'“I’ll carry something else.”',r:"“What?” she says. “Rolls,” you say. “German ones.” She puts out her hand and shakes yours."},
     {line:'nobeans_yes',to:'z',t:'“They’d be lucky to have you.”',r:"“They'd have better fences,” says Hannah. She's looking west."}]},
   z:{txt:"“Tell me true,” she says. “If you came over a hill, and there's a woman with a spoon, and a pistol. What do you do?”",opts:[
     {line:'overhill_hat',t:'“Take my hat off, and ask what’s for supper.”',r:"Hannah nods, slowly. “Then you'd live,” she says."},
     {line:'overhill_wood',t:'“See if she needs any wood chopping.”',r:"“Yes,” says Hannah. “With a pistol AND a spoon, she can't carry it.” She's looking at you very warmly."},
     {line:'overhill_run',t:'“Go back over the hill.”',r:"“They do that also,” she says. “They're not in the next volume.”"}]}}},
 {no:['watching','dance','dawn'],about:['home'],txt:"“My sister has had a baby,” says Hannah. “In September. I found it out today. It has already teeth.”",opts:[
   {line:'babyteeth_name',to:'a',t:'“Boy or girl?”',r:"“A girl. Hanna,” she says. “Without the last H. My sister says that it's cheaper.”"},
   {line:'babyteeth_far',to:'b',tags:['asks'],note:['sister','Has a sister in Sweden, with a baby called Hanna that she’s never seen.'],t:'“That must be hard, being so far off.”',r:"She doesn't answer for a bit. “It's how many days it is,” says Hannah. “When I'm happy, she has a cold already. And I don't know it.”"},
   {line:'babyteeth_good',to:'a',t:'“Congratulations, Aunt.”',r:"“Aunt,” she says. She tries standing like one."},
   {line:'babyteeth_post',to:'b',t:'“The post is terrible.”',r:"“The post is on a boat,” says Hannah. “It's doing what it can.”"}],
  tree:{
   a:{txt:"“I'm going to make her something,” she says. “Not a dress. She'll have dresses. I thought, a stool. So she can reach.”",opts:[
     {line:'babystool_reach',to:'a2',t:'“Reach what?”',r:"“Everything,” says Hannah. “It's all put too high.”"},
     {line:'babystool_help',to:'a2',t:'“I’ll find you a good bit of oak.”',r:"“Oak?” she says. She has to turn round and look at something else for a moment. “That'd be very good.”"},
     {line:'babystool_small',to:'z',t:'“She won’t be able to stand for a year.”',r:"“It'll take a year to get there,” says Hannah."}]},
   b:{txt:"“We had one bed, for four,” says Hannah. “I had the outside. My sister put her cold feet on me. Every night for eleven years. I said, ‘One day I'll have my own bed.’” She has one now. She's not smiling.",opts:[
     {line:'coldfeet_miss',to:'b2',t:'“And now nobody’s got cold feet.”',r:"“No,” she says. “I lie on the outside.”"},
     {line:'coldfeet_brick',to:'b2',t:'“You could put a cold brick in.”',chk:['hum',11],r:"It takes her a second. Then it's the bark, and then she's wiping her eyes. “I will,” says Hannah. “I'll call it Kerstin.”"},
     {line:'coldfeet_bed',to:'z',t:'“At least you sleep better.”',r:"“Do I?” says Hannah."}]},
   a2:{txt:"“I've done the letters on it,” she says. “In my head. H, A, N, N, A. And then on the bottom, where no one sees, an H. So that she has mine too.”",opts:[
     {line:'lasth_find',to:'z',t:'“She’ll find it one day.”',r:"“When she turns it over,” says Hannah. “When she's cross. I always turned them over when I was cross.”"},
     {line:'lasth_you',to:'z',t:'“That’s a lovely thing to do.”',chk:['cha',10],r:"“It's one letter,” she says gruffly. But she carries it about with her all day, that you said so."}]},
   b2:{txt:"“I'll write tonight,” says Hannah. “It'll be summer when she gets it. So I have to think what's true in the summer. It's difficult to write to a different time of the year.”",opts:[
     {line:'summerletter_what',to:'z',t:'“What will be true in summer?”',r:"She looks at you. She looks for longer than she'd meant to. “I'm not certain,” says Hannah. “Some things, I think.”"},
     {line:'summerletter_stove',to:'z',t:'“It’ll be warm.”',r:"“‘It is warm,’” she says, as if she were writing it. “‘I have complained about it already.’”"}]},
   z:{txt:"Hannah's got the letter in her hand still. It's been folded so often that it's coming apart. She smooths it on her knee. “She's drawn the baby's foot,” she says. “Look. It's this big.”",opts:[
     {line:'babyfoot_look',t:'Put your thumb beside it.',r:"It's just the size. You both look at it. “It'll have grown now,” says Hannah. But she leaves your thumb where it is."},
     {line:'babyfoot_boots',t:'“She’ll need boots.”',r:"“She'll need GOOD boots,” she says. “I know a man on the way to the post.”"},
     {line:'babyfoot_cold',t:'“Is that your foot, or your sister’s?”',r:"“It's my sister's,” says Hannah. “It's ice.”"}]}}},
 {no:[],about:['build'],txt:"“I'm building a pig house for the Kowalskis,” says Hannah. “It's a good one. It has a window. Mr. Kowalski said, ‘What does a pig want with a window?’”",opts:[
   {line:'pigwindow_look',to:'a',t:'“To look out of.”',r:"“THANK you,” she says. She hits you on the arm. It goes numb."},
   {line:'pigwindow_said',to:'a',t:'“What did you tell him?”',r:"“I told him, ‘What do YOU want with one?’” says Hannah. “He's still thinking.”"},
   {line:'pigwindow_pay',to:'b',tags:['asks'],note:['pighouse','Builds things for the neighbors. The Kowalskis’ pig has a window.'],t:'“Are they paying you?”',r:"“In pig,” she says. “Later.” She doesn't like to talk about it near the pig."},
   {line:'pigwindow_daft',to:'b',t:'“He’s got a point.”',r:"“Everybody has a point,” says Hannah. “He has also a window.”"}],
  tree:{
   a:{txt:"“It's my first whole one,” she says. “I've done roofs, and steps. Not a whole one. When I had put the last board on, I went inside, and I shut the door. I sat there.”",opts:[
     {line:'satinside_how',to:'a2',t:'“How was it?”',r:"“Dry,” says Hannah. That's all she can manage for a moment. “It was raining, and it was dry. I did that.”"},
     {line:'satinside_pig',to:'a2',t:'“What did the pig say?”',r:"“He was waiting,” she says. “He was very polite. He let me finish.”"},
     {line:'satinside_only',to:'z',t:'“It’s a good start.”',r:"“It is a good PIG HOUSE,” says Hannah."}]},
   b:{txt:"“I should've made it worse,” says Hannah. “I know it. A man would make it in a day, and it'd stand for two winters. Mine will stand when Mr. Kowalski's dead. I can't do it badly. I've tried.”",opts:[
     {line:'cantbad_dont',to:'b2',t:'“Don’t ever learn.”',r:"She doesn't say anything. After a while she says, “I'll remember it, that you said that.”"},
     {line:'cantbad_tried',to:'b2',t:'“When did you try?”',r:"“A stool,” she says. “I was in a hurry. I got up in the night, and did it again.”"},
     {line:'cantbad_money',to:'z',t:'“You’d earn more if you did.”',r:"“And then I'd have more money, and there'd be a bad pig house,” says Hannah."}]},
   a2:{txt:"“Now there's four people who ask,” she says. “Mrs. Nowak wants stairs. The priest has a shed. I had to buy a small book, to write them all down in.” She shows it to you. She has ruled the lines herself.",opts:[
     {line:'smallbook_name',to:'z',t:'“You’ll need a sign.”',r:"“‘H. Lindqvist,’” says Hannah. She sees it. It's a while before she's finished seeing it. “With the L big,” she says."},
     {line:'smallbook_priest',to:'z',t:'“Does the priest get a window?”',r:"“He'll get two,” she says. “He's been good about the hammering.”"}]},
   b2:{txt:"“He's coming to look at it, the builder,” says Hannah. “Mr. Dunne. He builds for half of the city. He heard about the window. I think he's going to laugh.”",opts:[
     {line:'mrdunne_let',to:'z',t:'“Let him try to push it over.”',r:"She gets a slow, wide, terrible smile. “Yes,” says Hannah. “I'll say, ‘Please. Push.’”"},
     {line:'mrdunne_there',to:'z',t:'“Do you want me there?”',r:"“Yes,” she says at once. Then: “Not to talk. To stand. Beside the pig.”"}]},
   z:{txt:"“Come and see the pig,” says Hannah. “In the evening. It's then he looks out.”",opts:[
     {line:'pigevening_go',t:'“I’d like that.”',r:"“He'll have his chin on the sill,” says Hannah. “The sun is on his face then. He doesn't say anything. We also don't need to.”"},
     {line:'pigevening_curtains',t:'“He’ll be wanting curtains.”',r:"“He'd EAT them,” she says."},
     {line:'pigevening_proud',t:'“It’s a good house, Hannah.”',r:"“Ja,” says Hannah. It's hardly any sound at all. “It is.”"}]}}},
 {no:['seated'],about:['you'],txt:"“A man asked me to dance on Saturday,” says Hannah. “In Swedish Hall. He came up to here.” She shows you where. It's not very far up.",opts:[
   {line:'uptohere_did',to:'a',t:'“Did you dance with him?”',r:"“Of course,” she says. “He'd crossed the whole floor. That's a long way, for a man like that.”"},
   {line:'uptohere_top',to:'a',t:'“What could you see?”',r:"“A very clean parting,” says Hannah."},
   {line:'uptohere_worry',to:'a',t:'“Should I be jealous?”',r:"She studies you for some time. “You could try,” she says. “I'd like to see how it looks.”"},
   {line:'uptohere_tall',to:'b',tags:['asks'],note:['tall','Was the tallest in her village by fourteen. She’s been told about it every day since.'],t:'“You are very tall.”',r:"“Yes,” says Hannah. “It was the first thing they found out.”"}],
  tree:{
   a:{txt:"“He counted,” she says. “Out loud. One, two, three. He was so afraid that he'd lose it. So I counted too. We went round the whole hall like that. ‘One, two, three.’ We were the best ones there.”",opts:[
     {line:'counted_sweet',to:'a2',t:'“That was good of you.”',r:"“I like to count,” says Hannah. She's embarrassed. “It was no trouble.”"},
     {line:'counted_us',to:'a2',t:'“One, two, three.”',chk:['ner',10],r:"She looks to see who's near. She takes hold of you. You go round once, counting. “Good,” says Hannah. “You also don't step on me.”"},
     {line:'counted_funny',to:'z',t:'“You must have been a sight.”',r:"“Yes,” she says. “People looked.” She's stopped telling it."}]},
   b:{txt:"“It's always about how tall I am,” says Hannah. “My mother said, ‘Bend.’ When I was fourteen. ‘Bend a little, Hannah, they'll never look so high.’ I tried it. I got a bad neck.”",opts:[
     {line:'mothersaid_stand',to:'b2',t:'“I like looking up.”',chk:['cha',10],r:"She's straightened, right up to the top of herself, and you hadn't known that there was more. “Do you?” she says."},
     {line:'mothersaid_shelf',to:'b2',t:'“They’ll need something off a shelf one day.”',r:"“They DO,” says Hannah. “All the time! And then it's, ‘Where's Hannah?’”"},
     {line:'mothersaid_kind',to:'z',t:'“She meant it kindly.”',r:"“Yes,” she says. “It was a kind bad neck.”"}]},
   a2:{txt:"“He sent me a card,” she says. “It has a bird on it. He's asked if I'll count with him again.” She turns it round. “I shall say no. But I'll say it well. It's a nice bird.”",opts:[
     {line:'nicebird_how',to:'z',t:'“How do you say it well?”',r:"“I'm going to find him somebody,” says Hannah. “There's a Karin, at the bakery. She can't count either.”"},
     {line:'nicebird_why',to:'z',t:'“Why no?”',r:"“Because it's not him that I—” she says. She shuts her mouth. She folds the card. “It's a nice bird,” says Hannah."}]},
   b2:{txt:"“In the church at home I had to sit at the back,” she says. “So they could see. I've never seen a wedding. I've seen a great many hats.”",opts:[
     {line:'churchback_front',to:'z',t:'“Sit at the front here.”',chk:['cha',11],r:"“And who'll sit behind me?” says Hannah. “I will,” you say. She thinks it over. “You wouldn't see anything.” You say that you'd see enough."},
     {line:'churchback_hats',to:'z',t:'“Were they good hats?”',r:"“One had a whole duck,” she says. “It was the only wedding that I enjoyed.”"}]},
   z:{txt:"“I like it now, to be so tall,” says Hannah. “I can see over the coal queue. I saw you come, the last time, all the way from Archer Avenue. You were this small.”",opts:[
     {line:'thissmall_wave',t:'“You could have waved.”',r:"“I did,” she says. “I hit a man.”"},
     {line:'thissmall_bigger',t:'“Did I get bigger?”',r:"“You got the right size,” says Hannah. “It was just by the lamp post.”"},
     {line:'thissmall_watch',t:'“You watched me the whole way?”',r:"“There was nothing else on the street,” she says. There'd been a parade."}]}}},
 {no:['watching','dance','races','alone'],about:['build'],txt:"“I've been cheated,” says Hannah. “I went to buy a level, and the man sold me one that's crooked. A LEVEL. I've put it on eleven things. All of Chicago is not leaning.”",opts:[
   {line:'crooked_back',to:'a',t:'“Let’s take it back.”',r:"“I went already,” she says. “I walked slowly, so that I'd be calm.” She doesn't look calm."},
   {line:'crooked_sure',to:'b',t:'“Are you sure it isn’t Chicago?”',chk:['hum',10],r:"Hannah looks at the street, with one eye shut. “It's possible,” she says. “I hadn't thought of that.”"},
   {line:'crooked_angry',to:'b',tags:['asks'],note:['level','Can’t forgive a tool, or a man, that doesn’t tell the truth.'],t:'“What makes you so angry about it?”',r:"“Because it's the one thing it does!” says Hannah. “It has one work. To tell you what's true.”"},
   {line:'crooked_cheap',to:'a',t:'“How much was it?”',r:"“Thirty cents,” she says. “It isn't about thirty cents.” She thinks. “It's a little about thirty cents.”"}],
  tree:{
   a:{txt:"“The man in the shop said it was straight when he sold it,” says Hannah. “So I put it on his counter. I took a glass, and I filled it with water, and I put it next to the level. I didn't say anything. I waited.”",opts:[
     {line:'waterglass_wait',to:'a2',t:'“What happened?”',r:"“It got very quiet,” she says. “The water was flat. The level was not. Three people came to look. He opened the till.”"},
     {line:'waterglass_thirsty',to:'a2',t:'“I’d have asked if anyone wanted the water.”',r:"“He wanted it,” says Hannah. “He was very red. He gave me a new one, and he had to stand there while I tried it with the glass.”"},
     {line:'waterglass_shout',to:'z',t:'“I’d have shouted at him.”',r:"“No,” says Hannah. “Then he can shout back. He can't shout at water.”"}]},
   b:{txt:"“My father has one that was his father's,” she says. “You can put it on the lake. When I was small I put it on everything. The cat. I put it on my own head, to see.”",opts:[
     {line:'levelhead_was',to:'b2',t:'“And were you?”',r:"“A bit to the left,” says Hannah."},
     {line:'levelhead_yes',to:'b2',t:'“I could have told you that without one.”',r:"She takes a moment to be certain that it's a nice thing. “Thank you,” she says. “I try to be.”"},
     {line:'levelhead_cat',to:'z',t:'“Poor cat.”',r:"“He didn't mind,” says Hannah. “He was a very flat cat.”"}]},
   a2:{txt:"“You know what I'll do with the bad one?” says Hannah. She's bought it back off him, for a nickel. “I'll hang it on the wall. So I remember to try things before I believe them.”",opts:[
     {line:'badone_me',to:'z',t:'“Did you try me?”',r:"“Yes,” she says. “Since the first day.” She pats your arm. “So far, straight.”"},
     {line:'badone_wall',to:'z',t:'“You’ll never get it to hang straight.”',chk:['hum',12],r:"There's a very long silence. Then you hear it start. She has to sit down."}]},
   b2:{txt:"“People aren't like that,” says Hannah. “You can't put a thing on them. They're straight for a year, and then it's rain, and they go.” She sounds as if she knew one.",opts:[
     {line:'rainwarp_who',to:'z',t:'“Who was it?”',r:"“A friend,” she says. “She said that she'd come on the boat with me. I stood there with two tickets.” She shrugs. “I had a lot of room.”"},
     {line:'rainwarp_oak',to:'z',t:'“Not the oak ones.”',r:"Hannah looks at you sideways. “No,” she says. “Not oak. Oak only gets harder.”"}]},
   z:{txt:"She has a straight one now. It's in her coat. She puts it down between you, and you both bend over to look. The bubble goes one way, and the other, and stops.",opts:[
     {line:'bubble_mid',t:'“Dead center.”',r:"“Yes,” says Hannah. Your heads are nearly touching. It's gone on being level for some time, and neither of you has got up."},
     {line:'bubble_wall',t:'“Whoever built this did it well.”',r:"“VERY well,” she says. “I'd like to meet him.”"},
     {line:'bubble_carry',t:'Carry it for her.',r:"She lets you. She keeps looking to see that you've got it flat."}]}}}
];
function hannahMeet(){
  const w=S.women.hannah;w.met=true;addNote(w,'where',AWAY.hannah.where());
  runScene('hannah',[
   {learn:["strong","Strong as any dock man. Hoists coal sacks like pillows."],txt:"In the queue at the coal scale, a tall young woman with a farm girl's shoulders hoists a sack onto her back that the man in front of her couldn't manage.",opts:[
     {line:'need_a_hand',t:'“Need a hand?”',r:"She looks at you, at the sack, and back at you. “No.”"},
     {line:'heft_a_sack_the_same',t:'Heft a sack the same size yourself.',chk:['mig',11],r:"“Good,” she says approvingly, like a foreman."},
     {line:'thats_a_lot_of_coal',t:'“That’s a lot of coal for a lady.”',r:"“Is a lot of coal for anybody.”"},
     {line:'nod_at_her_impressed',t:'Nod at her, impressed.',r:"She nods back. A whole conversation, in Swedish terms."}]},
   {learn:["english","Her English is still coming. Hates it when people talk to her slowly."],txt:"The coal man shortchanges her on the weight. She stares at the scale, then at him, lips moving, hunting for the English.",opts:[
     {line:'speak_to_her_slowly_and',t:'Speak to her slowly and loudly, to help.',r:"“I am Swedish. Not deaf.”"},
     {line:'point_out_the_scale_is',t:'Point out the scale is four pounds light.',chk:['acu',11],r:"The coal man fixes it. She looks at you sideways, impressed and trying not to be."},
     {line:'want_me_to_handle_him',t:'“Want me to handle him?”',r:"“No. But stand there. Look large.”"},
     {line:'stay_out_of_it',t:'Stay out of it.',r:"She sorts it out herself, in a mix of languages the coal man won't forget."}]},
   {txt:"“Hannah,” she says, shouldering the sack. “Lindqvist. My uncle's house is in Bridgeport. He does not like visitors.”",opts:[
     {t:'“Might I call on you anyway?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Sunday. After church. He will glare. It is how he says hello.”":"“I do not know you. Maybe I will, later.”"},
     {line:'good_luck_with_the_coal',t:'“Good luck with the coal.”',r:"“Luck is not needed. Shoulders are needed.”"}]}
  ],()=>afterCasual('hannah'));
}
function hannahDate(d){
  const w=S.women.hannah;
  if(d.kind==='call')return [
   {learn:["lars","Her uncle Lars glares at everyone. It's how he says hello."],txt:"Uncle Lars opens the door, looks at you for a very long time, and says one word in Swedish. Behind him, Hannah says, “He says welcome.” She is lying.",opts:[
     {t:'Shake his hand, hard.',fam:'shake_his_hand_hard',r:"He squeezes back harder. It becomes a contest. He seems pleased."},
     {line:'what_did_he_really_say',t:'“What did he really say?”',fam:'what_did_he_really_say',r:"Hannah snorts. “He said ‘skinny.’”"},
     {t:'Smile and wait.',fam:'smile_and_wait',r:"He grunts and stands aside."},
     {t:'Greet him in Swedish.',req:()=>hasNote(w,'swedish1'),chk:['acu',11],fam:'greet_him_in_swedish',r:"His eyebrows go up. He says something to Hannah. She goes pink."}]},
   {learn:["fika","“Fika”: coffee and something sweet, with company. In her house it's close to sacred."],txt:"She sets out coffee and cardamom buns with great ceremony. “Fika,” she says, as if that explains everything.",opts:[
     {line:'whats_fika',t:'“What’s fika?”',r:"A long, serious explanation. It is clearly very important."},
     {line:'eat_three_buns_without_stopping',t:'Eat three buns without stopping.',fam:'eat_three_buns_without_stopping',r:"Lars watches you eat with something approaching respect."},
     {line:'refuse_politely_youre_not_hungry',t:'Refuse politely. You’re not hungry.',fam:'refuse_politely_youre_not_hungry',r:"The room goes cold. Lars says something. Hannah doesn't translate."},
     {line:'ask_her_the_swedish_word',t:'Ask her the Swedish word for delicious.',chk:['cha',11],note:['gott','“Gott” means good, delicious. Lars nearly smiled when I said it.'],r:"“Gott.” You say it. Lars makes a noise that might be a laugh."}]},
   {learn:["cowboys","Wildly romantic about the American West, despite being sensible about everything else."],txt:"Lars leaves the room. Hannah leans in. “Tell me true. Have you seen a real cowboy?”",opts:[
     {line:'tell_her_a_tall_tale',t:'Tell her a tall tale about a cowboy you once met.',chk:['hum',12],r:"She hangs on every word and doesn't believe half of it. She loves it anyway."},
     {line:'cowboys_smell_terrible_i_hear',t:'“Cowboys smell terrible, I hear.”',r:"“So do I, after the coal yard.” She laughs."},
     {line:'theyre_mostly_in_books_i',t:'“They’re mostly in books, I think.”',r:"Her face falls a little. “Oh.”"},
     {line:'one_day_ill_take_you',t:'“One day I’ll take you to see the Wild West show.”',r:"“You promise? Say ‘I reckon’ when you promise.”"}]},
   giftStage('hannah'),partStage('hannah')];
  const first={learn:["horses","Ignores the betting at the races. Watches the horses' legs."],txt:"At Washington Park, Hannah has no interest in the betting. She stands at the rail watching the horses' legs, muttering in Swedish.",opts:[
     {line:'ask_her_which_horse_will',t:'Ask her which horse will win.',tags:['passing'],fx:()=>{if(rnd()<.6)toast('Her horse wins. She is unbearable about it for an hour.')},r:"She points without hesitation. “That one. Good legs. Stupid face, but good legs.”"},
     {line:'stand_quietly_with_her_at',t:'Stand quietly with her at the rail.',r:"She leans on your arm without seeming to notice."},
     {line:'talk_over_her_muttering',t:'Talk over her muttering.',r:"She stops muttering. She stops talking at all."},
     {line:'bet_a_dollar_on_the',t:'Bet a dollar on the long shot.',chk:['ner',11],r:"“Stupid face. Bad legs,” she says. She's right."}]};
  return [
   ...outingTalk('hannah','races',first,{between:()=>hasNote(w,'minnesota')&&!S.flags.hMinn?{about:['home'],txt:"“The farmer in Minnesota wrote again,” she says. “He sent a photograph.” She shows you. “He looks like a potato.”",opts:[
     {line:'dont_go',t:'“Don’t go.”',tags:['lasting'],fx:()=>{S.flags.hMinn=1},r:"She doesn't answer. She tears the photograph in two, very carefully."},
     {line:'potatoes_can_be_very_nice',t:'“Potatoes can be very nice.”',tags:['lasting'],fx:()=>{S.flags.hMinn=1},r:"She laughs so hard she has to sit down on the grass."},
     {line:'you_should_honor_your_fathers',t:'“You should honor your father’s wishes.”',tags:['lasting'],fx:()=>{S.flags.hMinn=1},r:"“Then you are no help at all.”"},
     {line:'what_do_you_want',t:'“What do you want?”',tags:['lasting'],fx:()=>{S.flags.hMinn=1},note:['stay','She doesn’t want Minnesota. She wants to stay, and build things.'],r:"No one has asked her that. “To stay,” she says slowly. “To build things. Houses. Here.”"}]}:null}),
   giftStage('hannah'),heartStage('hannah'),partStage('hannah')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.hannah={
 looking:{learn:['lookingfor',"Wants a man who’ll hold the other end of whatever she’s building."],txt:[{no:[],txt:"“In the books the cowboy rides away,” Hannah says. “Always. She stands by the fence, and he rides away.” She frowns. “I used to think that was the good part. Now I think, who is going to help her with the fence?”"}],opts:[
  {line:'look_i_would_id_hold_the',t:"“I would. I’d hold the posts.”",r:[{no:[],txt:"She looks at your hands. She turns one over and nods. “You would,” she says."}]},
  {line:'look_whats_wrong_with_the_fence',t:"“What’s wrong with the fence?”",r:[{no:[],txt:"“Everything is wrong with the fence,” says Hannah, and tells you, for ten minutes. It's the happiest you've seen her all day."}]},
  {line:'look_maybe_he_comes_back_in',t:"“Maybe he comes back in volume twelve.”",r:[{no:['seated'],txt:"She stops dead. “Do you think?” she says."},
   {no:['standing'],txt:"She sits up straight. “Do you think?” she says."}]},
  {line:'look_you_wouldnt_want_a_man',t:"“You wouldn’t want a man underfoot anyway.”",r:[{no:[],txt:"“No?” says Hannah. “You know this about me?”"}]}]},
 h:{note:"Likes my face, says it has weather in it.",txt:[{no:[],txt:"“I will say a thing,” Hannah says. “You have a good face. It has been outside.” She nods. That's finished, then. Her neck is pink."}]},
 c:{note:"Likes that I talk to her like a person, not slowly.",txt:[{no:[],txt:"“You talk to me in the same speed as other people,” Hannah says. “I noticed it the first week. I didn't say thank you. So. Thank you.”"}]},
 f:{note:"Likes that I make her laugh, even when it takes her a minute.",txt:[{no:[],txt:"“I laughed in the coal queue,” Hannah says. “From something you told me on Sunday. It came late. They moved away from me.”"}]},
 answers:{more:[{no:[],txt:"“No,” says Hannah. “It was in my head as one sentence, and I've used it.”"}],back:[{no:[],txt:"You count them off on your fingers. She counts too, in Swedish, under her breath. “Åtta,” she says at the end. “Eight. That's many.”"}],head:[{no:['watching'],txt:"A silence. Then a snort like a horse. “NOW,” says Hannah, delighted. “He says now!”"},
   {no:[],txt:"A silence. Then a snort like a horse, behind her hand. “NOW,” whispers Hannah, delighted. “He says now!”"}],shrug:[{no:[],txt:"“Good,” says Hannah. “I also don't like to talk about it.”"}]}
};
/* How she gets from one subject to the next. build: what she makes. home: Sweden and Uncle Lars. words: English. you: you. */
FLOW.hannah={
 links:{
  build:[{no:[],txt:"She looks at her hands."},{no:[],txt:"She's thinking about something she's building."}],
  home:[{no:[],txt:"She's still thinking about home."},{no:[],txt:"She says something to herself in Swedish."}],
  words:[{no:[],txt:"She moves her lips. She's trying a word over."},{no:[],txt:"She's still thinking about words."}],
  you:[{no:[],txt:"She looks down at you."},{no:[],txt:"She looks you over, from your hat to your boots."}]},
 pauses:[
  {no:['away'],txt:"She moves up one place in the queue."},
  {no:['away'],txt:"She shifts the sacks to her other arm."},
  {no:['here'],txt:"She doesn't say anything for a while. With her it isn't a bad sign."},
  {no:['here','park','dawn','dig'],txt:"She looks up at something, and checks that it's straight."},
  {no:['here'],txt:"She nods slowly. She has put that away somewhere."}],
 points:{
  books:{no:[],about:['words'],txt:"“I'm learning to read faster,” says Hannah. “Now it's only slow.” You get to talking about books."},
  clothes:{no:[],about:['you'],txt:"“Nothing in the shops is long enough,” says Hannah. “I sew a piece on.” You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['home'],txt:"“I cook for Lars,” says Hannah. “He says, ‘It's food.’” You get to talking about food."},
  home:{no:[],about:['home','build'],txt:"“My room is under the roof,” says Hannah. “It's dry. I saw to that.” You get to talking about home."},
  evenings:{no:[],about:['you'],txt:"“On Saturdays I wash my hands twice, and I go out,” says Hannah. You get to talking about evenings out."},
  parks:{no:[],about:['build','home'],txt:"“I like to be where there are trees,” says Hannah. “I know what they are for.” You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.hannah={
 races:[
  {txt:"A big brown horse has been scratched, and they're arguing over him. Hannah has ducked under the rail. She's got his foot in her lap. “It's a stone,” she says to seven men. “It's only a stone.”",opts:[
    {line:'hoofstone_knife',t:'Hand her your penknife.',r:"She holds out her hand for it without looking, and it's there. The stone comes out. The horse breathes down her neck."},
    {line:'hoofstone_men',t:'“Gentlemen, give the lady some room.”',r:"They do. When she stands up they've all got their hats off. She doesn't see it. She's talking to the horse."},
    {line:'hoofstone_know',tags:['asks'],note:['hoof','Can tell what’s wrong with a horse by looking at how it stands.'],t:'“How did you know?”',r:"“He told them,” says Hannah. “He's been standing on three legs. They were all looking at the paper.”"}]},
  {txt:"It's a very close race. All round you, people are screaming. Hannah's gone completely white and still. She has got hold of the rail, and you hear it crack.",opts:[
    {line:'railcrack_shout',t:'“Shout something!”',chk:['hum',10],r:"“KÖR!” roars Hannah. It's enormous. The horse in front looks round. She claps her hands over her mouth."},
    {line:'railcrack_hand',t:'Give her your hand instead.',r:"You'll have the marks until Wednesday. She doesn't let go of it when the race is over. She's forgotten that it isn't the rail. Or she hasn't."},
    {line:'railcrack_mend',tags:['asks'],note:['hammer','Carries a hammer in her handbag.'],t:'“We ought to mend that.”',r:"She looks at the rail. She looks in her bag. She has got a hammer in it. “Two minutes,” says Hannah."}]},
  {late:1,about:['home'],txt:"They've all gone to collect their money. Down at the far end there's only an old groom, walking a mare round and round. “This is the best part,” says Hannah. “Now she's not anybody's. She's only tired.”",opts:[
    {line:'tiredmare_walk',t:'Go down and walk with them.',r:"The groom gives her the rope without a word. He can see what she is. You go round eleven times. It's nearly dark."},
    {line:'tiredmare_home',tags:['asks'],note:['blenda','Had a horse called Blenda, at home.'],t:'“Did you have one?”',r:"“Blenda,” she says. “She pulled the plow, and me to school. When I left she put her head on my back and pushed. I don't know if it was ‘stay,’ or ‘go.’”"},
    {line:'tiredmare_won',t:'“Did we win anything?”',r:"“You did,” says Hannah. “It was four dollars.” She's still looking at the mare."}]}],
 park:[
  {about:['build'],txt:"There's a new bridge going up over the pond. There's a rope across it, and a sign. Hannah's under the rope. “I'm not going on it,” she calls. “I'm going UNDER it.”",opts:[
    {line:'underbridge_go',t:'Go under it with her.',r:"It's all pegs and shadows. She puts your hand on a joint so close that you can't feel where one piece stops. “Somebody did that for nobody,” she says."},
    {line:'underbridge_keep',t:'Keep a lookout.',r:"You tell a park keeper that she's from the city. “Which department?” he says. There's a thump from below. “Bridges,” says Hannah."},
    {line:'underbridge_sign',tags:['asks'],note:['underbridges','Likes a bridge best from underneath.'],t:'“The sign says keep off.”',r:"“I AM off,” says the bridge."}]},
  {about:['build'],txt:"Two boys have a raft. It's three boards and a good deal of hope. Hannah's watching them, and her hands are moving. “It'll go over,” she says. “The weight's wrong. It'll go over just THERE.”",opts:[
    {line:'raft_tell',t:'“Go and tell them.”',r:"She's down there for half an hour. It has a keel when she's done with it. They ask her to be admiral. She says that she has an uncle to cook for, but she thinks about it."},
    {line:'raft_bet',t:'“I give it to the island.”',r:"It goes over just there. They come up shouting with joy. “They'll know now,” she says. “Better than if I'd told them.” You owe her a penny."},
    {line:'raft_when',tags:['asks'],note:['rafts','Built four rafts as a girl. Three of them sank.'],t:'“Did you have one?”',r:"“Four,” says Hannah. “Three are on the bottom.” She's proud of the three."}]},
  {late:1,txt:"Hannah's got her back against an oak, and her boots stuck out in front of her. Her eyes are shut. “I'm not sleeping,” she says. “I'm listening to it hold itself up.”",opts:[
    {line:'oaklisten_sit',t:'Sit down against the other side.',r:"It's a wide tree. After some time a hand comes round it, feeling along the bark. It finds your sleeve. It stays there."},
    {line:'oaklisten_hear',t:'“What does it say?”',r:"She puts up a finger. You wait. “‘Ornery,’” says Hannah."},
    {line:'oaklisten_tired',tags:['asks'],note:['sitdown','Hardly ever sits down.'],t:'“When did you last sit down?”',r:"She has to go back over it. “Church,” she says."}]}],
 ice:[
  {about:['build'],txt:"The gold chair makes a noise. Hannah stops, with the spoon halfway. “Don't move,” she says to herself. She turns the spoon over, very slowly, and starts to tighten a screw with it, underneath.",opts:[
    {line:'goldchair_hold',t:'Hold the seat steady.',r:"It takes the two of you. The waiter comes, and sees four boots and no heads. He puts down the bill and goes away."},
    {line:'goldchair_swap',t:'Give her yours. It’s sounder.',r:"“Now you'll fall,” says Hannah. “I’m lighter,” you say. She gives you a slow look over the ice. “A little,” she says."},
    {line:'goldchair_who',tags:['asks'],note:['chairs','Can’t sit on a chair without finding out how it’s made.'],t:'“Who’d make a chair like that?”',r:"“Someone who stands,” she says."}]},
  {about:['home'],txt:"“At home we cut this,” says Hannah. She's holding the ice up on the spoon. “From the lake, with a saw. For the fish. Nobody ever thought, ‘I'll put a strawberry in it.’” She shakes her head. “All that time.”",opts:[
    {line:'lakesaw_send',t:'“You should write and tell them.”',r:"“I have,” she says. “My father wrote back, ‘Why?’”"},
    {line:'lakesaw_how',tags:['asks'],note:['icecut','Used to cut ice from the lake with a saw.'],t:'“How thick was it?”',r:"She shows you, up from the floor. It's higher than the table. She tells you how it sings, just before it goes. The strawberry's melted all over her cuff."},
    {line:'lakesaw_both',t:'“I’d have thought of it.”',r:"“You'd have fallen in,” says Hannah."}]},
  {late:1,about:['build'],txt:"Hannah has finished. She's looking at the price on the card, and her lips are moving. “For the money for two of these,” she says, “I can buy forty nails.” She looks up. “It was worth nineteen of them.”",opts:[
    {line:'fortynails_other',t:'“What about the twentieth?”',r:"“That one was too cold,” she says."},
    {line:'fortynails_both',t:'Put a paper of nails on the table.',r:"You'd got them on the way. She doesn't say thank you. She opens it, and picks one out, and looks at the point. “These are GOOD nails,” says Hannah, and she can't look at you."},
    {line:'fortynails_do',tags:['asks'],note:['nails','Counts what things cost in nails.'],t:'“Do you count everything in nails?”',r:"“Since last year,” she says. “It was in sacks of coal before. It's going up.”"}]}],
 dawn:[
  {about:['home'],txt:"The water's flat, and there's a mist on it. Hannah has gone down to the edge. She's calling. It's not a word, it's high and long and it goes out over the lake. “That's for the cows,” she says. “I wanted to see if it still works.”",opts:[
    {line:'cowcall_answer',t:'Call back.',r:"You're terrible. It cracks in the middle. She laughs till she's bent over, and then she teaches you to do it from the stomach."},
    {line:'cowcall_wait',t:'Wait, and listen.',r:"It comes back, off the breakwater, very small. You both hear it. She takes hold of your arm. “They're coming,” whispers Hannah."},
    {line:'cowcall_far',tags:['asks'],note:['kulning','Can call cows in from the other side of a lake.'],t:'“How far does it go?”',r:"“To the next farm,” she says. “My sister'd call back. That was how I knew it was breakfast.”"}]},
  {about:['build'],txt:"A whole beam has washed up, black and square and longer than a cart. Hannah walks along it, laying her hands on it. “It's from a ship,” she says. “Look. There are the pegs. Somebody's floor is this.”",opts:[
    {line:'shipbeam_lift',t:'Take the other end.',chk:['mig',11],r:"You get it up as far as the grass. It takes you an hour, and you're both soaked. Neither of you has said yet what it's for."},
    {line:'shipbeam_for',tags:['asks'],note:['beam','Would build a ship’s beam into her house, over the fire.'],t:'“What would you make of it?”',r:"“The one over the fire,” says Hannah. She's had it ready. “You'd put your hand on it, and you'd think, ‘You've been to Buffalo.’”"},
    {line:'shipbeam_sad',t:'“I wonder if they got off.”',r:"She stops patting it. “I'd like to think so,” she says. She takes off her scarf, for a minute, in the wind."}]},
  {late:1,about:['home'],txt:"The sun's come up red. Hannah has her face turned to it and her eyes shut. “In December we don't have it,” she says. “Three hours. You go outside and you stand in it. The whole village, against the wall. No one says anything.”",opts:[
    {line:'sunwall_stand',t:'Stand beside her with your eyes shut.',r:"You can feel it on your eyelids. Her shoulder's against yours. She was right. No one says anything."},
    {line:'sunwall_row',t:'“All in a row?”',r:"“By height,” says Hannah. “I had the end.”"},
    {line:'sunwall_miss',tags:['asks'],note:['december','Comes from a place with three hours of sun in December.'],t:'“Which do you like better?”',r:"She opens one eye. “Here there's more,” she says. “But you don't notice who's next to you.” She's noticed."}]}],
 lecture:[
  {on:'electricity',about:['build'],txt:"The professor's made a small tower out of wire, with a lamp on top. It's leaning. Hannah's been looking at nothing else. “He'll have to go to the left,” she says. “It's going to FALL on him.”",opts:[
    {line:'wiretower_warn',t:'“Sir! To your left!”',chk:['ner',10],r:"He jumps. It falls exactly where he was. There's applause. “I'd have let him finish the sentence,” says Hannah. “But that was good.”"},
    {line:'wiretower_fix',tags:['asks'],note:['threelegs','Says a thing should have three legs, because three can’t argue.'],t:'“How would you do it?”',r:"“Three legs,” she says. “Not four. Three can't argue.” She draws it on your cuff. You never do get it out."},
    {line:'wiretower_wait',t:'“Give it a minute.”',r:"It takes two. He's in the middle of the word ‘stability.’"}]},
  {on:'electricity',about:['words'],txt:"There's a word he keeps using. Hannah's written it down four different ways. “‘Insulator,’” she says at last, under her breath. “Is it a person?”",opts:[
    {line:'insulator_tell',t:'“It’s what stops it getting out.”',r:"“Like a coat,” she says. She puts that. She underlines it. “He should've said ‘coat.’”"},
    {line:'insulator_person',t:'“He’s Italian.”',chk:['hum',11],r:"She looks at the stage. She looks at you. It's a full minute before the bench starts shaking."},
    {line:'insulator_say',tags:['asks'],note:['fourways','Writes a word down four ways until she’s got it.'],t:'“You don’t have to follow all of it.”',r:"“I'm going to follow all of it,” says Hannah."}]},
  {on:'electricity',late:1,about:['build'],txt:"On the way out there's a pole, with nothing on it yet. Hannah gives it a shove with her shoulder. She gives it another. “They haven't gone down deep enough,” she says. “In March it'll be lying in the street, with the light on.”",opts:[
    {line:'pole_shove',t:'Put your shoulder to it, too.',r:"It moves. A policeman would like to know what you think you're doing. Hannah tells him. He gives it a shove himself, and writes down the number."},
    {line:'pole_job',t:'“You should be the one putting them up.”',r:"She stands there with her hand on the pole and looks along the whole length of the street, at every place where there'll be one. “Six feet,” says Hannah. “I'd go down six feet.”"},
    {line:'pole_light',tags:['asks'],note:['stars','Isn’t sure about electric light. You couldn’t see the stars.'],t:'“Will you like it, the light?”',r:"“For working, yes,” she says. “For the other things, I don't know. You couldn't see any stars.”"}]},
  {on:'fossils',about:['build'],txt:"He's putting a skeleton together on the stage. He's got one leg up, and he's starting on the next. Hannah has hold of the seat in front of her. “He's put the heavy end out,” she says. “Where's the POST?”",opts:[
    {line:'thepost_hold',t:'Go up and hold it.',chk:['mig',11],r:"You get there as it starts to go. You've got both arms round its leg. “Hold it!” says Hannah, and she's up there too, with a broom handle. It stays. They clap for the broom."},
    {line:'thepost_prof',t:'“He’s a professor.”',r:"“He's not a carpenter,” says Hannah. It stays up. “For now,” she says."},
    {line:'thepost_where',tags:['asks'],note:['goodbarn','Thinks that a skeleton is built like a barn.'],t:'“Where would you put it?”',r:"“Under the hips,” she says. “It's a barn. That's the beam, and the rest hangs off it.” She looks at it some more. “It's a GOOD barn.”"}]},
  {on:'fossils',late:1,about:['build'],txt:"“We've got that stone on our street,” says Hannah, on the way home. “The gray, with shells in it. It's from the quarry.” She's frowning. “I've put those shells in WALLS.”",opts:[
    {line:'shellwalls_again',t:'“Then somebody’ll find them again.”',r:"She hadn't thought of that. “They'd better look behind the plaster,” says Hannah. She's a good deal happier."},
    {line:'shellwalls_show',t:'“Show me which wall.”',r:"It's an hour's walk, and it's dark. She finds it with her thumb: one small shell, by somebody's back step. “There,” she says. She pats it."},
    {line:'shellwalls_mind',tags:['asks'],note:['snailwork','Has built fossils into half the walls on her street.'],t:'“Does it bother you?”',r:"“No,” she says, when she's thought. “It was in the sea, and now it keeps the wind off the Kowalskis. That's good work, for a snail.”"}]},
  {on:'astronomy',about:['home'],txt:"“At home, in June, there aren't any,” says Hannah. “It doesn't get dark.” The professor has just said that the stars are always there. She's thinking about it. “So they were up there the whole time, and I never said good night.”",opts:[
    {line:'goodnight_now',t:'“Say it now.”',r:"“God natt,” says Hannah to the ceiling. Somebody says, “Ssh.” She looks much better."},
    {line:'goodnight_managed',t:'“I expect they managed.”',chk:['hum',10],r:"She looks at you. There's the pause. Then the whole bench is shaking."},
    {line:'goodnight_june',tags:['asks'],note:['paintedbarn','Painted a barn all night once, because it never got dark.'],t:'“What did you do, when it never got dark?”',r:"“Worked,” she says. “You forget to stop. My sister and I painted a barn once, and when we'd finished it was four in the morning.”"}]},
  {on:'astronomy',late:1,about:['build'],txt:"There's a man outside with a telescope on three legs. It's a nickel a look. Hannah walks all round it. She moves one leg out with her foot, about an inch. “Now you can ask a dime,” she tells him.",opts:[
    {line:'threefoot_dime',t:'Give him a dime.',r:"He won't take it. He gives Hannah the first look, and the second. “There are HOLES in it,” she says. She means the moon. She's delighted."},
    {line:'threefoot_did',t:'“What did you do to it?”',r:"“It was standing on its heel,” says Hannah. “Nobody can look at anything, standing on their heel.”"},
    {line:'threefoot_build',tags:['asks'],note:['telescope','Reckons that she could build a telescope, except for the glass.'],t:'“Could you build one?”',r:"She's already counting. “The tube is easy,” she says. “I could do the legs tonight. It's only the glass that I'd have to buy.”"}]},
  {on:'telephone',about:['you'],txt:"“So I talk, and it shakes,” says Hannah, working it out. “And a long way off another one shakes the same.” She puts her hand flat on the back of the seat in front. “Say something.”",opts:[
    {line:'itshakes_name',t:'Put your mouth to the wood, and say her name.',r:"She waits. She feels it. She doesn't take her hand away for some time. The man in the seat says that he felt it as well."},
    {line:'itshakes_howdy',t:'“Howdy.”',r:"“HOWDY!” says Hannah. She can't help it. The man in the seat drops his hat."},
    {line:'itshakes_right',tags:['asks'],note:['whosawing','Can tell who’s sawing by holding the other end of the board.'],t:'“Is that how it works, do you think?”',r:"“It's a saw,” she says. “If you hold one end of the board you can feel who's got the other. I always know if it's Lars.”"}]},
  {on:'telephone',late:1,about:['home'],txt:"“It doesn't go to Sweden,” says Hannah, outside. “I asked him. He was kind about it. He said, ‘Not yet.’ There's the sea.” She's looking along the street, at the wire.",opts:[
    {line:'nosweden_cable',t:'“They’ve laid one under it, for telegrams.”',chk:['acu',10],r:"Hannah stops. “On the BOTTOM?” she says. “The whole way?” You tell her about the ship, and the drum, and how thick it is. She has you tell her twice."},
    {line:'nosweden_letter',t:'“You can keep a letter.”',r:"“Yes,” says Hannah. “I've got them all.” She walks for a while. “But you can't hear them laugh.”"},
    {line:'nosweden_say',tags:['asks'],note:['babysound','Would like to hear her sister’s baby.'],t:'“What would you say, if it did?”',r:"“I'd say, ‘Hold the baby up to it,’” she says. “Then I wouldn't say anything.”"}]},
  {on:'arctic',about:['home'],txt:"“Nordenskiöld,” says Hannah out loud. The professor has left somebody out. “He went the WHOLE way round the top. He's one of ours.” She's standing up. She doesn't seem to know it.",opts:[
    {line:'oneofours_stand',t:'Stand up, too.',r:"So does a man at the back, with a big fair beard. “Nordenskiöld!” he says. There are nine of you by the end of it. The professor puts him in."},
    {line:'oneofours_spell',t:'“How’s he going to spell that?”',r:"“SLOWLY,” says Hannah. She does it for him, for the whole hall to hear. He still leaves out the ‘k.’"},
    {line:'oneofours_saw',tags:['asks'],note:['sawhim','Saw a famous explorer come home, over everybody’s heads. She was glad to be tall, that day.'],t:'“Is he famous there?”',r:"“I saw him come home,” she says. “We went on the cart, for two days. There was a lamp in every window. It was good to be tall, that time. I saw ALL of him.”"}]},
  {on:'arctic',late:1,about:['build'],txt:"“They had wood,” says Hannah. “He SAID. They had a whole boat. And they sat there with no door.” She's got her hammer out of her bag. She isn't going to do anything with it. “I'd have had a door on by supper.”",opts:[
    {line:'nodoor_window',t:'“With a window?”',r:"“A small one,” she says. “South.” She thinks about it. “For when it comes back.”"},
    {line:'nodoor_starving',t:'“They were starving, Hannah.”',r:"She stops. She puts the hammer away. “Yes,” she says. “I know.” After a bit she says, “I'd still have done the door.”"},
    {line:'nodoor_cold',tags:['asks'],note:['breadoven','Fell through the ice when she was nine, and was put in the bread oven to get warm.'],t:'“Have you ever been as cold as that?”',r:"“I went through the ice,” says Hannah. “I was nine. My mother put me in the bread oven. It was only warm! But I'm polite to ovens.”"}]}],
 dance:[
  {txt:"Hannah's found out that if she lands on the second board from the wall, the lamp jumps. She's doing it on purpose now. The man with the tuba has begun to watch for it.",opts:[
    {line:'secondboard_too',t:'Land on it with her.',r:"Both lamps jump. The tuba player gets up and bows. Someone says that they'll have the floor down. “It's a good floor,” says Hannah. “I looked.”"},
    {line:'secondboard_hold',t:'“Come here. Try it slower.”',r:"She comes there. She tries it slower. The lamp's quite still. She's looking at your collar, very hard. “This is also good,” she says."},
    {line:'secondboard_who',tags:['asks'],note:['danced','Taught herself to dance by stamping.'],t:'“Who taught you to dance?”',r:"“Nobody,” says Hannah. “Did you think that somebody did?”"}]},
  {txt:"They've put out a big stone, and the brewers are taking turns to lift it. Two have got it as high as their knees. Hannah watches with her arms folded. “They're using their backs,” she says.",opts:[
    {line:'liftstone_go',t:'“Show them.”',r:"She hands you her shawl. She squats down, and she thinks, and then she just stands up with it. The noise breaks a window. She puts it down where she found it."},
    {line:'liftstone_try',t:'Have a go yourself.',chk:['mig',12],r:"It gets as far as your shins. “From the legs,” says Hannah. “Look at the wall, not at the stone.” It gets to your belt. She cheers louder than anyone."},
    {line:'liftstone_lady',tags:['asks'],note:['liftstone','Lifts with her legs, and looks at the wall.'],t:'“Better leave them their fun.”',r:"“Yes,” she says. She unfolds her arms, and folds them again. “It'd be a pity to spoil it.”"}]},
  {late:1,txt:"It's ten, and they're stacking the chairs. Hannah has taken eight, four to an arm. She's never been asked. Now the bandsman says something in German, and she says something in Swedish, and they both nod.",opts:[
    {line:'stackchairs_do',t:'Take six.',r:"You do the whole hall between you. The man gives you both a beer and a slap on the back. “You see?” says Hannah. “Now we've been to a dance.”"},
    {line:'stackchairs_say',t:'“What did he say?”',r:"“I don't know,” she says. “It was nice, though.”"},
    {line:'stackchairs_guest',tags:['asks'],note:['stacks','Can’t leave a place without helping to clear up.'],t:'“You’re a guest. Leave it.”',r:"“Then who'll do it?” says Hannah. She's looking at a very old man with a broom."}]}],
 dig:[
  {txt:"Hannah's got a pick, and she's borrowed your hat. She has taken off a layer of the bank. “You're all scratching,” she says to a gentleman with a very small brush. “Do you want to find it, or do you want to tickle it?”",opts:[
    {line:'tickle_laugh',t:'“He’s wooing it.”',chk:['hum',11],r:"The gentleman says that it's a delicate process. “Ja,” says Hannah. “He said so.” She has to turn away, and her shoulders are going."},
    {line:'tickle_careful',t:'“You’ll want to go slow by the gray part.”',chk:['acu',10],r:"She stops at once. She looks at the gray. She puts the pick down and gets out a spoon. “Thank you,” she says. There's half a snail in it, the size of a plate."},
    {line:'tickle_dig',tags:['asks'],note:['trench','Digs a very straight trench.'],t:'Dig next to her.',r:"You make a good trench of it. People come and look at the trench. Nobody's found anything, but it's perfectly straight."}]},
  {about:['build'],txt:"“How old is he?” says Hannah. She has a flat stone, with a fern in it. Every rib of it's there. You tell her what the sign said: a hundred million years. She's quiet for a while. “And I was worried about the rent,” she says.",opts:[
    {line:'fernrent_laugh',t:'“Lars will still want it.”',r:"“I'll tell him to wait,” she says. “I'll show him the stone.” She begins to laugh. “He'll say, ‘When?’”"},
    {line:'fernrent_quiet',t:'“It makes you feel small.”',r:"“No,” says Hannah. She thinks about it. “It makes me feel that things can last. If they fall in the right place.”"},
    {line:'fernrent_keep',tags:['asks'],note:['chimneyfern','Wants to build a fossil into her chimney, at the height of a child.'],t:'“What’ll you do with it?”',r:"“It's going into the chimney,” she says. “At the height of a child. So they'll find it.”"}]},
  {late:1,txt:"You've got the stones to carry up, and the steps are iced. Hannah tries the first one with her boot. She goes back down. She comes up with two buckets of sand, and does every step, right to the top. There are sixty.",opts:[
    {line:'sandsteps_do',t:'Do every other one.',r:"You meet her in the middle. There's an old couple coming down, holding on to each other. They walk past as if it were summer. Hannah watches them all the way to the bottom."},
    {line:'sandsteps_we',t:'“We only had to get up it once.”',r:"“And the next one?” she says."},
    {line:'sandsteps_why',tags:['asks'],note:['sand','Puts sand on other people’s steps.'],t:'“Does anyone ever thank you?”',r:"“For what?” says Hannah. She's looking at the bucket to see if you mean that."}]}],
 show:[
  {about:['words'],txt:"The man with the rope drops it. He picks it up. He drops it again. “He's not a cowboy,” says Hannah. She's very pale. “Look at his BOOTS. He's never been near a cow.”",opts:[
    {line:'ropeboots_sorry',t:'“He’s from Milwaukee, I think.”',r:"“I could have done it better with a clothesline,” she says. On Sunday you see that she can. She gets the fence, the pump and Lars."},
    {line:'ropeboots_real',t:'“There’s a real one in the front row.”',chk:['acu',10],r:"There is. He's got a mustache, and he's asleep. She watches him for the rest of the evening. He scratches his ear once. She tells her sister about it."},
    {line:'ropeboots_brave',tags:['asks'],note:['rope','Can throw a rope better than the man at the vaudeville.'],t:'“He got up there, though.”',r:"She thinks about that. When he comes to the end she claps, three times, very loud. He looks grateful."}]},
  {txt:"The strong man's bent an iron bar. He throws it down on the stage, and it goes ‘tock’. Hannah's head comes up. “That's not iron,” she says, rather loudly. “Iron doesn't say ‘tock.’”",opts:[
    {line:'tock_up',t:'“Go up and ask him.”',chk:['ner',11],r:"He's very sporting about it. He gives her a real one. She can't bend it. Neither can he. They shake hands, and the house goes mad."},
    {line:'tock_say',t:'“What does it say?”',r:"“‘Dang,’” says Hannah. She hears it, and has to bite her glove."},
    {line:'tock_let',tags:['asks'],note:['tock','Can tell iron from wood by the noise it makes.'],t:'“Let them enjoy it.”',r:"“I'm enjoying it,” she says. “I'm enjoying it that it's wood.”"}]},
  {late:1,about:['build'],txt:"Behind the theater there's a wagon with the scenery on it. You can see that the mountains are cloth. Hannah lifts up one corner. “They've not finished the back of it,” she says. “You can see how it's held.” She's more pleased with it than with anything in the show.",opts:[
    {line:'clothmountain_climb',t:'Look at the back with her.',r:"It's all struts and string, and someone's written ‘THIS WAY UP, FRANK.’ She shows you where she'd have put one less. You've missed the last car."},
    {line:'clothmountain_real',tags:['asks'],note:['mountain','Saw a mountain once from the train, and thought it was weather.'],t:'“Have you ever seen a real one?”',r:"“From the train,” says Hannah. “I thought that it was weather.”"},
    {line:'clothmountain_spoil',t:'“Doesn’t that spoil it?”',r:"“No,” she says, surprised. “Now I know that somebody DID it.”"}]}],
 opera:[
  {about:['build'],txt:"Hannah's looking up. She hasn't looked at the stage since the first bell. “There's nothing under that,” she whispers. She means the roof. “It's as wide as a field, and there's nothing holding it. HOW?”",opts:[
    {line:'nothingunder_find',t:'“Let’s find out.”',chk:['ner',10],r:"There's a door, and a ladder, and a man who's glad of the company. He lets her put her hand on the big truss. You can hear the soprano through the floor. It's by far the best place to hear her from."},
    {line:'nothingunder_guess',t:'“They nailed it to the sky.”',r:"She thinks. “What kind of nail?” says Hannah."},
    {line:'nothingunder_watch',tags:['asks'],note:['ceilings','Looks at the roof at the opera, and not at the stage.'],t:'“You’re missing the opera.”',r:"“It's been here all the time?” she says. She looks down, quite politely, for about a minute."}]},
  {about:['home'],txt:"“He's going to war,” Hannah reports. “He's told her. He's told her again.” She waits. “He's STILL here. At home you'd say, ‘I'm going to war,’ and you'd go.”",opts:[
    {line:'stillhere_door',t:'“Maybe he can’t find the door.”',r:"“It's behind him,” she says. She leans right out. “It's BEHIND you,” says Hannah, in what she believes is a whisper. He actually turns round."},
    {line:'stillhere_dont',t:'“He doesn’t want to leave her.”',chk:['cha',10],r:"She looks again. It takes her a while. “No,” she says. “I didn't see that. I thought that he was slow.” She doesn't talk again until he's gone."},
    {line:'stillhere_you',tags:['asks'],note:['packed','Left home with ‘I’ve packed,’ and a sandwich.'],t:'“How did you do it?”',r:"“I said, ‘I've packed,’” says Hannah. “My mother said, ‘Have you a sandwich?’ That was all.” She's watching him sing. “Maybe it was a bit short.”"}]},
  {late:1,about:['build'],txt:"The people are going out, and Hannah's still in her seat. It's hers now: the bolt was loose, and she's done it up. She did the one next to it as well. “So,” she says. “It was not all for nothing.”",opts:[
    {line:'boltseat_row',t:'“There’s a whole row.”',r:"“Do we have time?” she says. You've got until they put out the lamps. You do eleven."},
    {line:'boltseat_sit',t:'Sit down and try yours.',r:"It doesn't creak. You both sit there, not creaking. “You can come here now for thirty years,” says Hannah, “and it won't creak.”"},
    {line:'boltseat_like',tags:['asks'],note:['bolts','Tightens the bolts on her seat wherever she goes.'],t:'“Did you like any of it?”',r:"“The ladder,” she says. “In the second act. It was a real ladder.”"}]}]
};
SENT_AWAY.hannah={txt:"The door opens. It's Hannah. She looks at your boots, and then at the floor behind her, which is white with scrubbing. “I was on my knees for that floor two hours,” she says. “Lars has his good shirt on. No.”",
 sorry:"“Ja,” says Hannah. “It is a small thing. Water. Then come.” She almost touches your face, sees her clean hand, and doesn't.",work:"“I know,” she says. “I can see it's honest. But it's honest on my floor.”",go:"“He goes!” you hear Hannah say, inside, surprised. Lars says one word. It's probably ‘skinny.’"};
VIEWS.hannah={
 park:{about:['build'],txt:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Hannah has stopped to look at a bench. “Who built this?” she says. “He should be ashamed.” She fixes it.",opts:[
   {line:'at_park_end',t:'Hold the other end.',r:"It takes ten minutes. You both sit on it. It doesn't move. “So,” says Hannah."},
   {line:'at_park_what',t:'“What did you fix it with?”',r:"“A stone,” she says. “And his own nail.”"},
   {line:'at_park_city',t:'“The city has men for that.”',r:"“Yes,” says Hannah. “I've seen what they do.”"}]},
 ice:{about:['build'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. Hannah's chair is very small and gold. She's sitting on it very carefully.",opts:[
   {line:'at_ice_swap',t:'Swap chairs with her.',r:"Yours is the same. She thanks you, though, and sits on that one very carefully."},
   {line:'at_ice_stand',t:'Get up, and eat yours standing.',r:"“Thank you,” says Hannah. She stands up too. The chair goes ‘tick.’"},
   {line:'at_ice_hold',t:'“It’ll hold.”',r:"“You don't know chairs,” she says."}]},
 dawn:{about:['home'],txt:"The lakefront at dawn, empty and gray and enormous. Hannah has gone very quiet. “It looks like the sea,” she says. “If you don't taste it.”",opts:[
   {line:'at_dawn_taste',t:'Taste it.',r:"You make a face. She laughs. “No salt,” says Hannah. “It's only a lot of water.”"},
   {line:'at_dawn_real',t:'“What’s the real one like?”',r:"“Louder,” she says. “And you could smell it from my bed.”"},
   {line:'at_dawn_nicer',t:'“This one’s nicer. It’s closer.”',r:"“No,” says Hannah."}]},
 lecture:{
  electricity:{about:['build'],txt:"A packed public lecture on electricity, gaslight hissing overhead. Hannah listens with her brow furrowed. At the end she asks who puts up the poles. He doesn't know. She shakes her head at him.",opts:[
    {line:'at_elec_find',t:'“We could find out.”',r:"“Good,” says Hannah. “And find out what they're paid.”"},
    {line:'at_elec_straight',t:'“You’d put them up straighter.”',r:"“Yes,” she says. She isn't boasting. She's measuring."},
    {line:'at_elec_current',t:'“He was talking about the current.”',r:"“It has to go along something,” says Hannah."}]},
  fossils:{about:['build'],txt:"A packed public lecture on fossils, gaslight hissing overhead. Hannah isn't looking at the bones. She's looking at the iron rod that's holding them up. “That won't last,” she says.",opts:[
    {line:'at_foss_used',t:'“What would you have used?”',r:"“Oak,” says Hannah. “And I'd ask him what it weighs.”"},
    {line:'at_foss_back',t:'“Should we sit farther back?”',r:"She looks up, and along. “Two rows,” she says. You move back two rows."},
    {line:'at_foss_bones',t:'“You’re supposed to look at the bones.”',r:"“I looked,” says Hannah. “They're also badly put on.”"}]},
  astronomy:{about:['home'],txt:"A packed public lecture on the stars. They've put the lamps out for the slides. Hannah finds the North Star before he's got his pointer up. “I've walked home by that one,” she says.",opts:[
    {line:'at_stars_from',t:'“Home from where?”',r:"“From the cow barn to the kitchen,” says Hannah. “It's not far. But it was very dark.”"},
    {line:'at_stars_show',t:'“Show me how.”',r:"She puts out her arm, and you look along it. “You keep him there,” she says. “On this side. And then you're home.”"},
    {line:'at_stars_sign',t:'“I’d use a street sign.”',r:"“In a field,” says Hannah. “Yes.”"}]},
  telephone:{about:['build'],txt:"A packed public lecture on the telephone, gaslight hissing overhead. Hannah listens to every word. At the end she goes up and asks if she can take the back off.",opts:[
    {line:'at_phone_screws',t:'Hold the screws for her.',r:"There are six. She counts them into your hand. He gets it back tighter than it was."},
    {line:'at_phone_no',t:'“What if he says no?”',r:"“Then I ask him why,” she says. “He won't know.”"},
    {line:'at_phone_apart',t:'“It isn’t ours to take apart.”',r:"“It's not apart,” says Hannah. “It's only open.”"}]},
  arctic:{about:['home'],txt:"A packed public lecture on the Arctic, gaslight hissing overhead. He says that it was forty below. Everybody gasps. Hannah waits. “And was there wind?” she says.",opts:[
    {line:'at_arctic_difference',t:'“It makes all the difference.”',r:"“THANK you,” says Hannah. She says it to the whole row."},
    {line:'at_arctic_ask',t:'Ask him for her, louder.',chk:['ner',10],r:"There was no wind. “Ah,” says Hannah. She sits back. She isn't going to gasp."},
    {line:'at_arctic_enough',t:'“Forty below is cold enough for me.”',r:"“Without wind you can hang out the washing,” she says."}]}},
 dance:{about:['you'],txt:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Hannah doesn't know the steps. She stamps through them anyway. People have started to clap.",opts:[
   {line:'at_dance_along',t:'Stamp with her.',r:"By the end you're in step. The floor's giving a bit. She looks down at it. “Pine,” says Hannah."},
   {line:'at_dance_clap',t:'Clap.',r:"She bows. She does it from the middle, with one hand behind her."},
   {line:'at_dance_steps',t:'“Shall I show you the steps?”',r:"“I've seen them,” she says. “They're small.”"}]},
 dig:{about:['build'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Hannah finds you a rock. It takes both of you to lift. “This is a good one,” she says.",opts:[
   {line:'at_dig_where',t:'“Where are we taking it?”',r:"“Nowhere,” says Hannah. “I only wanted to know if we could.”"},
   {line:'at_dig_higher',t:'Lift your end a bit higher.',chk:['mig',11],r:"“Oho,” says Hannah. She puts hers up to match."},
   {line:'at_dig_rock',t:'“It’s a rock.”',r:"“Yes,” she says. “A good one.”"}]},
 show:{about:['words'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. A man comes on in a cowboy hat and twirls a rope. Hannah stands up. Everyone behind her shouts. She doesn't hear.",opts:[
   {line:'at_show_stand',t:'Stand up next to her.',r:"Now there are two of you in the way. He tips his hat to your row. Hannah has to hold on to something."},
   {line:'at_show_real',t:'“Do you reckon he’s real?”',r:"“His knots are real,” she says. “I looked at his knots.”"},
   {line:'at_show_sit',t:'“Sit down, Hannah. They can’t see.”',r:"She sits. She's watching through the gap between two hats."}]},
 opera:{about:['build'],txt:"The opera house: two gallery seats, gilt and velvet far below you. Hannah's knees are against the rail. On the stage, someone has been stabbed and is singing about it. “She has a lot of breath,” Hannah whispers, “for somebody who is dead.”",opts:[
   {line:'at_opera_knife',t:'“It wasn’t a very good knife.”',chk:['hum',11],r:"There's a silence. Then she snorts, and it's a quiet part."},
   {line:'at_opera_last',t:'“It’s the last thing she gets to say.”',r:"“Then she should say where it hurts,” says Hannah."},
   {line:'at_opera_meant',t:'“It’s sad. You’re not meant to laugh.”',r:"“I'm not laughing,” she says. “I'm worried.”"}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.hannah={
 h:[{no:[],txt:"“You are good to look at,” Hannah says. “That does not tell me if you work.”"},{no:[],txt:"“Yes, the face is good,” says Hannah. “I have not seen you carry anything.”"}],
 c:[{no:[],txt:"“You talk nicely,” says Hannah. “I have known men who talked nicely and did not finish anything.”"},{no:[],txt:"“I like how you say things to me,” she says. “Now I wait to see you do one.”"}],
 f:[{no:[],txt:"“You are funny,” Hannah says, quite seriously. “I do not know what is under the funny. I will wait.”"},{no:[],txt:"“I laughed,” Hannah admits. “It is not the same as yes.”"}],
 none:[{no:[],txt:"“I do not know you,” says Hannah. “I know the man who sells coal better, and I do not like him.”"}]
};
AWAY.hannah={where:()=>'Buys coal for her uncle at the coal yard, Tuesday and Thursday mornings.',
 learn:["english", "Her English is still coming. Hates it when people talk to her slowly."],
 who:"“Hannah,” she says. “Lindqvist. My English is not finished. You can talk at the usual speed. I will tell you when I am lost.”",
 end:"Hannah looks at the sun. “I have a pot on,” she says.",
 bye:"She nods, once, and goes. She walks the way other people march.",
 hello:[
   {line:'hello_lost_too',t:'“And I’ll tell you when I am.”',r:"“You are lost now?” says Hannah. “The street is there.” Then she sees what you meant. It takes up the whole of her face."},
   {line:'hello_sounds_done',t:'“It sounds finished to me.”',r:"“No,” she says. “There is a lot of it. Yesterday I got ‘gravy.’”"},
   {line:'hello_slow_loud',t:'“WHERE — ARE — YOU — FROM?”',r:"“From Sweden,” says Hannah. “They have ears there.”"}],
 spots:{
  Thanksgiving:{corner:'water',look:'The tall woman crouching by the ice',first:"There's a skin of early ice along the edge of the pond. A tall young woman's crouching beside it, testing it with her fist. Everybody else in Chicago is at dinner.",
   again:"Hannah's crouching by the pond, testing the first ice with her fist. “They are all eating a turkey,” she says. “We don't have this day.”",
   opts:[
     {line:'away_strong_ice',t:'“Will it hold?”',r:"She hits it again, and listens to it. “A duck,” says Hannah. “Not two ducks.” She's pleased you asked."},
     {line:'away_cold_enough',t:'“Cold enough for you?”',r:"Hannah considers the air. “No,” she says. “This is October, at home.”"},
     {line:'away_wet_hand',t:'“You’ll get your hand wet.”',r:"“It is wet already,” she says."}]},
  Christmas:{corner:'skaters',look:'The tall woman out skating',first:"A tall young woman's crossing the pond in long, slow, easy strokes, with her hands behind her back. Grown men get out of her way.",
   again:"Hannah comes across the pond in long, easy strokes, and stops exactly in front of you without seeming to try.",
   opts:[
     {line:'away_looks_easy',t:'“You make it look easy.”',r:"“It is easy,” says Hannah. “You lean, and you wait. Here they do not wait.”"},
     {line:'away_keep_up',t:'Go out on the ice, and try to keep up with her.',r:"You can't. She comes back for you, and takes hold of your sleeve, and after that you can."},
     {line:'away_too_fast',t:'“Isn’t that a bit fast?”',r:"“For who?” says Hannah."}]}}
};
