/* ---------- Addie ---------- */
const A_TOPICS=[
 {no:['watching','alone'],about:['heard'],txt:"She's writing in a small red book, smiling grimly. “The Book of Fools,” she says. “Today's entry: a man told me I was ‘very well-spoken.’ He meant it as a compliment.”",opts:[
   {line:'laugh',to:'a',t:'Laugh.',r:"“It's the only way to survive them.”"},
   {line:'whats_wrong_with_that',to:'b',t:'“What’s wrong with that?”',r:"She writes something down. You suspect it's you."},
   {line:'please_tell_me_im_not',to:'a',t:'“Please tell me I’m not in there.”',chk:['hum',12],r:"“Not yet,” she says sweetly. “The day is young.”"},
   {line:'ask_to_hear_more_entries',to:'a',tags:['asks'],note:['foolsbook','Keeps a little red book of foolish things men say to her. Reads from it aloud.'],t:'Ask to hear more entries.',r:"She reads you six. You can't breathe for laughing."}],
  tree:{
   a:{txt:"“There's an index,” says Addie. She shows you. “‘Hats, remarks on.’ ‘Rhythm, natural.’ ‘Some of my best.’ That one runs to four pages.”",opts:[
     {line:'bookindex_f',t:'“What’s under F?”',r:"“‘Father, does he let you,’” she says."},
     {line:'bookindex_why',t:'“Why write them down?”',r:"“So that I don't have to carry them,” says Addie. “They go in, and I shut it. You'd be surprised how well it works.”"},
     {line:'bookindex_blank',t:'“How many pages are left?”',r:"“Six,” she says. “I've ordered another. They gave me a rate.”"}]},
   b:{txt:"“It's the ‘very,’” says Addie. She isn't unkind about it. “He'd got himself ready for something else. I watched him put it away again.”",opts:[
     {line:'thevery_see',t:'“I see it now.”',r:"“Do you?” she says. She looks you over. She crosses something out. “Most people take until ‘spoken.’”"},
     {line:'thevery_in',t:'“Did I just go in?”',chk:['hum',10],r:"“In pencil,” says Addie. “You may appeal.”"},
     {line:'thevery_meant',t:'“But he meant it kindly.”',r:"“They do,” she says. “I've a separate column for it.”"}]}}},
 {when:w=>likes(w,'level6')&&!hasNote(w,'medicine'),no:['watching','dance','dawn'],about:['learning'],txt:[{no:['away'],txt:"A child falls on the bank steps and splits her lip. Addie is there before anyone else, calm and quick, pressing a handkerchief."},
   {no:[],txt:"A child trips and splits her lip. Addie is there before anyone else, calm and quick, pressing a handkerchief."}],opts:[
   {line:'help_hold_the_child_still',to:'a',t:'Help hold the child still.',r:"“Good. Gentle. Just like that.”"},
   {line:'youve_done_that_before',to:'a',t:'“You’ve done that before.”',r:"“Once or twice.” She doesn't look up."},
   {line:'ask_where_she_learned_that',to:'a',tags:['asks'],note:['medicine','Wants to be a doctor. Reads her late brother’s anatomy books at night. Her father doesn’t know.'],t:'Ask where she learned that.',chk:['acu',12],r:"A pause. “My brother's old anatomy books. I want to be a doctor.” She looks at you like she's daring you to laugh."},
   {line:'stand_back_out_of_the',to:'b',t:'Stand back out of the way.',r:"She manages perfectly well without you."}],
  tree:{
   a:{txt:"The child's gone off with a peppermint and a story to tell. Addie is wiping her hands, one finger at a time. They were perfectly steady. They're shaking a bit now.",opts:[
     {line:'steadyhands_hold',t:'Hold them until they stop.',r:"“It's only afterward,” she says. She lets you. “They wait until I'm finished with them. I think that it's very polite.”"},
     {line:'steadyhands_good',t:'“You didn’t rush.”',r:"“You can't,” says Addie. “They watch your face. If you look as though you're late for something, they think that it's for the funeral.”"},
     {line:'steadyhands_fuss',t:'“It was only a split lip.”',r:"“It was all of her lip,” she says."}]},
   b:{txt:"“You may come back now,” says Addie. She's not annoyed. She has got blood on one cuff. “Some people can't look. My brother can't. He faints.”",opts:[
     {line:'comeback_cuff',t:'“Give me the cuff. I’ll find some water.”',r:"You find it. You do it properly, cold, from the back. “Who taught you that?” says Addie. She's looking at you with fresh interest."},
     {line:'comeback_next',t:'“Tell me what to do, next time.”',r:"“Hold the head,” she says at once. “Talk about a dog. Any dog.” She nods. “You'll be good at it.”"},
     {line:'comeback_didnt',t:'“You seemed to have it in hand.”',r:"“I did,” says Addie. “It would've been nice to have two.”"}]}}},
 {when:w=>!hasNote(w,'croquetdate'),no:[],about:['heard'],txt:"“Do you play croquet?” she asks. “Be honest. I've broken a mallet.”",opts:[
   {line:'im_unbeatable',to:'a',t:'“I’m unbeatable.”',chk:['ner',11],r:"“We'll see about that.” A dangerous smile."},
   {line:'never_played',to:'b',t:'“Never played.”',r:"“Good. You'll lose with dignity.”"},
   {line:'croquet_is_for_children',to:'a',t:'“Croquet is for children.”',r:"“Then you'll have no trouble beating me.”"},
   {line:'id_let_you_win',to:'b',t:'“I’d let you win.”',r:w=>hasNote(w,'foolsbook')?"“If you ever do that, you go in the book.”":"“I keep a book of foolish things men say. If you ever do that, you go in it.”"},
   {line:'how_break_mallet',to:'a',tags:['asks'],note:['croquet','Plays croquet ferociously. Broke a mallet over a ball that was out.'],t:'“How do you break a mallet?”',r:"“By being right,” says Addie, “about a ball that was out.”"}],
  tree:{
   a:{txt:"“I should warn you,” says Addie. “I've been asked to leave two church picnics. At one of them I was the TREASURER.”",opts:[
     {line:'twopicnics_did',t:'“What did you do?”',r:"“I won,” she says. “Then I explained how.”"},
     {line:'twopicnics_dollar',t:'“A dollar a hoop.”',chk:['ner',10],r:"She breathes in through her nose. “I don't gamble,” says Addie. “I'd be taking it as income.”"},
     {line:'twopicnics_calm',t:'“It’s only a game.”',r:"“That's what the bishop said,” she says. “From the pond.”"}]},
   b:{txt:"“I'll tell you why I like it,” says Addie. “It's a ball and a hoop. It goes through, or it doesn't. Nobody comes over afterward to tell you that it went through ‘for a girl.’”",opts:[
     {line:'through_fair',t:'“That’d be worth breaking a mallet for.”',r:"“That's what I told the vicar,” she says. She's pleased with you. “It was his mallet.”"},
     {line:'through_teach',t:'“Teach me. Properly. No mercy.”',r:"“You'll cry,” says Addie. Her whole face is lit up. “I'll bring a handkerchief. I'll beat you by eleven.”"},
     {line:'through_serious',t:'“You take it very seriously.”',r:"“I take everything seriously,” she says. “It's how I can tell what's funny.”"}]}}},
 {no:['watching','dance'],about:['music'],txt:[{no:['away'],txt:"She's humming something intricate under her breath while she waits. Church music, maybe."},
   {no:[],txt:"She's humming something intricate under her breath without noticing. Church music, maybe."}],opts:[
   {line:'hum_along',to:'a',t:'Hum along.',r:"She glances at you, amused, and harmonizes."},
   {line:'ask_what_it_is',to:'b',tags:['asks'],note:['music','Sings in her church choir. Hums constantly without noticing.'],t:'Ask what it is.',r:"“Bach. We're doing it on Sunday. Our tenors are a disgrace.”"},
   {line:'name_the_piece',to:'a',t:'Name the piece.',chk:['acu',12],r:"She stops. “Well. Aren't you full of surprises.”"},
   {line:'youre_humming_rather_loudly',to:'b',t:'“You’re humming rather loudly.”',r:"“Am I?” She stops, and doesn't start again."}],
  tree:{
   a:{txt:"“You've done that before,” says Addie. “Who was it? Who taught you to listen?” She's turned right round to look at you.",opts:[
     {line:'taughtlisten_mother',t:'“My mother sang when she washed.”',r:"“So does mine,” she says. “She does the ‘Hallelujah’ with the pots. You learn to come in on the lid.”"},
     {line:'taughtlisten_you',t:'“You did. Just now.”',chk:['cha',11],r:"“That's not possible,” says Addie. She goes back over it in her head. She doesn't seem to want to prove it."},
     {line:'taughtlisten_band',t:'“A man with a barrel organ, and a monkey.”',r:"“That explains your tempo,” she says."}]},
   b:{txt:"“It gets in under the door,” she says. “I'll be doing the butter, and there it is. I was at the bank on Monday, and the teller joined in. We both stopped. Neither of us has mentioned it.”",opts:[
     {line:'tellerjoined_tenor',t:'“Is he any good?”',r:"“He's a tenor,” says Addie. “We need a TENOR.” She'd not thought of it. You can see her having to choose between her choir and her pride. “I'll have to be civil to him,” she says bitterly."},
     {line:'tellerjoined_go',t:'“Go on. Don’t stop for me.”',r:"She looks around. She starts again, very low, at just the place where she'd left off."},
     {line:'tellerjoined_bank',t:'“That’s hardly the place for it.”',r:"“No,” she says. “It never is.”"}]}}},
 {when:w=>likes(w,'level5'),no:[],about:['heard','you'],txt:[{no:['away'],txt:"As you walk her to the corner, a man on the sidewalk stares at the two of you and mutters something ugly."},
   {no:['indoors','alone','races'],txt:"As the two of you walk, a man on the sidewalk stares and mutters something ugly."}],opts:[
   {line:'say_something_back_to_him',to:'a',t:'Say something back to him.',chk:['ner',12],r:"She puts a hand on your arm. “Not worth it. But thank you.”"},
   {line:'keep_walking_keep_talking_to',to:'b',t:'Keep walking. Keep talking to her.',r:"She lets out a breath. “Good. That's exactly right.”"},
   {line:'let_go_of_her_arm',to:'b',t:'Let go of her arm.',r:"She notices. She says nothing at all."},
   {line:'ask_her_if_shes_all',to:'a',tags:['asks'],note:['stares','People stare when we walk together. She watches how I handle it.'],t:'Ask her if she’s all right.',r:"“I've had worse. I'll have worse again. Walk.”"}],
  tree:{
   a:{txt:"She's walking a little faster than she was. “I'll tell you the rule,” says Addie. “It's one block. I can be as angry as I like for one block. Then I have to put it down. I've got things to carry.”",opts:[
     {line:'oneblock_block',t:'Walk the block with her. Don’t talk.',r:"At the corner she stops. She shuts her eyes, and opens them. “There,” she says. She takes your arm. She'd let go of it. “That was a good block.”"},
     {line:'oneblock_two',t:'“Take two. I’m in no hurry.”',r:"It gets a laugh, which it wasn't expecting. “I'd get to like it,” says Addie. But she takes the two."},
     {line:'oneblock_forget',t:'“Don’t let it upset you.”',r:"“I have it down to a block,” she says. “I thought that was rather good.”"}]},
   b:{txt:"She looks straight ahead. “You'll get that,” says Addie. “If you go on walking with me. It won't be every day. It'll be on the good ones, mostly.” It isn't a question, and she's listening very hard.",opts:[
     {line:'goodones_on',t:'“Then we’ll have had a good one.”',chk:['cha',11],r:"She walks ten or twelve steps before she can say anything. “I'm going to write that down,” says Addie."},
     {line:'goodones_know',t:'“I know.”',r:"That's all. She lets go of the breath. She'd wanted it short."},
     {line:'goodones_people',t:'“People will come around.”',r:"“Around what?” she says."}]}}},
 {no:[],about:['sums','family'],txt:"“We own a hundred and forty-four spoons,” says Addie. “On Saturday I counted a hundred and forty-three.” She lets that sit. “I haven't slept.”",opts:[
   {line:'onespoon_where',to:'a',t:'“Where did you see it last?”',r:"“In the hand of a judge,” she says. “He was eating trifle.”"},
   {line:'onespoon_one',to:'b',t:'“It’s one spoon.”',r:"“That's what whoever has it is counting on,” says Addie."},
   {line:'onespoon_count',to:'a',t:'“Did you count again?”',r:"“Four times,” she says. “Then I had Mother count. Then I counted Mother.”"},
   {line:'onespoon_mind',to:'b',tags:['asks'],note:['spoons','Counts all 144 spoons after every job. If one goes missing, her father’s name goes with it.'],t:'“Why does it bother you so much?”',r:"“Because they'll say we lost it,” says Addie. “They won't say he took it.”"}],
  tree:{
   a:{txt:"“I have it down to three men,” she says. “A judge, a colonel, and a man who sells pianos. All three put a hand in a pocket on the way out.”",opts:[
     {line:'threemen_judge',to:'a2',t:'“It’s the judge.”',chk:['hum',10],r:"“Why?” says Addie. “He sentences people for it. He’d know how.” She writes that down."},
     {line:'threemen_ask',to:'a2',t:'“What if you simply asked?”',r:"“I can't ask a judge for a spoon,” she says. She looks as though she'd like to hear someone tell her that she could."},
     {line:'threemen_buy',to:'z',t:'“Just buy another one.”',r:"“Then we'd have a hundred and forty-four,” says Addie, “and he'd still have ours.”"}]},
   b:{about:['family'],txt:"“When Father started, he had eleven spoons,” she says. “They were borrowed. He washed them between the soup and the pudding, and hoped nobody'd noticed the wait. He bought these a dozen at a time. It took nine years.”",opts:[
     {line:'elevenspoons_father',to:'b2',t:'“Does he know there’s one gone?”',r:"“He knows,” says Addie. “He said, ‘It's only a spoon, Adelaide.’ Then he went down and counted them himself.”"},
     {line:'elevenspoons_nine',to:'b2',t:'“Nine years. That’s a man who can wait.”',r:"“He'd like that,” she says. “People tell him that he's lucky.”"},
     {line:'elevenspoons_more',to:'z',t:'“He has plenty of them now.”',r:"“He has a hundred and forty-three,” says Addie."}]},
   a2:{txt:"“I drafted a note,” she says. “‘Dear Judge. It seems one of our spoons went home with you by accident.’ I've been two days on ‘by accident.’”",opts:[
     {line:'byaccident_leave',to:'z',t:'“Leave it in. He’ll know.”',chk:['acu',10],r:"“He will, won't he?” says Addie. She reads it over. She's beginning to enjoy it."},
     {line:'byaccident_hand',to:'z',t:'“I’ll carry it over for you.”',r:"“No,” she says. “I'll carry it. You can stand at the gate.” She thinks. “Stand where he can see you.”"}]},
   b2:{txt:"“I learned to count on those,” says Addie. “I was four. Father laid them out on the kitchen table and I touched every one. If I got it right I had a taste of the frosting.” She shakes her head. “I've never got anything wrong since. It's the frosting.”",opts:[
     {line:'learnedcount_march',to:'z',t:'“I’d have started with the frosting.”',chk:['hum',11],r:"She points at you with the pencil. “That's why they don't give you the ledger,” she says. Her mouth isn't quite straight."},
     {line:'learnedcount_you',to:'z',t:'“So that’s what the spoon is.”',r:"She doesn't answer right off. “Yes,” says Addie. “I suppose I'm looking for more than a spoon.”"}]},
   z:{about:['sums'],txt:"“I'll find it,” says Addie. “I'm only telling you so that somebody knows why I'm short with people.”",opts:[
     {line:'shortpeople_look',t:'“I’ll check every spoon I’m given.”',r:"“Look at the back of the handle,” she says. “There's an M.” She's quite serious."},
     {line:'shortpeople_were',t:'“Were you short with me?”',r:"“I was brief,” says Addie. “You'd know if I was short.”"},
     {line:'shortpeople_sleep',t:'“Sleep tonight. It’ll be just as lost in the morning.”',r:"“That's sound,” she says. She sounds surprised. “That's perfectly sound.”"}]}}},
 {no:[],about:['heard','family'],txt:"“We did the Whitlock wedding,” says Addie. “Four hundred covers. The bride's mother told me I'd been ‘a treasure.’ Then she showed me out through the coal cellar.”",opts:[
   {line:'coalcellar_say',to:'b',t:'“What did you say?”',r:"“I said, ‘Thank you, the invoice is on the piano,’” she says."},
   {line:'coalcellar_angry',to:'a',t:'“You must have been furious.”',r:"“I was busy,” says Addie. “I was furious on Sunday. I'd set aside the afternoon.”"},
   {line:'coalcellar_know',to:'a',t:'“She may not have thought.”',r:"“No,” she says. “She didn't. That's the trouble with it.”"},
   {line:'coalcellar_door',to:'b',tags:['asks'],note:['greendoor','Her father paints their front door green every spring.'],t:'“Which door do you use at home?”',r:"It surprises her. “The front,” says Addie. “Father had it painted green. He repaints it every spring whether it wants it or not.”"}],
  tree:{
   a:{txt:"“I know every back stair on Prairie Avenue,” she says. “I know who has mice. I know who waters the wine. There's a woman who hasn't spoken to her husband since the Fire. They pass notes with the fish.”",opts:[
     {line:'backstairs2_book',to:'a2',t:'“You could ruin them all.”',r:"“By Thursday,” says Addie. “I've costed it. I'd lose eleven good clients.”"},
     {line:'backstairs2_never',to:'a2',t:'“And you’ve never told.”',r:"“It's what they pay for,” she says. “They think that it's the duck.”"},
     {line:'backstairs2_who',to:'z',t:'“Who waters the wine?”',r:"“You see?” says Addie. “That's how it starts.” She won't say another word about it."}]},
   b:{about:['family'],txt:"“Father says, ‘Let them have the door, we'll have the deposit,’” says Addie. “He's sent two of us to school on coal cellars.” She squares up her gloves. “I know he's right. I'd still like the door.”",opts:[
     {line:'likethedoor_both',to:'b2',t:'“You should have both.”',r:"“I've put it in the five-year plan,” she says. There's a five-year plan."},
     {line:'likethedoor_does',to:'b2',t:'“Does he mind it, do you think?”',r:"She considers that for some time. “He whistles,” says Addie. “When we come up the steps. I'd always thought that he was happy.”"},
     {line:'likethedoor_money',to:'z',t:'“The deposit’s what counts.”',r:"“So I'm told,” she says. “By people who came in the front.”"}]},
   a2:{txt:"“There's a girl in the Whitlocks' scullery,” says Addie. “Twelve years old. She watched me do the bill. She said, ‘They let you write it DOWN?’ I gave her my pencil.”",opts:[
     {line:'scullerygirl_more',to:'z',t:'“You gave her more than that.”',r:"“It was a good pencil,” she says. She's looking at the end of her glove. “I've been back since. I told them that I'd left a tray.”"},
     {line:'scullerygirl_paper',to:'z',t:'“She’ll need paper.”',r:"Addie stops where she is. “I gave her a pencil and no PAPER,” she says. She's appalled. She writes it down, and underlines it twice."}]},
   b2:{txt:"“When I'm old,” says Addie, “I'm going to give a dinner. Everyone comes in by the front. The Whitlocks can come. I'll do the seating myself.” Her eyes are very bright. “I've done the seating.”",opts:[
     {line:'doneseating_where',to:'z',t:'“Where’ve you put the Whitlocks?”',r:"“By the coal,” she says. It's out before she can stop it. She has to hold on to you."},
     {line:'doneseating_me',to:'z',t:'“Is there room for one more?”',chk:['cha',11],r:"“You're on my left,” says Addie. Then she hears it, and she gets very interested in her gloves."}]},
   z:{about:['heard'],txt:"“Do you want to know what Mrs. Whitlock wrote on the check?” says Addie. “‘For the help.’ Four hundred covers, and a swan.”",opts:[
     {line:'forthehelp_swan',t:'“Was the swan good?”',r:"“It was magnificent,” she says. “It had a better evening than I did.”"},
     {line:'forthehelp_cash',t:'“Did it clear?”',r:"“By ten o'clock Monday,” says Addie. She's smiling in spite of herself. “I stood there.”"},
     {line:'forthehelp_name',t:'“It should have said ‘Miss Monroe.’”',r:"“Yes,” she says. She doesn't make anything clever out of it. “It should.”"}]}}},
 {no:['watching','dance'],about:['music'],txt:"“I sing alto,” says Addie. “No one leaves a church humming the alto. But take us out, and you'd all go home feeling that something was wrong, and blame the sermon.”",opts:[
   {line:'singalto_hear',to:'a',t:'“I’d know it was you who’d gone.”',r:"“You would not,” she says. She gives you a sharp look, to see if you might."},
   {line:'singalto_solo',to:'b',tags:['asks'],note:['altosolo','Sings alto. Had the solo once, and doesn’t speak of the high note.'],t:'“Don’t you ever want the solo?”',r:"“I've had it,” says Addie. “I was nineteen. I was very good.” She adds, in fairness: “I was very good up to the high note.”"},
   {line:'singalto_sermon',to:'a',t:'“I’ve always blamed the sermon.”',r:"“So does Mother,” she says. “She brings a peppermint for every ten minutes. Last week she ran out.”"},
   {line:'singalto_tune',to:'b',t:'“I like to hear the tune.”',r:"“Everybody does,” says Addie. “That's why there are nineteen sopranos.”"}],
  tree:{
   a:{txt:"“The choir's the only place I don't count,” she says. “I do count. There's nothing in it BUT counting. But it isn't me that's doing it.” She frowns. “I'm explaining this badly.”",opts:[
     {line:'notcount_no',to:'a2',t:'“No. It carries you.”',r:"“Yes,” says Addie. She looks at you for a while. “For about eleven minutes a week.”"},
     {line:'notcount_more',to:'a2',t:'“Only once a week?”',r:"“And in the pantry,” she says. “There's a good echo off the hams.”"},
     {line:'notcount_bad',to:'z',t:'“You are, a bit.”',r:"“Then I'll put it in a table,” says Addie."}]},
   b:{txt:"“The one time they gave me the tune, it went up,” she says, “and I went up after it, and we didn't meet. There was a silence. Two hundred people were sorry for me at once. I'd sooner they'd thrown something.”",opts:[
     {line:'notmeet_then',to:'b2',t:'“What did you do?”',r:"“I finished the verse,” says Addie. “What else is there? There were three more.”"},
     {line:'notmeet_throw',to:'b2',t:'“What would you have had them throw?”',r:"“Bread,” she says at once. “It was before lunch.”"},
     {line:'notmeet_small',to:'z',t:'“I’m sure no one remembers.”',r:"“Mrs. Tull remembers,” says Addie. “She'll be ninety, and she'll remember. She'll have forgotten her own name.”"}]},
   a2:{txt:"“You should come and hear it,” says Addie. She says it quite offhandedly. She's straightened her cuffs twice. “I don't mean that you should come to church. I mean that you should come and hear it.”",opts:[
     {line:'comehear_where',to:'z',t:'“Where should I sit?”',r:"“On the left,” she says. “Four rows back. You'd be able to pick me out from there.” She's plainly tried it."},
     {line:'comehear_stares',to:'z',t:'“Will they mind me there?”',r:"“Some will,” says Addie. “Mrs. Tull will lend you a hymnbook, and look at your shoes. You'll live.” She likes it that you asked first."}]},
   b2:{txt:"“I took it again last spring,” she says. “In the empty church. I got the janitor to sit at the back. I hit it. He said, ‘Very nice, miss, I have to lock up.’” She folds her hands. “So that's on record.”",opts:[
     {line:'janitor_count',to:'z',t:'“It counts. There was a witness.”',r:"“That's what I say,” says Addie. “He signed for it.” He did, too. She has it at home."},
     {line:'janitor_glad',to:'z',t:'“I wish I’d been the janitor.”',chk:['cha',11],r:"She was going to be dry about that. She doesn't manage it. “I'd have wished it, too,” says Addie. “If I'd known.”"}]},
   z:{about:['music','you'],txt:"She's started to hum. It's Bach. She's got the alto going, and she looks at you, and lifts one eyebrow. There's a line missing, and she'd like to know what you mean to do about it.",opts:[
     {line:'linemissing_tune',t:'Take the tune.',chk:['ner',10],r:"You get most of it. She fits herself in under you, wherever you wander. “You're flat,” she says at the end. “You're a nice kind of flat.”"},
     {line:'linemissing_drum',t:'Beat time with your foot.',r:"She has to go faster to keep up. Bach has never been so brisk. “He'd have had you arrested,” says Addie, out of breath."},
     {line:'linemissing_listen',t:'Just listen.',r:"She raises the other eyebrow, and goes on alone. She shuts her eyes at the good part."}]}}},
 {no:['dawn'],about:['you','family'],txt:"“My aunt has found me a dentist,” says Addie. “That makes five. There was a minister, a minister, a widower with a farm, and a man who'd invented a hat.”",opts:[
   {line:'adentist_hat',to:'a',t:'“What did the hat do?”',r:"“It opened,” she says. “It was meant to keep an umbrella in. It opened during grace.”"},
   {line:'adentist_what',to:'b',t:'“What’s wrong with the dentist?”',r:"“Nothing whatever,” says Addie. “I've been through him twice.”"},
   {line:'adentist_you',to:'b',tags:['asks'],note:['fivemen','Her aunt has found her five suitors so far. One had invented a hat.'],t:'“And what are you looking for?”',r:"“My aunt has never asked that,” she says. “She asks what I'm waiting for. It isn't the same thing at all.”"},
   {line:'adentist_go',to:'a',t:'“Is he rich?”',r:"“He's comfortable,” says Addie. “He said it four times. I began to feel that he wasn't.”"}],
  tree:{
   a:{txt:"“My aunt writes them up,” says Addie. “I found the page. ‘Clean. Steady. Own teeth.’” She pauses. “That was before the dentist. She's very excited about the teeth.”",opts:[
     {line:'ownteeth_mine',to:'a2',t:'“I’ve my own teeth.”',r:"“I'd noticed,” she says. She'd like that back. “They're in the record.”"},
     {line:'ownteeth_you',to:'a2',t:'“What did she write about you?”',r:"“‘Good figure. Reads,’” says Addie. “She'd underlined ‘Reads.’ It wasn't a compliment.”"},
     {line:'ownteeth_steady',to:'z',t:'“Steady’s not a bad thing.”',r:"“No,” she says. “It's an excellent thing in a table.”"}]},
   b:{txt:"“The dentist was kind,” says Addie. “He listened. He said that it was wonderful I'd ‘kept busy.’ He said that I'd be able to stop, now.” She smooths the page. “I've been thinking about that ‘now.’”",opts:[
     {line:'ableto_stop',to:'b2',t:'“Stop what?”',r:"“That's what I said!” says Addie. “He looked around the room, as though it'd be lying there.”"},
     {line:'ableto_meant',to:'b2',t:'“Did you tell him?”',r:"“I showed him the ledger,” she says. “He said, ‘What pretty handwriting.’”"},
     {line:'ableto_rest',to:'z',t:'“You do work very hard.”',r:"“I do,” says Addie. “I like it.” She waits a moment for you to catch up."}]},
   a2:{txt:"“She isn't a silly woman,” says Addie. “She buried a husband at thirty, and ran a boardinghouse, and she's never owed a cent. She only wants me to have somebody to be tired with.” She clears her throat. “That's how she puts it.”",opts:[
     {line:'tiredwith_good',to:'z',t:'“That’s the best reason I’ve heard.”',r:"“It's an unfair one,” she says. “I'd prepared for all the others.”"},
     {line:'tiredwith_now',to:'z',t:'“How tired are you?”',chk:['cha',11],r:"She opens her mouth to say that she's fine. “About a seven,” says Addie. “It was a nine this morning.” She doesn't say what changed."}]},
   b2:{txt:"“I'd have been so WELL looked after,” she says. “I saw the whole of it. A clean house, a kind man, and me at the window with nothing to add up.” She gives a small shiver. “I went home and did next year's flour.”",opts:[
     {line:'nextflour_how',to:'z',t:'“How’s next year’s flour?”',r:"“Up four percent,” says Addie. “Nobody's EVER asked me that.”"},
     {line:'nextflour_window',to:'z',t:'“You’d have broken the window.”',r:"“By February,” she says. “I'd have sent him the bill.”"}]},
   z:{about:['you'],txt:"“My aunt's coming on Sunday,” says Addie. “She'll ask me if there's anyone.” She gets out the red book, turns to a clean page and looks at it. “I like to have my answers ready.”",opts:[
     {line:'haveanswers_yes',t:'“Tell her there’s someone, and he’s never invented a hat.”',r:"“She'll want that in writing,” says Addie. She writes it in very small letters, and shuts the book on it."},
     {line:'haveanswers_teeth',t:'“Tell her yes.”',r:"“She'd have the banns read,” says Addie. “She'd do it herself, from the back.”"},
     {line:'haveanswers_time',t:'“Tell her you’re still doing the sums.”',r:"“I am,” she says. She sounds relieved to be able to say so. “I'm being very careful with them.”"}]}}},
 {no:['watching','dance'],about:['heard'],txt:"Addie unfolds a very small piece of newspaper. “I write to the Tribune,” she says. “Fourteen letters. They've printed one. It's signed ‘A. Monroe.’ They addressed the reply to ‘Dear Sir.’”",opts:[
   {line:'dearsir_about',to:'b',tags:['asks'],note:['dearsir','Writes letters to the Tribune about streetlamps. They answered ‘Dear Sir.’'],t:'“What was it about?”',r:"“Streetlamps,” says Addie. “There are nine on Prairie Avenue.”"},
   {line:'dearsir_sir',to:'a',t:'“Did you put them right?”',r:"“I did not,” she says. “They'd listened to him. I didn't want to get him in trouble.”"},
   {line:'dearsir_proud',to:'b',t:'“You’re in the Tribune!”',r:"“Page eleven,” says Addie. “Beneath a corset.” She folds it up along the same creases, very exactly."},
   {line:'dearsir_bother',to:'a',t:'“Does anybody read those?”',r:"“You've met one,” she says. “She reads all of them. She knows who's lonely.”"}],
  tree:{
   a:{txt:"“I've grown quite attached to him,” says Addie. “A. Monroe. He's fifty. He has a waistcoat. When he says a thing's a disgrace, they send out a man to look at it.”",opts:[
     {line:'amonroe_meet',to:'a2',t:'“I’d like to shake his hand.”',r:"She thinks it over, and holds it out. “How do you do,” says Addie, in a very deep voice."},
     {line:'amonroe_her',to:'a2',t:'“I’d sooner they’d listened to her.”',r:"“So would she,” she says. She says it very lightly. You both let it stay there a minute."},
     {line:'amonroe_clever',to:'z',t:'“That’s a clever trick.”',r:"“It isn't a trick,” says Addie. “It's my initial.”"}]},
   b:{txt:"“I asked for a streetlamp,” she says. “There's one on our whole street, and it's outside the saloon. So they came. Two men and a cart. They looked at the street, and they looked at who lived in it, and they put the lamp up on the next one over.” She doesn't raise her voice. “I've written again.”",opts:[
     {line:'nextover_how',to:'b2',t:'“How many times?”',r:"“Six about the lamp,” says Addie. “I vary the adjectives.”"},
     {line:'nextover_what',to:'b2',t:'“What can I do?”',r:"“You could sign one,” she says. She says it slowly, as if it had only now come up in the total. “You could sign one with your address.”"},
     {line:'nextover_way',to:'z',t:'“That’s just how the city is.”',r:"“Yes,” says Addie. “That was the letter.”"}]},
   a2:{txt:"“When I was nine I wrote to the governor,” says Addie. “I said that the stairs at my school were unsafe. I signed that one with my whole name, and my age. He sent a carpenter.” She turns the pencil around. “I've thought about that carpenter a good deal.”",opts:[
     {line:'thecarpenter_sign',to:'z',t:'“Sign the next one with your whole name.”',chk:['ner',10],r:"She looks at the page. She writes it out: ‘Adelaide Ruth Monroe.’ It goes right across. “It takes up more room than he does,” says Addie."},
     {line:'thecarpenter_nine',to:'z',t:'“I’d have been scared of you at nine.”',r:"“Everybody was,” she says. “I had a RULER.”"}]},
   b2:{txt:"“People ask if I get tired of it,” says Addie. “I do. I got tired of it in 1883. I write them on Thursdays, whether I'm tired or not. It isn't as if somebody else is going to come in and do them.”",opts:[
     {line:'likedishes_dry',to:'z',t:'“I’ll do them with you.”',r:"She's quiet long enough that you wonder if you've said it wrong. “Thursday,” says Addie. “Seven o'clock. Bring a stamp.”"},
     {line:'likedishes_adj',to:'z',t:'“What will you call them this Thursday?”',chk:['acu',10],r:"“‘Benighted,’” she says. “It's a pun. They won't get it. That one's for me.”"}]},
   z:{txt:"“Read this,” says Addie. She gives you number fifteen. It's about a streetlamp, and the street it should have gone on. She watches you all the way down the page. “Well? Be exact.”",opts:[
     {line:'numberfifteen_true',t:'“The second paragraph’s better than the first. Start there.”',chk:['acu',11],r:"She snatches it back. She reads it. She draws one line, straight through paragraph one. “I hate that you're right,” says Addie, delighted."},
     {line:'numberfifteen_good',t:'“I’d put up a lamp.”',r:"“You'd put it in the right STREET,” she says. That seems to settle something for her."},
     {line:'numberfifteen_nice',t:'“It’s very good.”',r:"“Is it?” says Addie. She'd been hoping for a mistake."}]}}},
 {no:[],about:['family'],txt:"“Do you know what I did yesterday?” says Addie. “Nothing. Mother made me. I took an afternoon off.” She sits very straight. “It was extremely difficult.”",opts:[
   {line:'tookafternoon_how',to:'a',t:'“How long did you last?”',r:"“Forty minutes,” she says. “Then I found something that needed doing.”"},
   {line:'tookafternoon_why',to:'b',tags:['asks'],note:['afternoonoff','Was made to take an afternoon off. She alphabetized the spices.'],t:'“What’s hard about it?”',r:"“I kept hearing things not get done,” says Addie."},
   {line:'tookafternoon_earn',to:'b',t:'“You’d earned it.”',r:"“That's what I told myself,” she says. “I asked to see the figures.”"},
   {line:'tookafternoon_lazy',to:'a',t:'“It’d do you good to do it more.”',r:"“So would cod-liver oil,” says Addie."}],
  tree:{
   a:{txt:"“I lasted until I saw the spices. I put them in alphabetical order,” she says. “I got as far as cardamom. Then Mother came in and sat down on the flour bin, and looked at me. She said, ‘Baby, who's chasing you?’” Addie looks at her hands. “I said that nobody was. Then I went on and did the cloves.”",opts:[
     {line:'whoschasing_who',to:'a2',t:'“Who is?”',r:"“I don't know,” says Addie. “I've never looked round. I thought that was how you stayed ahead.”"},
     {line:'whoschasing_cloves',to:'a2',t:'“How were the cloves?”',r:"“In order,” she says. You see her shoulders come down an inch. “Thank you.”"},
     {line:'whoschasing_mother',to:'z',t:'“Your mother has a point.”',r:"“She usually does,” says Addie. “She keeps it under the pie.”"}]},
   b:{txt:"“If I stop,” she says, “I notice that the ceiling wants painting. And then it's the whole house, and then it's Cook County.” She sighs. “I could see all the way to Springfield, from that chair.”",opts:[
     {line:'tospringfield_what',to:'b2',t:'“What was in Springfield?”',r:"“A drawer,” says Addie. “I'm sure of it. It'd be full of letters nobody'd opened.”"},
     {line:'tospringfield_chair',to:'b2',t:'“You want a chair that faces the other way.”',chk:['hum',11],r:"She laughs, short and surprised. “What's the other way?” she says. “Lake,” you tell her. “It doesn’t need painting.”"},
     {line:'tospringfield_can',to:'z',t:'“You can’t fix all of it.”',r:"“I know,” she says. “I'd just like to have it on a list.”"}]},
   a2:{txt:"“They were slaves, my mother and father,” says Addie. “Father until he was sixteen. Mother until she was eleven. She couldn't sit down until she was told. So now she sits down whenever she likes. She does it with such STYLE.” She stops. “And I can't sit for forty minutes. I ought to be ashamed.”",opts:[
     {line:'whenshelikes_no',to:'z',t:'“She wasn’t scolding you. She was offering you the seat.”',r:"She turns away, and you think that you've got it wrong. She's looking for her handkerchief. “Yes,” says Addie, with her back to you. “That's exactly what it was.”"},
     {line:'whenshelikes_mother',to:'z',t:'“I like your mother more every time you talk.”',r:"“She'll want to know what you'd like on Sunday,” she says, not very steadily. “Say ‘pie.’ Don't say which.”"}]},
   b2:{txt:"“I'll tell you what I did like,” says Addie. “At about four o'clock the sun came in on the floor, and it got as far as my foot. I watched it get there. It took nineteen minutes.” She seems to be confessing to something.",opts:[
     {line:'nineteenminutes_same',to:'z',t:'“Then you did nothing for nineteen minutes.”',r:"She counts back. “I DID,” she says. “I did it by accident!”"},
     {line:'nineteenminutes_foot',to:'z',t:'“How was it when it got there?”',r:"“Warm,” says Addie. That's all. She looks at the place on her boot."}]},
   z:{about:['family','you'],txt:"“I'm to do it again next week,” she says. “Mother's written it on the calendar. In ink.”",opts:[
     {line:'inink_with',t:'“Do it with me. I’m very good at nothing.”',r:"“Do you have references?” says Addie. But she's got her own calendar out."},
     {line:'inink_spices',t:'“You’ll find something to put in order.”',r:"“Not the hymnbooks,” she says, too quickly. “Don't tell her.”"},
     {line:'inink_good',t:'“Good. She’s right to.”',r:"Addie lets out a breath. “I know she is,” she says. “I'll need a cushion.”"}]}}},
 {no:['dawn'],about:['heard'],txt:"“I rode the State Street car today,” says Addie. “It was full. There was one seat empty, and it was next to me. Six people stood.” She turns a page. “I put my hat on it. It had a lovely ride.”",opts:[
   {line:'hatride_hat',to:'a',t:'“Did it pay a fare?”',chk:['hum',10],r:"“It offered,” she says. “The conductor wouldn't take it.” Her mouth has gone in at one corner."},
   {line:'hatride_often',to:'b',tags:['asks'],note:['emptyseat','People will stand on a streetcar sooner than sit next to her. She puts her hat on the seat.'],t:'“How often does that happen?”',r:"“I stopped counting,” says Addie. You look at her. “Four times a week,” she says."},
   {line:'hatride_sure',to:'a',t:'“Maybe they liked to stand.”',r:"“For nineteen blocks,” she says pleasantly. “In the rain.”"},
   {line:'hatride_sit',to:'b',t:'“I wish I’d been on it.”',r:"“Do you?” says Addie. “You'd have been looked at.” “I’ve been looked at.” “Not like that,” she says. She's thinking about it, though."}],
  tree:{
   a:{txt:"“It's all quite legal,” she says. “I may sit where I please. It's been the law in Illinois for a while now. I carry a copy. I've never once had to take it out. They can see the corner of it.”",opts:[
     {line:'thecorner_see',to:'a2',t:'“May I see it?”',r:"She unfolds it. It's been read a great many times. She's put a very small check mark beside the word ‘equal.’ “I was proofreading,” says Addie."},
     {line:'thecorner_corner',to:'a2',t:'“It’s a well-behaved corner.”',r:"“I iron it,” she says."},
     {line:'thecorner_then',to:'z',t:'“Then it’s all settled, isn’t it?”',r:"“It's all printed,” says Addie."}]},
   b:{txt:"“What gets me is their faces,” says Addie. “They don't look wicked. They look like people who can't quite think why they're standing. One of them had a cane.” She shakes her head. “I nearly told him to sit down. I felt sorry for his KNEE.”",opts:[
     {line:'hisknee_did',to:'b2',t:'“What stopped you?”',r:"“He'd have had to thank me,” she says. “Or he'd have had to not. I didn't want to know which one.”"},
     {line:'hisknee_book',to:'b2',t:'“Did he go in the book?”',r:"“They don't fit,” says Addie. “It's only a small book. You have to have said something.”"},
     {line:'hisknee_soft',to:'z',t:'“You’re too good.”',r:"“I'm not good,” she says. “I was sitting down.”"}]},
   a2:{about:['family','heard'],txt:"“Father was thrown off one in '66,” says Addie. “He had on his wedding suit. He got up, and he brushed it off, and he walked. It was four miles. He says that he's never been late for anything since.” She pushes the paper back down into her bag. “So I ride. I ride when I could walk. It costs me a nickel each time and I think of it as interest.”",opts:[
     {line:'asinterest_ride',to:'z',t:'“I’ll stand you the nickel, if I can ride along.”',chk:['ner',10],r:"“You may pay your own,” says Addie. “You may sit next to me. I'll move the hat.”"},
     {line:'asinterest_owed',to:'z',t:'“How much are they up to?”',r:"She doesn't need to work it out. “With compounding?” she says. “They could give me the line.”"}]},
   b2:{txt:"“A child sat next to me, once,” she says. “She was about five. She'd just climbed up. She told me about her cat, all the way to Madison Street. Then her mother saw.” She's quiet. “I never did find out if it had the kittens.”",opts:[
     {line:'thekittens_did',to:'z',t:'“It had five. One’s orange.”',chk:['cha',11],r:"“You can't know that,” says Addie. Her voice isn't right. “No,” you say. She thinks it through. “Six,” she says. “There'd be a small one.”"},
     {line:'thekittens_her',to:'z',t:'“She’ll remember you.”',r:"“Do you think so?” says Addie. “I'd like that. I'd like to be somebody's lady on the streetcar.”"}]},
   z:{about:['heard','you'],txt:"“Well,” says Addie. “I'm back on it tomorrow. It's the same conductor. We nod.”",opts:[
     {line:'wenod_ride',t:'“I’m going that way.”',r:"“You are not,” she says. “You live west.” She looks at you hard. “It's the front car,” says Addie. “I like the window.”"},
     {line:'wenod_hat',t:'“Give my regards to the hat.”',r:"“He'll be flattered,” she says. “He doesn't meet many people.”"},
     {line:'wenod_nod',t:'“What does the nod say?”',r:"“‘You again,’” says Addie. She considers. “I think that lately it's been, ‘Good evening.’”"}]}}},
 {no:['watching','dance','races','alone'],about:['family','sums'],txt:"“Father's handwriting,” says Addie. She has a bill of sale up against the light. “This is either ‘forty hams’ or ‘pray for us.’”",opts:[
   {line:'fortyhams_look',to:'a',t:'“Let me try.”',r:"You try. “‘Party in May,’” you say. She takes it back and looks. “Oh, no,” says Addie. “It might be. It's JUNE.”"},
   {line:'fortyhams_both',to:'a',t:'“With forty hams, it could be both.”',chk:['hum',10],r:"She puts the paper over her face. “Don't,” she says, from behind it. “I'm doing the QUARTER.”"},
   {line:'fortyhams_say',to:'b',tags:['asks'],note:['father_hand','Her father taught himself to write at thirty. She’s the only one who can read it.'],t:'“Can’t you ask him?”',r:"“I could,” says Addie. “He'd say, ‘What does it look like?’ And he'd be hurt.”"},
   {line:'fortyhams_should',to:'b',t:'“He ought to learn to write clearly.”',r:"“He learned at thirty,” she says. “In a kitchen. After work.” There's no edge on it. She only thinks that you should know."}],
  tree:{
   a:{txt:"“He writes on everything,” she says. “Butcher paper. A cuff. I had a whole Christmas on an egg.” She has the egg. She blew it out and she kept it. It's filed.",opts:[
     {line:'onanegg_under',to:'a2',t:'“Filed under what?”',r:"“‘Fragile,’” says Addie. “There's only the one thing in it.”"},
     {line:'onanegg_kept',to:'a2',t:'“You kept it.”',r:"“It's a record,” she says. You wait. “It says ‘ask Addie’ on the back,” says Addie. “I was fifteen.”"},
     {line:'onanegg_paper',to:'z',t:'“Someone should buy that man a notebook.”',r:"“He has thirty,” she says. “He's saving them.”"}]},
   b:{txt:"“He won't say when I've done well,” says Addie. “I used to mind that. I'd bring him the quarter, all ruled, and he'd say, ‘Mm.’ Then I found out what he does. He takes it to the barbershop.”",opts:[
     {line:'barbershop_what',to:'b2',t:'“What does he do there?”',r:"“He leaves it on the CHAIR,” she says. “So that somebody'll ask him what it is.”"},
     {line:'barbershop_how',to:'b2',t:'“How did you find out?”',r:"“There was hair in it,” says Addie."},
     {line:'barbershop_tell',to:'z',t:'“He should just say it to you.”',r:"“Perhaps,” she says. “I'd sooner have the hair.”"}]},
   a2:{txt:"“I can read it when nobody else can,” says Addie. “I couldn't tell you how. Mother can't. The bank can't. It's as though he'd been writing it all just to me.” She lines the edges up. “Which is foolish. It's an order for lard.”",opts:[
     {line:'orderlard_not',to:'z',t:'“It isn’t foolish.”',r:"“No,” she says after a time. “I don't think that it is, either.” She writes ‘LARD, 40 lb.’ underneath, in her own small perfect hand, for everybody else."},
     {line:'orderlard_what',to:'z',t:'“What would mine look like to you?”',chk:['cha',11],r:"She holds out her pencil. You write your name. She studies it for longer than a name takes. “It leans,” says Addie. “Toward the next thing. I like it.”"}]},
   b2:{txt:"“I went by, one Saturday,” she says. “I stood outside. He had it open, and there were six men looking. He was saying, ‘Now, that's DOUBLE entry.’ He doesn't know what it is. He's never known.” She blows her nose. “He had his finger on the wrong column.”",opts:[
     {line:'wrongcolumn_go',to:'z',t:'“Did you go in?”',r:"“And spoil it?” says Addie. “I went home and I ruled the next one in red. It shows up better from the chair.”"},
     {line:'wrongcolumn_right',to:'z',t:'“It sounds like the right column to me.”',r:"It takes her a moment. Then she has to use the handkerchief again. “That's not ACCOUNTING,” she says."}]},
   z:{about:['family'],txt:"“There's one word that I've never been able to get,” says Addie. “He puts it at the foot of every quarter. It's been eight years.” She opens the ledger and shows you. It's a sort of a loop, and a tail.",opts:[
     {line:'looptail_good',t:'“It says ‘Good.’”',chk:['acu',10],r:"She looks. She turns it, and looks again. She goes back a page, and back a page, and back. It's on all of them. She doesn't say anything at all for quite some time."},
     {line:'looptail_ask',t:'“That one you should ask him.”',r:"“Yes,” says Addie slowly. “I think that might be what it's for.”"},
     {line:'looptail_ham',t:'“‘Ham.’”',r:"“It's always ‘ham,’” she says, and gives up, and laughs. “Everything he's ever written says ‘ham’ to somebody.”"}]}}}
];
function addieMeet(){
  const w=S.women.addie;w.met=true;addNote(w,'where',AWAY.addie.where());
  runScene('addie',[
   {learn:["ledger","Keeps the books for her father's catering business. Never wrong about a number."],txt:"At the bank, a young Black woman in a smart gray suit is politely, relentlessly explaining to a teller why he has added up her father's deposit wrong. She's right. He doesn't want her to be.",opts:[
     {line:'back_her_up_to_the',t:'Back her up to the teller.',chk:['ner',11],r:"The teller rechecks, sullen. She's right, of course."},
     {line:'point_out_the_exact_error',t:'Point out the exact error.',chk:['acu',12],r:"The teller flushes. She gives you a long, measuring look."},
     {line:'stay_out_of_it',t:'Stay out of it.',r:"She wins without you."},
     {line:'maam_let_the_man_do',t:'“Ma’am, let the man do his job.”',r:"She doesn't even look at you."}]},
   {learn:["monroe","Her father runs Monroe Catering, one of the finest in the city."],txt:"She gathers her receipts and turns to you. “Adelaide Monroe. Addie. Monroe Catering, if you've eaten anything good at a wedding this year.”",opts:[
     {line:'praise_the_best_wedding_food',t:'Praise the best wedding food you ever ate.',chk:['cha',11],r:"“That was ours. The duck. Father will be insufferable.”"},
     {line:'ive_never_been_to_a',t:'“I’ve never been to a wedding.”',r:"“Then you've never lived.”"},
     {line:'ask_how_long_shes_kept',t:'Ask how long she’s kept the books.',r:"“Since I was fourteen. Father's brilliant with food. Less so with arithmetic.”"},
     {line:'your_father_must_be_proud',t:'“Your father must be proud.”',r:"“He's mostly busy.”"}]},
   {txt:"“I'd better get back before Father sends a search party.”",opts:[
     {t:'“Might I call on you?”',tags:['lasting'],fx:w=>{if(likes(w,'call'))w.canAsk=true},r:w=>w.canAsk?"“Sunday. Mother will feed you until you can't stand. Consider yourself warned.”":"“I'll think about it. I think about everything.”"},
     {line:'good_day_miss_monroe',t:'“Good day, Miss Monroe.”',r:"“Good day.” She's already reading her receipts."}]}
  ],()=>afterCasual('addie'));
}
function addieDate(d){
  const w=S.women.addie;
  if(d.kind==='call')return [
   {learn:["mothermonroe","Her mother feeds every visitor until they can't stand."],txt:"Mrs. Monroe opens the door and immediately hands you a plate.",opts:[
     {line:'eat_everything',t:'Eat everything.',fam:'eat_everything',r:"Mrs. Monroe refills the plate before it's empty."},
     {t:'Compliment the food, specifically.',chk:['cha',11],fam:'compliment_the_food_specifically',r:"Mrs. Monroe beams and tells you the secret is the butter."},
     {line:'refuse_politely',t:'Refuse politely.',fam:'refuse_politely',r:"A terrible silence."},
     {line:'ask_for_the_recipe',t:'Ask for the recipe.',fam:'ask_for_the_recipe',r:"“Absolutely not,” says Mrs. Monroe, delighted."}]},
   {learn:["fathertalk","Her father worries what courting me will cost her. He isn't wrong to."],txt:"Mr. Monroe, dignified in a crisp waistcoat, studies you a long while. “I'll be plain. People will make things hard for her if she's seen with you. And for you. Have you thought about that?”",opts:[
     {t:'“I have, sir. I’m not going anywhere.”',chk:['ner',12],fam:'i_have_sir_im_not',r:"He holds your gaze, then nods once."},
     {t:'“People should mind their business.”',fam:'people_should_mind_their_business',r:"“They won't.”"},
     {line:'honestly_i_hadnt',t:'“Honestly? I hadn’t.”',fam:'honestly_i_hadnt',r:"“Honest. Think on it.”"},
     {t:'“It doesn’t matter to me.”',fam:'it_doesnt_matter_to_me',r:"“It matters to her.”"}]},
   {learn:["porch","Likes a debrief on the porch after anything difficult."],txt:"Addie walks you out to the porch. “So. Was that dreadful?”",opts:[
     {line:'ive_been_interrogated_by_worse',t:'“I’ve been interrogated by worse. Never fed so well during it.”',chk:['hum',12],r:"She laughs, a real one, head back."},
     {line:'your_fathers_terrifying',t:'“Your father’s terrifying.”',r:"“He's a lamb. Wait till you meet my aunt.”"},
     {line:'not_at_all',t:'“Not at all.”',r:"“Liar.” Fondly."},
     {line:'yes_and_id_do_it',t:'“Yes. And I’d do it again.”',r:"She goes quiet, and smiles at the street."}]},
   giftStage('addie'),partStage('addie')];
  const first={learn:["croquetdate","Brought croquet mallets to Lincoln Park. Plays to destroy."],about:['you'],txt:"She has brought croquet mallets to Lincoln Park. Of course she has.",opts:[
     {line:'play_to_win',t:'Play to win.',chk:['acu',11],r:"You lose narrowly. She's thrilled you made her work for it."},
     {line:'let_her_win',t:'Let her win.',note:['letwin','Hates being let win. Threatened to put me in the Book of Fools.'],r:w=>hasNote(w,'foolsbook')?"“The book,” she says darkly. “You're going in the book.”":"“I keep a Book of Fools,” she says darkly. “You're going in it.”"},
     {line:'cheat_obviously',t:'Cheat, obviously.',chk:['ner',12],r:"She catches you, and laughs so hard she has to lean on her mallet."},
     {line:'complain_about_the_rules',t:'Complain about the rules.',r:"She explains them again, slower, with relish."}]};
  return [
   ...outingTalk('addie','park',first,{between:()=>hasNote(w,'medicine')&&!S.flags.aMed?{about:['learning'],txt:"“There's a women's medical college in the city,” she says. “They'd take me. I'd need money, and Father's blessing, and courage. I have one of the three.”",opts:[
     {line:'which_one',t:'“Which one?”',tags:['lasting'],fx:()=>{S.flags.aMed=1},r:"“Courage,” she says. “Obviously.”"},
     {line:'ill_help_you_with_the',t:'“I’ll help you with the money.”',tags:['lasting'],fx:()=>{S.flags.aMed=1},r:"“I didn't ask you for that.” But she's smiling."},
     {line:'doctoring_is_hard_work_for',t:'“Doctoring is hard work for a wife.”',tags:['lasting'],fx:()=>{S.flags.aMed=1},r:w=>hasNote(w,'foolsbook')?"She takes out the red book. She doesn't even pretend to hide it.":"She takes out a little red book and writes that down. “I collect foolish remarks,” she says."},
     {line:'talk_to_your_father_ill',t:'“Talk to your father. I’ll stand with you.”',chk:['cha',12],tags:['lasting'],fx:()=>{S.flags.aMed=1},r:"She takes your hand on a public path, and doesn't care who sees."}]}:null}),
   giftStage('addie'),heartStage('addie'),partStage('addie')];
}

