/* WHAT HER FAMILY MAKES OF YOU: one entry per woman, for lines said in front of her family
   (fam on a choice) → [favor, why]. Bigger sizes than hers, because you rarely see them.
   Favor runs 0–10 and decides whether they'll have you (parentsMind). Not shown to the player.
   A line that matters to both her and them has a row here and one in FEELINGS. */
const FAMILY_SIZES=[.25,.5,.75,1];   // the only sizes, up or down
const FAMILIES={
 greta:{
  ive_come_to_call_on:[.5,'asks the father’s leave first'],
  step_past_him_and_call:[-.5,'walks through the house as if he owned it'],
  i_load_freight_at_the:[.5,'hard, honest work'],
  im_at_the_forge_up:[1,'a trade, the thing Heinrich respects most'],
  i_trade_on_the_board:[-.75,'speculation is gambling in a better coat'],
  whatever_pays_honestly_until_i:[.5,'honest, and looking to do better'],
  im_working_on_investments_ill:[-.5,'talk, not work'],
  ask_about_the_brick_oven:[1,'sees the work of his hands'],
  something_of_my_own_a:[.75,'what he wanted himself once'],
  to_be_rich:[-.5,'money for its own sake'],
  thank_him_and_ask_if:[.5,'manners, and he is asked again'],
  ask_if_you_may_take:[.5,'the Turner Hall is his own hall'],
  earns_honestly:[.75,'and he knows it to be true'],
  speculates:[-1,'says honest, and trades or gambles'],
  savings_enough:[1,'careful with money'],
  savings_short:[-.5,'not enough put by for a household'],
  one_day_shell_have_a:[.75,'has listened to his daughter'],
  mumble_something_about_the_weather:[-.75,'a man should be able to ask']
 },
 nora:{
  savings_enough:[1,'Nora would never want for coal'],
  savings_short:[-.75,'Mrs. Quinn has lived on not enough'],
  im_rising_give_me_five:[-.25,'they have heard promises before'],
  charm_her_with_talk_of:[.5,'proud of her girl'],
  money_isnt_everything_maam:[-.75,'only people with money say that'],
  i_am:[1,'the one thing Mr. Quinn needed to hear'],
  id_convert_for_her:[.5,'willing, if not born to it'],
  does_it_matter:[-1,'to them it matters most of all']
 },
 clara:{
  of_course_maam:[.5,'follows the rules of the house'],
  compliment_her_parlor_sincerely_and:[.75,'the parlor is her pride'],
  is_that_really_necessary:[-.75,'questions her rules under her roof']
 },
 eleanor:{
  compliment_the_room_carefully:[.5,'her mother chose every piece'],
  mention_your_savings_at_the:[.75,'prudence is what they look for'],
  ask_after_her_health:[.5,'nobody else asks any more'],
  savings_enough:[1,'a man who has something to show'],
  savings_some:[.25,'a start, no more'],
  savings_short:[-.75,'nothing to offer'],
  talk_shop_wholesale_prices_freight:[1,'speaks Walter Price’s language'],
  i_mean_to_rise_sir:[-.25,'every clerk he hires says so'],
  joke_about_it:[-.5,'he doesn’t joke about money'],
  stay_perfectly_polite:[.5,'her parents’ idea of a suitor'],
  the_world_sir_she_wants:[-.75,'would take their daughter away'],
  talk_about_your_plans_for:[.75,'a plan he can weigh'],
  my_love_sir:[-.5,'worth nothing in his ledger']
 },
 vivienne:{
  perfect_manners_every_fork_in:[1,'nothing to fault, though she looked'],
  savings_enough:[1,'the Ashfords need money more than they let on'],
  savings_short:[-1,'an insult at this address'],
  what_a_lovely_home:[.25,'expected, and correct'],
  speak_honestly_about_your_work:[-.75,'one doesn’t mention work'],
  i_know_about_the_railroad:[1,'knows the secret, and offers help'],
  flatter_her:[-.5,'has been flattered by better'],
  i_love_your_daughter:[-.5,'love is not what is being discussed']
 },
 hannah:{
  shake_his_hand_hard:[.5,'a proper grip'],
  what_did_he_really_say:[-.25,'talks past him in his own house'],
  smile_and_wait:[.25,'patient, not proud'],
  greet_him_in_swedish:[1,'learned it for them'],
  eat_three_buns_without_stopping:[.75,'a man with an appetite can work'],
  refuse_politely_youre_not_hungry:[-.75,'you don’t refuse food in this house'],
  say_the_one_swedish_word:[.75,'the right word at the right time'],
  savings_enough:[.75,'steady and careful'],
  savings_short:[-.5,'a farmer in Minnesota has more'],
  ill_write_to_the_farmer:[.5,'would settle it like a man']
 },
 maggie:{
  charm_her_mother:[.5,'softer than she looks'],
  a_formal_bow:[.25,'manners cost nothing'],
  wipe_your_boots_very_thoroughly:[.75,'respects a floor she scrubbed'],
  savings_enough:[1,'her last son-in-law left only debts'],
  savings_short:[-.75,'she has seen where that leads'],
  ill_settle_with_shea_today:[1,'lifts the weight off the whole house'],
  never_gambled:[1,'gambling is what ruined them'],
  has_gambled:[-1,'and lied about it'],
  win_her_over:[.5,'makes the effort']
 },
 lillian:{
  talk_hog_prices_and_freight:[1,'Big Ed’s favorite subject'],
  match_his_volume:[.5,'isn’t scared of him'],
  be_quietly_perfectly_formal:[-.5,'feels looked down on'],
  what_a_magnificent_house:[.75,'he built it to be admired'],
  savings_enough:[1,'a man who can make money'],
  savings_short:[-.75,'he had more at that age'],
  shell_run_shaw_packing_one:[-.75,'caught out in front of company'],
  talk_refrigerated_railcars_until_he:[1,'sees the next big thing too'],
  old_money_wont_have_her:[.5,'true, and he minds it'],
  who_cares_what_the_ashfords:[.75,'what he has wanted to say for years']
 },
 addie:{
  eat_everything:[.5,'the surest compliment to the cook'],
  compliment_the_food_specifically:[1,'really tasted it'],
  refuse_politely:[-.75,'turns down their hospitality'],
  ask_for_the_recipe:[.75,'the question she hopes for'],
  i_have_sir_im_not:[1,'has thought about the cost and stays'],
  people_should_mind_their_business:[-.25,'hasn’t thought it through'],
  honestly_i_hadnt:[.5,'honest, and willing to think'],
  it_doesnt_matter_to_me:[-.75,'it matters to their daughter'],
  speak_from_the_heart:[1,'character is what they look for'],
  because_shes_the_best_person:[.75,'sees what they see'],
  savings_enough:[.25,'good to know, not the point'],
  savings_short:[-.25,'they would help, but still'],
  times_are_changing_sir:[-.5,'he has heard that all his life']
 },
 jo:{},   // no family here to win over
 isabel:{
  savings_enough:[1,'Silas Crane counts first and talks second'],
  savings_short:[-.75,'a waste of his morning'],
  talk_wheat_futures_with_him:[1,'the only talk worth lowering a paper for'],
  im_here_for_isabel_sir:[.5,'plain speaking'],
  ignore_isabel_and_charm_her:[.25,'pleases her mother, nobody else'],
  answer_well:[.75,'stands up to a hard question'],
  because_i_asked_her_what:[-.5,'suggests he never asked']
 }
};
