/* Joke prompts: conversation moments that invite a funny answer, two per woman.
   Added to each woman's topic list. Humor checks count toward her "funny" score;
   whether a joke lands, and how she takes it, is in her own voice. */
const JOKES={
 greta:[
  {txt:"A loaf comes out of the oven black on one side. Greta stares at it. “Don't. Say. Anything.”",opts:[
    {line:'ill_take_that_one_i',t:'“I’ll take that one. I like a loaf with character.”',chk:['hum',10],r:"She snorts so hard she has to put the peel down."},
    {line:'solemnly_remove_your_hat_for',t:'Solemnly remove your hat for it.',chk:['hum',13],r:"“Ja, ja. A moment of silence.” She's biting her cheek."},
    {line:'say_nothing_as_ordered',t:'Say nothing, as ordered.',r:"“Good. You learn.”"},
    {line:'your_father_wont_be_happy',t:'“Your father won’t be happy.”',r:"“Thank you. I hadn't thought of that.”"}]},
  {txt:"“Fritz says you look like a man who's never kneaded anything in his life.”",opts:[
    {line:'tell_fritz_i_knead_plenty',t:'“Tell Fritz I knead plenty. Mostly sleep.”',chk:['hum',11],r:"A groan, then a laugh she tries to swallow."},
    {line:'flex_an_arm_at_fritz',t:'Flex an arm at Fritz through the window.',chk:['hum',13],r:"Fritz flexes back. Greta laughs at both of you."},
    {line:'hes_right',t:'“He’s right.”',r:"“At least you're honest.”"},
    {line:'fritz_should_mind_his_manners',t:'“Fritz should mind his manners.”',r:"“Fritz has no manners. That's why I like him.”"}]}],
 nora:[
  {txt:"A dowager sweeps out without buying. Nora waits until the door shuts. “Six pairs tried on. Six! I should charge her rent.”",opts:[
    {line:'glove_hour',t:'“Start a tab: one glove-hour, four cents.”',chk:['hum',10],r:"She bites her lip so she won't laugh in front of the floorwalker."},
    {line:'dowager_walk',t:'Do the dowager’s walk, nose in the air.',chk:['hum',13],r:"Nora has to duck behind the counter."},
    {line:'rich_people',t:'“Rich people.”',r:"“Rich people,” she agrees darkly."},
    {line:'didnt_fit',t:'“Maybe they didn’t fit.”',r:"“Oh, they fit. They always fit.”"}]},
  {txt:"“Tell me something funny. Quick. The floorwalker's in a mood and I'll die of it.”",opts:[
    {line:'alderman_goat',t:'Tell her the one about the alderman and the goat.',chk:['hum',12],r:"She laughs out loud, then coughs to cover it."},
    {line:'mustache',t:'“The floorwalker’s mustache. That’s the joke.”',chk:['hum',10],r:"“Stop. Stop it. He'll hear.”"},
    {line:'not_joker',t:'“I’m not much of a joker.”',r:"“Well, learn.”"},
    {line:'no_ending',t:'Tell her a long story with no ending.',r:"“...And?” “That's it.” “Ah.”"}]}],
 clara:[
  {out:1,when:w=>hasNote(w,'debate'),txt:"Clara holds up a fossil. “Three hundred million years old. Older than the professor's opinions, if only just.”",opts:[
    {line:'and_its_still_more_open',t:'“And it’s still more open-minded than he is.”',chk:['hum',11],r:"She laughs before she can stop herself. “Don't encourage me.”"},
    {line:'ask_the_fossil_for_its',t:'Ask the fossil for its opinion, very seriously.',chk:['hum',13],r:"She holds it to your ear. “It says you're ridiculous.”"},
    {line:'what_is_it_exactly',t:'“What is it, exactly?”',r:"Ten minutes on crinoids follow. She's happy."},
    {line:'rocks_dont_interest_me_much',t:'“Rocks don’t interest me much.”',r:"She puts it away carefully. Rather too carefully."}]},
  {out:1,txt:"“Mrs. Abernathy believes reading after dark ruins a woman's eyes. I've told her I'll go blind on my own schedule.”",opts:[
    {line:'bring_spectacles_for_the_spectacles',t:'“Bring spectacles for the spectacles.”',chk:['hum',11],r:"She taps hers. “Already ahead of you.”"},
    {line:'read_to_her_shell_be',t:'“Read to her. She’ll be asleep in a page.”',chk:['hum',12],r:"“Tried it. Darwin. Two paragraphs.”"},
    {line:'she_means_well',t:'“She means well.”',r:"“They always do.”"},
    {line:'she_might_be_right',t:'“She might be right.”',r:"“Might she.”"}]}],
 eleanor:[
  {when:()=>season()!==3,txt:"Eleanor's bicycle chain has come off again. She glares at it. “It's sabotage. Papa paid it to do this.”",opts:[
    {line:'then_its_the_best_employee',t:'“Then it’s the best employee he has.”',chk:['hum',11],r:"She laughs and throws a glove at you."},
    {line:'interrogate_the_bicycle',t:'Interrogate the bicycle.',chk:['hum',13],r:"“Who sent you?” She's laughing too hard to help."},
    {line:'fix_the_chain',t:'Fix the chain.',r:"“Hm. Useful.”"},
    {line:'maybe_walking_is_safer',t:'“Maybe walking is safer.”',r:"“Maybe you are.”"}]},
  {out:1,txt:"“Mother says a lady never runs. I said a lady never misses the streetcar, either.”",opts:[
    {line:'a_lady_never_runs_she',t:'“A lady never runs. She arrives early, out of breath.”',chk:['hum',11],r:"“Exactly. Thank you.”"},
    {line:'we_should_race_to_the',t:'“We should race to the next one.”',chk:['hum',12],r:"She's already gone. You lose."},
    {line:'your_mother_has_a_point',t:'“Your mother has a point.”',r:"“Whose side are you on?”"},
    {line:'smile',t:'Smile.',r:"She smiles back."}]}],
 vivienne:[
  {out:1,no:["park", "ice", "dawn", "lecture", "dance", "dig", "races", "show"],txt:"In the seats below, a gentleman has fallen asleep and is snoring through the soprano's aria.",opts:[
    {line:'hes_the_only_honest_critic',t:'“He’s the only honest critic in the house.”',chk:['hum',12],r:"The corner of her mouth moves. For her, that's a roar."},
    {line:'hum_along_with_the_snore',t:'Hum along with the snore, softly.',chk:['hum',14],r:"She covers her mouth with a glove. Her shoulders shake."},
    {line:'how_rude',t:'“How rude.”',r:"“Quite.”"},
    {line:'laugh_loudly',t:'Laugh loudly.',r:"Heads turn. She looks straight ahead."}]},
  {out:1,txt:"“Mother has invited a duke's nephew to dinner. He collects beetles. He brings them.”",opts:[
    {line:'seat_him_beside_your_mother',t:'“Seat him beside your mother. And the beetles beside him.”',chk:['hum',12],r:"“I may do exactly that.”"},
    {line:'does_he_ever_bring_the',t:'“Does he ever bring the good beetles?”',chk:['hum',13],r:"For one moment she laughs properly, and is startled by it."},
    {line:'he_sounds_dull',t:'“He sounds dull.”',r:"“He is a beetle with a title.”"},
    {line:'thats_a_good_match_for',t:'“That’s a good match for you.”',r:"She looks at you as if you'd brought a beetle."}]}],
 hannah:[
  {txt:"A coal heaver tells Hannah to smile more. She looks at him until he leaves.",opts:[
    {line:'thats_the_most_frightening_thing',t:'“That’s the most frightening thing I’ve seen in Chicago.”',chk:['hum',10],r:"“Good.” But she's smiling now."},
    {line:'practice_the_same_look_on',t:'Practice the same look on a sack of coal.',chk:['hum',12],r:"“No. Eyebrows lower. Ja. Better.”"},
    {line:'he_shouldnt_have_said_that',t:'“He shouldn’t have said that.”',r:"“No.”"},
    {line:'you_do_have_a_nice',t:'“You do have a nice smile.”',r:"The look turns on you."}]},
  {out:1,txt:"“Uncle Lars says Chicago winters are soft. He says in Sweden the snow has teeth.”",opts:[
    {line:'here_the_snow_has_lawyers',t:'“Here the snow has lawyers.”',chk:['hum',12],r:"She doesn't laugh. Then, a minute later, she does."},
    {line:'does_the_snow_bite_swedes',t:'“Does the snow bite Swedes or only visitors?”',chk:['hum',11],r:"“Only the ones who complain.”"},
    {line:'i_believe_him',t:'“I believe him.”',r:"“So do I. He was bitten.”"},
    {line:'that_doesnt_make_sense',t:'“That doesn’t make sense.”',r:"“It is a Swedish saying. It doesn't have to.”"}]}],
 maggie:[
  {txt:"Maggie, watching the waltz: “My late husband danced like a man fighting off bees. God rest him.”",opts:[
    {line:'did_the_bees_win',t:'“Did the bees win?”',chk:['hum',11],r:"She laughs, wicked and sudden. “In the end, the whiskey did.”"},
    {line:'dance_a_few_steps_like',t:'Dance a few steps like a man fighting off bees.',chk:['hum',13],r:"She has to sit down."},
    {line:'im_sorry_for_your_loss',t:'“I’m sorry for your loss.”',r:"“Don't be. I've had time.”"},
    {line:'thats_no_way_to_speak',t:'“That’s no way to speak of the dead.”',r:"“He'd have said worse about me.”"}]},
  {out:1,txt:"“Tommy wants to be a policeman. Or a pirate. He hasn't decided which pays better.”",opts:[
    {line:'in_this_city_same_job',t:'“In this city? Same job, different hat.”',chk:['hum',11],r:"She laughs so hard the next couple stares."},
    {line:'pirate_better_pension',t:'“Pirate. Better pension.”',chk:['hum',12],r:"“Don't tell him that. He'll start tonight.”"},
    {line:'policemans_steady_work',t:'“Policeman’s steady work.”',r:"“That's what I tell him.”"},
    {line:'neither_i_hope',t:'“Neither, I hope.”',r:"“You hope wrong. He's four.”"}]}],
 lillian:[
  {out:1,no:["park", "dawn", "lecture", "dance", "dig", "races", "show", "opera"],txt:"Lillian drops her spoon. Her laugh honks across the parlor. Every head turns. She goes scarlet.",opts:[
    {line:'honk_back_gravely_like_a',t:'Honk back, gravely, like a reply.',chk:['hum',12],r:"She honks again, helplessly. So does a man at the next table."},
    {line:'ive_heard_geese_with_less',t:'“I’ve heard geese with less style.”',chk:['hum',13],r:"“That's... almost a compliment.” She's laughing now."},
    {line:'pick_up_her_spoon',t:'Pick up her spoon.',r:"“Thank you,” she whispers."},
    {line:'pretend_nothing_happened_2',t:'Pretend nothing happened.',r:"She's grateful. And a little disappointed."}]},
  {out:1,txt:"“Papa wants me to marry a man who owns a railroad. I said I'd settle for one who owns a nice hat.”",opts:[
    {line:'tip_your_hat_your_only',t:'Tip your hat. Your only hat.',chk:['hum',11],r:"“It is a nice hat,” she says, honking."},
    {line:'railroads_are_overrated_hats_are',t:'“Railroads are overrated. Hats are forever.”',chk:['hum',12],r:"“That's going on a sampler.”"},
    {line:'your_father_wants_the_best',t:'“Your father wants the best for you.”',r:"“He wants the biggest for me. It's different.”"},
    {line:'a_railroads_more_useful',t:'“A railroad’s more useful.”',r:"“Not to wear.”"}]}],
 addie:[
  {txt:"Addie closes the ledger. “The teller swears the bank's books balance. Which means someone, somewhere, is lying very carefully.”",opts:[
    {line:'should_i_confess_now_or',t:'“Should I confess now or wait for the audit?”',chk:['hum',11],r:"“Now. It saves me paper.”"},
    {line:'my_books_balance_too_i',t:'“My books balance too. I don’t have any.”',chk:['hum',12],r:"She laughs, properly, which she rarely does at the bank."},
    {line:'that_sounds_serious',t:'“That sounds serious.”',r:"“It usually is.”"},
    {line:'maybe_theyre_just_honest',t:'“Maybe they’re just honest.”',r:"“Have you met bankers?”"}]},
  {out:1,when:w=>w.called,txt:"“Mother has decided you're too thin. She's planning to correct it.”",opts:[
    {line:'tell_her_i_surrender_in',t:'“Tell her I surrender in advance.”',chk:['hum',10],r:"“She'll accept nothing less.”"},
    {line:'ill_start_training_today',t:'“I’ll start training today.”',chk:['hum',12],r:"“Good. It's three courses and a pie.”"},
    {line:'thats_kind_of_her',t:'“That’s kind of her.”',r:"“It is. It's also a threat.”"},
    {line:'i_eat_plenty',t:'“I eat plenty.”',r:"“Mother will be the judge of that.”"}]}],
 jo:[
  {txt:"Jo, still in stage paint: “The juggler dropped a club on the trombonist. Best laugh of the night, and it wasn't even in the act.”",opts:[
    {line:'keep_it_in_charge_extra',t:'“Keep it in. Charge extra.”',chk:['hum',11],r:"“That's what I said! The trombonist disagreed.”"},
    {line:'mime_the_trombonist_going_down',t:'Mime the trombonist going down, very slowly.',chk:['hum',13],r:"She laughs so hard her greasepaint cracks."},
    {line:'is_he_all_right',t:'“Is he all right?”',r:"“He'll live. His dignity won't.”"},
    {line:'vaudevilles_a_low_business',t:'“Vaudeville’s a low business.”',r:"“Then what are you doing here?”"}]},
  {out:1,txt:"“Critic in the Tribune called me ‘adequate.’ Adequate! I'll have it on my gravestone.”",opts:[
    {line:'here_lies_jo_she_was',t:'“Here lies Jo. She was adequate. Then she wasn’t.”',chk:['hum',12],r:"“Oh, that's good. That's horrible. Write it down.”"},
    {line:'adequate_is_what_they_call',t:'“Adequate is what they call genius they can’t afford.”',chk:['hum',13],r:"She points at you. “You. Stay.”"},
    {line:'he_doesnt_know_anything',t:'“He doesn’t know anything.”',r:"“No. But he knows adjectives.”"},
    {line:'adequates_not_bad',t:'“Adequate’s not bad.”',r:"“Don't talk to me.”"}]}],
 isabel:[
  {txt:"Isabel's horse lips at your hat. “He likes you. That's not a compliment. He also likes the trash heap.”",opts:[
    {line:'then_im_in_good_company',t:'“Then I’m in good company.”',chk:['hum',11],r:"A short laugh, the first you've heard from her."},
    {line:'offer_the_horse_your_hat',t:'Offer the horse your hat, formally.',chk:['hum',13],r:"The horse accepts. Isabel laughs out loud and has to retrieve it."},
    {line:'pat_the_horse',t:'Pat the horse.',r:"“He bites. Not today, apparently.”"},
    {line:'step_back_nervously',t:'Step back nervously.',r:"“He can smell that, you know.”"}]},
  {out:1,txt:"“Father's latest suitor for me came to the house in a carriage. Half a mile. In fine weather.”",opts:[
    {line:'a_brave_man_carriages_are',t:'“A brave man. Carriages are very dangerous.”',chk:['hum',12],r:"“Lethal,” she agrees, dead serious, eyes laughing."},
    {line:'i_walked_uphill_both_ways',t:'“I walked. Uphill. Both ways.”',chk:['hum',11],r:"“Chicago is flat.” “Not today.”"},
    {line:'some_men_dont_ride',t:'“Some men don’t ride.”',r:"“Some men don't do anything.”"},
    {line:'thats_sensible',t:'“That’s sensible.”',r:"“That's the problem.”"}]}]
};
G_TOPICS.push(...JOKES.greta);N_TOPICS.push(...JOKES.nora);C_TOPICS.push(...JOKES.clara);
E_TOPICS.push(...JOKES.eleanor);V_TOPICS.push(...JOKES.vivienne);H_TOPICS.push(...JOKES.hannah);
M_TOPICS.push(...JOKES.maggie);L_TOPICS.push(...JOKES.lillian);A_TOPICS.push(...JOKES.addie);
J_TOPICS.push(...JOKES.jo);I_TOPICS.push(...JOKES.isabel);
