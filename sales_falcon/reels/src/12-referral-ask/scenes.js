// Reel 12: referral ask. Ask on the win day, be specific, hand them a ready message.
const F = (s, o = {}) => falcon(458, 640, s, { scale: 0.5, flip: true, ...o });
const REEL = {
  dark: "A",
  build() {
    scene("A", "Happy customer.<br><mark>Referral?</mark>", s => {
      customer(150, 430, s, { scale: 0.9, moods: "happy" });
      chat(250, 300, 240, "Super service!", s + 0.3, { size: 24 });
      big(370, 520, "Referral?", at("a", 0.55), { size: 40 });
    });
    scene("B", "ഇങ്ങനെ <mark>ചോദിക്കല്ലേ</mark>", s => {
      F(s, { moods: "stern", head: [[at("b", 0.15), "shake"]] });
      sayThis(40, 300, 330, "ആരെങ്കിലും ഉണ്ടെങ്കിൽ പറയണേ sir.", s + 0.2, false, { size: 23 });
      big(205, 520, "0 പേര്", at("b", 0.6), { size: 44, color: MUTED });
    });
    scene("C", "Pushy അല്ല,<br><mark>help</mark>", s => {
      F(s, { poses: [[0, "cross"], [at("c", 0.5), "point"]] });
      card(40, 300, 330, "\"Pushy ആയി തോന്നുമോ?\"", s + 0.2, { size: 22, center: true });
      cross(355, 330, at("c", 0.35), 14);
      card(40, 400, 330, "Happy customer-ന് help ചെയ്യാൻ സന്തോഷം", at("c", 0.6), { size: 22, fill: TINT });
    });
    scene("D", "1. Win day-ൽ<br><mark>ചോദിക്കൂ</mark>", s => {
      F(s, { poses: "point", moods: "happy" });
      row(40, 290, 330, "\"Super\" എന്ന് പറഞ്ഞ ദിവസം", s + 0.2, true, { size: 21 });
      row(40, 380, 330, "Billing സമയത്ത്", at("d", 0.5), false, { size: 21 });
      row(40, 450, 330, "Complaint-ന് ശേഷം", at("d", 0.7), false, { size: 21 });
    });
    scene("E", "2. <mark>Specific</mark> ആകൂ", s => {
      F(s, { poses: "point", head: [[at("e", 0.8), "nod"]] });
      sayThis(40, 300, 330, "നിങ്ങളെപ്പോലെ ഈ problem ഉള്ള ഒരാളെ അറിയാമോ? ഒരു intro മതി.", s + 0.2, true, { size: 22 });
    });
    scene("F", "3. Message <mark>ready</mark>", s => {
      chat(52, 290, 400, "Thanks Rahul! Forward ചെയ്യാൻ ഒരു ready message ഇതാ:", s + 0.2, { size: 21, side: "right" });
      chat(88, 400, 400, "\"ഞങ്ങൾ ഇവരെ use ചെയ്യുന്നു, stock issue തീർന്നു. Anil-നെ നേരിട്ട് വിളിക്കൂ.\"", at("f", 0.35), { size: 21, side: "right", fill: TINT });
      example(s + 0.3, 488, 600);
    });
    scene("G", "<mark>Thank you</mark> loop", s => {
      chat(52, 300, 340, "Done, 2 പേർക്ക് അയച്ചു.", s + 0.2, { size: 23, meta: "Rahul Nair" });
      chat(148, 420, 340, "Thank you Rahul!", at("g", 0.5), { size: 23, side: "right", fill: TINT });
      example(s + 0.3, 488, 600);
    });
    dmEnd("H", "h", "<mark>playbook</mark> എന്ന് DM", "playbook", "Referral request message");
  },
};
