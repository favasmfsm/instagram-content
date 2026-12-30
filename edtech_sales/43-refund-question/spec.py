import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Objection",
       "\"What if we want to stop?\" <em>Answer the refund question straight.</em>",
       "A parent who asks about refunds is picturing themselves joining.",
       photo=ph("hook"), brief="Woman on a phone call at a desk")

c.side("Why it matters",
       "A vague answer <em>sounds like a no.</em>",
       "\"Don't worry, that won't happen\" makes a careful parent worry more. They'll assume the policy is bad.",
       "Clear terms build more trust than a promise.",
       tags=("Trust", "Fees"),
       photo=ph("side"), brief="Calculator on papers")

c.script("On the call",
         "Say it <em>plainly</em>",
         [("Parent", "\"What if she doesn't like it after a month?\""),
          ("You", "\"Fair question. I'll read you our policy and send it on WhatsApp now, so you have it in writing.\""),
          ("You", "\"What would make you feel it isn't working for her?\"")],
         "The policy answers the question. The follow-up finds the worry.")

c.compare("Your reply",
          "Dodge vs <em>clear</em>",
          "Dodge", ["\"Nobody asks for refunds here.\"", "\"We'll see when the time comes.\""],
          "Clear", ["\"Here are the dates and amounts.\"", "\"This part is not refundable.\""])

c.steps("The framework",
        "Answer it <em>in 4 steps</em>",
        [("Welcome it", "\"Fair question.\" No defensive tone."),
         ("State the policy", "Dates, amounts and what isn't refundable."),
         ("Put it in writing", "Send it before they pay, not after."),
         ("Ask the worry", "\"What would make this not work for her?\"")])

c.bottom("Pro tip",
         "Promise <em>a week-two call.</em>",
         "\"I'll call you after her second week. If something isn't right, we'll sort it out early.\" Then make that call.",
         "<strong>Rule:</strong> never promise a refund your institute's policy doesn't allow.",
         photo=ph("bottom"), brief="Signing a document")

c.save("Your refund checklist",
       "Save this for <em>fee calls.</em>",
       ["<b>Know the policy</b> before you dial.",
        "<b>Welcome</b> the question.",
        "<b>Say what isn't</b> refundable.",
        "<b>Send it in writing</b> before payment.",
        "<b>Ask</b> what worries them.",
        "<b>Book a check-in</b> for week two."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
