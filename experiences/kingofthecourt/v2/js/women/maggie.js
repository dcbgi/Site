/* ---------- Maggie ---------- */
const M_TOPICS=[
 {no:['outdoors','watching'],about:['luck'],txt:"Someone sets a hat on a table. Maggie snatches it off like it's on fire. “Bad luck! Do you want us all dead by Friday?”",opts:[
   {line:'knock_on_wood_for_her',to:'a',t:'Knock on wood for her.',r:"“Thank you. Finally, a man with sense.”"},
   {line:'mock_the_superstition',to:'b',t:'Mock the superstition.',r:"“Laugh all you like. I'll be at your funeral, smug.”"},
   {line:'name_three_more_superstitions_she',to:'a',t:'Name three more superstitions she hasn’t heard of.',chk:['acu',11],r:"She's appalled and fascinated. “Birds in the house? Oh, God help us.”"},
   {line:'im_sure_its_fine',to:'b',t:'“I’m sure it’s fine.”',r:"“That's what they all say, right before.”"},
   {line:'learn_them_all',to:'b',tags:['asks'],note:['superstition','Wildly superstitious. She got the lot from her gran, who lived to ninety.'],t:'“Where did you learn that?”',r:"“My gran. She'd a cure for everything, and she died at ninety of nothing at all.”"}],
  tree:{
   a:{txt:"The man wants his hat back. Maggie's got it behind her. “He can have it when he's turned round three times,” she says to you. “Tell him. He'll take it better from a man.”",opts:[
     {line:'turnthree_tell',t:'Tell him.',r:"He does it. He gets the hat, and a clap from the next table. “There,” says Maggie. “That's him good till spring.”"},
     {line:'turnthree_with',t:'Turn round three times with him, so he isn’t alone.',chk:['ner',10],r:"By the end there are five of you. She's in tears. She's got the hat on."},
     {line:'turnthree_give',t:'“Just give the man his hat.”',r:"She gives it to him. She spits, very neatly, over her left shoulder. “On your own head,” she says."}]},
   b:{txt:"“You can smile,” says Maggie. “I didn't always do it. I used to walk under anything.” She puts the hat on a hook, and gives it a pat.",opts:[
     {line:'walkunder_since',t:'“What changed?”',r:"“I'd more to lose,” she says. “I'd a small one.” It's the shortest answer you've ever had from her."},
     {line:'walkunder_hat',t:'“The hat looks grateful.”',r:"“He's had a narrow escape,” says Maggie."},
     {line:'walkunder_help',t:'“Tell me the ones I should know.”',chk:['acu',10],r:"“Never hand me a knife,” she says. “Never bring me lilac. If you leave by the back, come back in by it.” You write them down. She watches you do it."}]}}},
 {no:[],about:['tommy'],txt:"“Mam's minding Tommy,” she says. “He's four, he bites, and he's the best man I know.”",opts:[
   {line:'tell_me_about_him',to:'a',tags:['asks'],note:['tommy','Has a four-year-old son, Tommy. Her mother minds him on dance nights.'],t:'“Tell me about him.”',r:"She does, for twenty minutes, and her whole face changes."},
   {line:'ah_a_child',to:'b',t:'“Ah. A child.”',r:"Her smile stays where it is, but her eyes don't. “Yes. A child.”"},
   {line:'does_he_dance',to:'a',t:'“Does he dance?”',chk:['cha',11],r:"“Like a drunk bear. It's glorious.”"},
   {line:'biting_is_a_fine_quality',to:'a',t:'“Biting is a fine quality in a man.”',r:"She laughs out loud. “You'd get along.”"}],
  tree:{
   a:{txt:"“He told the priest he'd two mothers,” says Maggie. “Me and Mam. He said one's for shouting, and one's for after.”",opts:[
     {line:'forafter_which',t:'“Which one’s you?”',r:"“It depends who got there first,” she says."},
     {line:'forafter_after',t:'“You’re the one for after.”',r:"She fiddles with her cuff. “I try to be,” says Maggie."},
     {line:'forafter_meet',t:'“What would he say I’m for?”',r:"“Rocks,” she says. She's quick, but she's gone pink. “He says you're for rocks. He asked when you were coming.”"}]},
   b:{txt:"“You can say it,” says Maggie. “They mostly remember they've a train to catch. I had one jump out of a window. It was the ground floor, but it's the thought.”",opts:[
     {line:'outwindow_no',t:'“I haven’t got a train.”',r:"“Have you not?” she says. She's still smiling. She's watching you."},
     {line:'outwindow_window',t:'“What did Tommy think?”',r:"“He wanted to know could he do it too,” says Maggie. “He's done it every day since.”"},
     {line:'outwindow_lot',t:'“It’s a lot to take on.”',r:"“He's three foot tall,” says Maggie."}]}}},
 {when:w=>likes(w,'level6')&&!S.flags.shea,about:['him'],no:['away'],txt:"A heavy man in a bowler hat stops at the edge of the floor and tips it at Maggie. Her whole body goes rigid.",opts:[
   {line:'whos_that',to:'a',tags:['asks'],note:['debts','Her late husband left gambling debts. A collector named Shea still comes around.'],t:'“Who’s that?”',r:"“Shea. My husband left me his friendship. And his debts.”"},
   {line:'walk_over_and_stare_him',to:'a',t:'Walk over and stare him down.',chk:['ner',13],tags:['lasting'],fx:()=>{S.flags.shea=1},r:"Shea leaves. Maggie watches you come back with an expression you can't read."},
   {line:'pretend_you_didnt_see',to:'b',t:'Pretend you didn’t see.',r:"She notices you pretending."},
   {line:'want_to_leave',to:'b',t:'“Want to leave?”',r:"“Yes. No. Dance with me so I don't have to look at him.”"}],
  tree:{
   a:{txt:"“It's him my husband owed the money to,” says Maggie. “So now I do. He's very polite, always. That's what I can't stand. He asks after Tommy. By name.” She hasn't taken her eyes off the door.",opts:[
     {line:'byname_stand',t:'Stand so that she can’t see the door.',r:"She has to look at your shirt front instead. It takes a while, but her shoulders come down."},
     {line:'byname_owe',t:'“You didn’t borrow it. You don’t have to be sorry.”',r:"“That's a thing I know in the daytime,” she says. She nods. “Say it again, some night.”"},
     {line:'byname_hat',t:'“That’s a terrible hat, for a man with money.”',chk:['hum',11],r:"It gets a laugh out of her, too loud and a bit cracked. “It IS,” says Maggie. “God, it is. Thank you.”"}]},
   b:{txt:"The band's started up again. Maggie is dancing on the spot, a little, with nobody. She does that when she's thinking. “I'm fine,” she says.",opts:[
     {line:'onthespot_join',t:'Take her hands and dance.',r:"You don't talk. By the second time round she's holding on properly. By the third she's leading."},
     {line:'onthespot_not',t:'“You’re not.”',r:"“No,” says Maggie. “But I'm a good dancer.” She gives you a crooked sort of smile."},
     {line:'onthespot_good',t:'“Good.”',r:"“Yes,” she says. She goes on dancing on the spot."}]}}},
 {no:[],about:['family'],txt:"“I burned water last night,” she announces. “Actual water. The pot's ruined. Tommy applauded.”",opts:[
   {line:'laugh',to:'a',t:'Laugh.',r:"“It's a gift. Not a useful one.”"},
   {line:'how_do_you_burn_water',to:'a',tags:['asks'],note:['cooking','Cannot cook to save her life, and finds this hilarious.'],t:'“How do you burn water?”',r:"“Talent. Pure talent.”"},
   {line:'i_could_teach_you',to:'b',t:'“I could teach you.”',r:"“You'd be the fourth to try.”"},
   {line:'a_woman_ought_to_know',to:'b',t:'“A woman ought to know how to cook.”',r:"“And a man ought to know when to stop talking.”"}],
  tree:{
   a:{txt:"“The fire brigade knows me,” says Maggie. “They send a card at Christmas. There's one of them asks for the recipes, so he can bring the right hose.”",opts:[
     {line:'righthose_stew',t:'“What’s for stew?”',r:"“The big one,” she says. “And a prayer.”"},
     {line:'righthose_worry',t:'“Is he handsome, this fireman?”',r:"“He's sixty,” says Maggie. “He's a mustache you could hang washing on.” She's watching you. “Were you worried?”"},
     {line:'righthose_eat',t:'“I’d still come to dinner.”',r:"She puts a hand on your forehead to see if you're well."}]},
   b:{txt:"“Mam tried to teach me,” says Maggie. “She stood behind me for a year. She'd say, ‘Now, what did we forget?’ It was generally the food.”",opts:[
     {line:'forgetfood_like',t:'“What do you like doing?”',r:"That stops her. “Mending,” she says. “Shoes. I'm very good at shoes. Nobody has ever asked me, they're all too busy with the fire.”"},
     {line:'forgetfood_team',t:'“Cook together. I’ll watch the pot.”',r:"“And what'll I do?” she says. “Talk,” you say. “Oh, now,” says Maggie. “NOW we're at something.”"},
     {line:'forgetfood_patience',t:'“You have to pay attention, that’s all.”',r:"“Who said that?” says Maggie, looking round for him."}]}}},
 {no:[],about:['him'],txt:"“Two years a widow,” she says, “and I've still got all my teeth. Men find that very confusing.”",opts:[
   {line:'laugh_2',to:'a',t:'Laugh.',r:"She grins. “Good. You can stay.”"},
   {line:'im_so_sorry_for_your',to:'b',t:'“I’m so sorry for your loss.”',r:"“Oh, don't. Please, don't.”"},
   {line:'match_her_with_a_dark',to:'a',t:'Match her with a dark joke of your own.',chk:['hum',12],r:"She stares, then cackles. “Oh, you're terrible. Again.”"},
   {line:'what_was_he_like',to:'b',tags:['asks'],note:['grief','Jokes about being a widow. Misses him every day and is furious with him every day.'],t:'“What was he like?”',r:"She thinks. “Charming. Useless. I miss him every day and I'm furious with him every day.”"}],
  tree:{
   a:{txt:"“They count my teeth,” she says. “I swear to you. Like I was a horse. One of them asked was I ‘sound.’ I said I was, and I'd a kick.”",opts:[
     {line:'sound_kick',t:'“I’ll stay by the head, then.”',r:"“You're the first that's had the sense,” says Maggie. She tosses it for you."},
     {line:'sound_who',t:'“Who says a thing like that?”',r:"“A man with three teeth,” she says. “I counted back.”"},
     {line:'sound_you',t:'“I’d never have asked.”',r:"“No,” says Maggie. She thinks about it. “I don't believe you would.”"}]},
   b:{txt:"“It goes quiet when I say I'm a widow,” says Maggie. “You'll have noticed. I've started leaving a gap for it.” She leaves one now. It's you who's meant to go into it.",opts:[
     {line:'leavegap_dance',t:'“Do you want to dance?”',r:"“I thought you'd get lost in there,” she says. “I always want to dance.”"},
     {line:'leavegap_ask',t:'“What do people usually put in it?”',r:"“Their hat,” says Maggie. “They take it off, and they look inside it, as if it'd be written down.”"},
     {line:'leavegap_sorry',t:'“I never know what to say.”',r:"“Nor do I,” she says, quite kindly. “I say ‘teeth.’”"}]}}},
 {no:[],about:['him'],txt:"“I've been to a wedding,” says Maggie. “I cried, I danced, and I was put at the table with the widows. The youngest of them was seventy.”",opts:[
   {line:'widowtable_fun',to:'a',t:'“I’ll bet it was the best table.”',r:"“It was,” she says. “We'd the whiskey, and nobody was watching us.”"},
   {line:'widowtable_mind',to:'b',tags:['asks'],note:['widowtable','Gets seated with the old widows at weddings.'],t:'“Did you mind it?”',r:"“I minded the fish,” says Maggie. Then: “I did. A bit.”"},
   {line:'widowtable_cried',to:'b',t:'“What made you cry?”',r:"“He was looking at her as if there'd be time,” she says."},
   {line:'widowtable_next',to:'a',t:'“You’ll be next.”',r:"“That's what they say to you at weddings,” says Maggie. “I say it back to them at funerals.”"}],
  tree:{
   a:{txt:"“I sat by Mrs. Flaherty,” she says. “She's buried three! I said, ‘Do you not get tired of it?’ She said, ‘I do. The next one can bury me.’”",opts:[
     {line:'threehusbands_which',to:'a2',t:'“Which one did she like best?”',r:"“The second,” says Maggie. “He'd a wooden leg. She always knew where he was.”"},
     {line:'threehusbands_brave',to:'a2',t:'“She kept trying.”',r:"“She did,” she says slowly. “I'd been laughing at her. I never thought of it that way round.”"},
     {line:'threehusbands_luck',to:'z',t:'“I’d stay out of her way.”',r:"“You would not,” says Maggie. “She'd have you by Easter.”"}]},
   b:{txt:"“Everybody's very good to you,” she says. “They bring you a plate. They hold on to your hand too long. You'd think I'd broken something of theirs.”",opts:[
     {line:'plate_joke',to:'b2',t:'“What was on the plate?”',r:"“Ham,” says Maggie. “It's always ham. I could open a shop.”"},
     {line:'plate_what',to:'b2',t:'“What would you rather they did?”',r:"She has to think. “Ask me to dance,” she says. “Be rude to me. Step on my foot.”"},
     {line:'plate_kind',to:'z',t:'“They only want to help.”',r:"“I know it,” says Maggie. “That's why I can't hit them.”"}]},
   a2:{txt:"“I looked down that table,” says Maggie. “All those black dresses. And I thought, I've mine on too. I'd forgotten. I was wearing blue, and I'd still mine on.”",opts:[
     {line:'mineontoo_blue',to:'z',t:'“I’ve only ever seen the blue.”',chk:['cha',11],r:"She opens her mouth for the joke, and there isn't one. “Have you?” says Maggie."},
     {line:'mineontoo_off',to:'z',t:'“You can take it off when you like.”',r:"“It's all hooks,” she says. “Down the back.” She hears it. She goes scarlet, and starts laughing."}]},
   b2:{txt:"“I was good at it, you know,” says Maggie. “Being married. He was hopeless, but I was good. That's what gets me. It's like being a grand swimmer, and they've drained the lake.”",opts:[
     {line:'drainedlake_there',to:'z',t:'“There’s another lake.”',r:"“There's a very big one out there,” she says. “It's freezing, and it's full of boats.” But she's cheered up."},
     {line:'drainedlake_know',to:'z',t:'“I believe you were.”',r:"That's all you say. She nods a few times. “Nobody asks that,” says Maggie. “They ask what he was like.”"}]},
   z:{about:['luck','him'],txt:"“I caught the flowers, by the way,” she says. “I wasn't even trying. They hit me in the ear.”",opts:[
     {line:'hitinear_where',t:'“Where are they now?”',r:"“Tommy ate one,” says Maggie. “The rest are in the good jug.”"},
     {line:'hitinear_aim',t:'“Somebody was aiming.”',r:"“There was a widow of seventy behind me,” she says. “I'd say she ducked.”"},
     {line:'hitinear_sign',t:'“That’s a sign. You know signs.”',chk:['ner',10],r:"“I do,” says Maggie. She looks at you, and touches the nearest bit of wood. “Don't be saying it out loud.”"}]}}},
 {no:[],about:['tommy','him'],txt:"“Tommy asked me where his da is,” says Maggie. “I said heaven. He asked was it far. I said it was. He said, ‘Farther than Joliet?’”",opts:[
   {line:'joliet2_far',to:'a',t:'“What did you say?”',r:"“I said it's about the same, but there's no train,” she says."},
   {line:'joliet2_remember',to:'b',tags:['asks'],note:['nodog','Tommy says he remembers his father. He’s made up a dog.'],t:'“Does he remember him?”',r:"“He was two,” says Maggie. “He says he does.” She waits. “He says a great many things.”"},
   {line:'joliet2_hard',to:'b',t:'“That’s a hard question from a small man.”',r:"“He asks it with his mouth full,” she says. “I think that's how I get through it.”"},
   {line:'joliet2_laugh',to:'a',t:'“Everything’s farther than Joliet.”',chk:['hum',10],r:"“That's what HE said!” says Maggie. “The two of you should run for office.”"}],
  tree:{
   a:{txt:"“So now he wants to walk it,” she says. “He's packed. He's got a spoon, a rock and one sock. He's got it by the door, for when I'm ready.”",opts:[
     {line:'onesock_leave',to:'a2',t:'“Is it still by the door?”',r:"“It is,” says Maggie. “Mam moved it to sweep, and I shouted at her. Over a sock.”"},
     {line:'onesock_spoon',to:'a2',t:'“He’s right about the spoon.”',r:"“He says you'd want one,” she says. “For the clouds.” She's laughing with her hand pressed to her chest."},
     {line:'onesock_tell',to:'z',t:'“You ought to tell him the truth.”',r:"“Did I say I hadn't?” says Maggie. She's quite pleasant about it."}]},
   b:{txt:"“He says his da was a big man with a dog,” she says. “We never had a dog. I've let him have it. I even gave it a name. Biscuit. God forgive me. Now I've to remember what color it was.”",opts:[
     {line:'biscuit_color',to:'b2',t:'“Brown. With one white foot.”',chk:['cha',11],r:"She looks at you. “That's right,” says Maggie. “He was.” And that's settled, then, for good."},
     {line:'biscuit_good',to:'b2',t:'“Sounds like a good dog.”',r:"“He was a TERROR,” she says. “He'd have the chop off your plate.”"},
     {line:'biscuit_lie',to:'z',t:'“Isn’t that a lie?”',r:"“It is,” says Maggie. “I've told him worse. I told him his da was good with money.”"}]},
   a2:{txt:"“I was thirty steps behind him all the time we were married,” she says. “He was always just gone out. And here's his son at the door with a sock, going after him.” She shakes her head. “It runs in the family. On my side.”",opts:[
     {line:'goneout_stop',to:'z',t:'“You can stop following.”',r:"She doesn't say anything for a while. “I think I did,” says Maggie. “I think it was about a month ago. I never noticed.” She doesn't tell you what happened a month ago."},
     {line:'goneout_tommy',to:'z',t:'“Tommy’s got one good person who stays in.”',r:"“He's got Mam,” she says. You wait. “Oh,” says Maggie. “Me. You mean me.”"}]},
   b2:{txt:"“I'll tell you what I do remember,” says Maggie. “He'd come in at all hours, and before he did another thing he'd go and look at Tommy asleep. In his coat. He'd just stand there. I'll give him that one when he's older.”",opts:[
     {line:'inhiscoat_keep',to:'z',t:'“That’s the one to give him.”',r:"“It's true, as well,” she says. “It's nice when it's true.”"},
     {line:'inhiscoat_now',to:'z',t:'“You could give it to him now.”',r:"She thinks about it. “I could, couldn't I?” says Maggie. “I'd have to leave the dog out of it.”"}]},
   z:{about:['tommy'],txt:"“He's asked is there rocks in heaven,” says Maggie. “I said I'd find out.”",opts:[
     {line:'heavenrocks_all',t:'“That’s what holds it up.”',r:"“I'll tell him you said it,” she says. “He takes your word on rocks.”"},
     {line:'heavenrocks_bring',t:'“Tell him to bring one, in case.”',r:"“He'd bring ELEVEN,” says Maggie. “I couldn't lift the bag.”"},
     {line:'heavenrocks_quiet',t:'Take her arm, and don’t say anything.',r:"She lets out a breath. “Yes,” she says. “That'll do nicely.”"}]}}},
 {no:['watching','alone'],about:['fun'],txt:"“I can't sing,” says Maggie. “I know it. I was asked to leave the choir. The priest cried.”",opts:[
   {line:'gatevoice_sing',to:'a',t:'“Sing something.”',r:"“Here?” she says. “With all these poor people?” She's already clearing her throat."},
   {line:'gatevoice_cried',to:'a',t:'“From the beauty of it?”',r:"“He said it was,” says Maggie. “He was holding his ear.”"},
   {line:'gatevoice_does',to:'b',tags:['asks'],note:['choir','Was asked to leave the church choir. It hasn’t stopped her singing.'],t:'“Does it stop you?”',r:"“It never stopped me doing anything,” she says. “It stops other people.”"},
   {line:'gatevoice_bad',to:'b',t:'“It can’t be that bad.”',r:"“You're a sweet man,” says Maggie, with pity."}],
  tree:{
   a:{txt:"She shows you. You get all of ‘The Rising of the Moon.’ A man near you takes his hat off. When she's finished there's a hush. “Well?” says Maggie.",opts:[
     {line:'risingmoon_again',to:'a2',t:'“Is there another verse?”',chk:['ner',10],r:"“There's FIVE,” she says. She stares at you. “You never want it.” You do want it. She has to look the other way before she can start."},
     {line:'risingmoon_horse',to:'a2',t:'“I think you’ve killed that man.”',r:"“He's praying,” says Maggie."},
     {line:'risingmoon_nice',to:'z',t:'“Very nice.”',r:"“Oh, you LIAR,” she says. But she's a bit let down. She'd thought you'd have a better one."}]},
   b:{about:['him'],txt:"“I used to sing on the stairs,” she says. “When I was first married. So he'd know I was coming, and have time to look sorry.” She smiles. “I've stopped that. There's nobody needs the warning.”",opts:[
     {line:'stairs_start',to:'b2',t:'“I’d like to hear you coming.”',r:"That takes her by surprise. She fixes her hat, which was straight. “Would you?” says Maggie. “You'd hear me from Archer Avenue.”"},
     {line:'stairs_mam',to:'b2',t:'“Your mother might need it.”',r:"“Mam sees through walls,” she says. “It's the walls I'm sorry for.”"},
     {line:'stairs_sad',to:'z',t:'“That’s sad.”',r:"“It's stairs,” says Maggie."}]},
   a2:{txt:"“Tommy thinks I'm wonderful,” says Maggie. “He's four. He'll learn. There'll be a day he's walking with his friends, and I'll start up, and he'll cross the road.”",opts:[
     {line:'crossroad_not',to:'z',t:'“He’ll cross back.”',r:"She's quiet for a bit. “After about ten years,” she says. “Yes. I did, with Mam.”"},
     {line:'crossroad_louder',to:'z',t:'“Sing louder. So he knows which side you’re on.”',r:"She laughs till she's holding on to you. “I will,” says Maggie. “God help him, I will.”"}]},
   b2:{txt:"“The house was full of noise,” says Maggie. “Doors, and shouting, and him falling over the coal. And then it was tidy. I'd have given anything for somebody to fall over the coal.”",opts:[
     {line:'tidyhouse_fall',to:'z',t:'“I’m very clumsy.”',chk:['cha',11],r:"“Are you?” she says. She's looking at you, very bright about the eyes. “I'll leave it where it is, so.”"},
     {line:'tidyhouse_tommy',to:'z',t:'“Tommy must help.”',r:"“He does his best,” says Maggie. “He's only small. He bounces off it.”"}]},
   z:{about:['fun'],txt:"“I'm singing at the parish supper,” she says. “On Saturday. They couldn't stop me. I'm bringing a cake.”",opts:[
     {line:'parish_front',t:'“I’ll sit in the front.”',r:"“You're a brave man, or you're deaf,” says Maggie. “I'll put your name on a chair.”"},
     {line:'parish_cake',t:'“Are you making the cake?”',r:"“I am,” she says. “They won't know which of the two to be afraid of.”"},
     {line:'parish_all',t:'“I hope they all cry.”',r:"“They did last year,” says Maggie, well satisfied."}]}}},
 {no:[],about:['family','you'],txt:"“Mam says I'm to be careful of you,” says Maggie. “I said, ‘What's he done?’ She said, ‘Nothing. That's what I don't like.’”",opts:[
   {line:'careful_do',to:'a',t:'“What would she like me to do?”',r:"“Something small,” she says. “So she could be right, and get it over with.”"},
   {line:'careful_right',to:'a',t:'“She’s looking out for you.”',r:"“She's been looking out so long her eyes are bad,” says Maggie. But she's not annoyed with you for it."},
   {line:'careful_you',to:'b',tags:['asks'],note:['alist','Had a list of what she wanted in a husband. The last one had everything on it.'],t:'“Are you being careful?”',r:"“I'm always careful,” she says. “I was careful last time, too.”"},
   {line:'careful_rude',to:'a',t:'“She doesn’t like anybody.”',r:"“She likes Father Quinn,” says Maggie. “And there was a coal man, once, in 1869.”"}],
  tree:{
   a:{txt:"“She was the same with my da,” says Maggie. “She made him wait four years. He came every Sunday, and she'd say, ‘You again.’ She still says it. To the photograph.”",opts:[
     {line:'youagain_say',to:'a2',t:'“That’s a love story.”',r:"“It is!” she says. “I'd never have called it one. I thought she was dusting.”"},
     {line:'youagain_four',to:'a2',t:'“How’d he stand it?”',r:"“He told me he liked the walk,” says Maggie."},
     {line:'youagain_wait',to:'z',t:'“Four years is a bit much.”',r:"“Is it?” she says. She says it lightly. She's looking at you, though."}]},
   b:{txt:"“I'd a list, the last time,” says Maggie. She counts it on her fingers. “‘Good-looking. Makes me laugh. Good dancer. Wants children.’ He'd every one of them. I forgot to write down ‘comes home.’”",opts:[
     {line:'forgottolist_add',to:'b2',t:'“What’s on it now?”',r:"She shows you one finger. She looks at it a while. “Just the one,” she says."},
     {line:'forgottolist_dance',to:'b2',t:'“I’m a terrible dancer.”',r:"“You are,” says Maggie. “I was very relieved.”"},
     {line:'forgottolist_blame',to:'z',t:'“You should have seen it coming.”',r:"“I should,” she says. “Mam did. She's never said so. She's very good about not saying so, about twice a week.”"}]},
   a2:{txt:"“Mam said a thing last night,” says Maggie. “She was at the sink. She said, ‘He asks after the boy before he asks after you.’ And she went on with the pots.”",opts:[
     {line:'lookedatboy_mean',to:'z',t:'“Is that good?”',r:"“From Mam?” she says. “That's bells and a procession.”"},
     {line:'lookedatboy_rock',to:'z',t:'“It was only polite.”',r:"She looks away. “That's what I told her,” says Maggie. Her voice isn't quite right."}]},
   b2:{txt:"“The trouble is, I still like charming,” she says. “I see it come in the door and I'm all over smiles. I know where it goes. I've seen the back of it. And still.”",opts:[
     {line:'likecharming_me',to:'z',t:'“What am I?”',r:"She takes her time over it. “You're the one Mam can't find anything wrong with,” says Maggie. “It's driving the both of us mad.”"},
     {line:'likecharming_both',to:'z',t:'“You’re allowed to like it.”',r:"“As long as it's not driving,” she says. She's pleased with that. She says it over to herself, to keep it."}]},
   z:{txt:"“Mam'll be at the window when I get back,” says Maggie. “She'll say, ‘Well?’ What'll I tell her?”",opts:[
     {line:'tellmam_terrible',t:'“Tell her I was terrible.”',r:"“She'd be DELIGHTED,” says Maggie. “She'd have you to tea.”"},
     {line:'tellmam_sunday',t:'“Tell her, ‘Him again.’”',chk:['cha',12],r:"Maggie stops. She's going to have to go home and say that to Mam with a straight face. “I will,” she says."},
     {line:'tellmam_truth',t:'“Tell her how it was.”',r:"“It was nice,” says Maggie. She sounds a bit surprised to find it's as plain as that."}]}}},
 {no:[],about:['family'],txt:"“I'd a letter from my sister in Boston,” says Maggie. “She's got a piano. It took her four pages to say it.”",opts:[
   {line:'bostonpiano_play',to:'a',t:'“Does she play?”',r:"“She has not a note in her head,” she says. “She puts the photographs on it.”"},
   {line:'bostonpiano_you',to:'b',tags:['asks'],note:['grand','Always writes to her sister that she’s grand.'],t:'“What did you write back?”',r:"“That we're grand,” says Maggie. “I'm always grand. I've been grand for two years. I should've bought a stamp of it.”"},
   {line:'bostonpiano_rich',to:'a',t:'“Married well, did she?”',r:"“She married a man with a chin,” she says. “It goes in ahead of him.”"},
   {line:'bostonpiano_close',to:'b',t:'“Are you close?”',r:"“We'd the one coat,” says Maggie. “We went to Mass in turns. You can't be closer than that.”"}],
  tree:{
   a:{txt:"“She wants me to come,” she says. “There's a room. There's a man picked out for me, too. She says he's a grand chin.”",opts:[
     {line:'menchins_go',to:'a2',t:'“Are you thinking about it?”',r:"She lets you have a good long look at not knowing. Then she takes pity on you. “I'd miss Mam shouting,” says Maggie."},
     {line:'menchins_mine',to:'a2',t:'“What’s wrong with my chin?”',r:"She takes hold of it and turns it to the light. “It'll do,” she says. She's a while letting go of it."},
     {line:'menchins_should',to:'z',t:'“It might be a better life for you.”',r:"“It might,” says Maggie. “Isn't it well you told me.”"}]},
   b:{txt:"“She said to me once, ‘You make it all so funny, Maggie, I never know when to worry,’” she says. “And I made a joke of that.”",opts:[
     {line:'whentoworry_now',to:'b2',t:'“When should she?”',r:"She starts to say something quick. She stops. “February,” says Maggie. “February was bad.”"},
     {line:'whentoworry_joke',to:'b2',t:'“What was the joke?”',r:"“I said, ‘When I stop,’” she says. You both hear how that sounds."},
     {line:'whentoworry_fine',to:'z',t:'“You seem all right to me.”',r:"“I do, don't I?” says Maggie brightly."}]},
   a2:{txt:"“Truth is, I couldn't bear it,” she says. “The good furniture. Everybody watching where Tommy puts his hands. She'd never say a word. She'd just follow him about with a cloth.”",opts:[
     {line:'withacloth_here',to:'z',t:'“He can put his hands where he likes at my place.”',r:"“You've never seen his hands,” says Maggie. She's stopped joking by the end of it, though. “That's a nice thing to say about a boy.”"},
     {line:'withacloth_piano',to:'z',t:'“I’d pay to see him at that piano.”',r:"“He'd be IN it,” she says, with great pride."}]},
   b2:{txt:"“I got up, that's all,” says Maggie. “In February. I didn't want to, and I got up, and I put his boots on him. I did that twenty-eight times, and then it was March.”",opts:[
     {line:'twentyeight_hard',to:'z',t:'“That’s the bravest thing I’ve heard all year.”',r:"“It's BOOTS,” she says. Her chin's going. She lets it. “They're very small, you know. You'd not think there'd be so many hooks.”"},
     {line:'twentyeight_send',to:'z',t:'“Put that in the letter.”',r:"“She'd be on the next train,” says Maggie. Then you see her face change. “She'd be on the next train,” she says again."}]},
   z:{txt:"“I'll write to my sister tonight,” says Maggie. “What'll I say? And don't tell me ‘grand.’ I always say ‘grand.’”",opts:[
     {line:'writeher_mid',t:'“Say you’re middling.”',r:"“MIDDLING!” she says. “She'll faint off the piano stool.” She likes it, though. She tries it again. “I'm middling.”"},
     {line:'writeher_coat',t:'“Say you miss her.”',r:"Maggie doesn't say anything, but she squeezes your arm so hard that you feel it on Monday."},
     {line:'writeher_me',t:'“Say you’ve met a man.”',r:"“I might,” says Maggie. “I'd put it on page four. She'll think I've buried it.”"}]}}},
 {no:['indoors','alone'],about:['luck'],txt:"“I've a confession,” says Maggie. “I threw salt over my shoulder this morning, and I hit the priest.”",opts:[
   {line:'saltpriest_said',to:'a',t:'“What did he say?”',r:"“‘Bless you, Margaret,’” she says. “Through his teeth.”"},
   {line:'saltpriest_luck',to:'a',t:'“That must be double luck.”',chk:['hum',9],r:"“That's what I SAID to him,” says Maggie."},
   {line:'saltpriest_believe',to:'b',tags:['asks'],note:['threwsalt','Doesn’t quite believe in bad luck. She isn’t going to be the one to find out.'],t:'“Do you really believe in all that?”',r:"“I don't,” she says. “But I'm not going to be the one to find out.”"},
   {line:'saltpriest_silly',to:'b',t:'“It’s all nonsense, you know.”',r:"“The last man who told me that is dead,” says Maggie."}],
  tree:{
   a:{txt:"“I've to do a penance,” she says. “Three Hail Marys, and I'm to stop bringing my own salt.”",opts:[
     {line:'ownsalt_pocket',to:'a2',t:'“Have you got it on you now?”',r:"She turns out her pocket. There's salt, half a horseshoe, a button and a tooth. “It's Tommy's,” says Maggie. She doesn't say which."},
     {line:'ownsalt_keep',to:'a2',t:'“A small pinch. He’d never know.”',r:"“You're a terrible influence,” she says. She holds out her hand, and shakes some into yours. “For emergencies.”"},
     {line:'ownsalt_priest',to:'z',t:'“He’s right, you know.”',r:"“He's always right,” says Maggie. “It's a wonder he's any friends.”"}]},
   b:{txt:"“The day my husband died I'd broken nothing,” says Maggie. “I'd spilled nothing. I'd seen no birds. I went back over it. It was a Tuesday, and there was washing out. That's what I can't forgive it.”",opts:[
     {line:'nowarning_know',to:'b2',t:'“There wasn’t any sign.”',r:"“No,” she says. “There was not. You'd think that there'd be a knock.”"},
     {line:'nowarning_so',to:'b2',t:'“So now you watch for everything.”',chk:['acu',11],r:"She looks up at you. “Is that what I'm doing?” says Maggie. She thinks about it. “God. I'm on sentry.”"},
     {line:'nowarning_fate',to:'z',t:'“These things happen.”',r:"“They do,” she says. She's gone polite. “They happen all over.”"}]},
   a2:{about:['family'],txt:"“Gran kept a potato on her,” says Maggie. “In the left pocket, for the rheumatism. She'd the same one for forty years. When she died we didn't know which to bury.”",opts:[
     {line:'granpotato_both',to:'z',t:'“I hope you buried them both.”',r:"“Side by side,” she says. “He'd gone very hard. She'd have wanted it.”"},
     {line:'granpotato_miss',to:'z',t:'“You miss her.”',r:"“I do,” says Maggie. “She'd have liked you. She'd have given you a potato.” You gather that there's no higher honor."}]},
   b2:{txt:"“You can't be watching for it all your life, though,” she says. “Can you? You'd never put your foot down. You'd stand there in the hall with your salt, and Tommy'd grow up and go out past you.”",opts:[
     {line:'onsentry_relief',to:'z',t:'“Let somebody else take a watch.”',chk:['ner',12],r:"She breathes out. It seems to go on for a long time. “Who'd have it?” says Maggie. You tell her who."},
     {line:'onsentry_foot',to:'z',t:'“Put your foot down now.”',r:"There's a crack right in front of her foot. She looks at it. She looks at you. She steps on it, with her eyes shut. Nothing falls. “Well!” says Maggie."}]},
   z:{about:['luck'],txt:"A black cat's about to cross in front of you. It looks at Maggie. Maggie looks at it. “Don't you dare,” she tells it.",opts:[
     {line:'blackcat_stop',t:'Go and shoo it round the other way.',r:"It takes you three minutes, and it scratches you. It crosses behind you both, in the end. “My hero,” says Maggie, and she hardly jokes at all."},
     {line:'blackcat_name',t:'“He’s only late for Mass.”',r:"The cat goes straight across in front of you. Maggie hasn't even noticed. She's laughing too hard."},
     {line:'blackcat_step',t:'“We’ll walk past him together. Half the bad luck each.”',r:"“Is that how it works?” she says. She takes your hand to do it. She keeps it, in case there's another cat."}]}}},
 {no:['seated'],about:['fun'],txt:"“I bought new shoes,” says Maggie. She sticks one out for you to see. “They're red. I've not worn them out of the house. I've worn them in the kitchen, with the blind down.”",opts:[
   {line:'redshoes_out',to:'a',t:'“You’ve got them on now.”',r:"“I have,” she says. She looks down, as if they'd followed her. “Isn't that a thing.”"},
   {line:'redshoes_why',to:'b',tags:['asks'],note:['redshoes','Bought red shoes, and only wore them in the kitchen.'],t:'“Why with the blind down?”',r:"“Because there's a woman across the way,” says Maggie. “And she can count to two years as well as I can.”"},
   {line:'redshoes_mam',to:'a',t:'“What did your mother say?”',r:"“She looked at them a long time,” she says. “Then she said, ‘They'll show the dirt.’ She's asked to try them.”"},
   {line:'redshoes_black',to:'b',t:'“Black would go with more.”',r:"“It goes with everything,” says Maggie. “That's what's wrong with it.”"}],
  tree:{
   a:{txt:"“They pinch,” she says. “They're too loud, they cost a week's dinners, and there's nowhere I could decently wear them.” She turns her foot this way and that. “I've never loved a thing so much in my life.”",opts:[
     {line:'theypinch_dance',to:'a2',t:'“There’s nowhere you could decently wear them YET.”',chk:['ner',10],r:"You hold out your arm. She takes a few steps, round you and back. The shoes know what to do about it."},
     {line:'theypinch_worth',to:'a2',t:'“What did you have for dinner that week?”',r:"“Potatoes,” says Maggie. “Then potatoes. On the Friday we'd a change, and had them cold.” She's not sorry."},
     {line:'theypinch_waste',to:'z',t:'“That’s a lot, for shoes.”',r:"“It is,” she says. She puts her foot back under her skirt."}]},
   b:{about:['him','fun'],txt:"“They let you out of mourning slowly,” says Maggie. “First year it's black. Then it's gray, and a bit of mauve, if you're good. There's a CHART. I asked the woman in the shop what comes after mauve, and she said, ‘Nothing, dear.’”",opts:[
     {line:'aftermauve_red',to:'b2',t:'“Red comes after mauve.”',r:"“That's what I thought,” she says. She's got very bright. “I thought, if I hold it up to the light. It's only mauve that's cheered up.”"},
     {line:'aftermauve_chart',to:'b2',t:'“Who made the chart?”',r:"“Some man,” says Maggie. “His wife died, and he'd a week of black gloves, and then he was married.”"},
     {line:'aftermauve_rules',to:'z',t:'“It’s only respect.”',r:"“I respected him at the top of my voice for six years,” she says."}]},
   a2:{txt:"“I'd the funniest thought in the shop,” she says. “I'd got them on, and I thought, my husband would have loved these. And then I thought, he'd have PAWNED these.” She wipes her eyes. “I'd both of them at the same time. I had to sit down.”",opts:[
     {line:'bothatonce_yes',to:'z',t:'“You can have both.”',r:"“Can you?” says Maggie. “I've been trying to pick one. For two years.”"},
     {line:'bothatonce_pawn',to:'z',t:'“How much would he have got?”',r:"“Forty cents,” she says at once. “And he'd have brought me flowers with it. That was the devil of him.”"}]},
   b2:{txt:"“I'm not finished,” says Maggie. “That's all that it is. They look at me as if I'd had mine. I'm twenty-seven! I've had the soup.”",opts:[
     {line:'hadthesoup_main',to:'z',t:'“What comes next?”',chk:['cha',11],r:"“Something with gravy,” she says. She looks at you sideways, from the hat down. She doesn't say another word about it."},
     {line:'hadthesoup_not',to:'z',t:'“No. You’re not finished.”',r:"She looks as though she'd like to have that in writing. “I'm not, am I?” says Maggie."}]},
   z:{about:['fun'],txt:"“I'll walk home in them,” she says. “Right down the middle. Past Mrs. Brophy's window. She's been counting my two years for me.”",opts:[
     {line:'pastwindow_come',t:'“I’ll walk on the other side, so she sees them.”',r:"“I'll say good evening to her,” says Maggie. “I'll lift my skirt a full inch.”"},
     {line:'pastwindow_wave',t:'“I hope she’s got her glasses on.”',r:"“She'll want them,” says Maggie. “She'll have to write to Rome.”"},
     {line:'pastwindow_carry',t:'“And if they hurt?”',r:"“You'll have to carry me,” she says. She means it for a joke. You don't take it as one, at all."}]}}},
 {no:['lecture','alone'],about:['fun','tommy'],txt:"“Do you know what I'd like?” says Maggie. “To be bored. Just the once. To sit in a chair, and look at a wall, and say, ‘Lord, I'm bored.’”",opts:[
   {line:'bebored_when',to:'a',t:'“When did you last sit in a chair?”',r:"“I sat on one,” she says. “On Friday. There was a cake on it.”"},
   {line:'bebored_what',to:'b',tags:['asks'],note:['bored','Would like to be bored, just once.'],t:'“What would you do, if you’d a day?”',r:"“I've had it all planned since I was nineteen,” says Maggie. “I'd do nothing. I'd do it slowly.”"},
   {line:'bebored_offer',to:'b',t:'“I could mind Tommy for an hour.”',r:"She gets hold of your sleeve. “Don't say it if you don't mean it,” she says."},
   {line:'bebored_dull',to:'a',t:'“You’d hate it.”',r:"“I'd like to find OUT,” says Maggie."}],
  tree:{
   a:{txt:"“I've not finished a cup of tea since 1885,” she says. “I make them. I see them about the place. There's one on the windowsill has been there so long that we dust it.”",opts:[
     {line:'cuptea_now',to:'a2',t:'“Sit down. I’ll get you one.”',r:"You go and find her a cup. It's terrible tea. She drinks it right to the bottom, and looks into the cup. “So that's what's down there,” says Maggie."},
     {line:'cuptea_dust',to:'a2',t:'“Has it got a name?”',r:"“Gerald,” she says. “Tommy says good night to him.”"},
     {line:'cuptea_busy',to:'z',t:'“You take on too much.”',r:"“I do,” says Maggie. “Which of them would you give back?”"}]},
   b:{txt:"“If I'd a whole day, first I'd not get up,” she says. “I'd lie there and listen to somebody else getting up. That's the best bit. Hearing the stove, and it's not you.”",opts:[
     {line:'someoneelse_stove',to:'b2',t:'“I get up at five. I’m good with a stove.”',chk:['ner',11],r:"She doesn't look at you. She's gone pink right to her collar. “Are you?” says Maggie. “Well. That's very handy.”"},
     {line:'someoneelse_who',to:'b2',t:'“Who’d be getting up?”',r:"“It doesn't say,” she says. “I never saw his face. He'd heavy feet. He was trying to be quiet.”"},
     {line:'someoneelse_lazy',to:'z',t:'“Your mother would have a word to say.”',r:"“She'd have several,” says Maggie. “She'd come in to say them. She'd sit on my feet.”"}]},
   a2:{txt:"“I'm not complaining,” she says. “I'd not give any of it back. It's just that some nights I'd like to put it all down on the floor for a minute, and see what shape I am.”",opts:[
     {line:'whatshape_good',to:'z',t:'“It’s a good shape.”',r:"“Go on out of that!” says Maggie. She's hit you with her bag. She's delighted. “You know what I mean.”"},
     {line:'whatshape_hold',to:'z',t:'“Hand me something.”',r:"You're only talking. But she thinks, and she says, “The coal. You could have the coal.” After that she stands as if you'd really taken it."}]},
   b2:{txt:"“And then I'd have an egg,” says Maggie. “A whole one. With nobody's fingers in it. And I'd read the paper, till I'd got to the end of what was wrong with everybody.”",opts:[
     {line:'wholeegg_end',to:'z',t:'“And by noon?”',r:"“By noon I'd be missing Tommy so badly I'd be standing at the gate,” she says. “I'm not a fool. I know how it comes out.”"},
     {line:'wholeegg_two',to:'z',t:'“I’ll see that no one touches the egg.”',r:"“You'd have to be armed,” says Maggie."}]},
   z:{about:['fun'],txt:"“Look at that,” says Maggie. “We've done nothing for ten whole minutes.”",opts:[
     {line:'tenminutes_bored',t:'“Lord, I’m bored.”',r:"“So am I!” she says. “Oh, isn't it GRAND!”"},
     {line:'tenminutes_more',t:'“We could do ten more.”',r:"She leans on you, and she shuts her eyes, and she does them."},
     {line:'tenminutes_time',t:'“Is that all?”',r:"“It felt like more,” says Maggie. She seems surprised at herself. “It mostly feels like less.”"}]}}}
];
function maggieMeet(){
  const w=S.women.maggie;w.met=true;addNote(w,'where',AWAY.maggie.where());
  runScene('maggie',[
   {learn:["dancer","Dances like she's making up for lost years."],txt:"At Turner Hall, a dark-haired woman in a slightly out-of-date dress is dancing with an eighty-year-old man and clearly having the time of her life.",opts:[
     {line:'cut_in_politely',t:'Cut in, politely.',r:"The old man hands her over with a bow. “Mind her feet. She doesn't mind yours.”"},
     {line:'cut_in_with_a_joke',t:'Cut in, with a joke for the old man.',chk:['cha',12],r:"The old man roars. So does she."},
     {line:'wait_for_the_song_to',t:'Wait for the song to end.',r:"She notices you waiting. She dances one more song, on purpose."},
     {line:'remark_to_a_stranger_that',t:'Remark to a stranger that she’s rather old to dance like that.',r:"The dance has carried her right behind you. She heard."}]},
   {learn:["widow","A widow two years. Says so straight off, before anyone can ask."],txt:"Breathless, she looks you over. “Maggie Doyle. Widow. Before you ask.”",opts:[
     {line:'i_wasnt_going_to_ask',t:'“I wasn’t going to ask.”',r:"“Everyone asks.”"},
     {line:'im_sorry',t:'“I’m sorry.”',r:"“There it is.”"},
     {line:'before_i_ask_what',t:'“Before I ask what?”',chk:['hum',11],r:"She laughs. “Oh, I like you. That's a bad sign.”"},
     {line:'one_more_dance',t:'“One more dance?”',r:"“I thought you'd never ask.”"}]},
   {txt:"The band stops. “I've a son to get home to,” she says.",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Bridgeport. Sunday. Tommy will inspect you. Bring nothing sticky.”":"“Ask me again after another dance.”"},
     {line:'next_wednesday_then',t:'“Next Wednesday, then.”',r:"“If my feet survive.”"}]}
  ],()=>afterCasual('maggie'));
}
function maggieDate(d){
  const w=S.women.maggie;
  if(d.kind==='call')return [
   {learn:["mam","Lives with her mother, Mrs. Keane, who watches every man like a hawk."],txt:"Her mother, Mrs. Keane, opens the door, takes one look at you, and shouts over her shoulder: “Margaret! Another one!”",opts:[
     {line:'another_one',t:'“Another one?”',r:"From inside: “Ignore her!”"},
     {t:'Charm her mother.',chk:['cha',11],fam:'charm_her_mother',r:"Mrs. Keane softens by one degree, which for her is enormous."},
     {t:'A formal bow.',fam:'a_formal_bow',r:"“Hm. Manners.” She lets you in."},
     {t:'Wipe your boots very thoroughly first.',fam:'wipe_your_boots_very_thoroughly',r:"Mrs. Keane watches this with approval."}]},
   {learn:["tommyrocks","Tommy collects rocks and judges men by whether they'll look at his rocks."],txt:"Tommy, aged four, marches up and holds out a fistful of rocks. “These are mine.”",opts:[
     {line:'examine_each_rock_seriously',t:'Examine each rock seriously.',r:"Tommy explains every rock. Maggie leans in the doorway, watching, very quiet."},
     {line:'pat_his_head_and_turn',t:'Pat his head and turn back to Maggie.',r:"Maggie notices. She notices everything about how men treat Tommy."},
     {line:'tell_him_which_one_is',t:'Tell him which one is granite.',chk:['acu',11],r:"Tommy gasps. You are now his favorite person in the world."},
     {line:'nice_rocks',t:'“Nice rocks.”',r:"Tommy looks at you as if you have failed a test."}]},
   {learn:["supper","Serves burnt supper with great ceremony. You are meant to laugh."],txt:"Supper is burnt. Maggie serves it with a flourish. “I made this myself, God help you.”",opts:[
     {line:'eat_every_bite_without_complaint',t:'Eat every bite without complaint.',r:"“Brave man. Or no sense of taste.”"},
     {line:'make_a_joke_about_it',t:'Make a joke about it.',chk:['hum',11],r:"Mrs. Keane laughs before she can stop herself. Maggie looks thrilled."},
     {line:'complain',t:'Complain.',r:"“Next time, you cook, then.”"},
     {line:'next_time_ill_cook',t:'“Next time I’ll cook.”',r:"“Promises, promises.”"}]},
   giftStage('maggie'),partStage('maggie')];
  const first={learn:["tenpolkas","Dances every single dance. Ten polkas is a warm-up."],about:['fun'],txt:"Maggie dances every dance. By the tenth polka you can't feel your feet.",opts:[
     {line:'keep_up_with_her',t:'Keep up with her.',chk:['mig',11],r:"She's laughing so hard she can barely stand."},
     {line:'sit_one_out_and_watch',t:'Sit one out and watch her.',r:"She dances alone, showing off for you. It works."},
     {line:'lets_slow_down',t:'“Let’s slow down.”',r:"“Slow down? I've been slowed down for two years.”"},
     {line:'leave_early',t:'“Shall we go?”',r:"“Go?” says Maggie. “They've not played the good ones yet.”"}]};
  return [
   ...outingTalk('maggie','dance',first,{between:()=>hasNote(w,'debts')&&!S.flags.shea?{about:['him'],leads:1,txt:"Shea is back, at the edge of the floor, smiling at Maggie like a man owed money.",opts:[
     {line:'walk_over_and_tell_him',t:'Walk over and tell him to leave her alone.',chk:['ner',13],tags:['lasting'],fx:()=>{S.flags.shea=1},r:"He leaves. Maggie's quiet for a whole polka, and doesn't let go of your hand."},
     {line:'offer_to_pay_something_toward',t:'Offer to pay something toward the debt.',needs:{money:5},tags:['lasting'],fx:()=>{S.flags.shea=1},r:"Five dollars buys a month of peace. Maggie is furious with you. And grateful. Mostly furious."},
     {line:'take_her_out_the_back',t:'Take her out the back way.',r:"“My hero,” she says, only half joking. When you come back in, he's gone."},
     {line:'ignore_him',t:'Ignore him.',r:"She dances the next one stiffly, and looks at the door until he's gone out of it."}]}:null}),
   giftStage('maggie'),heartStage('maggie'),partStage('maggie')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.maggie={
 looking:{learn:['lookingfor',"Wants someone who stays. She’s had charming."],txt:[{no:[],txt:"“I'll tell you what I'm after, because I'm too old to play at it,” says Maggie, who's twenty-seven. “I've had charming. Charming's lovely. It's out the door by nine, and it's got your rent.” She pulls a thread off her cuff. “I want the next one to be there in the morning. Even if he's cross.”"}],opts:[
  {line:'look_im_very_cross_in_the',t:"“I’m very cross in the morning.”",r:[{no:[],txt:"She laughs, and she stops, and she looks at you. “Are you?” says Maggie. “Are you now?”"}]},
  {line:'look_were_you_ever_sure_of',t:"“Were you ever sure of him?”",r:[{no:[],txt:"“Every single day,” she says. “That's what frightens me about it.”"}]},
  {line:'look_im_not_going_anywhere_maggie',t:"“I’m not going anywhere, Maggie.”",r:[{no:[],txt:"“Knock on wood when you say that,” she says. She means it. You both knock."}]},
  {line:'look_you_cant_expect_a_man',t:"“You can’t expect a man to be home by nine.”",r:[{no:[],txt:"“I don't,” she says. “I stopped expecting it. That's how I got good at jokes.”"}]}]},
 h:{note:"Likes how I look on a dance floor.",txt:[{no:[],txt:"“There's a woman at Mass who says you're a fine figure of a man,” Maggie says. “I said I hadn't noticed.” She fans herself. “I went to confession about it.”"}]},
 c:{note:"Likes that I say a thing and then do it.",txt:[{no:[],txt:"“You said Sunday, and it was Sunday,” Maggie says. “That's all. You said a day, and then you came on it. I've told everyone.”"}]},
 f:{note:"Likes that I can keep up with her jokes.",txt:[{no:[],txt:"“I had a good one in the week,” Maggie says, “and I'd no one to tell, and I thought, I'll save that. I haven't saved up a joke for somebody in two years.”"}]},
 answers:{more:[{no:[],txt:"“Would you listen to him!” says Maggie to nobody. “No. You'll get the next one at Christmas.”"}],back:[{no:[],txt:"You tell her. She opens her mouth to make a joke, and you see her decide not to."}],head:[{no:[],txt:"“NOW, he says!” She's hanging on your arm. “As though he'd been a bargain before!”"}],shrug:[{no:[],txt:"“That's my trick,” says Maggie. “Don't do my trick on me.”"}]}
};
/* How she gets from one subject to the next. tommy: her boy. family: her mother and sister. him: her husband. luck: signs and salt. fun:
   songs and dancing. you: you. */
FLOW.maggie={
 links:{
  tommy:[{no:[],txt:"She's thinking about Tommy. You can always tell."},{no:[],txt:"She pats her pocket. There's a rock in it. There's always a rock in it."}],
  family:[{no:[],txt:"She's still thinking about home."},{no:[],txt:"She sounds like her mother for a second, and she hears it."}],
  him:[{no:[],txt:"She's quiet for a second, which isn't like her."},{no:[],txt:"She gives herself a small shake."}],
  luck:[{no:[],txt:"She touches wood. It's only a habit."},{no:['indoors'],txt:"She looks about for a magpie, and doesn't see one."}],
  fun:[{no:['watching'],txt:"She's humming to herself, a bit off the note."},{no:[],txt:"Her foot's tapping."}],
  you:[{no:[],txt:"She's looking at you with her head on one side."},{no:[],txt:"She fixes your collar, which was straight."}]},
 pauses:[
  {no:['away'],txt:"The band starts another one. She listens to a bit of it."},
  {no:['away'],txt:"She waves to somebody across the floor."},
  {no:['here'],txt:"She's quiet for about as long as she can manage."},
  {no:['here'],txt:"She looks round to see who's listening. Nobody is."}],
 points:{
  books:{no:[],about:['tommy'],txt:"“Tommy wants the same story every night,” says Maggie. “I do all the voices.” You get to talking about books."},
  clothes:{no:[],about:['fun','you'],txt:"“I've had this hat since I was nineteen,” says Maggie. “It's had three ribbons.” You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['family'],txt:"“Mam does the cooking now,” says Maggie. “It's safer.” You get to talking about food."},
  home:{no:[],about:['family'],txt:"“There's three of us in two rooms,” says Maggie. “You get to know people.” You get to talking about home."},
  evenings:{no:[],about:['fun'],txt:"“It's only Saturdays I get out,” says Maggie. “I think about it from Tuesday.” You get to talking about evenings out."},
  parks:{no:[],about:['tommy'],txt:"“I take Tommy to the park to run him,” says Maggie. You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.maggie={
 dance:[
  {about:['fun'],txt:"There's a very shy boy against the wall, with his hair wetted down. He's been trying to cross the floor since eight. “I can't stand it,” says Maggie. “I'm going to have to go and steal him.”",opts:[
    {line:'shyboy_other',t:'“You take him. I’ll take the girl he’s looking at.”',r:"You waltz the two of them into the middle, and let go at the same moment. They've got hold of each other before they know it. “Lord, we're good,” says Maggie."},
    {line:'shyboy_let',t:'“Give him one more song.”',r:"He goes. He gets all the way there. Maggie has hold of your arm the whole time."},
    {line:'shyboy_you',tags:['asks'],note:['shy','Can’t watch a shy boy stand against a wall.'],t:'“Were you ever shy?”',r:"“For about a minute,” she says. “In 1864.”"}]},
  {about:['fun'],txt:"The heel's come off Maggie's shoe. She looks at it in her hand. She looks at the other one. She puts her foot up on a chair and pulls that one off as well. “Now I'm even,” she says.",opts:[
    {line:'heeloff_too',t:'Take off your shoes.',chk:['ner',10],r:"There's a cheer. By the end of the polka there are forty shoes along the wall, and a good deal of arguing about whose are whose."},
    {line:'heeloff_mend',t:'“Give them here. I’ll have them right by Friday.”',r:"She gives them to you. She gives you a queer sort of look along with them. “He always said Friday,” says Maggie. They're on her step on Thursday."},
    {line:'heeloff_height',tags:['asks'],note:['heels','Is a good deal shorter than she lets on.'],t:'“You’ve shrunk.”',r:"“I've been getting away with that for years,” she says, up at you."}]},
  {late:1,about:['you'],txt:"It's the last waltz. It's the slow one. Maggie never makes a joke during the slow one. She's just noticed that you've noticed.",opts:[
    {line:'slowone_quiet',t:'Don’t say anything.',r:"She puts her forehead against your collar. It's a long waltz. Somewhere near the end she says, “Thank you,” to the button."},
    {line:'slowone_joke',t:'“I’m counting. That’s two minutes.”',r:"“Don't,” says Maggie. You can feel her starting to laugh. “I nearly got to the END.”"},
    {line:'slowone_why',tags:['asks'],note:['slowwaltz','Goes quiet in the slow waltz.'],t:'“Why the slow one?”',r:"“It's the only time that I can hear myself,” she says. “I don't mind it so much, tonight.”"}]}],
 show:[
  {about:['him'],txt:"The comic comes down to the front. “Is there a husband in the house?” he says. Nobody answers. He's looking straight at Maggie. She's stopped laughing, just for a second.",opts:[
    {line:'husband_up',t:'Stand up. “I’m between engagements.”',chk:['hum',12],r:"It brings the house down. The comic says he wishes he'd written it. Under the noise, Maggie's got hold of your coat, and she isn't letting go of it."},
    {line:'husband_hand',t:'Take her hand.',r:"“I'm grand,” she says. Then she gives it a squeeze. “I'm middling,” says Maggie."},
    {line:'husband_her',tags:['asks'],note:['heckle','Once got a bigger laugh than the comic.'],t:'“Do you want to go?”',r:"“And let HIM win?” she says. She calls out: “Mine died! What's your excuse?” The roof comes off."}]},
  {about:['family'],txt:"The tenor sings ‘Kathleen Mavourneen.’ The whole house goes soft. A big man two rows down is weeping into his hat. “Would you look at us,” says Maggie. She's got the program over her face. “Every one of us left the place as fast as we could.”",opts:[
    {line:'mavourneen_give',t:'Hand her your handkerchief.',r:"She uses it, passes it down to the man with the hat, and it goes along the row. You never see it again."},
    {line:'mavourneen_from',tags:['asks'],note:['mavourneen','Came over at three. What she misses is her mother’s missing it.'],t:'“What do you miss?”',r:"“I was three,” she says, muffled. “I don't miss a thing. I miss Mam missing it.”"},
    {line:'mavourneen_sing',t:'“You should join in.”',r:"Her head comes up. “I'd clear the place,” says Maggie. “They've PAID.”"}]},
  {late:1,about:['fun'],txt:"On the way out Maggie does the whole show again for you, walking backward. She does the juggler. She does the dog. She walks into a policeman, and does him.",opts:[
    {line:'doeshow_clap',t:'Applaud. Demand the tenor.',r:"She gives you the tenor. The policeman moves you both along, holding his ear. “Everybody's a critic,” says Maggie."},
    {line:'doeshow_stage',t:'“You ought to be up there.”',chk:['cha',10],r:"She stops walking backward. “I'd have liked that,” she says. She says it very simply. “When I was small I'd have liked it more than anything.”"},
    {line:'doeshow_tommy',tags:['asks'],note:['fortommy','Learns the whole show by heart, to do it for Tommy at breakfast.'],t:'“Is that for Tommy, tomorrow?”',r:"“At six in the morning,” says Maggie. “He wants it all. He sends me back if I leave out a plate.”"}]}],
 park:[
  {about:['tommy'],txt:"A small girl's lost. She's standing in the middle of the path with her mouth open, about to begin. Maggie is down on her knees beside her before the first yell has got out.",opts:[
    {line:'lostgirl_up',t:'Put her up on your shoulders.',r:"“What can you see?” says Maggie. “EVERYTHING,” says the girl. She's forgotten that she was lost. She's quite cross when they come and get her."},
    {line:'lostgirl_shout',t:'“WHO’S LOST A GIRL?”',r:"Eleven mothers count. One screams. “That's a fine pair of lungs,” says Maggie, looking at you with new eyes. “You'd do for a Saturday.”"},
    {line:'lostgirl_how',tags:['asks'],note:['knees','Always gets down to a child’s height to talk.'],t:'“How do you do that?”',r:"“You get down where they are,” she says. “It's a different place altogether. It's all knees.”"}]},
  {about:['fun'],txt:"There are swings. They're for children. There's a sign that says so. Maggie has read it right through to the bottom, with her head on one side. “It doesn't say how OLD,” she says.",opts:[
    {line:'swings_push',t:'“Get on.”',r:"You push. She goes up over the trees, with her boots out in front of her. She's making a noise that you'd think was fright if you didn't know her."},
    {line:'swings_race',t:'Get on the other one.',r:"It holds. You go up as she comes down. You can only talk in the middle. “Isn't it—” “It IS—” The keeper's coming."},
    {line:'swings_sign',t:'“I think they mean us.”',r:"“They do,” says Maggie. She gives the swing a little push, with nobody on it."},
    {line:'swings_tommy',tags:['asks'],note:['swings','Goes on the swings when she brings Tommy.'],t:'“Bring Tommy next time.”',r:"“I do bring him,” she says. “He gets one turn, and I get two.”"}]},
  {late:1,about:['tommy'],txt:"Maggie's sitting on a bench with her face to the sun. She's got one shoe off. “If anyone asks,” she says, “I'm looking for a stone in it.”",opts:[
    {line:'shoeoff_look',t:'Look for the stone.',r:"You both look, very thoroughly, for half an hour. You don't find it. She's asleep on your shoulder by then."},
    {line:'shoeoff_find',t:'Put one in it.',r:"She tips it out into her palm. “There he is!” she says. She doesn't put it down. It's a good one. It goes into the other pocket, for Tommy."},
    {line:'shoeoff_tired',tags:['asks'],note:['emptyhands','Doesn’t know what to do with empty hands.'],t:'“You’re worn out.”',r:"“I'm not,” says Maggie. She thinks about it. “I'm just not holding anything.” She opens and shuts her hands."}]}],
 ice:[
  {about:['tommy'],txt:"Maggie's having an argument with the wafer half. It's in the handkerchief, on the table. “It'll be crumbs,” she tells it. “He'll never know you were here.”",opts:[
    {line:'waferhalf_order',t:'Order one more, wrapped, to take away.',r:"You just tell the waiter. You don't make a speech. Maggie doesn't, either. She eats her own half."},
    {line:'waferhalf_talk',t:'“What does it say?”',r:"“It says he's had enough,” she says. “It doesn't know him.”"},
    {line:'waferhalf_eat',tags:['asks'],note:['wafer','Can’t eat a whole one of anything. Half goes home in a handkerchief.'],t:'“You eat it. He’ll live.”',r:"“He would,” says Maggie. She does up the handkerchief."}]},
  {about:['him'],txt:"At the next table a young man's down on one knee. The girl has gone scarlet. Everyone has stopped, with their spoons up. “Oh, say it, girl,” breathes Maggie. “Say it, he'll get a cramp.”",opts:[
    {line:'cramp_cheer',t:'Start the clapping.',r:"She says it. The place goes up. Maggie's crying and laughing, and she's knocked over the water jug. “I'm all RIGHT,” she says. “I just love it when they do it.”"},
    {line:'cramp_look',t:'Look at Maggie instead.',chk:['ner',10],r:"Her mouth is a little open. She looks about sixteen. She turns round and catches you at it. She doesn't say one funny thing."},
    {line:'cramp_how',tags:['asks'],note:['askedmam','Her husband lost his nerve, and proposed to her mother.'],t:'“How did yours do it?”',r:"“He lost his nerve and asked Mam,” she says. “She said, ‘You'd better ask Margaret.’ He said, ‘I'm working up to it.’”"}]},
  {late:1,about:['you'],txt:"Maggie has got strawberry on her nose. She doesn't know. She's telling you about the rent, very seriously, and it's still there.",opts:[
    {line:'noseberry_same',t:'Put some on yours, and go on listening.',r:"She gets as far as “four dollars.” She stops. She puts up a finger to her own. “How long?” says Maggie. “Since the first spoon,” you say."},
    {line:'noseberry_wipe',t:'Reach over and wipe it off.',r:"She goes on for another three words before she loses hold of it. “What was I saying?” she says. Neither of you knows."},
    {line:'noseberry_rent',tags:['asks'],note:['rentbook','Knows to the penny what everything costs, and does the sums out loud.'],t:'Let her finish about the rent.',r:"You let her get right to the end. You ask her two questions. THEN you tell her. She looks at you as if you'd given her something."}]}],
 dawn:[
  {about:['tommy'],txt:"“Will I tell you what I'm doing?” says Maggie. The sky's going pink. “I'm looking at it for later. There's a day coming when it's raining, and the stove's out, and he has a cough. And I'll have this.”",opts:[
    {line:'forlater_help',t:'“Then take the gulls as well.”',r:"You go through it together, bit by bit, and she packs it. The gulls. The one cloud. Your hat. “I'll put you at the end,” she says. “To hold it down.”"},
    {line:'forlater_come',t:'“On that day, send for me.”',r:"She keeps on looking at the water. “I might,” says Maggie. “I'd not have thought it, but I might.”"},
    {line:'forlater_now',tags:['asks'],note:['forlater','Saves up good mornings, for the bad ones.'],t:'“Just enjoy it now.”',r:"“This IS me enjoying it,” she says."}]},
  {about:['fun'],txt:"There's a row of old men, fishing off the wall. Not one of them's got a bite. Maggie has been saying good morning to each one, and now she's asked the last if he ever catches anything. “God forbid,” he says.",opts:[
    {line:'oldfishers_same',t:'“That’s the wisest man in Chicago.”',r:"“He's out of the HOUSE,” says Maggie. “Look at him. He's a flask, and he's a bucket to sit on, and there's not one person wants anything.” She's nearly jealous."},
    {line:'oldfishers_sit',t:'Find her a bucket.',r:"You get two. They make room. Nobody asks you anything. She's quiet for eleven minutes by the harbor clock, and one of the old men says that she's a natural."},
    {line:'oldfishers_wives',tags:['asks'],note:['fishing','Thinks old men go fishing to be let alone.'],t:'“I wonder what their wives think.”',r:"“They think he's fishing,” she says. “She's as happy as he is. She's got her feet up.” She thinks. “That's the secret, now. They're both of them delighted.”"}]},
  {late:1,about:['tommy'],txt:"“That's him up now,” says Maggie. She means Tommy. She's looking at the light on the water. “He'll be standing on Mam's bed, asking where I am.”",opts:[
    {line:'himup_go',t:'“Come on. If we run we’ll be there for breakfast.”',chk:['ref',10],r:"“You'd run?” she says. You run. She's got her hat in her hand. He's at the window, and he sees you both come round the corner, and he goes mad."},
    {line:'himup_say',t:'“What’ll she tell him?”',r:"“That I've gone to get the sun,” says Maggie. “He'll want to know what we paid.”"},
    {line:'himup_stay',tags:['asks'],note:['getsun','Tells Tommy she’s gone out to get the sun.'],t:'“Five more minutes.”',r:"“Four,” she says. She sits down again, close up. “I'm a terrible mother.” She isn't, and you tell her so."}]}],
 lecture:[
  {on:'electricity',about:['fun'],txt:"The lecturer needs a volunteer to hold a wire. There's a silence. You can feel Maggie filling up beside you. “Somebody has to,” she whispers. “The poor man.”",opts:[
    {line:'holdwire_go',t:'“Go on, then.”',chk:['ner',9],r:"Her hair stands straight up. All of it. The whole hall's on its feet. “What's happened?” says Maggie. “What are they looking at? Is it my slip?”"},
    {line:'holdwire_you',t:'Put up your own hand.',r:"It's you whose hair goes up. She gets hiccups, and has to be thumped. She tells it at Mass, and at the butcher's, and to a man on the train."},
    {line:'holdwire_safe',tags:['asks'],note:['volunteer','Always volunteers, because she’s sorry for whoever’s asking.'],t:'“Is it safe?”',r:"“I didn't think of that,” she says. She stops filling up. “I've a boy at home. I've to think of that.”"}]},
  {on:'electricity',about:['family'],txt:"“He says one day there'll be a light in every house,” murmurs Maggie. “You'd turn a knob. You'd see every bit of the dirt.” She's horrified. “He's not a married man.”",opts:[
    {line:'everydirt_dark',t:'“You’d keep one room dark.”',r:"“I'd keep them ALL dark,” she says. “I'd have the one light, on the street, pointed at Mrs. Brophy's.”"},
    {line:'everydirt_night',t:'“Think of it, though. When he wakes up at night.”',r:"She's quiet. “You'd just turn the knob,” says Maggie. “And there you'd be. He'd see it was only you.” She looks at the lamp again. “Oh, that's a different thing.”"},
    {line:'everydirt_wife',tags:['asks'],note:['profwife','Invents a wife for every lecturer.'],t:'“What would his wife say?”',r:"Maggie does the wife. She does her finding the cobwebs. The row in front has given up on the lecture altogether."}]},
  {on:'electricity',late:1,about:['family'],txt:"“I understood about a quarter of it,” says Maggie, outside. “It was the quarter about the frog.” She's walking along with her hands behind her back, like the professor. “I left school at eleven. Did you know that?”",opts:[
    {line:'schooleleven_more',tags:['asks'],note:['eleven','Was the best in the room, and left school at eleven.'],t:'“Would you have stayed?”',r:"“I was good at it,” she says. “I was the best in the room. Then Da's back went.” She walks on a few steps. “I don't tell that one much. There's no end on it.”"},
    {line:'schooleleven_frog',t:'“That’s the best quarter.”',r:"“The poor FROG,” says Maggie. “He'd only come in for a look.”"},
    {line:'schooleleven_quick',t:'“You’re quicker than anyone in there.”',r:"“I'm quicker than the FROG,” she says. But she's stopped doing the professor. She's walking like herself."}]},
  {on:'fossils',about:['tommy'],txt:"They're letting people hold one. It's a gray stone, with a little curled shell in it. Maggie's had her turn, and she hasn't passed it on. “Tommy's got this,” she whispers. “He's got NINE of them. There's one in the sugar.”",opts:[
    {line:'inthesugar_tell',t:'“Tell the professor.”',chk:['ner',10],r:"She does. He comes down off the stage. He'd like to know where, and which way up it was, and if the young man would be free on Saturday."},
    {line:'inthesugar_never',t:'“I’m never having sugar at yours again.”',r:"“You've HAD it,” says Maggie. “You'd two spoons.” She gets the hiccups. It goes on until the interval."},
    {line:'inthesugar_where',tags:['asks'],note:['sugarrock','Tommy gets his rocks at the quarry, with his grandmother. There’s one in the sugar.'],t:'“Where does he get them?”',r:"“The quarry, by the canal,” she says. “Mam takes him. She sits on a box and she minds his pocket.”"}]},
  {on:'fossils',late:1,about:['luck'],txt:"“Thousands and thousands of years,” says Maggie, outside. “And there wasn't a soul. It was only the sea, and them in it.” She blesses herself. “What am I to tell Father Quinn?”",opts:[
    {line:'nosoul_swim',t:'“Tell him they were good swimmers.”',chk:['hum',10],r:"“He'll want to know were they baptized,” she says. “Well, they were WET.”"},
    {line:'nosoul_nothing',t:'“You don’t have to tell him anything.”',r:"“I'd burst,” says Maggie. “I've never kept a thing from that man. He's asked me to.”"},
    {line:'nosoul_bother',tags:['asks'],note:['niceday','Isn’t bothered by how old the world is. She hopes that they had a nice day for it.'],t:'“Does it bother you?”',r:"She thinks about it. “It doesn't,” says Maggie. “Somebody had to be first. I hope they'd a nice day for it.”"}]},
  {on:'astronomy',about:['luck'],txt:"There's a bright spark up on the screen, and it goes out. It's only the professor's match. Maggie has her eyes shut. She'd wished on it before anybody could tell her.",opts:[
    {line:'wishmatch_was',t:'“That was a match, Maggie.”',r:"“I know it was,” she says, with her eyes shut. “It's all in how you mean it.”"},
    {line:'wishmatch_shut',t:'Shut yours as well.',r:"When you open them she's looking at you. “I'm not asking,” says Maggie. “You'd lose it.”"},
    {line:'wishmatch_what',tags:['asks'],note:['wishboots','Mostly wishes for boots for Tommy.'],t:'“What do you usually wish for?”',r:"“Boots,” she says. “For Tommy. They only do small ones.” She opens one eye. “I went a bit bigger, that time.”"}]},
  {on:'astronomy',late:1,about:['tommy'],txt:"“He says there's a man up there, with a belt and a dog,” says Maggie. She's standing in the middle of the street with her head back. “I can't see him. I see a frying pan. I've ALWAYS seen the frying pan.”",opts:[
    {line:'fryingpan_look',t:'Get down to her height, and look.',r:"You're cheek to cheek. “There's the handle,” says Maggie. “You could do an egg on that.” You see it. You'll never see anything else there again."},
    {line:'fryingpan_dipper',t:'“That’s the Big Dipper.”',r:"“It's supper, is what it is,” she says."},
    {line:'fryingpan_tommy',tags:['asks'],note:['spoonstar','Tommy wanted a star for his collection, and went and got a spoon for it.'],t:'“Does Tommy like the stars?”',r:"“He wanted one for his collection,” says Maggie. “I said that they were hot. So he went and got a spoon.”"}]},
  {on:'telephone',about:['fun'],txt:"“There's a man inside that,” whispers Maggie. “I'm not saying it's not science. I'm only saying, if you took the back off you'd find a little man, and he'd be RAGING.”",opts:[
    {line:'insideman_what',t:'“What’s he raging about?”',r:"“His dinner,” she says. She does him for you. He's from Cork, and he's been in there since Tuesday. Nobody near you is looking at the stage."},
    {line:'insideman_magnet',t:'“It’s only a magnet and some wire.”',r:"“God love him,” says Maggie. “Is that all he's got to lie down on?”"},
    {line:'insideman_house',tags:['asks'],note:['littleman','Wouldn’t have a telephone in the house. Enough people come in by the door.'],t:'“Would you have one in the house?”',r:"“I would not,” she says. “There's enough of them come in by the door.”"}]},
  {on:'telephone',late:1,about:['him'],txt:"“I'd be no use on one,” says Maggie, going home. “I do it all with the face. You'd ring me up, and I'd be in the hall pulling faces, and you'd think that I'd died.”",opts:[
    {line:'theface_know',t:'“I’d know.”',r:"She stops. “I think you might,” she says. She shuts her mouth and pulls one, to see. “That’s the professor,” you say. It was."},
    {line:'theface_shut',t:'Shut your eyes. “Go on. Say something.”',r:"“I've nothing to say,” says Maggie. There's a silence. You can hear her trying not to laugh."},
    {line:'theface_who',tags:['asks'],note:['doesntreach','Would ring her husband, to shout at him. Then she’d listen.'],t:'“Who’d you ring, if you could?”',r:"“Himself,” she says. She doesn't have to think. “I'd give him an awful piece of my mind. And then I'd let him get a word in.” She takes a breath. “I don't suppose that it reaches.”"}]},
  {on:'arctic',about:['him'],txt:"He's got a photograph of them, from before they went. There are twenty-five men, all looking straight at you. “Six came home, he says,” whispers Maggie. She isn't joking. She's going along the rows, face by face. “He hasn't told us which.”",opts:[
    {line:'whichsix_look',t:'Look with her.',r:"You go along them together. “He's got a mother,” she says. “He’d be annoying about it,” you say of the next one. She laughs, and she wipes her face with her glove."},
    {line:'whichsix_ask',t:'Put your hand up. “Which six, sir?”',r:"He comes forward with his stick and shows you. He says all six names. Then he says the others. “Thank you,” says Maggie."},
    {line:'whichsix_go',tags:['asks'],note:['lookatpicture','Thinks that somebody should always look at the picture.'],t:'“Do you want to go?”',r:"“No,” she says. “I was the one at home, the last time. You'd want somebody to look at the picture.”"}]},
  {on:'arctic',late:1,about:['him'],txt:"“I'm having it out with them,” says Maggie, on the pavement. “All them men. ‘Where are you off to?’ ‘The North Pole.’ ‘What's at it?’ ‘Nothing, Maggie.’ ‘Right, so. Bring your scarf.’”",opts:[
    {line:'haveitout_be',t:'“I’ll be home by Tuesday, love.”',chk:['hum',10],r:"“You will NOT be home by Tuesday,” she says. “You'll be home with one foot, and you'll want your tea.” A couple coming by have stopped to hear how it ends."},
    {line:'haveitout_let',t:'“You’d have let them go, though.”',r:"“I'd have packed for them,” says Maggie. “I'd have been roaring crying, and I'd have packed.”"},
    {line:'haveitout_take',tags:['asks'],note:['thecat','Wouldn’t get on a boat if the cat wouldn’t.'],t:'“What would you make them bring?”',r:"“A clean shirt, a medal and a cat,” she says. “And if the cat won't get on the boat, neither do you.”"}]}],
 dig:[
  {about:['tommy'],txt:"“It's a rock,” says Maggie. She's holding it out at arm's length. “I want you to know I've four hundred at home. I've them in the BED.”",opts:[
    {line:'fourhundred_good',t:'“This one’s different.”',r:"“They're all different,” she says. “He's told me how. Every one.” She turns it over. She sighs, and it goes into the pocket. “He hasn't got one with a stripe.”"},
    {line:'fourhundred_leave',t:'“Then we’ll look for chairs.”',r:"There's a hotel up the road, with a veranda and cushions, and a man who brings tea. “Now THIS,” says Maggie, putting her feet up, “is geology.”"},
    {line:'fourhundred_like',tags:['asks'],note:['rocksbed','Has four hundred of Tommy’s rocks at home. Some are in the bed.'],t:'“You’ll get to like it.”',r:"“I had a man tell me that about his mother,” she says."}]},
  {about:['fun'],txt:"The wind's got under Maggie's hat, and it's gone. It bowls away down the shore with eleven dignified gentlemen after it. “Leave it!” she yells. “It's not even a GOOD one!”",opts:[
    {line:'hatgone_run',t:'Run.',chk:['ref',10],r:"You get to it a foot ahead of the water, and a foot ahead of a professor. You're both rather out of breath. Maggie has laughed herself flat against a rock."},
    {line:'hatgone_bet',t:'“A nickel on the one with the beard.”',r:"He's got no chance. He's got no BREATH. He goes in up to the knee, and comes out holding it up. She gives him a kiss on the cheek."},
    {line:'hatgone_give',tags:['asks'],note:['yourhat','Keeps hold of a hat if she likes who it came from.'],t:'Put yours on her.',r:"It comes down to her nose. She tips it back and looks out at you from under it. “I'm keeping this,” says Maggie. She does."}]},
  {late:1,about:['you'],txt:"The light's nearly gone. Maggie is sitting on the cold stones with her chin on her knees. “I don't like it here,” she says. “It's too big. It just goes on, whether you're there or not.”",opts:[
    {line:'toobig_close',t:'Sit down close, and put your coat round both of you.',r:"It's a good deal smaller in there. “That's better,” says Maggie, from inside. “That's more like the size of a thing.”"},
    {line:'toobig_home',t:'“Let’s go and find some noise.”',r:"“Would you mind?” she says. She's on her feet. There's a street with a fiddle, a fight and a man selling whelks. You see the color come back into her."},
    {line:'toobig_think',tags:['asks'],note:['toobig','Doesn’t care for big empty places.'],t:'“It makes you think.”',r:"“It does,” says Maggie. “That's what I don't like about it.”"}]}],
 races:[
  {about:['him'],txt:"Maggie hasn't looked at a horse. She's looking at a woman with a baby on her hip, who's standing by the gate, watching the men come out. “She's waiting to see his face,” says Maggie. “You can tell from the face.”",opts:[
    {line:'hisface_give',t:'“Is there anything we can do?”',r:"Maggie goes over. She doesn't give her money. She holds the baby for a while, and says something. You see the woman laugh. “I told her where the side door is,” says Maggie. “You can catch them there before the bar.”"},
    {line:'hisface_stand',t:'Stand beside her, and wait too.',r:"He comes out. It's a good face, this time. The woman shuts her eyes for a second. So does Maggie."},
    {line:'hisface_you',tags:['asks'],note:['sidedoor','Used to wait at the gate on race days, to see her husband’s face.'],t:'“Was that you?”',r:"“Tuesdays and Saturdays,” she says. “I'd a good spot. By the lamp.”"}]},
  {about:['him'],txt:"A man goes by, and says, “Is that Doyle's wife?” He's grinning. “He'd the worst luck of any man alive!” Maggie's got the smile on. It's the one that she keeps for this.",opts:[
    {line:'worstluck_no',t:'“No. Before that, he had the best.”',chk:['cha',12],r:"It takes the man a moment. He looks at her, and he takes off his hat, and he goes. Maggie's smile has come undone. What's behind it is far better."},
    {line:'worstluck_arm',t:'Take her arm, and walk on.',r:"You're past the paddock before she says anything. “I'd have been polite to him,” says Maggie. “I'd have stood there, and been polite.”"},
    {line:'worstluck_join',tags:['asks'],note:['thesmile','Has a smile she keeps for people who knew her husband.'],t:'“What did he use to bet on?”',r:"The man tells you. It takes ten minutes. She laughs in all of the right places."}]},
  {late:1,about:['him'],txt:"“Will we go?” says Maggie. “I've seen it, now. I thought I'd be sick. It's only a field.”",opts:[
    {line:'onlyfield_go',t:'“It’s only a field.”',r:"She takes one more look over her shoulder. It's got a man with a rake on it. “Good luck to it,” she says, and she takes your arm."},
    {line:'onlyfield_food',t:'“I’ll buy you a pie. With what we didn’t bet.”',r:"“That's the first money that I ever got OUT of this place,” says Maggie. She eats it all. She doesn't keep half."},
    {line:'onlyfield_sorry',tags:['asks'],note:['onlyafield','Went back to the racetrack. It’s only a field.'],t:'“I shouldn’t have brought you.”',r:"“You shouldn't,” she says. “But I'm glad I've been.” She walks a bit. “Don't do it again.”"}]}],
 opera:[
  {about:['him'],txt:"“He's telling her he'll be back,” whispers Maggie. She's sitting forward, with her elbows on the rail. “Don't you believe him. Look at his EYES. He has his bag packed.”",opts:[
    {line:'bagpacked_tell',t:'“Should somebody tell her?”',r:"“You can't,” she says. “They have to find out. You can stand by with a handkerchief.”"},
    {line:'bagpacked_right',tags:['asks'],note:['fromuphere','Can spot a wrong one a mile off, if he’s somebody else’s.'],t:'“You can always tell?”',r:"“From the outside,” says Maggie. “From up here, I'm a genius.”"},
    {line:'bagpacked_wait',t:'“Maybe he means it.”',r:"“Oh, he MEANS it,” she says. “They always mean it.”"}]},
  {about:['you'],txt:"A lady in front turns round, and looks at Maggie's dress. It's a good look. It takes in the cuffs. She turns back. Maggie's looking at her program, and there's nothing on that page.",opts:[
    {line:'thecuffs_loud',t:'“Is that real, or did the bird die of it?”',chk:['hum',11],r:"You mean the lady's hat. You didn't trouble to whisper. The whole row hears it. Maggie has to go under the seat for her glove, and it's some time before she comes up."},
    {line:'thecuffs_say',t:'“You’re the best-looking woman in the building.”',r:"“I'm the best-looking woman in the gallery,” she says. She's smoothing down her cuffs. Then she leaves them alone. “Say it again when I'm not cross.”"},
    {line:'thecuffs_let',tags:['asks'],note:['cuffs','Turns her own cuffs, and hopes nobody can tell.'],t:'“Don’t mind her.”',r:"“I don't,” says Maggie. She turns a page."}]},
  {late:1,about:['him'],txt:"“Four hours,” says Maggie on the stairs. “My foot's dead, I'm starved, and not one of them had a sensible conversation. If she'd only ASKED him! In the first act! They could've all gone home.”",opts:[
    {line:'ifsheasked_what',t:'“What would you have asked?”',r:"She stops with one hand on the rail. She's still laughing, but it's gone somewhere else. “‘Are you staying?’” says Maggie. “That's all. You'd be surprised how nobody ever asks it.”"},
    {line:'ifsheasked_chips',t:'“There’s a man with hot potatoes on the corner.”',r:"“Marry him,” she says. “I mean it. I'll be bridesmaid.”"},
    {line:'ifsheasked_opera',tags:['asks'],note:['justask','Thinks most sad stories would stop if somebody just asked.'],t:'“Then there’d be no opera.”',r:"“You say that,” says Maggie, “as if it were a bad thing.”"}]}]
};
SENT_AWAY.maggie={txt:"Maggie opens the door a crack. Behind her, someone small says, “He's DIRTY,” with great respect. “He is,” says Maggie, not taking her eyes off you. “And Mam's sitting there in her good collar telling me they're all the same. Would you look at the ammunition you've brought her?”",
 sorry:"“Go on with you,” says Maggie. She's softened. “Wash behind your ears. She checks.”",work:"“I believe you,” she says. “But I've stood in this door and believed it before.” She closes it.",go:"You hear Tommy, all the way down the stairs: “Can I be dirty? HE'S dirty!”"};
VIEWS.maggie={
 park:{about:['tommy'],txt:"Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere. Maggie counts children without meaning to. “Whose is that one?” she says. “Has nobody GOT that one?”",opts:[
   {line:'at_park_get',t:'Go and get that one.',r:"He's got your thumb before you've said a word. His mother comes running. “You've a knack,” says Maggie."},
   {line:'at_park_pond',t:'“That’s her, by the pond. In the green.”',chk:['acu',10],r:"“So it is,” she says. She breathes out. “I'd have had him home with me in a minute.”"},
   {line:'at_park_day',t:'“It’s your day off.”',r:"“It is,” says Maggie. She counts them again."}]},
 ice:{about:['tommy'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. Maggie has wrapped half her wafer in a handkerchief for Tommy. She's eaten the other half very slowly, looking at the ceiling.",opts:[
   {line:'at_ice_wafer',t:'Give her your wafer, for the handkerchief.',r:"She wraps it up with the other half. “He'll think it's Christmas,” says Maggie."},
   {line:'at_ice_whole',t:'“Have another. All of it, this time.”',r:"“A whole one?” she says. “What'd I do with my hands?”"},
   {line:'at_ice_crumbs',t:'“He’ll only get crumbs.”',r:"“He LIKES crumbs,” says Maggie."}]},
 dawn:{about:['tommy'],txt:"The lakefront at dawn, empty and gray and enormous. “I'm up at this hour every day of my life,” says Maggie, “and I'd no idea THIS was going on.”",opts:[
   {line:'at_dawn_doing',t:'“What are you doing at this hour?”',r:"“Looking for the other boot,” says Maggie. “With my back to it.”"},
   {line:'at_dawn_free',t:'“They do it every day. It’s free.”',chk:['hum',11],r:"“FREE?” she says. “And the priest never mentioned it?”"},
   {line:'at_dawn_tired',t:'“You must be tired.”',r:"“I was all right till you said it,” says Maggie."}]},
 lecture:{
  electricity:{about:['fun'],txt:"A packed public lecture on electricity, gaslight hissing overhead. Maggie has been whispering what she thinks the professor's wife is like. The whole row is listening to her instead.",opts:[
    {line:'at_elec_children',t:'“Has she any children?”',r:"“Six,” whispers Maggie. “All with their hair standing up.”"},
    {line:'at_elec_voice',t:'Do the professor for her.',chk:['hum',12],r:"“‘Not NOW, Agnes,’” you say. Someone behind you has to go outside."},
    {line:'at_elec_hush',t:'Tell her to hush.',r:"“I'll hush,” she says. There's a groan from the whole row."}]},
  fossils:{about:['family'],txt:"A packed public lecture on fossils, gaslight hissing overhead. He holds up a bone as long as Maggie is. “Somebody's mother had to feed that,” she says. That's the whole row gone.",opts:[
    {line:'at_foss_on',t:'“What on?”',r:"“Porridge,” says Maggie. “By the cartload. And not a word of thanks.”"},
    {line:'at_foss_wash',t:'“And do its washing.”',r:"Maggie puts her hand over her eyes. “The SOCKS,” she says."},
    {line:'at_foss_looking',t:'“He’s looking at us.”',r:"“He's only jealous,” she says. “Nobody's laughing at his.”"}]},
  astronomy:{about:['fun'],txt:"A packed public lecture on the stars. They've put the lamps out for the slides. “That's the moon,” Maggie tells the lady on her other side, “and that's the professor's thumb.” He moves it.",opts:[
    {line:'at_stars_that',t:'“And what’s that one?”',r:"“That's a star,” she says. “Or he's had his lunch on it.”"},
    {line:'at_stars_really',t:'Whisper what it really is.',r:"“Is it?” says Maggie. She looks at it properly. “All that way up.”"},
    {line:'at_stars_lady',t:'“The lady’s trying to listen.”',r:"The lady is not. “Go on, dear,” she says to Maggie."}]},
  telephone:{about:['fun'],txt:"A packed public lecture on the telephone, gaslight hissing overhead. There's a box on the stage that talks. Maggie's been answering it back, under her breath. The row in front is listening to her instead.",opts:[
    {line:'at_phone_too',t:'Answer it back as well.',chk:['hum',11],r:"You have a row with the box, the pair of you. The box loses."},
    {line:'at_phone_say',t:'“What did it say?”',r:"“It asked was I well,” says Maggie. “I said I was, and how was itself.”"},
    {line:'at_phone_hear',t:'“It can’t hear you.”',r:"“I've been married,” she says. “I'm used to it.”"}]},
  arctic:{about:['luck'],txt:"A packed public lecture on the Arctic, gaslight hissing overhead. “No,” says Maggie, every time he goes any farther north. “No, don't. Turn round.” By the end the whole row's saying it.",opts:[
    {line:'at_arctic_turn',t:'“Turn ROUND!”',r:"It's the whole hall now. He has to put down his pointer. “I DID turn round,” he says. “In the end.”"},
    {line:'at_arctic_hand',t:'Hold her hand till he’s safe home.',r:"He's standing in front of you. He got home years ago. She doesn't let go till he says so."},
    {line:'at_arctic_back',t:'“You can see that he got back.”',r:"“I can see that his ears didn't,” says Maggie."}]}},
 dig:{about:['tommy'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Maggie picks up one rock, puts it in her pocket, and sighs. “I do this all week,” she says. “I'd thought there'd be chairs.”",opts:[
   {line:'at_dig_chair',t:'Bring her the flattest rock on the beach. “A chair.”',chk:['mig',11],r:"She sits down on it with her knees together. “Very comfortable,” says Maggie. “What'll you have?”"},
   {line:'at_dig_which',t:'“Which one’s for Tommy?”',r:"She gets it out again. “That one. He'll say he's got it already.”"},
   {line:'at_dig_good',t:'“It’s good exercise.”',r:"“Is it?” she says. She gives you the rock to carry."}]},
 races:{about:['him'],txt:"Washington Park on race day: silks, dust, ten thousand people shouting. Maggie's gone white. She knows the smell of the place, and the men by the rail. “He used to stand just there,” she says.",opts:[
   {line:'at_races_between',t:'Stand between her and the rail.',r:"You don't say anything. She looks at your back for a bit. “You're in my way,” says Maggie. “Stay there.”"},
   {line:'at_races_like',t:'“What was he like?”',r:"“He'd a lovely coat,” she says. “And then he'd no coat.”"},
   {line:'at_races_crowd',t:'“It’s a different crowd now.”',r:"“It's the same crowd,” says Maggie. “It's the same HAT, that one.”"}]},
 show:{about:['fun'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Maggie's laugh gets there before everyone else's. The comic has started playing to her. By the end he's bowing to your row.",opts:[
   {line:'at_show_bow',t:'Bow back.',r:"The whole row gets up and does it. He has to go off and come on again."},
   {line:'at_show_tour',t:'“He’d like to take you on tour.”',r:"“He couldn't afford me,” says Maggie. “I'd laugh at the wrong fella.”"},
   {line:'at_show_all',t:'“They’re all looking at us.”',r:"“They are,” she says, delighted. “Sit up.”"}]},
 opera:{about:['him'],txt:"The opera house: two gallery seats, gilt and velvet far below you. “Who's that?” whispers Maggie. “Is that the husband? Is he a wrong one?” He is. “I KNEW it,” she says. “Look at his boots.”",opts:[
   {line:'at_opera_boots',t:'“What’s wrong with his boots?”',r:"“They're new,” says Maggie. “And look at hers.”"},
   {line:'at_opera_thin',t:'“And the thin one?”',r:"“He's no harm in him,” she says. “He'll be dead by the second act.” He is."},
   {line:'at_opera_wait',t:'“You’re meant to wait and find out.”',r:"“I've done that,” says Maggie."}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.maggie={
 h:[{no:[],txt:"“Oh, you're handsome,” says Maggie. “I married handsome once. It was never any help around the house.”"},{no:[],txt:"“Take that face away,” says Maggie, laughing. “I've a boy to think of. He'll want more than a face at breakfast.”"}],
 c:[{no:[],txt:"“You've a lovely way of talking,” Maggie says. Her smile goes a little crooked. “So had he.”"},{no:[],txt:"“I like you,” says Maggie. “That's what's worrying me. I'd want to see you turn up a few more times.”"}],
 f:[{no:[],txt:"“You'd have me laughing at a wake,” Maggie says. “It isn't the laughing I'm short of. It's the staying.”"},{no:[],txt:"“We're a pair of clowns,” says Maggie. “One of us would have to remember the coal. I'd need to know it wasn't always me.”"}],
 none:[{no:[],txt:"“And you'd be who, exactly?” says Maggie, kindly enough. “I've a son who'll ask.”"}]
};
AWAY.maggie={where:()=>'Dances at Turner Hall on Wednesday nights.',
 learn:["widow", "A widow two years. Says so straight off, before anyone can ask."],
 who:"“Maggie Doyle,” she says. “Widow. I say it first, so nobody has to go feeling about for it. The one up the tree's called Tommy. He's mine.”",
 end:"Maggie looks up into the nearest tree. “Down, now,” she tells it. “We're going.”",
 bye:"“Mind how you go,” says Maggie. Someone small waves at you from a branch.",
 hello:[
   {line:'hello_how_old',t:'“How old is he?”',r:"“Four,” says Maggie. “He says five. He's told the priest.”"},
   {line:'hello_sorry_trouble',t:'“I’m sorry for your trouble.”',r:"“It's two years,” she says. “But you said it nicely.”"},
   {line:'hello_no_feeling',t:'“I wasn’t feeling about for anything.”',r:"“You were, a bit,” says Maggie. “Everybody does. You've a very honest forehead.”"}],
 spots:{
  "Decoration Day":{corner:'lilacs',first:"The paths are full of people with flowers, on their way to the cemeteries or on their way back. A dark-haired woman has sat down on the grass with her empty hands in her lap, and is looking at the lake.",
   again:"Maggie's sitting on the grass, looking at the lake. She's been to the cemetery and back already. “There you are,” she says, as if you were late.",
   opts:[
     {line:'away_sit_grass',t:'Sit down on the grass, not too near.',r:"She moves her skirt over, to make room. Neither of you says anything for a bit. “It's a grand lake, all the same,” says Maggie."},
     {line:'away_keep_company',t:'“Would you like some company?”',r:"She gives it some thought. “I would,” says Maggie, as though it surprised her."},
     {line:'away_must_be_hard',t:'“It must be hard, a day like this.”',r:"“It's a day,” says Maggie. “It's got a morning and an evening, like the rest.”"}]},
  Christmas:{corner:'sledding',first:"There's one good hill in the park, and every child in the city is on it. A dark-haired woman comes down it on a tea tray, whooping. She's the oldest by twenty years.",
   again:"Maggie comes down the hill on a tea tray, and a small boy comes down after her on his stomach. “His turn,” she says, out of breath. “I'm told.”",
   opts:[
     {line:'away_room_tray',t:'“Is there room on that tray?”',r:"“There is if you breathe in,” says Maggie. You go down backward. You lose your hat."},
     {line:'away_who_won',t:'“Who won?”',r:"“The hill did,” says Maggie. “It's got more practice.”"},
     {line:'away_for_children',t:'“Isn’t that for the children?”',r:"“It is,” she says. “I let them watch.”"}],
   who:"“Maggie Doyle,” she says. “Widow. I say it first, so nobody has to go feeling about for it. The small one with snow down his neck's called Tommy. He's mine.”",
   end:"Maggie looks up the hill. “Last go!” she shouts. “And then we're going.”",
   bye:"“Mind how you go,” says Maggie. A snowball gets you in the back. It's only a small one."}}
};
