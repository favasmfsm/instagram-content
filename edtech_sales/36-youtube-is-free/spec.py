import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Objection",
       "\"It's all free on YouTube.\" <em>Agree, then ask this.</em>",
       "You can't beat free on price. You don't need to.",
       photo=ph("hook"), brief="Man looking at his phone")

c.side("The mistake",
       "Arguing <em>with free.</em>",
       "\"YouTube teachers aren't qualified\" sounds defensive, and it isn't true. The student already likes those videos.",
       "Agree, then help them see what free doesn't give.",
       tags=("Objection", "Value"),
       photo=ph("side"), brief="Laptop on a desk")

c.script("On the call",
         "Agree, <em>then ask</em>",
         [("Student", "\"Everything is free on YouTube.\""),
          ("You", "\"True, there's great content there. How's it going so far?\""),
          ("Student", "\"Okay... but I keep jumping between channels.\""),
          ("You", "\"That's common. What's missing is a plan, tests and someone checking. That's what we add.\"")],
         "Their own answer shows the gap. You just name it.")

c.steps("What free can't give",
        "4 things <em>you add</em>",
        [("A plan", "What to study this week, in the right order."),
         ("Tests", "Regular tests that show where they stand."),
         ("Doubt support", "A real person who answers their question."),
         ("Accountability", "Someone who notices when they fall behind.")])

c.compare("How you say it",
          "Defensive vs <em>helpful</em>",
          "Defensive", ["\"Free videos are useless.\"", "\"Our teachers are better.\""],
          "Helpful", ["\"Keep the videos you like.\"", "\"We'll give you the plan and tests around them.\""])

c.bottom("Pro tip",
         "Offer a <em>free test</em> first.",
         "A short test shows the student where they really stand. Let the result make the case, not you.",
         "<strong>Rule:</strong> never criticise a teacher the student likes.",
         photo=ph("bottom"), brief="Notebook and pen")

c.save("Your YouTube-objection checklist",
       "Save this for your <em>next call.</em>",
       ["<b>Agree</b> that free content is good.",
        "<b>Ask how it's going</b> so far.",
        "<b>Name the gap</b> in their own words.",
        "<b>Plan, tests, doubts, accountability.</b>",
        "<b>Offer a free test</b> to show where they stand.",
        "<b>Never criticise</b> a teacher they like."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
