import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("For founders",
       "You're tracking leads. <em>Track these 4 numbers instead.</em>",
       "Lead count tells you how busy you are. These tell you where admissions leak.",
       photo=ph("hook"), brief="Team at a whiteboard")

c.side("The problem",
       "More leads <em>won't fix a leak.</em>",
       "If leads go cold before the first call, or demos don't convert, buying more leads just buys more losses.",
       "Find the stage that leaks, then fix that stage.",
       tags=("Funnel", "Metrics"),
       photo=ph("side"), brief="Sticky notes")

c.numbered("The <em>4 numbers</em>",
           [("Speed to first call", "Minutes from enquiry to the first real conversation."),
            ("Demo show-up rate", "Of demos booked, how many attended?"),
            ("Demo to admission", "Of demos attended, how many paid?"),
            ("Cost per admission", "Total ad spend ÷ admissions, not ÷ leads.")],
           photo=ph("band"), brief="Whiteboard with notes")

c.compare("What to look at",
          "Vanity vs <em>useful</em>",
          "Vanity", ["\"We got 2,000 leads this month.\"", "\"Cost per lead is down.\""],
          "Useful", ["\"First call in under 5 minutes for most leads.\"", "\"Cost per admission went down.\""])

c.steps("Read the numbers",
        "Which one <em>to fix first</em>",
        [("Slow first call", "Fix lead routing and alerts before anything else."),
         ("Low show-up", "Confirm on the call, remind 24 h and 1 h before."),
         ("Low demo to admission", "Review the demo and the follow-up call."),
         ("High cost per admission", "Only then change ads and targeting.")])

c.bottom("Pro tip",
         "One sheet, <em>every Monday.</em>",
         "Put the 4 numbers per counsellor and per course on one sheet. Look at the trend, not one week.",
         "<strong>Rule:</strong> fix one stage at a time, so you know what worked.",
         photo=ph("bottom"), brief="Laptop and notebook")

c.save("Your weekly funnel check",
       "Save this for your <em>Monday meeting.</em>",
       ["<b>Speed to first call</b> in minutes.",
        "<b>Demo show-up rate</b> per counsellor.",
        "<b>Demo to admission</b> per course.",
        "<b>Cost per admission,</b> not per lead.",
        "<b>Fix the earliest leak</b> first.",
        "<b>Change one thing</b> at a time."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