/* What she's looking for, what she likes about you, turning you away, and how she takes
   an outing she has no scenes of her own for (see own-moments.js). */
HEARTS.addie={
 looking:{learn:['lookingfor',"Wants a man who’ll stand still when the world pushes."],txt:[{no:[],txt:"“I've been asked what I'm waiting for,” Addie says. “My aunt asks it weekly. Like a bill.” She closes the ledger, or the program, or whatever she's holding. “I want somebody who won't be surprised. When it gets hard. Everybody's so SURPRISED. I'd like one man to look at it coming and say, ‘Yes, I thought it would,’ and take my arm.”"}],opts:[
  {line:'look_yes_i_thought_it_would',t:"“Yes. I thought it would.”",r:[{no:[],txt:"She looks down at her arm, and then up at you. “You're quick,” says Addie. She doesn't write that down."}]},
  {line:'look_what_does_your_aunt_say',t:"“What does your aunt say to that?”",r:[{no:[],txt:"“That I'll die alone, with excellent records,” says Addie."}]},
  {line:'look_how_hard_does_it_get',t:"“How hard does it get?”",r:[{no:[],txt:"She tells you. She doesn't dress it up, and it takes a while, and you don't interrupt her."}]},
  {line:'look_maybe_it_wont_be_as',t:"“Maybe it won’t be as bad as you think.”",r:[{no:[],txt:"“There it is,” says Addie. “Surprised already.”"}]}]},
 h:{note:"Has it on record that I’m good-looking.",txt:[{no:[],txt:"“I make it a rule to write things down as I see them,” Addie says. She clears her throat. “‘Tuesday. He came in out of the rain. No improvement possible.’ I've underlined it. I can't think why I'm telling you.”"}]},
 c:{note:"Likes that I listen before I answer.",txt:[{no:[],txt:"“You wait,” Addie says. “I get to the end of a sentence with you. Do you know how few of my sentences have got ends?”"}]},
 f:{note:"Likes that I get her laughing at the hard things.",txt:[{no:[],txt:"“I've started a second book,” Addie says. “It's things you've said that made me laugh. The first one's gone very quiet lately. I think it's jealous.”"}]},
 answers:{more:[{no:[],txt:"“You may apply in writing,” says Addie."}],back:[{no:[],txt:"You number them. She makes you go back to four and give an example."}],head:[{no:[],txt:"“You were already,” says Addie. “I'd made an allowance for it.”"}],shrug:[{no:[],txt:"“It isn't nothing,” she says. “I audited it.”"}]}
};
/* How she gets from one subject to the next. heard: how people speak to her. learning: medicine, and what she reads. sums: the ledgers.
   family: home. music: the choir. you: you. */
