/* ---------- proposals, vows, endings for the new women ---------- */
const PROP={
 greta:w=>[
   {txt:"Heinrich sets down his pipe. “So. You want my daughter. What do you bring?”",opts:[
     {t:'“What I earn, I earn honestly.”',shows:{traded_max:2,gambled_max:2},enough:{fam:'earns_honestly'},short:{fam:'speculates'},r:"He weighs that."},
     {t:`Show him your savings: ${fmt(worth())}.`,shows:{has_saved:30},enough:{fam:'savings_enough',r:"His eyebrows rise. “Hm. Careful with money. Good.”"},short:{fam:'savings_short',r:"He looks at the coins, then at you. Unimpressed."}},
     {line:'one_day_shell_have_a',t:'“One day, she’ll have a bakery with her own name over the door.”',req:()=>hasNote(w,'bakery'),fam:'one_day_shell_have_a',r:"From the kitchen doorway, a sharp breath. Greta."},
     {line:'love_and_a_strong_back',t:'“Love. And a strong back.”',r:"“Love.” He snorts. But he doesn't say no."}]},
   {txt:"He waits. The clock on the mantel is very loud.",opts:[
     {line:'ask_him_plainly_for_her',t:'Ask him plainly for her hand.',chk:['ner',12],r:"You say it straight, without a tremor. He respects that."},
     {line:'make_a_speech_about_devotion',t:'Make a speech about devotion.',chk:['cha',13],r:"Somehow, the words come out right."},
     {line:'mumble_something_about_the_weather',t:'Mumble something about the weather.',fam:'mumble_something_about_the_weather',r:"Heinrich stares at you. Greta, in the doorway, covers her face."},
     {line:'look_to_greta_to_speak',t:'Look to Greta to speak for you.',r:"“He's asking for me, Papa,” she says. “He can manage the rest himself.”"}]}],
 nora:w=>[
   {txt:"The Quinns' kitchen in Bridgeport: eight chairs, three rooms, everyone watching you. Mrs. Quinn folds her hands. “And what are your prospects?”",opts:[
     {t:`Show her your savings: ${fmt(worth())}.`,shows:{has_saved:40},enough:{fam:'savings_enough',r:"Mrs. Quinn sits back, satisfied."},short:{fam:'savings_short',r:"Her lips thin. “I see.”"}},
     {t:'“I’m rising. Give me five years.”',fam:'im_rising_give_me_five',r:"“Five years is a long time for a girl.”"},
     {t:'Charm her with talk of Nora’s talents.',chk:['cha',12],fam:'charm_her_with_talk_of',r:"Mrs. Quinn melts, very slightly."},
     {t:'“Money isn’t everything, ma’am.”',fam:'money_isnt_everything_maam',r:"From the stove, Mr. Quinn laughs once. Not kindly."}]},
   {txt:"Mr. Quinn speaks for the first time. “Catholic, are you?”",opts:[
     {t:'“I am.”',fam:'i_am',r:"He nods. That's settled."},
     {t:'“I’d convert, for her.”',fam:'id_convert_for_her',r:"“Would you now.”"},
     {t:'“Does it matter?”',fam:'does_it_matter',r:"Silence. Nora closes her eyes."}]},
   {txt:"Nora's gone to stand by the window, twisting her lace collar. Everyone looks at you.",opts:[
     {line:'knee_kitchen',t:'Go down on one knee, there in the kitchen.',chk:['ner',12],r:"Her little sisters shriek. Nora puts both hands over her mouth."},
     {line:'ask_quietly',t:'Ask her quietly, just for her.',r:"The room goes quiet. She looks at nobody but you."},
     {line:'ask_father',t:'Ask her father instead of her.',r:"Nora's chin comes up. “I'm standing right here.”"}]}],
 clara:w=>[
  {txt:"Clara takes off her spectacles and polishes them. A stall. “If I marry, I lose my school. You know that.”",opts:[
    {line:'then_write_full_time_under',t:'“Then write. Full time. Under your own name.”',req:()=>hasNote(w,'secret'),r:"She puts the spectacles back on very slowly."},
    {line:'you_wont_need_to_work',t:'“You won’t need to work. I’ll provide.”',r:"“That,” she says, “is exactly the problem.”"},
    {line:'well_find_a_way_together',t:'“We’ll find a way, together.”',r:"“Together is a vague word.”"},
    {line:'lay_out_a_plan_money',t:'Lay out a plan: money, a study for her, a lawyer for her writing contracts.',chk:['acu',13],r:"She listens like a scientist to a hypothesis. It holds."}]},
  {txt:"In the parlor doorway, Mrs. Abernathy pretends to dust. Clara doesn't notice. She is looking only at you.",opts:[
    {line:'ask_her_plainly',t:'Ask her plainly.',chk:['ner',12],r:"You ask. Your voice doesn't shake."},
    {line:'argue_it_like_a_debate',t:'Argue it like a debate. She’ll appreciate that.',chk:['acu',13],r:"She tries to rebut you, and can't, and laughs."},
    {line:'get_flustered',t:'Get flustered.',r:"“Breathe,” she says, almost kindly."}]}],
 eleanor:w=>[
  {txt:"Walter Price puts down his fork. “My daughter has expensive tastes and no sense. What can you offer her?”",opts:[
    {t:`Your savings: ${fmt(worth())}.`,shows:{has_saved:60},enough:{fam:'savings_enough',r:"“Hm. Better than I expected.”"},short:{fam:'savings_short',r:"“That wouldn't keep her in bicycles.”"}},
    {line:'the_world_sir_she_wants',t:'“The world, sir. She wants to see it. I’ll take her.”',req:()=>hasNote(w,'runaway'),fam:'the_world_sir_she_wants',r:"From down the table, Eleanor makes a sound like a kettle."},
    {t:'Talk about your plans for business.',chk:['acu',13],fam:'talk_about_your_plans_for',r:"He listens. Grudgingly, he nods."},
    {line:'my_love_sir',t:'“My love, sir.”',fam:'my_love_sir',r:"“Love doesn't pay a milliner.”"}]},
  {txt:"Walter Price takes you into his study and shuts the door. Eleanor bursts in without knocking. “Well? Did he say yes?”",opts:[
    {line:'go_down_on_one_knee',t:'Go down on one knee right there in the study.',chk:['ner',12],r:"Her father throws up his hands. Eleanor shrieks."},
    {line:'your_fathers_still_thinking',t:'“Your father’s still thinking.”',r:"“Papa!”"},
    {line:'let_her_father_answer',t:'Let her father answer.',r:"She glares at both of you."}]}],
 vivienne:w=>[
  {txt:"Mrs. Ashford puts down her spoon. “You understand what this family requires.”",opts:[
    {t:`Your fortune: ${fmt(worth())}.`,shows:{has_saved:150},enough:{fam:'savings_enough',r:"For the first time, she looks at you with something like respect."},short:{fam:'savings_short',r:"“That is not a fortune. That is a tip.”"}},
    {line:'i_know_about_the_railroad',t:'“I know about the railroad stock. I’ll marry her anyway, and I’ll help.”',req:()=>hasNote(w,'failing'),chk:['ner',13],fam:'i_know_about_the_railroad',r:"Mrs. Ashford goes very pale. She takes hold of the edge of the table."},
    {t:'Flatter her.',fam:'flatter_her',r:"“Please. I've been flattered by dukes.”"},
    {line:'i_love_your_daughter',t:'“I love your daughter.”',fam:'i_love_your_daughter',r:"Mrs. Ashford looks at you as if you'd tracked mud in."}]},
  {txt:"Vivienne has left the table. She's standing by the window, and she has taken off her gloves.",opts:[
    {line:'ask_her_not_her_mother',t:'Ask her, not her mother.',chk:['cha',13],r:"“Thank you,” she says, before her mother can open her mouth. “No one else has.”"},
    {line:'promise_her_the_lakefront_at',t:'Promise her the lakefront at dawn, every morning.',req:()=>hasNote(w,'dawn'),r:"Her composure breaks completely, for just a moment."},
    {line:'wait_for_her_mothers_verdict',t:'Wait for her mother’s verdict.',r:"Vivienne's face closes."}]}]
};
const RES={
 greta:["Heinrich looks at his daughter for a long moment. Then he stands, and holds out his hand. “Ja. Take her. God help you.”","Heinrich shakes his head. “No. That is my answer.” Greta's jaw is tight."],
 nora:["Mrs. Quinn crosses herself. “Well. God be good to the both of you.” The kitchen erupts.","Mrs. Quinn sighs. “No, lad. I'm sorry. That's the end of it.”"],
 clara:["Clara puts down her spectacles. “Yes. Provisionally. Pending further evidence.” She is crying, and furious about it.","“No,” Clara says. “I've been over it and over it. No.” She isn't joking."],
 eleanor:["Walter Price sighs like a man signing a bad contract. “Fine. Take her. Take her bicycle too.”","“Absolutely not,” says Walter Price. Eleanor slams the door so hard the pictures shake."],
 vivienne:["Mrs. Ashford closes her eyes. “Very well.” Vivienne doesn't wait for her to open them again.","“No,” says Mrs. Ashford. Vivienne does not argue. She simply looks at you, and you can see the hope go out."]
};
const VOW={
 greta:{her:"“I promise to tell you when the bread is burnt — and when you are. I promise to race you and never let you win. And I promise to be up at four, every morning, for as long as we both shall live.”",
   mine:w=>[hasNote(w,'bakery')?'“…and one day, a sign over the door that says Greta’s.”':'“…and I’ll always tell you the truth, even about the bread.”','“…and I will never, ever let you win at Skat.”','“…and every Sunday, for the rest of my life, is yours.”'],
   wed:"A small wedding at St. Michael's. Fritz stole three slices of cake."},
 nora:{her:"“I promise you a life that's never dull. I'll make you laugh at the rich and dance at our own ball some day, even if the ballroom's our kitchen. I'm yours. All of me. The loud parts too.”",
   mine:w=>[hasNote(w,'family')?'“…and your Mam and Da will never want for anything I can give.”':'“…and I’ll learn every society name you ever teach me.”','“…and one day, a ballroom. Small. With a chandelier.”','“…and you’ll never have to count the coins alone again.”'],
   wed:"A loud wedding in Bridgeport. Her sisters danced until dawn."},
 clara:{her:"“I promise to argue with you every day of our lives, and to lose gracefully at least once a year. I promise to tell you the truth, always. And whatever I write next, I'll sign with my own name — and read it to you first.”",
   mine:w=>[hasNote(w,'secret')?'“…and I’ll be the first to read every word, under whatever name you choose.”':'“…and I’ll never once tell you what a woman can’t do.”','“…and every Saturday, I’ll carry the trowel.”','“…and I’ll lose at chess with dignity, forever.”'],
   wed:"A plain wedding in a Congregational church. Mrs. Abernathy cried harder than anyone."},
 eleanor:{her:"“I promise never once to be sensible. I promise to drag you to every corner of the world we can afford, and several we can't. And when we're old, I'll race you down the path in Lincoln Park, and I'll win.”",
   mine:w=>[hasNote(w,'runaway')?'“…and we’ll be on that ship together, the first year we can.”':'“…and I’ll fix your bicycle chain whenever it slips.”','“…and I’ll always back the long shot with you.”','“…and I’ll never ask you to stay home.”'],
   wed:"A grand wedding her mother planned and Eleanor ruined, happily, by arriving on a bicycle."},
 vivienne:{her:"“I promise never to perform for you. I promise you the truth, even when it's unflattering, especially then. And every morning, before the world wakes up, I'll walk with you by the lake without my gloves.”",
   mine:w=>[hasNote(w,'rossetti')?'“…and I’ll read you Rossetti whenever the world gets too loud.”':'“…and I’ll always tell you when the soprano is flat.”','“…and you will never have to be a statue again.”','“…and I’ll meet you at the lake every dawn.”'],
   wed:"A Prairie Avenue wedding, the society event of the season. She only smiled once, at you."}
};
const SPECIAL={
 greta:w=>hasNote(w,'bakery')?['Greta’s','The sign went up on a spring morning. She was there at four, as promised.']:null,
 nora:w=>['The ballroom','It was really just the parlor with the furniture pushed back. Nora danced in it anyway, every Saturday night.'],
 clara:w=>hasNote(w,'secret')?['Her own name','C. W. Hale retired. The next article ran under Clara’s own name, and you framed it.']:['The professor','Clara wrote a rebuttal to the professor who said women couldn’t do mathematics. It was published.'],
 eleanor:w=>['Across the sea','You took Eleanor to Europe. She sent her father a postcard from every port, each one more cheerful than the last.'],
 vivienne:w=>hasNote(w,'failing')&&!hasNote(w,'eloped')?['The house on Prairie Avenue','When the railroad shares finally collapsed, you were the one who kept the Ashford house standing.']:['Dawn','Every morning for forty years, you walked by the lake together before the city woke.']
};
