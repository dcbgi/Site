/* OUTCOMES: everything that can happen between you and a woman besides what you
   say, and what each costs or earns. The code only names what happened, with
   outcome(id,name); every amount is here. (All the designer's unless marked draft.)
   court / charm / funny: her view of you · rep: your reputation
   family: her family's favor
   next: what the game does after a failed circumstance check */
const OUTCOMES={
 date_showed_up:{court:.25},
 date_outing_loved:{court:.5},
 date_outing_neutral:{},
 date_outing_hated:{court:-.5},                    // (draft)
 stopped_seeing_you:{court:-3},                    // (draft) you left it too long, and she isn't looking for a husband
 gift_loved:{court:2},
 gift_liked:{court:.5},
 gift_hated:{court:-1},
 gift_repeat:{},                                   // she already has one from you
 date_missed:{court:-1.5},                         // (draft)
 dinner_missed:{court:-1.5,family:-2},              // (draft)
 seen_with_another:{court:-1,rep:-1},              // (draft)
 rumor_of_another:{court:-.5},                     // (draft)
 seen_kissing:{family:-3,rep:-1},   // (draft)
 helped_her_father:{family:1},                     // (draft) you met him by chance and did him a good turn
 told_her_father:{family:.5},                      // (draft) and said you know his daughter
 /* Circumstance checks: the situation you turned up in, not something you said. */
 date_circumstance_check_fail_insufficientfunds:{court:-5,charm:-1,next:'ask_her_to_pay'},
 date_circumstance_check_fail_ungroomed:{court:-3,next:'date_off'},
 dinner_circumstance_check_fail_ungroomed:{court:-3,family:-2,next:'date_off'}   // (family draft)
};
/* The only sizes an answer may be worth, up or down (designer). */
const FEELING_SIZES=[.10,.15,.25,.5];
