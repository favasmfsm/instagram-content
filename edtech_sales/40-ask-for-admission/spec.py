import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Closing",
       "Great call, no admission? <em>You never asked.</em>",
       "How to ask for the admission, clearly and without pressure.",
       photo=ph("hook"), brief="Meeting at a table")

c.side("The problem",
       "\"Let me know.\"",
       "The parent liked the demo, the plan made sense, and the call ends with \"Let me know if you have questions.\" Then nothing.",
       "If you don't ask, the decision gets pushed to \"later\".",
       tags=("Closing", "Next step"),
       photo=ph("side"), brief="Two people at a laptop")

c.script("The close",
         "Summarise, recommend, <em>ask</em>",
         [("You", "\"So: Kabir wants 90+ in maths, and evenings suit him.\""),
          ("You", "\"I'd recommend the Tuesday-Thursday evening batch.\""),
          ("You", "\"Shall I reserve his seat in that batch today?\"")],
         "Then stop talking. Let them answer.")

c.compare("The ending",
          "Weak vs <em>clear</em>",
          "Weak", ["\"Let me know if you're interested.\"", "\"Think about it and get back to me.\""],
          "Clear", ["\"Shall I reserve his seat today?\"", "\"Should we start with the first instalment?\""])

c.steps("The framework",
        "Ask <em>in 4 steps</em>",
        [("Summarise", "Their goal and their constraints, in their words."),
         ("Recommend one", "One batch, not a menu of options."),
         ("Ask directly", "A yes-or-no question about joining."),
         ("Stay quiet", "Let them think. Don't fill the silence.")])

c.bottom("Pro tip",
         "A \"not yet\" <em>is useful too.</em>",
         "If they hesitate, ask \"What would you need to feel sure?\" Now you know the real objection.",
         "<strong>Rule:</strong> every call ends with a yes, a no, or a fixed next date.",
         photo=ph("bottom"), brief="Desk phone")

c.save("Your closing checklist",
       "Save this for <em>every call.</em>",
       ["<b>Summarise</b> their goal and needs.",
        "<b>Recommend one</b> batch.",
        "<b>Ask directly</b> for the admission.",
        "<b>Stay quiet</b> after you ask.",
        "<b>If they hesitate,</b> ask what they need.",
        "<b>Never end</b> without a next date."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
