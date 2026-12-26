/* Joke prompts: conversation moments that invite a funny answer, two per woman.
   Added to each woman's topic list. Humor checks count toward her "funny" score;
   whether a joke lands, and how she takes it, is in her own voice. */
const JOKES={
 greta:[
  {txt:"A loaf comes out of the oven black on one side. Greta stares at it. “Don't. Say. Anything.”",opts:[
    {t:'“I’ll take that one. I like a loaf with character.”',tags:['funny'],chk:['hum',10],e:1,r:"She snorts so hard she has to put the peel down."},
    {t:'Solemnly remove your hat for it.',tags:['funny'],chk:['hum',13],e:1.5,r:"“Ja, ja. A moment of silence.” She's biting her cheek."},
    {t:'Say nothing, as ordered.',e:0,r:"“Good. You learn.”"},
    {t:'“Your father won’t be happy.”',tags:['charming'],e:-1,r:"“Thank you. I hadn't thought of that.”"}]},
  {txt:"“Fritz says you look like a man who's never kneaded anything in his life.”",opts:[
    {t:'“Tell Fritz I knead plenty. Mostly sleep.”',tags:['funny'],chk:['hum',11],e:1,r:"A groan, then a laugh she tries to swallow."},
    {t:'Flex an arm at Fritz through the window.',tags:['funny'],chk:['hum',13],e:1,r:"Fritz flexes back. Greta laughs at both of you."},
    {t:'“He’s right.”',tags:['charming'],e:1,r:"“At least you're honest.”"},
    {t:'“Fritz should mind his manners.”',tags:['charming'],e:-1,r:"“Fritz has no manners. That's why I like him.”"}]}],
 nora:[
  {txt:"A dowager sweeps out without buying. Nora waits until the door shuts. “Six pairs tried on. Six! I should charge her rent.”",opts:[
    {t:'“Start a tab: one glove-hour, four cents.”',tags:['funny'],chk:['hum',10],e:1,r:"She bites her lip so she won't laugh in front of the floorwalker."},
    {t:'Do the dowager’s walk, nose in the air.',tags:['funny'],chk:['hum',13],e:1.5,r:"Nora has to duck behind the counter."},
    {t:'“Rich people.”',tags:['charming'],e:1,r:"“Rich people,” she agrees darkly."},
    {t:'“Maybe they didn’t fit.”',tags:['charming'],e:-1,r:"“Oh, they fit. They always fit.”"}]},
  {txt:"“Tell me something funny. Quick. The floorwalker's in a mood and I'll die of it.”",opts:[
    {t:'Tell her the one about the alderman and the goat.',tags:['funny'],chk:['hum',12],e:1.5,r:"She laughs out loud, then coughs to cover it."},
    {t:'“The floorwalker’s mustache. That’s the joke.”',tags:['funny'],chk:['hum',10],e:1,r:"“Stop. Stop it. He'll hear.”"},
    {t:'“I’m not much of a joker.”',e:0,r:"“Well, learn.”"},
    {t:'Tell her a long story with no ending.',tags:['charming'],e:-1,r:"“...And?” “That's it.” “Ah.”"}]}],
 clara:[
  {out:1,when:w=>hasNote(w,'debate'),txt:"Clara holds up a fossil. “Three hundred million years old. Older than the professor's opinions, if only just.”",opts:[
    {t:'“And it’s still more open-minded than he is.”',tags:['funny'],chk:['hum',11],e:1,r:"She laughs before she can stop herself. “Don't encourage me.”"},
    {t:'Ask the fossil for its opinion, very seriously.',tags:['funny'],chk:['hum',13],e:1.5,r:"She holds it to your ear. “It says you're ridiculous.”"},
    {t:'“What is it, exactly?”',tags:['ask'],e:1,r:"Ten minutes on crinoids follow. She's happy."},
    {t:'“Rocks don’t interest me much.”',tags:['charming'],e:-1,r:"She puts it away carefully. Rather too carefully."}]},
  {out:1,txt:"“Mrs. Abernathy believes reading after dark ruins a woman's eyes. I've told her I'll go blind on my own schedule.”",opts:[
    {t:'“Bring spectacles for the spectacles.”',tags:['funny'],chk:['hum',11],e:1,r:"She taps hers. “Already ahead of you.”"},
    {t:'“Read to her. She’ll be asleep in a page.”',tags:['funny'],chk:['hum',12],e:1,r:"“Tried it. Darwin. Two paragraphs.”"},
    {t:'“She means well.”',e:0,r:"“They always do.”"},
    {t:'“She might be right.”',tags:['charming'],e:-1,r:"“Might she.”"}]}],
 eleanor:[
  {when:()=>season()!==3,txt:"Eleanor's bicycle chain has come off again. She glares at it. “It's sabotage. Papa paid it to do this.”",opts:[
    {t:'“Then it’s the best employee he has.”',tags:['funny'],chk:['hum',11],e:1,r:"She laughs and throws a glove at you."},
    {t:'Interrogate the bicycle.',tags:['funny'],chk:['hum',13],e:1.5,r:"“Who sent you?” She's laughing too hard to help."},
    {t:'Fix the chain.',tags:['charming'],e:1,r:"“Hm. Useful.”"},
    {t:'“Maybe walking is safer.”',tags:['charming'],e:-1,r:"“Maybe you are.”"}]},
  {out:1,txt:"“Mother says a lady never runs. I said a lady never misses the streetcar, either.”",opts:[
    {t:'“A lady never runs. She arrives early, out of breath.”',tags:['funny'],chk:['hum',11],e:1,r:"“Exactly. Thank you.”"},
    {t:'“We should race to the next one.”',tags:['funny'],chk:['hum',12],e:1.5,r:"She's already gone. You lose."},
    {t:'“Your mother has a point.”',tags:['charming'],e:-1,r:"“Whose side are you on?”"},
    {t:'Smile.',e:0,r:"She smiles back."}]}],
 vivienne:[
  {out:1,no:["park", "ice", "dawn", "lecture", "dance", "dig", "races", "show"],txt:"In the seats below, a gentleman has fallen asleep and is snoring through the soprano's aria.",opts:[
    {t:'“He’s the only honest critic in the house.”',tags:['funny'],chk:['hum',12],e:1.5,r:"The corner of her mouth moves. For her, that's a roar."},
    {t:'Hum along with the snore, softly.',tags:['funny'],chk:['hum',14],e:1.5,r:"She covers her mouth with a glove. Her shoulders shake."},
    {t:'“How rude.”',e:0,r:"“Quite.”"},
    {t:'Laugh loudly.',tags:['charming'],e:-1,r:"Heads turn. She looks straight ahead."}]},
  {out:1,txt:"“Mother has invited a duke's nephew to dinner. He collects beetles. He brings them.”",opts:[
    {t:'“Seat him beside your mother. And the beetles beside him.”',tags:['funny'],chk:['hum',12],e:1,r:"“I may do exactly that.”"},
    {t:'“Does he ever bring the good beetles?”',tags:['funny'],chk:['hum',13],e:1.5,r:"For one moment she laughs properly, and is startled by it."},
    {t:'“He sounds dull.”',tags:['charming'],e:1,r:"“He is a beetle with a title.”"},
    {t:'“That’s a good match for you.”',tags:['charming'],e:-1,r:"She looks at you as if you'd brought a beetle."}]}],
 hannah:[
  {txt:"A coal heaver tells Hannah to smile more. She looks at him until he leaves.",opts:[
    {t:'“That’s the most frightening thing I’ve seen in Chicago.”',tags:['funny'],chk:['hum',10],e:1,r:"“Good.” But she's smiling now."},
    {t:'Practice the same look on a sack of coal.',tags:['funny'],chk:['hum',12],e:1.5,r:"“No. Eyebrows lower. Ja. Better.”"},
    {t:'“He shouldn’t have said that.”',tags:['charming'],e:1,r:"“No.”"},
    {t:'“You do have a nice smile.”',tags:['charming'],e:-1,r:"The look turns on you."}]},
  {out:1,txt:"“Uncle Lars says Chicago winters are soft. He says in Sweden the snow has teeth.”",opts:[
    {t:'“Here the snow has lawyers.”',tags:['funny'],chk:['hum',12],e:1,r:"She doesn't laugh. Then, a minute later, she does."},
    {t:'“Does the snow bite Swedes or only visitors?”',tags:['funny'],chk:['hum',11],e:1,r:"“Only the ones who complain.”"},
    {t:'“I believe him.”',tags:['charming'],e:1,r:"“So do I. He was bitten.”"},
    {t:'“That doesn’t make sense.”',tags:['charming'],e:-1,r:"“It is a Swedish saying. It doesn't have to.”"}]}],
 maggie:[
  {txt:"Maggie, watching the waltz: “My late husband danced like a man fighting off bees. God rest him.”",opts:[
    {t:'“Did the bees win?”',tags:['funny'],chk:['hum',11],e:1.5,r:"She laughs, wicked and sudden. “In the end, the whiskey did.”"},
    {t:'Dance a few steps like a man fighting off bees.',tags:['funny'],chk:['hum',13],e:1.5,r:"She has to sit down."},
    {t:'“I’m sorry for your loss.”',e:0,r:"“Don't be. I've had time.”"},
    {t:'“That’s no way to speak of the dead.”',tags:['charming'],e:-1,r:"“He'd have said worse about me.”"}]},
  {out:1,txt:"“Tommy wants to be a policeman. Or a pirate. He hasn't decided which pays better.”",opts:[
    {t:'“In this city? Same job, different hat.”',tags:['funny'],chk:['hum',11],e:1.5,r:"She laughs so hard the next couple stares."},
    {t:'“Pirate. Better pension.”',tags:['funny'],chk:['hum',12],e:1,r:"“Don't tell him that. He'll start tonight.”"},
    {t:'“Policeman’s steady work.”',tags:['charming'],e:1,r:"“That's what I tell him.”"},
    {t:'“Neither, I hope.”',tags:['charming'],e:-1,r:"“You hope wrong. He's four.”"}]}],
 lillian:[
  {out:1,no:["park", "dawn", "lecture", "dance", "dig", "races", "show", "opera"],txt:"Lillian drops her spoon. Her laugh honks across the parlor. Every head turns. She goes scarlet.",opts:[
    {t:'Honk back, gravely, like a reply.',tags:['funny'],chk:['hum',12],e:1.5,r:"She honks again, helplessly. So does a man at the next table."},
    {t:'“I’ve heard geese with less style.”',tags:['funny'],chk:['hum',13],e:1,r:"“That's... almost a compliment.” She's laughing now."},
    {t:'Pick up her spoon.',tags:['charming'],e:1,r:"“Thank you,” she whispers."},
    {t:'Pretend nothing happened.',e:0,r:"She's grateful. And a little disappointed."}]},
  {out:1,txt:"“Papa wants me to marry a man who owns a railroad. I said I'd settle for one who owns a nice hat.”",opts:[
    {t:'Tip your hat. Your only hat.',tags:['funny'],chk:['hum',11],e:1,r:"“It is a nice hat,” she says, honking."},
    {t:'“Railroads are overrated. Hats are forever.”',tags:['funny'],chk:['hum',12],e:1,r:"“That's going on a sampler.”"},
    {t:'“Your father wants the best for you.”',e:0,r:"“He wants the biggest for me. It's different.”"},
    {t:'“A railroad’s more useful.”',tags:['charming'],e:-1,r:"“Not to wear.”"}]}],
 addie:[
  {txt:"Addie closes the ledger. “The teller swears the bank's books balance. Which means someone, somewhere, is lying very carefully.”",opts:[
    {t:'“Should I confess now or wait for the audit?”',tags:['funny'],chk:['hum',11],e:1,r:"“Now. It saves me paper.”"},
    {t:'“My books balance too. I don’t have any.”',tags:['funny'],chk:['hum',12],e:1.5,r:"She laughs, properly, which she rarely does at the bank."},
    {t:'“That sounds serious.”',tags:['charming'],e:1,r:"“It usually is.”"},
    {t:'“Maybe they’re just honest.”',tags:['charming'],e:-1,r:"“Have you met bankers?”"}]},
  {out:1,when:w=>w.called,txt:"“Mother has decided you're too thin. She's planning to correct it.”",opts:[
    {t:'“Tell her I surrender in advance.”',tags:['funny'],chk:['hum',10],e:1,r:"“She'll accept nothing less.”"},
    {t:'“I’ll start training today.”',tags:['funny'],chk:['hum',12],e:1.5,r:"“Good. It's three courses and a pie.”"},
    {t:'“That’s kind of her.”',tags:['charming'],e:1,r:"“It is. It's also a threat.”"},
    {t:'“I eat plenty.”',tags:['charming'],e:-1,r:"“Mother will be the judge of that.”"}]}],
 jo:[
  {txt:"Jo, still in stage paint: “The juggler dropped a club on the trombonist. Best laugh of the night, and it wasn't even in the act.”",opts:[
    {t:'“Keep it in. Charge extra.”',tags:['funny'],chk:['hum',11],e:1,r:"“That's what I said! The trombonist disagreed.”"},
    {t:'Mime the trombonist going down, very slowly.',tags:['funny'],chk:['hum',13],e:1.5,r:"She laughs so hard her greasepaint cracks."},
    {t:'“Is he all right?”',e:0,r:"“He'll live. His dignity won't.”"},
    {t:'“Vaudeville’s a low business.”',tags:['charming'],e:-1,r:"“Then what are you doing here?”"}]},
  {out:1,txt:"“Critic in the Tribune called me ‘adequate.’ Adequate! I'll have it on my gravestone.”",opts:[
    {t:'“Here lies Jo. She was adequate. Then she wasn’t.”',tags:['funny'],chk:['hum',12],e:1.5,r:"“Oh, that's good. That's horrible. Write it down.”"},
    {t:'“Adequate is what they call genius they can’t afford.”',tags:['funny'],chk:['hum',13],e:1.5,r:"She points at you. “You. Stay.”"},
    {t:'“He doesn’t know anything.”',tags:['charming'],e:1,r:"“No. But he knows adjectives.”"},
    {t:'“Adequate’s not bad.”',tags:['charming'],e:-1,r:"“Don't talk to me.”"}]}],
 isabel:[
  {txt:"Isabel's horse lips at your hat. “He likes you. That's not a compliment. He also likes the trash heap.”",opts:[
    {t:'“Then I’m in good company.”',tags:['funny'],chk:['hum',11],e:1,r:"A short laugh, the first you've heard from her."},
    {t:'Offer the horse your hat, formally.',tags:['funny'],chk:['hum',13],e:1.5,r:"The horse accepts. Isabel laughs out loud and has to retrieve it."},
    {t:'Pat the horse.',tags:['charming'],e:1,r:"“He bites. Not today, apparently.”"},
    {t:'Step back nervously.',tags:['charming'],e:-1,r:"“He can smell that, you know.”"}]},
  {out:1,txt:"“Father's latest suitor for me came to the house in a carriage. Half a mile. In fine weather.”",opts:[
    {t:'“A brave man. Carriages are very dangerous.”',tags:['funny'],chk:['hum',12],e:1.5,r:"“Lethal,” she agrees, dead serious, eyes laughing."},
    {t:'“I walked. Uphill. Both ways.”',tags:['funny'],chk:['hum',11],e:1,r:"“Chicago is flat.” “Not today.”"},
    {t:'“Some men don’t ride.”',e:0,r:"“Some men don't do anything.”"},
    {t:'“That’s sensible.”',tags:['charming'],e:-1,r:"“That's the problem.”"}]}]
};
G_TOPICS.push(...JOKES.greta);N_TOPICS.push(...JOKES.nora);C_TOPICS.push(...JOKES.clara);
E_TOPICS.push(...JOKES.eleanor);V_TOPICS.push(...JOKES.vivienne);H_TOPICS.push(...JOKES.hannah);
M_TOPICS.push(...JOKES.maggie);L_TOPICS.push(...JOKES.lillian);A_TOPICS.push(...JOKES.addie);
J_TOPICS.push(...JOKES.jo);I_TOPICS.push(...JOKES.isabel);
