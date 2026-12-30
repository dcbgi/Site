/* Joke prompts: conversation moments that invite a funny answer, two per woman.
   Added to each woman's topic list. Humor checks count toward her "funny" score;
   whether a joke lands, and how she takes it, is in her own voice. */
const JOKES={
 greta:[
  {about:['bread'],no:['away'],txt:"A loaf comes out of the oven black on one side. Greta stares at it. “Don't. Say. Anything.”",opts:[
    {line:'ill_take_that_one_i',to:'a',t:'“I’ll take that one. I like a loaf with character.”',chk:['hum',10],r:"She snorts so hard she has to put the peel down."},
    {line:'solemnly_remove_your_hat_for',to:'b',t:'Solemnly remove your hat for it.',chk:['hum',13],r:"“Ja, ja. A moment of silence.” She's biting her cheek."},
    {line:'say_nothing_as_ordered',to:'a',t:'Say nothing, as ordered.',r:"“Good. You learn.”"},
    {line:'your_father_wont_be_happy',to:'b',t:'“Your father won’t be happy.”',r:"“Thank you. I hadn't thought of that.”"},
    {line:'papa_burn',to:'a',tags:['asks'],note:['papaburns','Her father burns bread too. She’s the only one who calls it burnt.'],t:'“Does your father ever burn one?”',r:"“Every week. He calls it rustic.”"}],
  tree:{
   a:{txt:"She cuts off the black side and holds up what's left. It's about half a loaf. “There's nothing wrong with this,” she says.",opts:[
     {line:'halfloaf_share',t:'“Got any butter?”',r:"She has. You eat it standing up, the two of you, and it's very good."},
     {line:'halfloaf_half_price',t:'“Half price?”',r:"“Full price,” says Greta. “It's twice as much trouble.”"},
     {line:'halfloaf_boys',t:'“The boys will eat it.”',r:"“The boys would eat the black half,” she says."}]},
   b:{txt:"Heavy steps come down the stairs. Greta looks at the loaf, and at you, and holds it out. “Quick,” she says.",opts:[
     {line:'hide_coat',t:'Hide it under your coat.',chk:['ner',10],r:"Heinrich looks around, sniffs, and goes back up. The loaf is still hot. You don't make a sound until the door shuts."},
     {line:'hide_mine',t:'“It’s mine. I ordered it like that.”',r:"Heinrich looks at you for a long time. He goes back up. “He thinks you're an idiot,” says Greta. She's thrilled."},
     {line:'hide_tell',t:'“Just tell him.”',r:"She does. Heinrich shrugs. “I burned two yesterday,” he says. Greta is speechless."}]}}},
  {about:['brothers'],no:['away'],txt:"“Fritz says you look like a man who's never kneaded anything in his life.”",opts:[
    {line:'tell_fritz_i_knead_plenty',to:'a',t:'“Tell Fritz I knead plenty. Mostly sleep.”',chk:['hum',11],r:"A groan, then a laugh she tries to swallow."},
    {line:'flex_an_arm_at_fritz',to:'a',t:'Flex an arm at Fritz through the window.',chk:['hum',13],r:"Fritz flexes back. Greta laughs at both of you."},
    {line:'hes_right',to:'b',t:'“He’s right.”',r:"“At least you're honest.”"},
    {line:'fritz_should_mind_his_manners',to:'b',t:'“Fritz should mind his manners.”',r:"“Fritz has no manners. That's why I like him.”"},
    {line:'fritz_what_else',to:'a',tags:['asks'],note:['fritzsees','Fritz tells her everything he sees. She listens to more of it than she lets on.'],t:'“What else does Fritz say about me?”',r:"“That you look at the bread less than you should.” She goes back to counting rolls, a little too fast."}],
  tree:{
   a:{txt:"“He's decided he likes you,” says Greta. “He only insults people he likes. He's very polite to the pastor.”",opts:[
     {line:'fritz_honored',t:'“Then I’m honored.”',r:"“You should be,” she says. “He called the last one ‘sir.’”"},
     {line:'fritz_and_you',t:'“Is that how you do it too?”',chk:['ner',10],r:"“I don't know what you mean,” says Greta. She's rude to you twice in the next minute."},
     {line:'fritz_like_him_too',t:'“I like him too.”',r:"“Don't tell him,” she says. She's glad, though."}]},
   b:{txt:"Greta drops a lump of dough on the counter in front of you. “Prove him wrong, then,” she says.",opts:[
     {line:'prove_knead',t:'Knead it.',r:"Fritz comes to watch. After a minute he goes away again, disappointed. “Not bad,” says Greta."},
     {line:'prove_stuck',t:'Knead it, and get it stuck to both hands.',r:"She has to scrape you off with a knife. It takes a while. Neither of you is in a hurry."},
     {line:'prove_no',t:'“I’ll leave it to you.”',r:"“That's what Papa says too,” she says, and takes it back."}]}}}],
 nora:[
  {about:['store','money'],no:['away'],txt:"A dowager sweeps out without buying. Nora waits until the door shuts. “Six pairs tried on. Six! I should charge her rent.”",opts:[
    {line:'glove_hour',to:'a',t:'“Start a tab: one glove-hour, four cents.”',chk:['hum',10],r:"She bites her lip so she won't laugh in front of the floorwalker."},
    {line:'dowager_walk',to:'a',t:'Do the dowager’s walk, nose in the air.',chk:['hum',13],r:"Nora has to duck behind the counter."},
    {line:'rich_people',to:'b',t:'“Rich people.”',r:"“Rich people,” she agrees darkly."},
    {line:'didnt_fit',to:'b',t:'“Maybe they didn’t fit.”',r:"“Oh, they fit. They always fit.”"},
    {line:'most_tried',to:'a',tags:['asks'],note:['thirtyone','Remembers every customer who wasted her afternoon, and what they bought.'],t:'“What’s the most anyone ever tried on?”',r:"“Thirty-one pair. She bought a handkerchief.” She remembers the handkerchief, too. It had a blue edge."}],
  tree:{
   a:{txt:"“Today's will be back Thursday,” says Nora. “She's always back Thursday. She likes the chair by the radiator. I think it's the only warm one she's got.”",opts:[
     {line:'radiator_house',t:'“In a house that size?”',r:"“She's selling the pictures,” says Nora, very low. “You can see it in her gloves. They've been mended by somebody who isn't paid to.”"},
     {line:'radiator_kind',t:'“And you let her sit.”',r:"“I show her gloves,” she says. “It's not my fault if it takes an hour.”"},
     {line:'radiator_rent',t:'“Then we should double the rent.”',r:"“Triple it on Thursdays,” says Nora. Her shoulders are going again."}]},
   b:{txt:"Nora starts putting six pairs back in six boxes. “I had her hand in mine for half an hour,” she says. “I bet she couldn't tell you what color my hair is.”",opts:[
     {line:'sixboxes_red',t:'“Red. Like a new penny.”',chk:['cha',10],r:"She goes on putting the lids on. She's put the wrong lid on two of them."},
     {line:'sixboxes_do',t:'Do three of the boxes yourself.',r:"“Those are eights,” says Nora. “Those are eights as well. Give it here.” She's smiling, though."},
     {line:'sixboxes_job',t:'“That’s the job.”',r:"“It is,” she says. She shuts the last box rather hard."}]}}},
  {about:['store'],no:['away'],txt:"“Tell me something funny. Quick. The floorwalker's in a mood and I'll die of it.”",opts:[
    {line:'alderman_goat',to:'a',t:'Tell her the one about the alderman and the goat.',chk:['hum',12],r:"She laughs out loud, then coughs to cover it."},
    {line:'mustache',to:'a',t:'“The floorwalker’s mustache. That’s the joke.”',chk:['hum',10],r:"“Stop. Stop it. He'll hear.”"},
    {line:'not_joker',to:'b',t:'“I’m not much of a joker.”',r:"“Well, learn.”"},
    {line:'no_ending',to:'b',t:'Tell her a long story with no ending.',r:"“...And?” “That's it.” “Ah.”"},
    {line:'mood_about',to:'a',tags:['asks'],note:['nosit','The shopgirls aren’t allowed to sit, even with nobody in the store. She minds the rule more than the standing.'],t:'“What’s he in a mood about?”',r:"“I sat down,” says Nora. “There's a rule.”"}],
  tree:{
   a:{txt:"The floorwalker turns his head. Nora is instantly deep in conversation about kid leather. “And do they stretch, sir?” she asks YOU.",opts:[
     {line:'stretch_wear',t:'“Only if you laugh in them.”',chk:['hum',11],r:"A small terrible sound comes out of her nose. She has to pretend to sneeze."},
     {line:'stretch_play',t:'“I’ll need to see them in brown.”',r:"“Certainly, sir,” she says. She brings out all eleven drawers. The floorwalker nods and walks on."},
     {line:'stretch_lost',t:'“What?”',r:"“Kid leather,” says Nora, through her smile. “Look at the gloves. LOOK at them.”"}]},
   b:{txt:"“Right,” says Nora. “I'll do it, then. What did the hat say to the hatstand?”",opts:[
     {line:'hatstand_what',t:'“What?”',r:"She opens her mouth and stops. “I've forgotten,” she says. She laughs so much that you do too."},
     {line:'hatstand_guess',t:'“‘You stay here. I’ll go on ahead.’”',r:"“You KNEW it,” says Nora. “You let me ask!”"},
     {line:'hatstand_dont',t:'“Is this a long one?”',r:"“It is now,” she says."}]}}}],
 clara:[
  {when:w=>hasNote(w,'debate'),no:['dance','races','show','opera'],about:['rocks'],txt:"Clara holds up a fossil. “Three hundred million years old. Older than the professor's opinions, if only just.”",opts:[
    {line:'and_its_still_more_open',to:'a',t:'“And it’s still more open-minded than he is.”',chk:['hum',11],r:"She laughs before she can stop herself. “Don't encourage me.”"},
    {line:'ask_the_fossil_for_its',to:'a',t:'Ask the fossil for its opinion, very seriously.',chk:['hum',13],r:"She holds it to your ear. “It says you're ridiculous.”"},
    {line:'what_is_it_exactly',to:'b',tags:['asks'],note:['crinoids','Can talk about crinoids for ten minutes without a breath. It makes her happy.'],t:'“What is it, exactly?”',r:"Ten minutes on crinoids follow. She's happy."},
    {line:'rocks_dont_interest_me_much',to:'b',t:'“Rocks don’t interest me much.”',r:"“Don't they,” says Clara. She looks down at it, and not at you."}],
  tree:{
   a:{about:['rocks','words'],txt:"“I ought to post it to him,” says Clara. “With a note. ‘From a colleague.’”",opts:[
     {line:'post_sign',t:'“‘Retired.’”',chk:['hum',11],r:"That finishes her. She has to hold on to you. “‘Retired,’” says Clara weakly."},
     {line:'post_keep',t:'“You’d never part with it.”',r:"She looks at it lying in her hand. “No,” she says. “He'd put it in a drawer.”"},
     {line:'post_do',t:'“I’ll pay for the stamp.”',r:"“Don't tempt me,” says Clara. She's extremely tempted."}]},
   b:{txt:"She rubs the thing clean with her thumb, and holds it out for you to feel. “That was alive,” says Clara. “It had bad days.”",opts:[
     {line:'alive_feel',t:'Take off your glove and feel it.',r:"It's rough, and very cold. She watches you, and not the stone."},
     {line:'alive_days',t:'“What’s a bad day, for one of those?”',r:"“That one,” she says. “Evidently.”"},
     {line:'alive_stone',t:'“It’s a stone now.”',r:"“We'll all be a stone now,” says Clara. She puts it away."}]}}},
  {no:[],about:['house','words'],txt:"“Mrs. Abernathy believes reading after dark ruins a woman's eyes. I've told her I'll go blind on my own schedule.”",opts:[
    {line:'bring_spectacles_for_the_spectacles',to:'a',t:'“Bring spectacles for the spectacles.”',chk:['hum',11],r:"She taps hers. “Already ahead of you.”"},
    {line:'read_to_her_shell_be',to:'a',t:'“Read to her. She’ll be asleep in a page.”',chk:['hum',12],r:"“Tried it. Darwin. Two paragraphs.”"},
    {line:'she_means_well',to:'b',t:'“She means well.”',r:"“They always do.”"},
    {line:'she_might_be_right',to:'b',t:'“She might be right.”',r:"“Might she.”"},
    {line:'reading_after_dark',to:'a',tags:['asks'],note:['afterdark','Reads after dark, by candle, against orders. Chemistry, at present.'],t:'“What are you reading after dark?”',r:"“Whatever I was told not to.” She considers. “Chemistry, at present.”"}],
  tree:{
   a:{txt:"“She counts the candles,” says Clara. “So I've been buying my own. I keep them in a hatbox. She thinks I have a great many hats.”",opts:[
     {line:'hatbox_many',t:'“How many hats does she think you have?”',r:"“Nine,” she says. “She's asked to see one of them on Sunday. I'm in some difficulty.”"},
     {line:'hatbox_bring',t:'“I’ll bring you some.”',r:"“Candles?” says Clara. “Nobody's ever brought me candles.” She'd plainly rather have them than roses."},
     {line:'hatbox_ask',t:'“Couldn’t you just tell her?”',r:"“You've not met her at breakfast,” she says."}]},
   b:{about:['house'],txt:"“She sat up with me when I had the grippe,” says Clara. “Three nights. She read me the Psalms. She read them very badly. I'd forgotten that.”",opts:[
     {line:'grippe_both',t:'“She sounds fond of you.”',r:"“I think she may be,” says Clara. “It would explain the mutton.”"},
     {line:'grippe_tell',t:'“Did you ever thank her?”',r:"She thinks back. “I corrected her pronunciation,” she says. She looks ashamed. “I'll do it tonight.”"},
     {line:'grippe_soft',t:'“You like her.”',r:"“I'm used to her,” says Clara. “It's not the same. It's very nearly the same.”"}]}}}],
 eleanor:[
  {when:()=>season()!==3,about:['mother','dares'],no:['away'],txt:"Eleanor's bicycle chain has come off again. She glares at it. “It's sabotage. Papa paid it to do this.”",opts:[
    {line:'then_its_the_best_employee',to:'a',t:'“Then it’s the best employee he has.”',chk:['hum',11],r:"She laughs and throws a glove at you."},
    {line:'interrogate_the_bicycle',to:'a',t:'Interrogate the bicycle.',chk:['hum',13],r:"“Who sent you?” She's laughing too hard to help."},
    {line:'fix_the_chain',to:'b',t:'Fix the chain.',r:"“Hm. Useful.”"},
    {line:'maybe_walking_is_safer',to:'b',t:'“Maybe walking is safer.”',r:"“Maybe you are.”"},
    {line:'papa_really',to:'b',tags:['asks'],note:['melted','Her father would have the bicycle melted down if he knew. After a speech.'],t:'“Would he really mind it that much?”',r:"“He'd have it melted down,” she says. “After a speech.”"}],
  tree:{
   a:{about:['mother'],txt:"“He's got spies everywhere,” says Eleanor darkly. She turns up her collar. “That pigeon was here yesterday.”",opts:[
     {line:'pigeon_salute',t:'Salute the pigeon.',chk:['hum',10],r:"It flies off at once. “He's gone to REPORT,” she says. She has to put the bicycle down."},
     {line:'pigeon_bribe',t:'“I’ll see if he takes bread.”',r:"He does. So do his forty friends. You have to leave rather quickly."},
     {line:'pigeon_real',t:'“Does he really have you followed?”',r:"“He's far too busy,” says Eleanor. She turns her collar down again."}]},
   b:{about:['dares'],txt:"Eleanor gives the saddle a pat. “I've got four scars from her,” she says. “This one's a gate. This one's a bishop.”",opts:[
     {line:'scars_bishop',t:'“A bishop?”',r:"“He was very nice about it,” she says. “He'd gone right over the hedge.”"},
     {line:'scars_mine',t:'Show her one of yours.',r:"“OH, that's a good one,” says Eleanor enviously. She wants to know everything about it."},
     {line:'scars_careful',t:'“You’ll break your neck.”',r:"“I might,” she says. “I might be hit by a piano, too.”"}]}}},
  {no:['indoors'],about:['mother'],txt:"“Mother says a lady never runs. I said a lady never misses the streetcar, either.”",opts:[
    {line:'a_lady_never_runs_she',to:'a',t:'“A lady never runs. She arrives early, out of breath.”',chk:['hum',11],r:"“Exactly. Thank you.”"},
    {line:'we_should_race_to_the',to:'a',t:'“We should race to the next one.”',chk:['hum',12],r:"She's already gone. You lose."},
    {line:'your_mother_has_a_point',to:'b',t:'“Your mother has a point.”',r:"“Whose side are you on?”"},
    {line:'smile',to:'b',t:'Smile.',r:"She smiles back."},
    {line:'else_never',to:'a',tags:['asks'],note:['ladynever','Keeps a list of what a lady never does, and is working through it.'],t:'“What else does a lady never do?”',r:"“Whistle. Sweat. Ask what it cost.” She whistles."}],
  tree:{
   a:{about:['mother','dares'],txt:"“A lady never asks a man how much he weighs,” Eleanor recites. “A lady never eats a peach where she can be seen. How much do you weigh?”",opts:[
     {line:'weigh_tell',t:'Tell her.',r:"She looks you up and down. “I could LIFT that,” she says. She can. It surprises you both."},
     {line:'weigh_peach',t:'“More than a peach.”',chk:['hum',11],r:"“That's all I need to know,” says Eleanor. “I'll have you where I can't be seen.”"},
     {line:'weigh_lady',t:'“A lady never asks.”',r:"“I've just SAID that,” she says. “Do keep up.”"}]},
   b:{txt:"“She wasn't always like that,” says Eleanor. “There's a picture of her on a swing. She's got her mouth wide open. I keep looking at it.”",opts:[
     {line:'swing_ask',t:'“Ask her about it.”',r:"“I never have,” she says. “I've asked the picture.” She's thinking about it. “I could ask her.”"},
     {line:'swing_buy',t:'“Hang one in the garden. Don’t say anything.”',chk:['acu',11],r:"Eleanor's whole face goes soft. “And just see,” she says. “And just SEE. Oh, I do like you.”"},
     {line:'swing_grown',t:'“We all have to get off it sometime.”',r:"“WHY?” says Eleanor."}]}}}],
 vivienne:[
  {no:['outdoors','ice','lecture','dance','show'],about:['company'],txt:"In the seats below, a gentleman has fallen asleep and is snoring through the soprano's aria.",opts:[
    {line:'hes_the_only_honest_critic',to:'a',t:'“He’s the only honest critic in the house.”',chk:['hum',12],r:"The corner of her mouth moves. For her, that's a roar."},
    {line:'hum_along_with_the_snore',to:'a',t:'Hum along with the snore, softly.',chk:['hum',14],r:"She covers her mouth with a glove. Her shoulders shake."},
    {line:'how_rude',to:'b',t:'“How rude.”',r:"“Quite.”"},
    {line:'laugh_loudly',to:'b',t:'Laugh loudly.',r:"A few heads turn, and then turn back to him. She looks straight ahead."},
    {line:'ever_asleep',to:'a',tags:['asks'],note:['envysleep','Has never once been allowed to fall asleep at the opera. Envies the people who do.'],t:'“Have you ever fallen asleep here?”',r:"“I've never been permitted to,” says Vivienne. She watches him with something very like envy."}],
  tree:{
   a:{txt:"The man's wife digs him in the ribs. He sits up and shouts “BRAVO!” It's in the middle of a prayer. Vivienne has shut her eyes, and there are tears on her cheeks.",opts:[
     {line:'bravo_too',t:'“Bravo,” you agree, under your breath.',chk:['hum',11],r:"“Don't,” she says. “Please. I've a whole act to get through with this face.”"},
     {line:'bravo_cover',t:'Hold your program up in front of her.',r:"She gets behind it. It shakes for some time. When she comes out she's perfectly composed, apart from her nose."},
     {line:'bravo_wife',t:'“His wife’s used to it.”',r:"“She was reading a letter,” says Vivienne. “In her fan. They're the happiest two people here.”"}]},
   b:{txt:"“Everybody's watching him,” murmurs Vivienne. “It's a mercy. They've stopped watching me. I can move my foot.”",opts:[
     {line:'movefoot_do',t:'“Move both.”',r:"You hear it, very faintly, under the skirts. It's a dance step. Her face doesn't change at all."},
     {line:'movefoot_gone',t:'“You could be gone before they looked back.”',r:"She looks at the curtain at the back of the box, and you see her measure it. “Four steps,” says Vivienne. She stays. But she's got it by heart."},
     {line:'movefoot_mind',t:'“Do they really watch you?”',r:"“Look up,” she says. You do. There are eleven pairs of opera glasses, and they aren't pointed at the stage."}]}}},
  {no:[],about:['company','house'],txt:"“Mother has invited a duke's nephew to dinner. He collects beetles. He brings them.”",opts:[
    {line:'seat_him_beside_your_mother',to:'a',t:'“Seat him beside your mother. And the beetles beside him.”',chk:['hum',12],r:"“I may do exactly that.”"},
    {line:'does_he_ever_bring_the',to:'a',t:'“Does he ever bring the good beetles?”',chk:['hum',13],r:"For one moment she laughs properly, and is startled by it."},
    {line:'he_sounds_dull',to:'b',t:'“He sounds dull.”',r:"“He is a beetle with a title.”"},
    {line:'thats_a_good_match_for',to:'b',t:'“That’s a good match for you.”',r:"She looks at you as if you'd brought a beetle."},
    {line:'how_many_nephews',to:'a',tags:['asks'],note:['nine','Stopped counting the men her mother invites at nine. One brought a contract.'],t:'“How many of them have there been?”',r:"“I stopped at nine. One of them brought a contract.”"}],
  tree:{
   a:{txt:"“One of the beetles got out,” says Vivienne. “On Sunday, during the ham. It walked the length of the table. Nobody said a word. We all watched it go by.”",opts:[
     {line:'hambeetle_route',t:'“Which way was it going?”',r:"“Toward the door,” she says. “I've never wished anyone so well.”"},
     {line:'hambeetle_pass',t:'“Did anyone pass it the mustard?”',chk:['hum',12],r:"She hadn't been expecting that. She has to turn right round and look the other way."},
     {line:'hambeetle_you',t:'“What did you do?”',r:"“I moved my glass,” says Vivienne. “To let it through. He saw me do it. He's proposed.”"}]},
   b:{txt:"“He asked if I'd like to see the pins,” she says. “I said that I'd like to see the beetles before the pins. He told me there wasn't any point in them before the pins.”",opts:[
     {line:'pins_see',t:'“I see why you left.”',r:"“I didn't leave,” says Vivienne. “I had the pudding. That's rather the trouble with me.”"},
     {line:'pins_you',t:'“And how did you feel about the pins?”',chk:['cha',11],r:"She looks at you for a moment. “As one would,” she says, quietly. “If one had been brought up in a case.”"},
     {line:'pins_science',t:'“It’s how they study them.”',r:"“I'm sure that it's very instructive,” says Vivienne, “for one of them.”"}]}}}],
 hannah:[
  {about:['you'],no:['away'],txt:"A coal heaver tells Hannah to smile more. She looks at him until he leaves.",opts:[
    {line:'thats_the_most_frightening_thing',to:'a',t:'“That’s the most frightening thing I’ve seen in Chicago.”',chk:['hum',10],r:"“Good.” But she's smiling now."},
    {line:'practice_the_same_look_on',to:'a',t:'Practice the same look on a sack of coal.',chk:['hum',12],r:"“No. Eyebrows lower. Ja. Better.”"},
    {line:'he_shouldnt_have_said_that',to:'b',t:'“He shouldn’t have said that.”',r:"“No.”"},
    {line:'you_do_have_a_nice',to:'b',t:'“You do have a nice smile.”',r:"The look turns on you."},
    {line:'work_on_everyone',to:'a',tags:['asks'],note:['cows','Has a look that stops any man. It doesn’t work on cows.'],t:'“Does that work on everyone?”',r:"“Not on cows,” says Hannah. “Cows have no shame.”"}],
  tree:{
   a:{about:['home'],txt:"“My grandmother had a better one,” says Hannah. “She looked at a priest once. He went home and changed the sermon.”",opts:[
     {line:'grandlook_try',t:'Give her your own best look.',chk:['hum',10],r:"She inspects it from both sides. “You look like someone who's lost his key,” she says."},
     {line:'grandlook_save',t:'“You should save it for the men from City Hall.”',r:"“I'll send them a photograph,” says Hannah."},
     {line:'grandlook_like',t:'“I like it. It’s a lot of truth in one go.”',r:"She doesn't know what to do with that. She does the look at the ground for a while."}]},
   b:{txt:"“A smile. Why do they want it?” says Hannah. She really wants to know. “I'm carrying seventy pounds. What's there to smile at? Is the sack funny?”",opts:[
     {line:'sackfunny_is',t:'Look closely at the sack.',r:"“It's got a hole in it,” you say. She looks round. There's a line of coal all the way back to Archer Avenue, and four boys following. NOW she's laughing."},
     {line:'sackfunny_no',t:'“No. He just wanted something from you.”',r:"“Then he can pay for it,” she says. “It's a nickel. For you it's free.” It's quick, and it's a very good one."},
     {line:'sackfunny_mean',t:'“I’m sure he meant well.”',r:"“Then he can carry the sack,” says Hannah."}]}}},
  {no:[],about:['home'],txt:"“Uncle Lars says Chicago winters are soft. He says in Sweden the snow has teeth.”",opts:[
    {line:'here_the_snow_has_lawyers',to:'a',t:'“Here the snow has lawyers.”',chk:['hum',12],r:"She doesn't laugh. Then, a minute later, she does."},
    {line:'does_the_snow_bite_swedes',to:'a',t:'“Does the snow bite Swedes or only visitors?”',chk:['hum',11],r:"“Only the ones who complain.”"},
    {line:'i_believe_him',to:'b',t:'“I believe him.”',r:"“So do I. He was bitten.”"},
    {line:'that_doesnt_make_sense',to:'b',t:'“That doesn’t make sense.”',r:"“It is a Swedish saying. It doesn't have to.”"},
    {line:'miss_snow',to:'b',tags:['asks'],note:['quiet','Doesn’t miss the snow. Misses how quiet it is after.'],t:'“Do you miss it?”',r:"“The snow, no.” She thinks about it. “After the snow. It is very quiet.”"}],
  tree:{
   a:{txt:"“You'd be good in our village,” says Hannah. “From November there's nothing to do but sit. A man who can say a thing is worth two cows.”",opts:[
     {line:'twocows_which',t:'“Good cows?”',r:"“One good,” she says, after giving it some thought. “One like Uncle Lars.”"},
     {line:'twocows_deal',t:'“I’d take the cows.”',r:"“Yes,” says Hannah. “They're warmer.” She isn't smiling at all. You're nearly certain it's a joke."},
     {line:'twocows_go',t:'“I’d like to see it. The village.”',r:"“Would you?” she says. She looks at you, and puts you in it, in the snow, by the pump. She leaves you there for some time."}]},
   b:{txt:"“When it's very cold you can hear someone talking from the other side of the lake,” says Hannah. “Every word. My mother used to tell me my faults from there.”",opts:[
     {line:'faults_say',t:'“What were they?”',r:"“That I didn't come when she called,” she says. “I couldn't say that I hadn't heard.”"},
     {line:'faults_quiet',t:'“What did you say back?”',r:"She smiles a little. “‘Good night, Mother,’” says Hannah. “You didn't even have to shout it.”"},
     {line:'faults_cold',t:'“I’d sooner have a warm coat.”',r:"“You need the coat as well,” she says."}]}}}],
 maggie:[
  {about:['him','fun'],no:['away'],txt:"Maggie, watching the waltz: “My late husband danced like a man fighting off bees. God rest him.”",opts:[
    {line:'did_the_bees_win',to:'a',t:'“Did the bees win?”',chk:['hum',11],r:"She laughs, wicked and sudden. “In the end, the whiskey did.”"},
    {line:'dance_a_few_steps_like',to:'a',t:'Dance a few steps like a man fighting off bees.',chk:['hum',13],r:"She has to sit down."},
    {line:'im_sorry_for_your_loss',to:'b',t:'“I’m sorry for your loss.”',r:"“Don't be. I've had time.”"},
    {line:'thats_no_way_to_speak',to:'b',t:'“That’s no way to speak of the dead.”',r:"“He'd have said worse about me.”"},
    {line:'how_meet_him',to:'b',tags:['asks'],note:['fellonme','Met her husband at a dance when he fell on her.'],t:'“How did you two meet?”',r:"“He fell on me,” says Maggie. “In this very hall.” She's smiling at the floor, about where it was."}],
  tree:{
   a:{txt:"“He'd one good step,” says Maggie. “Just the one. He'd do it, and look round to see who saw. Then he'd fall over a chair.”",opts:[
     {line:'onestep_show',t:'“Show me the good one.”',r:"She does it. It really is good. It's got a turn in it, and a sort of a wink. She holds it for a moment at the end, with her hand out to nobody."},
     {line:'onestep_chair',t:'“I’ve got the chair part already.”',r:"“You HAVE,” she says. “I've seen it. You do it beautifully.”"},
     {line:'onestep_loved',t:'“You loved him.”',r:"“I did,” says Maggie. “He made it very hard to stop.”"}]},
   b:{txt:"Maggie watches them go round. Everybody has somebody. “It's not him I look for,” she says. “It's just the arm. You'd be amazed what you miss. It was only an arm.”",opts:[
     {line:'onlyarm_give',t:'Give her yours.',r:"She hangs on to it with both hands, and goes on watching. “It's a different one,” says Maggie after a while. She sounds as though that were all right."},
     {line:'onlyarm_other',t:'“I’ve got two.”',r:"“You're a rich man,” she says. She takes the nearer one."},
     {line:'onlyarm_time',t:'“It’ll get easier.”',r:"“They said it'd take a year,” says Maggie. “I must've started late.”"}]}}},
  {no:['alone'],about:['tommy'],txt:"“Tommy wants to be a policeman. Or a pirate. He hasn't decided which pays better.”",opts:[
    {line:'in_this_city_same_job',to:'a',t:'“In this city? Same job, different hat.”',chk:['hum',11],r:"She laughs so hard the next couple stares."},
    {line:'pirate_better_pension',to:'a',t:'“Pirate. Better pension.”',chk:['hum',12],r:"“Don't tell him that. He'll start tonight.”"},
    {line:'policemans_steady_work',to:'b',t:'“Policeman’s steady work.”',r:"“That's what I tell him.”"},
    {line:'neither_i_hope',to:'b',t:'“Neither, I hope.”',r:"“You hope wrong. He's four.”"},
    {line:'you_at_four',to:'b',tags:['asks'],note:['ahorse','At four, she wanted to be a horse.'],t:'“What did you want to be, at four?”',r:"“Taller,” says Maggie. Then: “A horse.”"}],
  tree:{
   a:{txt:"“He's arrested Mam twice,” says Maggie. “She was very good about it. She asked could she finish the potatoes.”",opts:[
     {line:'arrested_what',t:'“What was the charge?”',r:"“Soap,” she says."},
     {line:'arrested_bail',t:'“I’ll stand bail.”',r:"“It's four rocks,” says Maggie. “And they've to be good ones.” She's counting on you to have some. You do. You've got one in your pocket."},
     {line:'arrested_crew',t:'“Is there room on the ship for a cook?”',r:"“There's a vacancy,” she says. “The last one burned the water.”"}]},
   b:{txt:"“I don't mind what he is,” says Maggie. “So long as when they say his name in a shop, nobody looks down at the counter.”",opts:[
     {line:'hisname_wont',t:'“They won’t. Not with you at his back.”',r:"“I'm five foot two,” she says. But she's standing up very straight."},
     {line:'hisname_who',t:'“Do they do that to you?”',chk:['cha',10],r:"“Not so much now,” says Maggie. “I went in and paid. Every shop on the street, a bit at a time. The butcher shook my hand.”"},
     {line:'hisname_pirate',t:'“They’d hide under it, if he’s a pirate.”',r:"“That'd do,” she says. “I'd settle for that.”"}]}}}],
 lillian:[
  {no:['outdoors','watching','dance'],about:['society'],txt:"Lillian drops her spoon. Her laugh honks across the parlor. Every head turns. She goes scarlet.",opts:[
    {line:'honk_back_gravely_like_a',to:'a',t:'Honk back, gravely, like a reply.',chk:['hum',12],r:"She honks again, helplessly. So does a man at the next table."},
    {line:'ive_heard_geese_with_less',to:'a',t:'“I’ve heard geese with less style.”',chk:['hum',13],r:"“That's... almost a compliment.” She's laughing now."},
    {line:'pick_up_her_spoon',to:'b',t:'Pick up her spoon.',r:"“Thank you,” she whispers."},
    {line:'pretend_nothing_happened_2',to:'b',t:'Pretend nothing happened.',r:"She's grateful. And a little disappointed."},
    {line:'always_stare',to:'a',tags:['asks'],note:['stare','Is used to being stared at. Would like to be used to it.'],t:'“Do they always stare?”',r:"“They stopped once,” says Lillian. “I'd gone home.”"}],
  tree:{
   a:{txt:"The waiter brings another spoon, on a tray, with a napkin over it. She takes it with enormous care. It goes straight down the front of her dress.",opts:[
     {line:'secondspoon_bell',t:'“Shall I ring for a third?”',r:"“They've stopped bringing them singly,” says Lillian. She's right. He's coming with a bunch."},
     {line:'secondspoon_yours',t:'Give her yours, and drink your ice from the glass.',r:"It goes up your nose. She's watching you with her chin in her hands. She's forgotten there's anyone else in the room."},
     {line:'secondspoon_careful',t:'“Slowly, now.”',r:"“I WAS slow,” she says. “It was a slow one.”"}]},
   b:{txt:"“It's always when it's quiet,” says Lillian, low. “If there was a fire, and people screaming, I'd be perfect. I'd be so GRACEFUL. It's only ever when there's a hush.”",opts:[
     {line:'onlyhush_break',t:'Knock over the sugar, loudly.',chk:['ner',10],r:"It goes everywhere. Nobody's looking at Lillian. She's looking at you, over all that sugar, as if the sun had come up in it."},
     {line:'onlyhush_fire',t:'“I’ll see if I can start one.”',r:"“There's a candle by the door,” she says. She's given it some thought. “And that lady's all net.”"},
     {line:'onlyhush_never',t:'“Nobody noticed.”',r:"“There's a man writing it down,” says Lillian. There is."}]}}},
  {no:[],about:['yards'],txt:"“Papa wants me to marry a man who owns a railroad. I said I'd settle for one who owns a nice hat.”",opts:[
    {line:'tip_your_hat_your_only',to:'a',t:'Tip your hat. Your only hat.',chk:['hum',11],r:"“It is a nice hat,” she says, honking."},
    {line:'railroads_are_overrated_hats_are',to:'a',t:'“Railroads are overrated. Hats are forever.”',chk:['hum',12],r:"“That's going on a sampler.”"},
    {line:'your_father_wants_the_best',to:'b',t:'“Your father wants the best for you.”',r:"“He wants the biggest for me. It's different.”"},
    {line:'a_railroads_more_useful',to:'b',t:'“A railroad’s more useful.”',r:"“Not to wear.”"},
    {line:'papa_mean_it',to:'b',tags:['asks'],note:['supper','Her father gives orders all day and forgets them by supper. He’s soft on her.'],t:'“Does he mean it?”',r:"“Papa means everything until supper,” she says fondly."}],
  tree:{
   a:{about:['numbers'],txt:"“He'd one to dinner,” says Lillian. “A railroad. It was only a short one, it goes to Peoria. He talked about ballast. I said, ‘What's your cost per ton-mile?’ He said that he'd have to ask.”",opts:[
     {line:'tonmile_ask',t:'“What SHOULD it be?”',r:"“Under a cent,” she says at once. “He's paying one and a quarter. He's being ROBBED.” She frowns. “I did feel fond of him, for a minute. It was like seeing someone with his shoelace undone.”"},
     {line:'tonmile_hat',t:'“How was his hat?”',r:"“It was BROWN,” says Lillian. That was that, then."},
     {line:'tonmile_short',t:'“Peoria’s a nice town.”',r:"“That's where it STOPS,” she says."}]},
   b:{txt:"“He asked me what I wanted, once,” says Lillian. “Papa. I was ten. I said a hoop. He got me a hoop FACTORY.” She smiles, but it slides a little. “I only wanted to go along the street with it.”",opts:[
     {line:'hoopfactory_get',t:'“I’ll find you a hoop.”',r:"“Would you?” says Lillian. “A plain one. I'd go the whole length of Wabash Avenue. I'd not care who saw.”"},
     {line:'hoopfactory_still',t:'“Have you still got the factory?”',r:"“It does eight percent,” she says."},
     {line:'hoopfactory_most',t:'“Most girls would be glad of it.”',r:"“I WAS glad,” says Lillian. “I'm glad about everything. It's just such a lot to be glad about.”"}]}}}],
 addie:[
  {about:['sums'],no:['away'],txt:"Addie closes the ledger. “The teller swears the bank's books balance. Which means someone, somewhere, is lying very carefully.”",opts:[
    {line:'should_i_confess_now_or',to:'a',t:'“Should I confess now or wait for the audit?”',chk:['hum',11],r:"“Now. It saves me paper.”"},
    {line:'my_books_balance_too_i',to:'a',t:'“My books balance too. I don’t have any.”',chk:['hum',12],r:"She laughs, properly, which she rarely does at the bank."},
    {line:'that_sounds_serious',to:'b',t:'“That sounds serious.”',r:"“It usually is.”"},
    {line:'maybe_theyre_just_honest',to:'b',t:'“Maybe they’re just honest.”',r:"“Have you met bankers?”"},
    {line:'ever_wrong',to:'b',tags:['asks'],note:['march','Has made one mistake in the books. It was in March. She doesn’t discuss March.'],t:'“Do you ever get it wrong?”',r:"“Once. In March.” She squares the papers. “I don't discuss March.”"}],
  tree:{
   a:{txt:"“I found eleven cents once,” she says. “In somebody else's bank. It took me a month. I walked in and put it on the counter. The manager said, ‘What's this?’ I said, ‘It's what's wrong with you.’”",opts:[
     {line:'elevencents_he',t:'“What did he do?”',r:"“He offered me a job,” says Addie. “Then he looked up.”"},
     {line:'elevencents_keep',t:'“You gave it BACK?”',r:"“It wasn't mine,” she says. “I'd have had to look at it.”"},
     {line:'elevencents_wrong',t:'“Find what’s wrong with me.”',r:"She looks you up and down over the top of the ledger. “It'll take longer than a month,” says Addie. She doesn't seem to mind."}]},
   b:{txt:"“I like it when it comes out,” says Addie. “You go down, and you go across, and there's the same number waiting in the corner. It's the only thing I know of that's as good as its word.”",opts:[
     {line:'samenumber_only',t:'“The only thing?”',chk:['cha',10],r:"She runs her finger along the edge of the ledger. “I'm reviewing that,” she says."},
     {line:'samenumber_not',t:'“And when it doesn’t come out?”',r:"“Then it's my fault, and I can find it,” says Addie. “That's restful, too.”"},
     {line:'samenumber_dull',t:'“It sounds a bit dry.”',r:"“It's ink,” she says. “It has to be.”"}]}}},
  {when:w=>w.called,no:[],about:['family','you'],txt:"“Mother has decided you're too thin. She's planning to correct it.”",opts:[
    {line:'tell_her_i_surrender_in',to:'a',t:'“Tell her I surrender in advance.”',chk:['hum',10],r:"“She'll accept nothing less.”"},
    {line:'ill_start_training_today',to:'a',t:'“I’ll start training today.”',chk:['hum',12],r:"“Good. It's three courses and a pie.”"},
    {line:'thats_kind_of_her',to:'b',t:'“That’s kind of her.”',r:"“It is. It's also a threat.”"},
    {line:'i_eat_plenty',to:'b',t:'“I eat plenty.”',r:"“Mother will be the judge of that.”"},
    {line:'best_dish',to:'a',tags:['asks'],note:['infront','The right answer to “What’s your favorite?” in her mother’s kitchen is whatever’s in front of you.'],t:'“What’s the best thing she makes?”',r:"“Whatever's in front of you,” says Addie. “Any other answer and you'll get it twice.”"}],
  tree:{
   a:{txt:"“You should know that there's a system,” says Addie. “If you leave some, you didn't like it. If you finish, you want more. There's a moment in between. No one's ever found it.”",opts:[
     {line:'inbetween_fork',t:'“What if I drop the fork?”',r:"“She has another one,” she says. “She has it in her apron. She's seen that done.”"},
     {line:'inbetween_happy',t:'“Then I’ll have to finish.”',r:"“You'll be there till Tuesday,” says Addie. She looks as though that wouldn't be the worst thing to have about the house."},
     {line:'inbetween_you',t:'“How do YOU get out of it?”',r:"“I do her taxes,” she says."}]},
   b:{txt:"“She fed people all through the bad winter,” says Addie. “There was a line at the back door. Father said, ‘We can't afford it.’ She said, ‘Then put it under Advertising.’” She nods. “It's still there. I carry it forward.”",opts:[
     {line:'advertising_right',t:'“She was right. It’s a good advertisement.”',r:"“It's the best we ever had,” she says. “Half of the South Side would walk through a wall for that woman.”"},
     {line:'advertising_forward',t:'“What does it come to?”',r:"“I've never added it up,” says Addie. You look at her. She looks right back. “I have NOT,” she says. “It's the one thing.”"},
     {line:'advertising_cost',t:'“That’s no way to run a business.”',r:"“You should have seen the line,” she says."}]}}}],
 jo:[
  {about:['stage'],no:['away'],txt:"Jo, still in stage paint: “The juggler dropped a club on the trombonist. Best laugh of the night, and it wasn't even in the act.”",opts:[
    {line:'keep_it_in_charge_extra',to:'a',t:'“Keep it in. Charge extra.”',chk:['hum',11],r:"“That's what I said! The trombonist disagreed.”"},
    {line:'mime_the_trombonist_going_down',to:'a',t:'Mime the trombonist going down, very slowly.',chk:['hum',13],r:"She laughs so hard her greasepaint cracks."},
    {line:'is_he_all_right',to:'b',t:'“Is he all right?”',r:"“He'll live. His dignity won't.”"},
    {line:'vaudevilles_a_low_business',to:'b',t:'“Vaudeville’s a low business.”',r:"“Then what are you doing here?”"},
    {line:'worst_night',to:'b',tags:['asks'],note:['dogact','Still wonders about a very small dog that got loose in Rockford.'],t:'“What’s the worst you’ve seen go wrong?”',r:"“Dog act. Rockford. They all got loose.” She thinks. “We never found the smallest one.”"}],
  tree:{
   a:{txt:"“You can't WRITE that,” says Jo. She's wiping her eyes and most of her face has come off on the towel. “I've been falling over that chair since I was nineteen. I've got it down to a sixteenth of an inch. And some fool with a club does it by ACCIDENT.”",opts:[
     {line:'sixteenth_teach',t:'“Teach me the chair.”',chk:['ref',11],r:"She does. There's a lot more to it than you'd think. It's mostly in the hip. You go down for the ninth time, and she says, “THAT'S it! That's a laugh! Do you feel it?” You feel it."},
     {line:'sixteenth_half',t:'“You’ve got half a face.”',r:"“It's my better half,” says Jo. She looks in the mirror, one eye black and one eye bare. She looks at the bare one for a moment longer. “Which do you want?” she says. You tell her."},
     {line:'sixteenth_trombone',t:'“Where’s the club now?”',r:"“They're still looking for the mouthpiece,” she says."}]},
   b:{txt:"“I went to see him,” says Jo. “The trombonist. He's got a lump, here. He said, ‘Did they laugh?’ I said, ‘They ROARED.’” She throws the towel over the mirror. “He lay there and smiled.”",opts:[
     {line:'grapes_get',t:'“That’s the best medicine he’ll get.”',r:"“It's the only one,” says Jo. “I've seen a man with a broken leg ask to have the curtain held.” She looks at you as though you might do, after all."},
     {line:'grapes_you',t:'“Would you have?”',r:"“I HAVE,” she says. She lifts her fringe. There's a scar there. “Duluth. A sandbag. They stood on their seats.” She's as proud as anything."},
     {line:'grapes_mad',t:'“You’re all mad.”',r:"“Yes,” says Jo. “What's yours called?”"}]}}},
  {no:['outdoors'],about:['stage'],txt:"“Critic in the Tribune called me ‘adequate.’ Adequate! I'll have it on my gravestone.”",opts:[
    {line:'here_lies_jo_she_was',to:'a',t:'“Here lies Jo. She was adequate. Then she wasn’t.”',chk:['hum',12],r:"“Oh, that's good. That's horrible. Write it down.”"},
    {line:'adequate_is_what_they_call',to:'a',t:'“Adequate is what they call genius they can’t afford.”',chk:['hum',13],r:"She points at you. “You. Stay.”"},
    {line:'he_doesnt_know_anything',to:'b',t:'“He doesn’t know anything.”',r:"“No. But he knows adjectives.”"},
    {line:'adequates_not_bad',to:'b',t:'“Adequate’s not bad.”',r:"“Don't talk to me.”"},
    {line:'keep_notices',to:'b',tags:['asks'],note:['notices','Keeps every bad notice. Sends the good ones away to someone.'],t:'“Do you keep them? The notices?”',r:"“Every bad one,” says Jo. “The good ones I post to somebody.”"}],
  tree:{
   a:{txt:"“I met him, you know, that critic,” says Jo. “At a party. He's about this high. He'd got gravy on his tie. I said, ‘How was your supper?’ He said, ‘Very good.’ I said, ‘I thought that it looked ADEQUATE on you.’”",opts:[
     {line:'onhistie_what',t:'“What did he say?”',r:"“He laughed,” she says. She's disgusted. “He laughed till he choked. He bought me a beer. I had a rotten time hating him after that.”"},
     {line:'onhistie_next',t:'“What did he write the next time?”',r:"Jo looks at the ceiling. “‘Miss Kessler,’” she recites, “‘was more than adequate.’” She holds it as long as she can. “I sent him a TIE,” she says."},
     {line:'onhistie_right',t:'“Was he right, that night?”',chk:['ner',11],r:"It goes very quiet. “Yes,” says Jo. “I had a cold, and I coasted. He was the only one who saw it.” She rubs her nose. “You're a cool customer. Asking me that.”"}]},
   b:{txt:"“I know this one by heart,” says Jo. “It's nine lines long. The seals got twelve. ‘Miss Kessler, a seasoned performer.’ SEASONED. I'm a ham.”",opts:[
     {line:'seasoned_ham',t:'“You’re a smoked ham, at the very least.”',chk:['hum',11],r:"“With a CLOVE in me,” says Jo. She's doubled up. She has to hold on to your sleeve. “Oh, God. You're a terrible man. Put your arm there, I'll fall.”"},
     {line:'seasoned_write',t:'“What would you have put?”',r:"That stops her. “‘She was there,’” she says finally. “‘You could tell that she was really there.’ That'd do me. I'd not need twelve lines.”"},
     {line:'seasoned_mean',t:'“I’m sure he meant it as a compliment.”',r:"“They always do,” says Jo. “You can feel it going in.”"}]}}}],
 isabel:[
  {about:['horses'],no:['away'],txt:"Isabel's horse lips at your hat. “He likes you. That's not a compliment. He also likes the trash heap.”",opts:[
    {line:'then_im_in_good_company',to:'a',t:'“Then I’m in good company.”',chk:['hum',11],r:"A short laugh. It seems to surprise her."},
    {line:'offer_the_horse_your_hat',to:'a',t:'Offer the horse your hat, formally.',chk:['hum',13],r:"The horse accepts. Isabel laughs out loud and has to retrieve it."},
    {line:'pat_the_horse',to:'b',t:'Pat the horse.',r:"“He bites. Not today, apparently.”"},
    {line:'step_back_nervously',to:'b',t:'Step back nervously.',r:"“He can smell that, you know.”"},
    {line:'how_long_had_him',to:'b',tags:['asks'],note:['nineyears','Has had her horse nine years. Or he’s had her.'],t:'“How long have you had him?”',r:"“Nine years.” She thinks. “He has had me.”"}],
  tree:{
   a:{txt:"Ezekiel's still thinking about the hat. He's got a bit of the ribbon on his lip. “He ate a Methodist's,” says Isabel. “He was sick. It was the feather.” She takes the ribbon off him, and holds it out to you. It's quite wet.",opts:[
     {line:'thefeather_wear',t:'Put it on.',r:"Isabel's got her face in his mane. Her shoulders are shaking. Ezekiel looks at you, and you'd swear that he's sorry."},
     {line:'thefeather_keep',t:'“He can keep it. He’s earned it.”',r:"She ties it on his bridle, over one ear. He holds up his head. “He won't let me take that off now,” says Isabel. “Not for a month.”"},
     {line:'thefeather_scratch',t:'Find the place behind his ear.',chk:['ref',10],r:"You can feel the whole horse let go. His eye shuts. He's got his chin on your shoulder, and it weighs about as much as you do. “How did you know that was there?” says Isabel."}]},
   b:{txt:"Isabel looks at the horse. The horse looks at Isabel. It takes some time. You've got the feeling that you've been discussed.",opts:[
     {line:'discussed_what',t:'“What did he say?”',r:"“He says that you smell of soap,” says Isabel, “and you've got something in your left pocket.” It's an apple. You'd forgotten it."},
     {line:'discussed_wait',t:'Stand there and be looked at.',r:"He takes a step, and he breathes out, all down your front. It's hot, and it's mostly grass. Isabel's hand has come away from the rein. “All right,” she says to him. “I thought so, too.”"},
     {line:'discussed_well',t:'“I’m more used to streetcars.”',r:"“He was frightened of those,” she says. “I told him that they can't help it.”"}]}}},
  {no:[],about:['family','horses'],txt:"“Father's latest suitor for me came to the house in a carriage. Half a mile. In fine weather.”",opts:[
    {line:'a_brave_man_carriages_are',to:'a',t:'“A brave man. Carriages are very dangerous.”',chk:['hum',12],r:"“Lethal,” she agrees, dead serious, eyes laughing."},
    {line:'i_walked_uphill_both_ways',to:'a',t:'“I walked. Uphill. Both ways.”',chk:['hum',11],r:"“Chicago is flat.” “Not today.”"},
    {line:'some_men_dont_ride',to:'b',t:'“Some men don’t ride.”',r:"“Some men don't do anything.”"},
    {line:'thats_sensible',to:'b',t:'“That’s sensible.”',r:"“That's the problem.”"},
    {line:'say_to_him',to:'b',tags:['asks'],note:['goodmorning','Said one thing to her last suitor, and it was the wrong time of day.'],t:'“What did you say to him?”',r:"“Good morning,” says Isabel. She considers it. “It was evening.”"}],
  tree:{
   a:{txt:"“He stood on the step,” says Isabel, “and he waited for someone to open it. It was OPEN.” She's going to have trouble getting through this. “He waited eleven minutes. It started to rain. I was at the window. I didn't like to interrupt.”",opts:[
     {line:'itwasopen_how',t:'“How did it end?”',r:"“The cat went in,” she says. “He followed the cat.”"},
     {line:'itwasopen_you',t:'“And you’d been there the whole time.”',r:"“I was rooting for him,” says Isabel. “I thought, ‘Now. Push it.’” She sighs. “I'd have married him if he'd PUSHED it.” She thinks. “No, I wouldn't.”"},
     {line:'itwasopen_knock',t:'“I’d have come round by the stable.”',chk:['cha',10],r:"“That's where I'd have been,” she says, “if I'd known that you were coming.”"}]},
   b:{txt:"“The horses had to stand,” says Isabel. She's not joking now. “It was three hours. It was for half a mile. They'd got them reined up so tight that they couldn't put their heads down. I went out and let out the straps. He didn't notice.” She looks at her hands. “I noticed that he didn't.”",opts:[
     {line:'reinedup_good',t:'“Did they put their heads down?”',r:"“Both of them,” she says. “All the way. The near one groaned.” She lets out her own breath. “You're the first person who's asked how it was for THEM.”"},
     {line:'reinedup_him',t:'“Somebody should tighten HIS collar.”',r:"“His MAN does,” says Isabel. “I felt quite sorry for him, then.” Her mouth moves. “I'd have let him out a hole.”"},
     {line:'reinedup_fashion',t:'“It’s the fashion, I suppose.”',r:"“Yes,” she says. She's looking off to the left."}]}}}]
};
G_TOPICS.push(...JOKES.greta);N_TOPICS.push(...JOKES.nora);C_TOPICS.push(...JOKES.clara);
E_TOPICS.push(...JOKES.eleanor);V_TOPICS.push(...JOKES.vivienne);H_TOPICS.push(...JOKES.hannah);
M_TOPICS.push(...JOKES.maggie);L_TOPICS.push(...JOKES.lillian);A_TOPICS.push(...JOKES.addie);
J_TOPICS.push(...JOKES.jo);I_TOPICS.push(...JOKES.isabel);
