/* Memory moments: she brings up something she told you before. Only comes up
   once you've heard that fact (whether or not it made it into your notebook).
   The right memory is marked right:1 and only offered once you've heard it. The player has to actually remember. */
const MEM=(key,o)=>({when:w=>hasNote(w,key),...o,opts:o.opts.map(x=>x.right?{...x,req:()=>hasNote(S.women[o.id],key)}:x)});
const MEMORY={
 greta:[MEM('brothers',{id:'greta',about:['brothers'],no:[],txt:[{no:['away'],txt:"Greta sighs at the sugar bin. “The boys have been at it again.”"},
   {no:[],txt:"Greta sighs. “The boys have been at the sugar again.”"}],opts:[
   {line:'fritz_and_karl_again',t:'“Fritz and Karl? Again?”',right:1,r:"“Who else.” She almost smiles. “You remember their names.”"},
   {line:'your_sisters_you_mean',t:'“Your sisters, you mean?”',r:"“Sisters.” She looks at you flatly. “I have brothers.”"},
   {line:'which_boys',t:'“Which boys?”',r:"“Which boys.” She shakes her head."},
   {line:'children_will_be_children',t:'“Children will be children.”',r:"“Mm.”"}]})],
 nora:[MEM('hat',{id:'nora',about:['dream'],no:['dawn'],txt:[{no:['away'],txt:"Nora glances at the front window display and away again, too quickly."},
   {no:[],txt:"“I walked past the store's front window twice today,” Nora says, and sighs."}],opts:[
   {line:'remember_hat',t:'“Still saving for the feathered hat?”',right:1,r:"“Two dollars to go.” She's pleased you noticed."},
   {line:'remember_gloves',t:'“Still saving for those gloves?”',r:"“I SELL gloves.” She rolls her eyes."},
   {line:'see_something',t:'“See something you like?”',r:"“I told you already.” A little cooler."},
   {t:'Say nothing.',r:""}]})],
 clara:[MEM('fossils',{id:'clara',about:['rocks'],no:['dance','races','show','opera','alone'],txt:"Clara turns out her pocket. A smooth gray stone. “Guess where I found it.”",opts:[
   {line:'on_the_lakeshore_hunting_fossils',t:'“On the lakeshore, hunting fossils.”',right:1,r:"“Correct. It's a crinoid stem.” She's delighted."},
   {line:'in_the_schoolyard',t:'“In the schoolyard?”',r:"“The schoolyard is gravel and children.”"},
   {line:'at_the_museum',t:'“At the museum?”',r:"“I don't steal from museums.”"},
   {line:'i_couldnt_say',t:'“I couldn’t say.”',r:"“Lakeshore. As I told you.”"}]})],
 eleanor:[MEM('bicycle',{id:'eleanor',about:['dares'],no:[],txt:"Eleanor has a fresh scrape on her wrist and looks proud of it.",opts:[
   {line:'took_the_bicycle_too_fast',t:'“Took the bicycle too fast again?”',right:1,r:"“Much too fast.” She laughs. “Worth it.”"},
   {line:'fell_off_a_horse',t:'“Fell off a horse?”',r:"“A horse? I ride a bicycle. Do keep up.”"},
   {line:'are_you_hurt',t:'“Are you hurt?”',r:"“Barely.”"},
   {line:'you_should_be_more_careful',t:'“You should be more careful.”',r:"“You sound like Papa.”"}]})],
 vivienne:[MEM('music',{id:'vivienne',about:['music','house'],no:[],txt:"“Mother made me play for her guests again,” Vivienne says.",opts:[
   {line:'and_you_heard_every_wrong',t:'“And you heard every wrong note, I suppose.”',right:1,r:"“Seven of them. Mine.” The ghost of a smile."},
   {line:'how_was_the_singing',t:'“How was the singing?”',r:"“I play piano. I don't sing.”"},
   {line:'you_must_have_played_beautifully',t:'“You must have played beautifully.”',r:"“You know I don't care for praise.”"},
   {line:'did_they_enjoy_it',t:'“Did they enjoy it?”',r:"“They talked through it.”"}]})],
 hannah:[MEM('bread',{id:'hannah',about:['home'],no:['away'],txt:"Hannah holds up a store loaf and squeezes it. It doesn't spring back.",opts:[
   {line:'like_eating_a_pillow',t:'“Like eating a pillow?”',right:1,r:"“Ja! A pillow!” She's thrilled you remembered."},
   {line:'better_than_the_german_bakerys',t:'“Better than the German bakery’s?”',r:"“No. Nothing is.” She frowns at you."},
   {line:'looks_fine_to_me',t:'“Looks fine to me.”',r:"“Then you have eaten too many pillows.”"},
   {line:'shrug',t:'Shrug.',r:""}]})],
 maggie:[MEM('tommy',{id:'maggie',about:['tommy'],no:[],txt:"“Guess who wants to meet you,” Maggie says.",opts:[
   {line:'tommy',t:'“Tommy?”',right:1,r:"“Tommy. Bring a rock. He'll judge you on it.”"},
   {line:'your_sister',t:'“Your sister?”',r:"“I've no sister. I've a son. Keep up.”"},
   {line:'your_husband',t:'“Your husband?”',r:"Her face goes still. “He's dead. I told you.”"},
   {line:'who',t:'“Who?”',r:"“My boy.”"}]})],
 lillian:[MEM('stockyards',{id:'lillian',about:['yards'],no:[],txt:[{no:['indoors'],txt:"Lillian sniffs the wind off the South Side and goes quiet."},
   {no:['outdoors','watching','dance'],txt:"The door opens, and lets in the wind off the South Side. Lillian sniffs it and goes quiet."}],opts:[
   {line:'missing_the_stockyards',t:'“Missing the stockyards?”',right:1,r:"“Terribly.” A honk of a laugh. “Don't tell Mother.”"},
   {line:'not_fond_of_the_smell',t:'“Not fond of the smell?”',r:"“I love the smell. I told you that.”"},
   {line:'thinking_about_philosophy',t:'“Thinking about philosophy?”',r:"“...Yes. Of course. Philosophy.”"},
   {line:'say_nothing_2',t:'Say nothing.',r:""}]})],
 addie:[MEM('ledger',{id:'addie',about:['family','sums'],no:[],txt:"“Father's books came out a penny short,” Addie says.",opts:[
   {line:'and_you_found_the_penny',t:'“And you found the penny.”',right:1,r:"“In under an hour.” She's pleased."},
   {line:'does_the_bank_keep_his',t:'“Does the bank keep his books?”',r:"“I keep his books.”"},
   {line:'its_only_a_penny',t:'“It’s only a penny.”',r:"“That's what men say before it's a dollar.”"},
   {line:'oh',t:'“Oh?”',r:"“Found it, of course.”"}]})],
 jo:[MEM('pickles',{id:'jo',about:['men','you'],no:['away'],txt:"Someone sends a bottle of champagne backstage. Jo looks at it with contempt.",opts:[
   {line:'shall_i_fetch_you_a',t:'“Shall I fetch you a jar of pickles instead?”',right:1,r:"“Marry me.” She doesn't mean it. Mostly."},
   {line:'shall_i_open_it',t:'“Shall I open it?”',r:"“You can drink it. I won't.”"},
   {line:'a_gift_from_an_admirer',t:'“A gift from an admirer?”',r:"“A Johnny.”"},
   {line:'you_must_love_champagne',t:'“You must love champagne.”',r:"“I loathe it. I told you.”"}]})],
 isabel:[MEM('ezekiel',{id:'isabel',about:['horses'],no:[],txt:"“He's lame in the off foreleg,” Isabel says. “Only a stone bruise.”",opts:[
   {line:'poor_ezekiel',t:'“Poor Ezekiel.”',right:1,r:"She looks at you a moment longer than usual. “Yes.”"},
   {line:'poor_samson',t:'“Poor Samson.”',r:"“Ezekiel.”"},
   {line:'which_horse',t:'“Which horse?”',r:"“I only ride one.”"},
   {line:'im_sorry_to_hear_it',t:'“I’m sorry to hear it.”',r:""}]})]
};
G_TOPICS.push(...MEMORY.greta);N_TOPICS.push(...MEMORY.nora);C_TOPICS.push(...MEMORY.clara);
E_TOPICS.push(...MEMORY.eleanor);V_TOPICS.push(...MEMORY.vivienne);H_TOPICS.push(...MEMORY.hannah);
M_TOPICS.push(...MEMORY.maggie);L_TOPICS.push(...MEMORY.lillian);A_TOPICS.push(...MEMORY.addie);
J_TOPICS.push(...MEMORY.jo);I_TOPICS.push(...MEMORY.isabel);