FLOW.addie={
 links:{
  heard:[{no:[],txt:"She breathes in, and lets it go."},{no:[],txt:"She's got the red book in her hand. She puts it away."}],
  learning:[{no:[],txt:"She's making a note of something."},{no:[],txt:"She's still turning something over."}],
  sums:[{no:[],txt:"She counts something off on her fingers."},{no:[],txt:"She's adding something up. You wait until she gets there."}],
  family:[{no:[],txt:"She's still thinking about home."},{no:[],txt:"She shakes her head about something at home."}],
  music:[{no:['watching'],txt:"She's humming, very quietly."},{no:[],txt:"She taps out four bars with one finger."}],
  you:[{no:[],txt:"She looks you over, quite openly."},{no:[],txt:"She looks at you a moment longer than she needs to."}]},
 pauses:[
  {no:['away'],txt:"The line moves up one. So do you."},
  {no:['away'],txt:"She checks the clock over the counter."},
  {no:['here'],txt:"She doesn't rush. She never starts until she knows the end of the sentence."},
  {no:['here'],txt:"She nods to herself. That's finished with."}],
 points:{
  books:{no:[],about:['learning'],txt:"“I read at breakfast,” says Addie. “Father reads the bills. We don't compare.” You get to talking about books."},
  clothes:{no:[],about:['heard'],txt:"“People look at the hat before they look at me,” says Addie. “So I choose it carefully.” You get to talking about clothes, and what people wear in this town."},
  food:{no:[],about:['family'],txt:"“I grew up under a kitchen table,” says Addie. “I know what's good.” You get to talking about food."},
  home:{no:[],about:['family'],txt:"“Mother moves the furniture when she's worried,” says Addie. “I came home to a new parlor.” You get to talking about home."},
  evenings:{no:[],about:['music','you'],txt:"“Choir's on Wednesday,” says Addie. “The other evenings I'm open to argument.” You get to talking about evenings out."},
  parks:{no:[],about:['you','heard'],txt:"“I like somewhere with room to walk,” says Addie. “Nobody has to stand aside.” You get to talking about the city’s parks."}}
};
/* What happens at each place she might go with you. */
THERE.addie={
 park:[
  {about:['you'],txt:"Your ball has gone into a flower bed. Addie's standing over it with her mallet on her shoulder. “You may play it as it lies,” she says, “or you may concede.” There's a policeman coming. There's a bee on the ball.",opts:[
    {line:'thebee_play',t:'Play it.',chk:['ref',11],r:"You get the ball, a geranium and a good part of the bee. It goes through two hoops, and stops at her foot. There's a silence. “Well, I'll be damned,” says Miss Adelaide Monroe."},
    {line:'thebee_rule',t:'“What’s the ruling on the bee?”',r:"She has the rule book in her pocket. “He's a natural hazard,” says Addie. She turns the page. “So are you.”"},
    {line:'thebee_never',tags:['asks'],note:['forfun','Plays croquet like a war, and it’s the most fun she knows.'],t:'“Do you ever play just for fun?”',r:"“This IS for fun,” she says. She's astonished. “I've never had so much fun in my life. Can't you tell?”"}]},
  {about:['heard'],txt:"Two old ladies have stopped their carriage to look at you both. They're looking a long time. Addie finishes her shot. It goes through clean. “Good afternoon,” she calls. “Would you like to keep score?”",opts:[
    {line:'keepscore_chalk',t:'Offer them the chalk.',chk:['cha',11],r:"The one on the left takes it before the one on the right can stop her. She turns out to be a terror. “That was OUT,” she shouts at you, half an hour later. “The young lady's quite right!”"},
    {line:'keepscore_stand',t:'Go and stand beside Addie.',r:"You don't say anything. You lean on your mallet, and she leans on hers. In the end it's the horse that gets embarrassed. “Your turn,” says Addie."},
    {line:'keepscore_does',tags:['asks'],note:['oneinnine','Is polite to people who stare. She says it works one time in nine.'],t:'“Does that ever work?”',r:"“Once in nine,” she says. “I've a good arm, and I'm patient.”"}]},
  {late:1,about:['you'],txt:"It's getting too dark to see the hoops. Addie has taken her shoes off and she's sitting on the ball box. “I'm not going to say who won,” she says. “I'm above that.” She waits. She's having a hard time of it.",opts:[
    {line:'abovethat_ask',t:'“Who won?”',r:"“I DID!” says Addie. She's thrown up both arms. A stocking comes off a toe. “By FOURTEEN!”"},
    {line:'abovethat_shoes',t:'“I’ve never seen you with your shoes off.”',r:"She looks at her feet as if somebody had left them there. “No,” she says. “Nor has Mrs. Tull.” She doesn't put them back on."},
    {line:'abovethat_day',tags:['asks'],note:['youlaughed','Can’t laugh when she misses. She’d like to learn.'],t:'“What was the best part?”',r:"“When you missed the easy one,” says Addie, “and you laughed.” She rubs a grass stain. “I'd have thrown the mallet. I've been thinking about it ever since.”"}]}],
 lecture:[
  {about:['heard'],txt:"“Question,” says Addie. Her hand is up. It's been up for four minutes. The lecturer has taken the man in front of her, and the man behind her, and a man who only wanted to know about the tram.",opts:[
    {line:'handup_yours',t:'Put your hand up. When he picks you: “I yield to the lady.”',chk:['ner',10],r:"He can't get out of it. She stands. She's got it down to one sentence, and it goes through his third diagram. He asks if she'd write it down for him."},
    {line:'handup_both',t:'Put both of yours up beside it.',r:"Then the student on your left does it. By the end there's a whole row of them. “I'm beginning to feel like a fence,” says the lecturer. “YES, madam?”"},
    {line:'handup_after',tags:['asks'],note:['handup','Keeps her hand up at lectures until they have to take her question.'],t:'“You could ask him after.”',r:"“After,” says Addie, “he'll have a train.” She keeps it up. He has a train."}]},
  {on:'electricity',about:['you'],txt:"Addie's writing with one hand, and drawing with the other. She doesn't seem to know it. On the left there's a voltage table. On the right there's a rather good picture of your ear.",opts:[
    {line:'yourear_still',t:'Keep very still.',r:"It takes her until the interval to notice. She looks at the ear. She looks at you. She turns the page over, extremely calmly. “It was in the light,” says Addie."},
    {line:'yourear_like',t:'“That’s a good likeness.”',r:"“It's a diagram,” she says. “It's labeled.” It is. It's got ‘ear’ on it."},
    {line:'yourear_draw',tags:['asks'],note:['sketches','Draws in the margins without noticing.'],t:'“I didn’t know you could draw.”',r:"“I can't,” says Addie. “I can copy down what's there.” She looks at it doubtfully. “Is that what drawing is?”"}]},
  {on:'electricity',late:1,about:['learning'],txt:"It's over. Addie has nine pages. She squares them up, and pins them, and holds them against her chest. “I feel as though I'd had a good dinner,” she says. “Do you suppose there are people who come out of these and feel nothing? What do they DO all night?”",opts:[
    {line:'ninepages_walk',t:'“Tell me page one.”',r:"It's four miles. You get to page seven, on her own front steps, under the green door, and her mother opens the window and says that it's midnight. “We're nearly at the DYNAMO, Mama,” says Addie."},
    {line:'ninepages_sleep',t:'“They sleep.”',r:"“Poor things,” she says, with deep pity."},
    {line:'ninepages_do',tags:['asks'],note:['ninepages','Reads her lecture notes to her father while he does the pastry.'],t:'“What do you do with them, after?”',r:"“I read them to Father, while he does the pastry,” says Addie. “He doesn't follow it. He says that it helps the dough.” She smiles. “He asked me last week what became of Faraday.”"}]},
  {on:'fossils',about:['learning'],txt:"The professor's handing round a skull. People take it, and they give it away again quickly. Addie has had it for ten minutes. She's got two fingers in the back of it. “That's where the nerve went in,” she says.",opts:[
    {line:'theskull_brain',t:'“What could it do, with a brain that size?”',r:"“Eat,” says Addie. “And be certain about things.” She looks round the hall. “I could name you six.”"},
    {line:'theskull_lamp',t:'Hold a lamp for her.',r:"She doesn't say thank you. She says, “Left a bit.” You do that for a quarter of an hour. You've never seen her so happy."},
    {line:'theskull_know',tags:['asks'],note:['sameplace','Knows where the nerves go. She showed me on the back of my neck.'],t:'“How do you know that?”',r:"There's a small silence. “It's the same place as ours,” says Addie. She touches the back of her own neck, and then, after a moment, yours. “There.”"}]},
  {on:'fossils',late:1,about:['heard'],txt:"“Did you see the card?” says Addie in the street. “It's got the man who paid for it, and the man who drew it. And then it says, ‘Found by a laborer.’ He had a NAME.” She's walking very fast.",opts:[
    {line:'laborer_back',t:'“Let’s go back and ask.”',r:"You go back. It takes four people and a ledger. It was Henry Oakes. Addie writes it on the card herself, in ink, in an excellent hand."},
    {line:'laborer_letter',t:'“Write to them.”',r:"“I'd got as far as ‘Dear Sir’ on the second step,” she says. “I only want a stamp.”"},
    {line:'laborer_yours',tags:['asks'],note:['somepeople','Her father’s name goes on the wagon, and never on the menu.'],t:'“Does your father get his name on things?”',r:"“On the wagon,” says Addie. “Never on the menu. Somebody asks who did the dinner, and they say, ‘Oh, some people.’”"}]},
  {on:'astronomy',about:['sums'],txt:"“He says there are more of them than anyone could count,” whispers Addie. “I'd like to know how far he GOT.”",opts:[
    {line:'howfargot_lunch',t:'“He got as far as lunch.”',chk:['hum',10],r:"She gets her handkerchief up just in time. “And then he had a nap,” says Addie, from behind it."},
    {line:'howfargot_half',t:'“I’ll take the left half.”',r:"“Carefully, then,” she says. “I don't want to have to check it.” You do the whole slide. You get two hundred and six. She gets two hundred and seven."},
    {line:'howfargot_you',tags:['asks'],note:['bricks','Counted every brick in her church during one sermon.'],t:'“How far would you get?”',r:"“I counted the bricks in our church,” says Addie. “It was a long sermon. Nine thousand and forty.”"}]},
  {on:'astronomy',late:1,about:['heard'],txt:"There's a man outside with a telescope, and a line of people waiting to look. When you get to the front he looks at Addie. Then he looks at his watch. “We're about closed,” he says.",opts:[
    {line:'wereclosed_wait',t:'“We’ll wait while you look at that again.”',chk:['ner',11],r:"He looks at it again. It turns out that he isn't closed. Addie has her turn, and she takes the whole of it. “It's out of focus,” she tells him. She fixes it."},
    {line:'wereclosed_go',t:'“Come on. He isn’t worth it.”',r:"“He isn't,” says Addie. “SATURN is.” She doesn't say anything else for some time."},
    {line:'wereclosed_what',tags:['asks'],note:['spellsname','Gets men to spell their names for the Book of Fools. It works.'],t:'“What do you want to do?”',r:"She's got the red book out already. “I'd like him to spell his name for me,” says Addie. He spells it. He finds that he's got a few minutes after all."}]},
  {on:'telephone',about:['learning'],txt:"“He used a real EAR,” whispers Addie. She's gripping your arm. “He said so! He got it from a doctor. He put a straw on the bone, and he talked into it, and the straw MOVED.” The lady in front asks to change her seat.",opts:[
    {line:'realear_bone',t:'“Which bone?”',r:"“The little one,” she says. “You can hardly see it, and it does everything.” She draws it for you on your program. It takes up the whole back."},
    {line:'realear_said',t:'“What do you say to an ear?”',chk:['hum',11],r:"Addie stops. “I never thought,” she says. “‘Excuse me’?” She has to go out into the passage."},
    {line:'realear_turn',tags:['asks'],note:['ducks','Isn’t squeamish. She’s done two hundred ducks before breakfast.'],t:'“Doesn’t it turn your stomach?”',r:"“No,” says Addie. She seems a little surprised to be asked. “I've done two hundred ducks before breakfast.”"}]},
  {on:'telephone',late:1,about:['heard'],txt:"“They'd have to let me finish,” says Addie. You're outside, under the lamp. “If I rang them up. They wouldn't have seen me come in. They'd only hear somebody who knew what she was talking about.”",opts:[
    {line:'letfinish_then',t:'“And then you’d turn up.”',r:"“And then I'd turn UP,” she says. She's enjoying it very much. “In the good hat.”"},
    {line:'letfinish_anyway',t:'“They should let you finish anyway.”',r:"“Yes,” says Addie. “They should.” She takes your arm."},
    {line:'letfinish_who',tags:['asks'],note:['ringlist','Has a list of all the people she’d ring up and correct.'],t:'“Who’d you ring?”',r:"“The Tribune,” she says at once. “The water board. The man who does the streetcars. I'd be done by Christmas.”"}]},
  {on:'arctic',about:['learning'],txt:"“That isn't the cold,” says Addie under her breath. He's telling you how the men died. “That's scurvy. It wants LEMONS. They've known that for a hundred years!”",opts:[
    {line:'lemons_say',t:'“Say it so he can hear.”',r:"She does. He stops. He says, very quietly, that they'd had lemon juice, and it froze, and the bottles broke. “I'm sorry,” says Addie. “No,” he says. “You're right. Nobody ever asks.”"},
    {line:'lemons_sign',t:'Write “LEMONS” on your program, and hold it up.',r:"Addie takes it away from you. She looks at it. She folds it up and puts it in her bag. “They should've had you with them,” she says."},
    {line:'lemons_tell',tags:['asks'],note:['lemons','Could tell what the men had died of before the lecturer said so.'],t:'“How can you tell?”',r:"“Their old scars had opened,” she says. “He read it out as if it didn't matter.” She writes something down. It isn't in the red book."}]},
  {on:'arctic',late:1,about:['learning'],txt:"“There were twenty-five of them, and one doctor,” says Addie. She's coming down the steps slowly. “And he'd quarreled with the man in charge. I'd have got on with the man in charge.”",opts:[
    {line:'onedoctor_not',t:'“You would not.”',r:"“I would NOT,” she says. “But I'd have been right.”"},
    {line:'onedoctor_home',t:'“They’d have come home, with you.”',r:"She doesn't answer. You look, and her eyes are very bright. “Some of them,” says Addie. “I'd have got some of them home.”"},
    {line:'onedoctor_first',tags:['asks'],note:['beingbrave','Would count the food, wash everybody, and tell the brave one to stop it.'],t:'“What would you have done first?”',r:"“Counted the food,” she says. “Then washed everybody. Then I'd have found out who was being brave, and told him to stop it.”"}]}],
 ice:[
  {about:['family'],txt:"Addie's put her spoon down after one mouthful. She's looking at the dish. “There's cornstarch in this,” she says, in a low voice. “Someone's been HURRIED.”",opts:[
    {line:'cornstarch_send',t:'“Will you tell them?”',r:"“I couldn't possibly,” she says. She's writing it on a card. ‘Two more yolks. Take your time. — A friend.’ She slides it under the saucer."},
    {line:'cornstarch_eat',t:'“I’ll eat yours.”',r:"You do. You have both. “You're not even PRETENDING,” says Addie."},
    {line:'cornstarch_know',tags:['asks'],note:['cornstarch','Can taste when a cook was in a hurry.'],t:'“How can you tell?”',r:"“I can taste when somebody's mind was on something else,” she says. “It's a curse. I haven't enjoyed a wedding since 1879.”"}]},
  {about:['heard'],txt:"The waiter's come back. He's young, and he's gone red. He puts down two glasses of soda that nobody ordered. “That's from me,” he says to Addie. “I should've come over the first time.” He goes away fast.",opts:[
    {line:'fromme_say',tags:['asks'],note:['twosodas','A waiter who’d been ignoring her sent over two sodas. She kept the slip.'],t:'“What’ll you do?”',r:"“Drink it,” says Addie. She sits looking at it. “That cost him ten cents,” she says. “He makes thirty.” She leaves a dollar. She writes ‘PAID IN FULL’ on the slip."},
    {line:'fromme_toast',t:'Lift your glass to him, across the room.',r:"He drops a tray. Addie lifts hers, too. She's got a mustache of foam, and her chin up, and nobody in the room could take their eyes off her if they tried."},
    {line:'fromme_late',t:'“He should have, too.”',r:"“Yes,” she says. “He said so.” She turns the glass around. “Do you know how seldom they say so?”"}]},
  {late:1,about:['you'],txt:"“I'm going to have a second one,” says Addie. “I've thought it through. I walked here. I had a light lunch. And I WANT it.”",opts:[
    {line:'asecond_order',t:'“That last one would’ve done.”',r:"“Would it?” she says. She tries it on its own. “I want it.” It seems to stand up. She looks quite shaken."},
    {line:'asecond_three',t:'“Have three.”',r:"“THREE,” says Addie. She's never been so shocked. She has three. She has to undo a button. She tells you so."},
    {line:'asecond_when',tags:['asks'],note:['wantit','Makes a case for everything she wants, even ice cream.'],t:'“When did you last want something and just have it?”',r:"She starts to look it up. She actually opens the book. “There isn't an entry,” she says."}]}],
 dawn:[
  {about:['sums'],txt:"The sky's beginning to go. Addie has her watch out. “Four fifty-one,” she says. “The almanac says four fifty-three.” She looks out severely over the lake. “It's early.”",opts:[
    {line:'itsearly_talk',t:'“Shall we send it back?”',r:"“I'll allow it,” she says, “this once.” She puts the watch away. The whole of the water goes gold, and she forgets to say what time that was."},
    {line:'itsearly_watch',t:'Take the watch, and put it in your pocket.',chk:['ner',11],r:"She puts out a hand for it. She puts it down again. “What do I do now?” says Addie. “Look,” you say. She looks. It's nearly an hour before she asks for it back."},
    {line:'itsearly_why',tags:['asks'],note:['almanac','Looks things up before she goes, so there’ll be something she knows.'],t:'“You looked it up?”',r:"“I look everything up,” she says. “Then when I get there I know somebody.” She nods to the sun. It does seem to know her."}]},
  {about:['heard'],txt:"There really isn't anyone. There's sand, and there's gray water. Addie's taken off her hat. She's taken out the pins as well. She's standing with her face up and her arms a little way out from her sides.",opts:[
    {line:'armsout_same',t:'Do it, too. Say nothing.',r:"You're two people on a beach with their arms out. A gull has a look at you. You don't know how long it is. “That's what it's like, then,” says Addie."},
    {line:'armsout_ask',tags:['asks'],note:['nobodylooking','Likes the lake at dawn. There’s nobody there making up their mind about her.'],t:'“What is it?”',r:"“Nobody's deciding anything,” she says, with her eyes shut. “Feel that? There's no one here making up their mind.”"},
    {line:'armsout_fly',t:'“You look ready to fly.”',r:"“I've applied,” says Addie. She flaps, once, with dignity."}]},
  {late:1,about:['you'],txt:"Somebody's coming. It's a long way off, a man with a dog. Addie's arm is through yours. You feel it think about it.",opts:[
    {line:'armthinks_close',t:'Hold it where it is.',r:"He gets nearer. He gets very near. “Morning,” he says. “She bites.” He means the dog. He goes by. You can feel Addie's heart going, all down your side, and then you can feel her begin to laugh."},
    {line:'armthinks_hers',t:'“It’s your arm. You decide.”',r:"She looks at the man. She looks at the arm. “I decided at four fifty-one,” says Addie. It stays."},
    {line:'armthinks_go',tags:['asks'],note:['thearm','Notices exactly when someone lets go of her arm.'],t:'“We could go up by the steps.”',r:"“We could,” she says. You go up by the steps. It's very sensible. She does her hat as she walks."}]}],
 dance:[
  {about:['heard'],txt:"The caller shouts, “Gents, change partners!” There's a gap round Addie. It's only a second. The man who should've stepped into it is looking at the floor. She's got her hands out, ready.",opts:[
    {line:'thegap_go',t:'Break the set, and go back to her.',chk:['ref',10],r:"“You're in the wrong place,” says Addie. “I'm not,” you say. The whole figure comes apart. There are eleven couples in a knot, and everybody's laughing, and no one could tell you now who hadn't stepped in where."},
    {line:'thegap_wait',tags:['asks'],note:['bigdutchgirl','Got left without a partner, and a big girl in an apron grabbed her hands.'],t:'Watch, and be ready.',r:"A big girl in an apron has got her by both hands. “Come on, then!” she bawls. “I can do the man!” She can, too. Addie's still talking about her the next day."},
    {line:'thegap_glare',t:'Shove the man forward.',r:"He dances it. He dances it as though she were hot. “Thank you,” she says to you afterward. “Please don't do that again.”"}]},
  {about:['you'],txt:"“You're not following,” says Addie. You're supposed to be leading. She's been steering you round by the elbow for ten minutes. “I'm only making suggestions.”",opts:[
    {line:'suggestions_follow',t:'“Then I’ll follow.”',r:"Everything gets better at once. “You're the first man who's ever just SAID it,” she says into your ear."},
    {line:'suggestions_write',t:'“Put them in writing.”',chk:['hum',10],r:"“Item one,” says Addie, on the turn. “My foot.”"},
    {line:'suggestions_learn',tags:['asks'],note:['girlcousins','Learned to dance as the man, with three girl cousins.'],t:'“Where’d you learn to lead?”',r:"“Three girl cousins, and no boys,” she says. “Somebody had to be the gentleman. I was the tallest.” She spins you. “I was extremely courteous.”"}]},
  {late:1,about:['music'],txt:"The band's packing up. The fiddler has seen Addie counting under her breath. “You read music, miss?” he says. He holds out a page. It's a mess. “I can't make out what comes after the coda.”",opts:[
    {line:'afterthecoda_show',t:'Hold the lamp for her.',r:"She has it in a minute. She hums it, and he plays it, and she stops him, and he plays it right. They've all sat back down. It's one in the morning, and you're holding a lamp, and she's conducting with a pencil."},
    {line:'afterthecoda_say',t:'“She sings alto.”',r:"“An ALTO!” says the fiddler. They make her take a bow. She'll never forgive you, and she's shining."},
    {line:'afterthecoda_home',tags:['asks'],note:['lostplace','Lost count during a slow dance. She never loses count.'],t:'“You were counting the whole time?”',r:"“Not the whole time,” says Addie. She's stopped humming. “There was a part in the middle where I lost my place.” She looks at you. “I never lose my place.”"}]}],
 dig:[
  {about:['family'],txt:"“That,” says Addie, “is a rib.” Everyone's gathered round it. There's a professor on his knees. She has her head on one side. “From about last Thursday. That's one of OURS. We did a picnic here.”",opts:[
    {line:'ourrib_quiet',t:'“Let him have it.”',r:"He's wrapping it up in cotton wool. He's so happy. She's biting her lip. “It was in mustard,” she whispers."},
    {line:'ourrib_tell',t:'“You’ll have to tell him.”',r:"“Sir,” says Addie. “Is that a knife mark?” He looks. He's a good man, it turns out. He laughs until he has to sit down, and he asks what was in the rub."},
    {line:'ourrib_know',tags:['asks'],note:['ribs','Knows her father’s knife work anywhere, even on a beach.'],t:'“You recognize your own ribs?”',r:"“I know how Father trims,” she says. “You'd know your own father's handwriting.” She thinks about it. “This is a good deal clearer.”"}]},
  {about:['sums'],txt:"The professor's calling out what to look for, and Addie's writing labels. Everyone's begun to bring their finds to her. It's a long line. “Next,” she says, without looking up. “Clam. Next. Clam. Next. That's a button.”",opts:[
    {line:'thatsbutton_join',t:'Stand in line.',chk:['cha',10],r:"You get to the front in the end. You hold out your empty hand. “What’s this, miss?” She looks at it. She turns it over. She takes her time. “I'd have to keep that for study,” says Addie."},
    {line:'thatsbutton_run',t:'Carry for her, and keep the line moving.',r:"Between you it's done by three. There are a hundred and sixty labels, and not a blot. “We ought to go into business,” she says. She's gone rather still after that."},
    {line:'thatsbutton_boss',tags:['asks'],note:['labels','Ends up running things nobody asked her to run.'],t:'“Nobody asked you to run it.”',r:"“No,” she says. “Nobody ever does.” She does the next one. “And yet you'd be amazed at how often it needs running.”"}]},
  {late:1,about:['heard'],txt:"Addie's got her back against the bluff, out of the wind. She has a small flat stone, and she's got her thumb on it. There's a fern in it. “It fell in some mud,” she says. “That's all it did. It didn't do anything special. And here it is.”",opts:[
    {line:'somemud_keep',t:'“Keep it.”',r:"“It should go in the case,” she says. She looks at the case. She puts it in her pocket. It's the first thing you've ever known her not to write down."},
    {line:'somemud_think',tags:['asks'],note:['writtendown','Keeps all the records. Sometimes wonders who’ll keep hers.'],t:'“You’d like that? To be found?”',r:"“I'd like to have been written down,” says Addie. “By somebody who took some trouble over it.” She runs her thumb over the fern. “I keep all these books. I do sometimes wonder who's going to keep me.”"},
    {line:'somemud_cold',t:'“You’re freezing. Here.”',r:"She gets your coat, and it comes down to her knees. She puts her cold hands up the sleeves. “It's still warm,” she says, sounding surprised at it."}]}],
 races:[
  {about:['heard'],txt:"“They've just announced it,” says Addie. “‘A fool and his money.’” She's watching a man tear up a ticket. “I've been here for nineteen minutes, and I've had to start a new page.”",opts:[
    {line:'newpage_see',t:'“Read me the best.”',r:"“‘He can't lose, he's called Lucky,’” she reads. “‘I had a dream about a six.’ ‘My wife doesn't know.’” She lowers the book. “That last one isn't very funny,” says Addie. She crosses it out."},
    {line:'newpage_go',t:'“We don’t have to stay.”',r:"“Oh, thank God,” she says. She's got her umbrella and she's halfway to the gate. “I was going to give it another hour, for your sake.”"},
    {line:'newpage_bet',tags:['asks'],note:['newpage','Needed a new page in the Book of Fools within twenty minutes of the racetrack.'],t:'“You should try one. Just a dollar.”',r:"She gives you a dollar. “I'd like to see it work,” says Addie. You never see it again. She has you sign for it."}]},
  {about:['heard'],txt:"The stable hands are walking the horses round to cool. Most of them are Black. So was the boy who won. There's a crowd round the owner. “That jockey's twenty,” says Addie. “He's won a third of everything he's ridden. Do you see him anywhere in that photograph?”",opts:[
    {line:'photograph_find',t:'“Let’s find him.”',r:"He's behind the barn with an apple. She tells him his own figures, to three places. He'd never heard them. “Say it again, miss,” he says. She writes them out for him and signs it."},
    {line:'photograph_name',tags:['asks'],note:['jockey','Knows the jockeys’ records better than the owners do.'],t:'“What’s his name?”',r:"She tells you. You both say it over once or twice, till you've got it. “There,” says Addie. “That's two more.”"},
    {line:'photograph_shame',t:'“That’s a shame.”',r:"“It's a third,” she says. “That's what it is. It's a third of EVERYTHING.”"}]},
  {late:1,about:['sums'],txt:"Addie's been doing sums on the back of the card. She's very quiet. “I've got it,” she says. “The house keeps five percent of every race. There are eight races. They can't ever win. It's only a question of how long it takes.” She looks at all those happy people. “Somebody should put up a SIGN.”",opts:[
    {line:'putupsign_do',t:'Give her the chalk from the odds board.',chk:['ner',10],r:"She's got as far as ‘GENTLEMEN: CONSIDER’ when they ask you both to leave. She walks out through the front gate, with her chin up and chalk on her nose."},
    {line:'putupsign_know',tags:['asks'],note:['fivepercent','Worked out the racetrack’s cut in her head, and wanted to put up a sign.'],t:'“They know.”',r:"“Do they?” she says. She thinks about it all the way to the streetcar. “Then what are they buying?” It's a real question. It's going to keep her up."},
    {line:'putupsign_home',t:'“Let’s go and look at something that adds up.”',r:"It's a bakery. A dozen's a dozen. “Thirteen,” says Addie, counting, and her whole face comes back. “He's given us thirteen.”"}]}],
 show:[
  {about:['sums'],txt:"There's a mind reader. He's got a cloth round his eyes, and he's telling a woman that she's worried about money. “Everyone's worried about MONEY,” mutters Addie. He turns toward you. “I sense a doubter,” he says. “In the gallery.”",opts:[
    {line:'adoubter_up',t:'“She’s here! She’s very doubtful!”',r:"“Madam,” he says, “you're thinking of a number.” “I'm thinking of seven hundred and twelve,” says Addie, “and it's your rent.” It's a wild guess. The cloth comes off. The house goes mad."},
    {line:'adoubter_code',t:'“How does he do it?”',chk:['acu',10],r:"She's had it since the second one. “It's the girl,” she says. “If she says ‘now,’ it's a watch. ‘Quickly’ is a ring.” By the end you're both calling them before he can. People have begun to move closer to hear."},
    {line:'adoubter_fun',tags:['asks'],note:['mindreader','Can’t enjoy a trick until she’s worked out how it’s done.'],t:'“Can’t you just enjoy it?”',r:"“I AM,” says Addie. “I'm taking it to pieces.”"}]},
  {about:['heard'],txt:"The burnt-cork man's gone off. The place is still laughing. Addie has read her program so many times that she could set the type. You've been looking at the side of her face.",opts:[
    {line:'thecork_leave',t:'“Come on.” Get up and go out.',r:"You take the stairs, and there's a man there who's selling chestnuts. She doesn't speak till the bag's half empty. “I always stay,” says Addie. “I thought that if I stayed, he hadn't won.” She has another. “These are better.”"},
    {line:'thecork_hand',t:'Turn your hand over on the armrest.',r:"She sees it. She lets go of the program. There's ink come off on her palm. You sit there until the dog comes on."},
    {line:'thecork_why',tags:['asks'],note:['stillcomes','Won’t let one bad act keep her from the rest of the show.'],t:'“Why do you come, if he’s on the bill?”',r:"“Because there's a tenor,” she says. “And a dog. If I only went where he isn't, I'd never see a dog.”"}]},
  {late:1,about:['music'],txt:"It's the last number. A thin girl in a bad dress comes on, with no music. She sings one song, quite plainly, and stands there. Nobody's ready for it. There isn't a sound. “Oh,” says Addie. “She got it.” She means the high note.",opts:[
    {line:'shegotit_clap',t:'Start the clapping.',r:"It's you and Addie, and then it's the roof. The girl looks up at the gallery to see who it was. Addie's on her feet with her gloves off, so that it'll be louder."},
    {line:'shegotit_you',t:'“You’ll do that one day.”',r:"“I did it once,” she says. “In an empty church.” But she's holding on to your sleeve, and she's crying a little, in an orderly way."},
    {line:'shegotit_how',tags:['asks'],note:['highnote','Watched a girl hit the high note, and wished she knew how.'],t:'“How can you tell it’s a hard one?”',r:"“She'd stopped being afraid of it,” says Addie. “You could see. About a bar before. She just thought, ‘Well, there it is,’ and she stepped onto it.” She folds her gloves. “I'd give a lot to know how that's done.”"}]}],
 opera:[
  {about:['music'],txt:"“She's a quarter tone under,” breathes Addie. She has the score on her knee. She's brought a very small pencil. “She'll have to come up for the duet. If she doesn't, he'll have to go down and GET her.”",opts:[
    {line:'getthe_watch',t:'“Will he?”',r:"You lean forward, the two of you. He goes down. He gets her. They come up together. Addie's hand has closed on your wrist. “Did you SEE that?” she says. “Nobody knows that he did that! Only us!”"},
    {line:'getthe_score',tags:['asks'],note:['thescore','Brings the score to the opera, and a very small pencil.'],t:'“You bring the score?”',r:"“You read along at a recipe,” she says. “So that you'll know if they've left out the eggs.”"},
    {line:'getthe_hush',t:'“I thought she sounded fine.”',r:"“You're a lucky man,” says Addie. She turns a page."}]},
  {about:['heard'],txt:"In the interval there's a woman with an eyeglass. “How interesting,” she says to Addie. “And do you follow the story?” There's a sort of kindness about it that makes your teeth hurt.",opts:[
    {line:'followstory_wait',t:'Say nothing. Watch.',r:"“I do,” says Addie. “I follow it in Italian. The translation in your program's for a different opera.” The woman looks. It is. Addie smiles at her, quite sweetly. “It's an easy mistake,” she says."},
    {line:'followstory_ask',t:'“I don’t. Miss Monroe’s been explaining it to me.”',chk:['cha',10],r:"“Oh!” says the woman. She looks from one of you to the other. “Oh. Would she — might I —?” Addie explains it. There are nine people by the end. One of them's taking notes."},
    {line:'followstory_leave',tags:['asks'],note:['eyeglass','Always has an answer ready for women with eyeglasses.'],t:'“We were just going in.”',r:"“Were we?” says Addie. You go in. She sits down. “I had one ready,” she says. “It was good.”"}]},
  {late:1,about:['music'],txt:"It's finished. The lamps are coming up. Addie's sitting quite still with the score shut. “I'd like to have been let in there,” she says. She means the stage. “I'd not have wanted to sing the lead. I'd just have liked to be holding up the middle of that.”",opts:[
    {line:'holdmiddle_hear',t:'“Sing it now. The middle.”',chk:['ner',11],r:"She looks at the empty gallery. She looks at the ushers. She does it, low, with one finger tapping on the rail. It goes out over all of those gilt chairs. A sweeper has stopped sweeping. “There,” says Addie. “Now I have.”"},
    {line:'holdmiddle_does',t:'“You hold up the middle of everything.”',r:"She makes a small sound. “That's a very heavy compliment,” she says. “You might've warned me.”"},
    {line:'holdmiddle_who',tags:['asks'],note:['themiddle','Would’ve liked to sing in the opera chorus. She counts the faces.'],t:'“What’s stopping you?”',r:"“You've seen the chorus,” says Addie. She lets you go back over it: every one of those faces. “I counted,” she says. “I always count.” She ties up the score with its ribbon."}]}]
};
SENT_AWAY.addie={txt:"Mrs. Monroe has the door open before you've knocked. She has a plate in her hand. She looks at you, and she takes the plate back. That's when you know it's serious. “Adelaide,” she calls, not turning round. Addie comes and looks over her shoulder. “Oh, my,” says Addie.",
 sorry:"“I'll tell her you said it nicely,” says Addie, low. “I'd come at noon next week. With a neck.” Mrs. Monroe has already gone to put your dinner back in the oven.",work:"“So did Father,” Addie says, “and Mother used to turn the hose on him.” She's trying hard not to smile. The door closes.",go:"“‘Withdrew in good order,’” you hear Addie say, and a pencil."};
