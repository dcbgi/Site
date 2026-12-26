/* A right answer is marked right:1; old scoring gives it e:1.5, others look up her row. */
/* Memory moments: she brings up something she told you before. Only comes up
   once you've heard that fact (whether or not it made it into your notebook).
   The right memory is perfect (and counts as remembering, for courtship);
   getting it wrong is bad. The player has to actually remember. */
const MEM=(key,o)=>({when:w=>hasNote(w,key),...o,opts:o.opts.map(x=>x.right?{...x,req:()=>hasNote(S.women[o.id],key),e:1.5}:x)});
const MEMORY={
 greta:[MEM('brothers',{id:'greta',out:"Greta sighs. “The boys have been at the sugar again.”",txt:"Greta sighs at the sugar bin. “The boys have been at it again.”",opts:[
   {t:'“Fritz and Karl? Again?”',tags:['ask','remembers'],right:1,r:"“Who else.” She almost smiles. “You remember their names.”"},
   {t:'“Your sisters, you mean?”',tags:['ask'],e:-1,r:"“Sisters.” She looks at you flatly. “I have brothers.”"},
   {t:'“Which boys?”',tags:['ask'],e:-1,r:"“Which boys.” She shakes her head."},
   {t:'“Children will be children.”',e:0,r:"“Mm.”"}]})],
 nora:[MEM('hat',{id:'nora',out:"“I walked past the store's front window twice today,” Nora says, and sighs.",txt:"Nora glances at the front window display and away again, too quickly.",opts:[
   {line:'remember_hat',t:'“Still saving for the feathered hat?”',right:1,r:"“Two dollars to go.” She's pleased you noticed."},
   {line:'remember_gloves',t:'“Still saving for those gloves?”',r:"“I SELL gloves.” She rolls her eyes."},
   {line:'see_something',t:'“See something you like?”',r:"“I told you already.” A little cooler."},
   {t:'Say nothing.',r:""}]})],
 clara:[MEM('fossils',{id:'clara',out:1,txt:"Clara turns out her pocket. A smooth gray stone. “Guess where I found it.”",opts:[
   {t:'“On the lakeshore, hunting fossils.”',tags:['charming','remembers'],right:1,r:"“Correct. It's a crinoid stem.” She's delighted."},
   {t:'“In the schoolyard?”',tags:['ask'],e:-1,r:"“The schoolyard is gravel and children.”"},
   {t:'“At the museum?”',tags:['ask'],e:-1,r:"“I don't steal from museums.”"},
   {t:'“I couldn’t say.”',e:0,r:"“Lakeshore. As I told you.”"}]})],
 eleanor:[MEM('bicycle',{id:'eleanor',out:1,txt:"Eleanor has a fresh scrape on her wrist and looks proud of it.",opts:[
   {t:'“Took the bicycle too fast again?”',tags:['ask','remembers'],right:1,r:"“Much too fast.” She laughs. “Worth it.”"},
   {t:'“Fell off a horse?”',tags:['ask'],e:-1,r:"“A horse? I ride a bicycle. Do keep up.”"},
   {t:'“Are you hurt?”',e:0,r:"“Barely.”"},
   {t:'“You should be more careful.”',tags:['charming'],e:-1,r:"“You sound like Papa.”"}]})],
 vivienne:[MEM('music',{id:'vivienne',out:1,txt:"“Mother made me play for her guests again,” Vivienne says.",opts:[
   {t:'“And you heard every wrong note, I suppose.”',tags:['charming','remembers'],right:1,r:"“Seven of them. Mine.” The ghost of a smile."},
   {t:'“How was the singing?”',tags:['ask'],e:-1,r:"“I play piano. I don't sing.”"},
   {t:'“You must have played beautifully.”',tags:['charming'],e:-1,r:"“You know I don't care for praise.”"},
   {t:'“Did they enjoy it?”',e:0,r:"“They talked through it.”"}]})],
 hannah:[MEM('bread',{id:'hannah',txt:"Hannah holds up a store loaf and squeezes it. It doesn't spring back.",opts:[
   {t:'“Like eating a pillow?”',tags:['ask','remembers'],right:1,r:"“Ja! A pillow!” She's thrilled you remembered."},
   {t:'“Better than the German bakery’s?”',tags:['ask'],e:-1,r:"“No. Nothing is.” She frowns at you."},
   {t:'“Looks fine to me.”',tags:['charming'],e:-1,r:"“Then you have eaten too many pillows.”"},
   {t:'Shrug.',e:0,r:""}]})],
 maggie:[MEM('tommy',{id:'maggie',out:1,txt:"“Guess who wants to meet you,” Maggie says.",opts:[
   {t:'“Tommy?”',tags:['ask','remembers'],right:1,r:"“Tommy. Bring a rock. He'll judge you on it.”"},
   {t:'“Your sister?”',tags:['ask'],e:-1,r:"“I've no sister. I've a son. Keep up.”"},
   {t:'“Your husband?”',tags:['ask'],e:-1,r:"Her face goes still. “He's dead. I told you.”"},
   {t:'“Who?”',e:0,r:"“My boy.”"}]})],
 lillian:[MEM('stockyards',{id:'lillian',out:1,txt:"Lillian sniffs the wind off the South Side and goes quiet.",opts:[
   {t:'“Missing the stockyards?”',tags:['ask','remembers'],right:1,r:"“Terribly.” A honk of a laugh. “Don't tell Mother.”"},
   {t:'“Not fond of the smell?”',tags:['ask'],e:-1,r:"“I love the smell. I told you that.”"},
   {t:'“Thinking about philosophy?”',tags:['ask'],e:-1,r:"“...Yes. Of course. Philosophy.”"},
   {t:'Say nothing.',e:0,r:""}]})],
 addie:[MEM('ledger',{id:'addie',out:1,txt:"“Father's books came out a penny short,” Addie says.",opts:[
   {t:'“And you found the penny.”',tags:['charming','remembers'],right:1,r:"“In under an hour.” She's pleased."},
   {t:'“Does the bank keep his books?”',tags:['ask'],e:-1,r:"“I keep his books.”"},
   {t:'“It’s only a penny.”',tags:['charming'],e:-1,r:"“That's what men say before it's a dollar.”"},
   {t:'“Oh?”',e:0,r:"“Found it, of course.”"}]})],
 jo:[MEM('pickles',{id:'jo',txt:"Someone sends a bottle of champagne backstage. Jo looks at it with contempt.",opts:[
   {t:'“Shall I fetch you a jar of pickles instead?”',tags:['ask','remembers'],right:1,r:"“Marry me.” She doesn't mean it. Mostly."},
   {t:'“Shall I open it?”',tags:['ask'],e:-1,r:"“You can drink it. I won't.”"},
   {t:'“A gift from an admirer?”',e:0,r:"“A Johnny.”"},
   {t:'“You must love champagne.”',tags:['charming'],e:-1,r:"“I loathe it. I told you.”"}]})],
 isabel:[MEM('ezekiel',{id:'isabel',out:1,txt:"“He's lame in the off foreleg,” Isabel says. “Only a stone bruise.”",opts:[
   {t:'“Poor Ezekiel.”',tags:['charming','remembers'],right:1,r:"She looks at you a moment longer than usual. “Yes.”"},
   {t:'“Poor Samson.”',tags:['charming'],e:-1,r:"“Ezekiel.”"},
   {t:'“Which horse?”',tags:['ask'],e:-1,r:"“I only ride one.”"},
   {t:'“I’m sorry to hear it.”',e:0,r:""}]})]
};
G_TOPICS.push(...MEMORY.greta);N_TOPICS.push(...MEMORY.nora);C_TOPICS.push(...MEMORY.clara);
E_TOPICS.push(...MEMORY.eleanor);V_TOPICS.push(...MEMORY.vivienne);H_TOPICS.push(...MEMORY.hannah);
M_TOPICS.push(...MEMORY.maggie);L_TOPICS.push(...MEMORY.lillian);A_TOPICS.push(...MEMORY.addie);
J_TOPICS.push(...MEMORY.jo);I_TOPICS.push(...MEMORY.isabel);
