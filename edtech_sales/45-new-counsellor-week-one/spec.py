import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Team",
       "New counsellor? <em>Don't hand them leads on day one.</em>",
       "A simple first week that protects your leads and their confidence.",
       photo=ph("hook"), brief="Woman in a blazer in an office")

c.side("The problem",
       "Here's a list. <em>Start calling.</em>",
       "They don't know the batches, the fees or the common questions yet. Good leads get weak calls, and the new hire loses confidence.",
       "Your leads shouldn't be their practice.",
       tags=("Training", "Sales heads"),
       photo=ph("side"), brief="Team with headsets")

c.numbered("Their first <em>5 days</em>",
           [("Day 1: Listen", "Ten recorded calls, good and bad."),
            ("Day 2: Learn", "Batches, fees, refund policy, results."),
            ("Day 3: Role play", "Five common objections, out loud."),
            ("Days 4 and 5: Call", "Older leads first, with you listening.")],
           photo=ph("band"), brief="Training in an office")

c.script("After their first call",
         "Coach <em>one thing</em>",
         [("You", "\"What do you think went well?\""),
          ("New", "\"I explained the batch clearly.\""),
          ("You", "\"You did. Next call, ask about the student before the batch. Just that one thing.\"")],
         "One fix per call is easy to remember. Ten fixes aren't.")

c.compare("Week one target",
          "Admissions vs <em>habits</em>",
          "Too early", ["\"Close 3 admissions this week.\"", "Scolding after a bad call."],
          "Better", ["\"Ask 3 questions on every call.\"", "Notes updated after every call."])

c.bottom("Pro tip",
         "Give them <em>one page.</em>",
         "Fees, batch timings, refund policy, five objections and answers. Keep it next to the phone.",
         "<strong>Rule:</strong> fresh leads only after they pass a role play with you.",
         photo=ph("bottom"), brief="Whiteboard session in an office")

c.save("Your onboarding checklist",
       "Save this for <em>your next hire.</em>",
       ["<b>Ten recorded calls</b> on day 1.",
        "<b>One-page fact sheet</b> by the phone.",
        "<b>Five objections</b> in role play.",
        "<b>Older leads first,</b> with you listening.",
        "<b>One fix</b> after each call.",
        "<b>Habits, not targets,</b> in week one."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