VIEWS.addie={
 ice:{about:['heard'],txt:"Marble tables, strawberry ice, couples pretending not to look at each other. The waiter has gone past your table three times. The fourth time, Addie tells him what his cream costs per quart, and he fetches two spoons.",opts:[
   {line:'at_ice_how',t:'“How did you know what it costs?”',r:"“I sell it to him,” says Addie. “That is, Father does.”"},
   {line:'at_ice_spoon',t:'Lift your spoon to her.',r:"She touches hers to it. “Your health,” says Addie. “And his.”"},
   {line:'at_ice_forme',t:'“I’d have spoken to him for you.”',r:"“I'm aware,” she says. “I was quicker.”"}]},
 dawn:{about:['you'],txt:"The lakefront at dawn, empty and gray and enormous. There isn't a soul here to look at the two of you. Addie notices it when you do. She puts her arm through yours and leaves it there.",opts:[
   {line:'at_dawn_hold',t:'Keep it there. Don’t say anything.',r:"You walk as far as the pier, and you walk back. You pass one gull. He doesn't stare."},
   {line:'at_dawn_five',t:'“We could do this every day at five.”',r:"“I'd want it in writing,” says Addie. She hasn't let go."},
   {line:'at_dawn_wish',t:'“I wish it was always like this.”',r:"“It isn't,” she says. “So let's not waste it.”"}]},
 lecture:{
  electricity:{about:['learning'],txt:"A packed public lecture on electricity, gaslight hissing overhead. Addie has covered both sides of a sheet and started up the margins. “He's skipped a step,” she whispers. “He's hoping no one saw.”",opts:[
    {line:'at_elec_ask',t:'“Ask him.”',r:"“I'm waiting,” whispers Addie. “I want him to relax first.”"},
    {line:'at_elec_step',t:'Find the step.',chk:['acu',12],r:"You put your finger on it. She looks at the page, and she looks at you. She writes your initials next to it."},
    {line:'at_elec_finish',t:'“Let the man finish.”',r:"“He IS finished,” she says."}]},
  fossils:{about:['learning'],txt:"A packed public lecture on fossils, gaslight hissing overhead. Addie has drawn the skeleton, and she's labeled it. She's got more labels on hers than he has on his.",opts:[
    {line:'at_foss_which',t:'“What’s that one?”',r:"“The ulna,” says Addie. “You've got two. You're leaning on one of them.”"},
    {line:'at_foss_show',t:'“Show it to him afterward.”',r:"“He might thank me,” she says. “I'd never get over it.”"},
    {line:'at_foss_pretty',t:'“It’s a very pretty drawing.”',r:"“It's an accurate one,” says Addie."}]},
  astronomy:{about:['learning'],txt:"A packed public lecture on the stars. They've put the lamps out for the slides. It's too dark to write. Addie's writing anyway. When the lamps come up it goes right across her glove.",opts:[
    {line:'at_stars_read',t:'“Can you read it?”',r:"She reads you her wrist. It's all there, as far as the thumb."},
    {line:'at_stars_cuff',t:'Give her your cuff for the rest.',r:"She takes hold of your wrist, and she writes on it. “Don't wash that,” says Addie, “until I've made a copy.”"},
    {line:'at_stars_out',t:'“That’ll never come out.”',r:"“Good,” she says. “I'd only have to write it again.”"}]},
  telephone:{about:['learning'],txt:"A packed public lecture on the telephone, gaslight hissing overhead. Addie's on her third page. “It's an eardrum,” she whispers. “He's made an EARDRUM. Why doesn't he say so?”",opts:[
    {line:'at_phone_perhaps',t:'“Perhaps he doesn’t know.”',r:"Addie stops writing. “You don't suppose that he doesn't KNOW?” she says. She looks at him quite differently."},
    {line:'at_phone_works',t:'“Tell me how it works.”',r:"She does it on the back of the program, in four lines. It's better than his."},
    {line:'at_phone_loud',t:'“Not so loud.”',r:"“I was whispering,” says Addie."}]},
  arctic:{about:['learning'],txt:"A packed public lecture on the Arctic, gaslight hissing overhead. When he gets to what the cold did to their feet the lady in front goes out. Addie moves up a row.",opts:[
    {line:'at_arctic_move',t:'Move up with her.',r:"You'd rather not have seen the next slide. “Breathe,” says Addie, with her eyes on it. “In. Out.”"},
    {line:'at_arctic_seat',t:'“I’ll mind your seat.”',r:"“Do,” she says. She tells you all of it afterward. You'd hoped she mightn't."},
    {line:'at_arctic_look',t:'“How can you look at that?”',r:"“Somebody has to,” says Addie."}]}},
 dance:{about:['heard'],txt:"Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten. Some people move away from you, and some people don't. Addie looks at the ones who don't and gives them a nod. Then she leads.",opts:[
   {line:'at_dance_let',t:'Let her lead.',r:"“You follow very well,” says Addie. “It's rarer than you'd think.”"},
   {line:'at_dance_thought',t:'“I thought I was leading.”',r:"“I know,” she says. “It was sweet.”"},
   {line:'at_dance_stare',t:'Stare back at the ones who moved.',r:"“Don't,” says Addie. “I came to dance.”"}]},
 dig:{about:['learning'],txt:"The gravel shore below Lincoln Park, wind off the lake, cold hands. Addie sorts what you've found by size, and then by kind. Then she tells you which one's a chicken bone.",opts:[
   {line:'at_dig_period',t:'“From what period?”',chk:['hum',11],r:"“Sunday,” says Addie."},
   {line:'at_dig_proud',t:'“I found that one. I was proud of it.”',r:"“It's a very good chicken,” she says. She puts it at the head of the row."},
   {line:'at_dig_matter',t:'“Does it matter which is which?”',r:"She looks at you until you pick up the next one."}]},
 races:{about:['sums'],txt:"Washington Park on race day: silks, dust, ten thousand people shouting. “I've costed it,” says Addie. “If each of them stayed home, they could buy the horse.”",opts:[
   {line:'at_races_then',t:'“And what would they do with it?”',r:"“Take turns,” says Addie. “Ten minutes each. I've costed that too.”"},
   {line:'at_races_sums',t:'Work it out yourself.',chk:['acu',12],r:"It comes out the same, to the dollar. She compares the two. “I'll have that,” says Addie, and puts both of them in her bag."},
   {line:'at_races_hope',t:'“People like to hope.”',r:"“I've nothing against hope,” she says. “It was in the figures.”"}]},
 show:{about:['heard'],txt:"Vaudeville on State Street: jugglers, a tenor, a trained dog. Then a man comes out in burnt cork. Addie looks at her program until he's gone, and turns over one page, and then another. When the dog comes back she claps for it, once.",opts:[
   {line:'at_show_go',t:'“We can go, if you’d like.”',r:"“No,” says Addie. “I came to see the dog.” Her chin's up."},
   {line:'at_show_hands',t:'Don’t clap for him either.',r:"She sees that your hands are in your lap. She doesn't mention it. She moves her program, so that it's on both your knees."},
   {line:'at_show_act',t:'“It’s only an act.”',r:"“So I've been told,” she says."}]},
 opera:{about:['music'],txt:"The opera house: two gallery seats, gilt and velvet far below you. “We did this one in the pantry,” Addie whispers. She's word perfect. In the pause before the last act she's still holding a note that no one else can hear.",opts:[
   {line:'at_opera_part',t:'“Which part did you sing?”',r:"“The baritone,” says Addie. “Nobody else would.”"},
   {line:'at_opera_still',t:'Keep still until she’s let it go.',r:"It's a long one. She lets it go, and turns, and sees that you waited."},
   {line:'at_opera_pantry',t:'“In the pantry?”',r:"“The acoustics are excellent,” she says. “It's the hams.”"}]}
};

/* She isn't ready to say yes (notSure). */
NOT_YET.addie={
 h:[{no:[],txt:"“You're good-looking. I've noted it,” says Addie. “It doesn't tell me if I can rely on you.”"},{no:[],txt:"“You'd look very well in our parlor,” Addie says. “I'm trying to work out what you'd do when somebody on the street had something to say about it.”"}],
 c:[{no:[],txt:"“You say good things,” says Addie. “I've a whole book of things men say. I'd like to see one hold up.”"},{no:[],txt:"“I like the way you talk to me,” she says. “It's cost you nothing so far. That's all I'm waiting on.”"}],
 f:[{no:[],txt:"“You make me laugh and I resent it,” says Addie. “A man can joke his way right past a question. I've got questions.”"},{no:[],txt:"“That's very funny,” says Addie, who is trying not to show it. “Now say something you'd have to stand behind.”"}],
 none:[{no:[],txt:"“On what grounds?” says Addie. She'd honestly like to know. “I've nothing in the ledger under your name.”"}]
};
AWAY.addie={where:()=>'Does her father’s banking on Monday and Wednesday mornings.',
 learn:["monroe", "Her father runs Monroe Catering, one of the finest in the city."],
 who:"“Adelaide Monroe,” she says. “Addie. Monroe Catering. If there's a good dinner on Prairie Avenue tonight, it's ours.”",
 end:"Addie closes her book on a finger. “Father'll be counting the spoons,” she says. “He counts them wrong.”",
 bye:"“Good day,” says Addie. She's found her page again.",
 hello:[
   {line:'hello_left_them',t:'“And you’ve left them to it?”',r:"“For one hour,” says Addie. “I've made a list of what will have gone wrong.”"},
   {line:'hello_whats_cooking',t:'“What are they having?”',r:"She tells you. It's nine courses, with the sauces. You weren't hungry before."},
   {line:'hello_never_heard',t:'“I’ve never heard of it.”',r:"“No,” she says kindly. “You'd have to have been asked.”"}],
 spots:{
  "Decoration Day":{corner:'bandstand',look:'The woman in gray, reading a book',first:"The old soldiers have marched by, and some of them are standing about in the sun with their medals on. A young Black woman in gray gets up from her bench to give an old sergeant her seat, and goes on reading standing up.",
   again:"The old soldiers are resting in the shade. Addie's given one of them her bench. She's reading against a tree, and lifts one finger to say she's nearly at the end of the page.",
   opts:[
     {line:'away_what_reading',t:'“What are you reading?”',r:"She turns the cover so you can see it. It has a diagram of a lung on it. “It's lighter than it looks,” says Addie."},
     {line:'away_good_of_you',t:'“That was good of you, giving him your seat.”',r:"“He walked here from Vicksburg,” says Addie. “I walked from the streetcar.”"},
     {line:'away_stiff_neck',t:'“You’ll get a stiff neck, reading like that.”',r:"“I'll get one from looking up,” says Addie."}]},
  Christmas:{corner:'pond',first:"A young Black woman in a good gray coat's walking slowly around the pond with a book open in one glove, turning the pages with her teeth. She hasn't walked into anybody yet.",
   again:"Addie's walking around the pond with a book open in one glove. She turns a page with her teeth and sees you see it. “My hands were cold,” says Addie.",
   opts:[
     {line:'away_watch_way',t:'“I’ll watch where we’re going, if you like.”',r:"She looks at the path, and the people on it, and at you. She takes hold of your sleeve, and goes back to her page. “Step,” you say, now and then."},
     {line:'away_that_good',t:'“Is it that good?”',r:"“It's the spleen,” says Addie. “I've just got to where they find out what it's for.”"},
     {line:'away_into_pond',t:'“You’ll walk into the pond.”',r:"“I've been round it four times,” she says. “It's where I left it.”"}]}}
};
