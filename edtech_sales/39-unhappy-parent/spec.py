import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Retention",
       "An angry parent call is <em>a renewal you can still save.</em>",
       "How to handle complaints mid-course and win back trust.",
       photo=ph("hook"), brief="Woman on a phone call")

c.side("Why it matters",
       "Silent parents <em>just leave.</em>",
       "Most unhappy families don't call. They stop attending and don't renew. A parent who complains still wants it to work.",
       "Treat the call as a second chance, not an attack.",
       tags=("Retention", "Trust"),
       photo=ph("side"), brief="Man reading his phone")

c.script("On the call",
         "Listen, <em>don't defend</em>",
         [("Parent", "\"Her marks have dropped and no one told us!\""),
          ("You", "\"I'm sorry. You should have heard from us first. Can you tell me what you've noticed?\""),
          ("Parent", "\"She says the doubts class is always full.\""),
          ("You", "\"Thank you. I'll set up a one-to-one doubt session this week and call you Friday.\"")],
         "Let them finish. Agree on one fix with a date.")

c.compare("Your reply",
          "Defensive vs <em>helpful</em>",
          "Defensive", ["\"Other students are doing fine.\"", "\"She needs to study more at home.\""],
          "Helpful", ["\"Tell me what you've noticed.\"", "\"Here's one thing we'll do by Friday.\""])

c.steps("The framework",
        "Save it <em>in 4 steps</em>",
        [("Listen fully", "No interrupting, no excuses."),
         ("Own your part", "\"You should have heard from us first.\""),
         ("One fix, one date", "Specific, small and in your control."),
         ("Call back", "On the date you promised, with the result.")])

c.bottom("Pro tip",
         "Write it down, <em>then follow up.</em>",
         "Log the complaint, the fix and the date. Tell the teacher. Check in again two weeks later.",
         "<strong>Rule:</strong> never promise a fix you can't deliver by the date you give.",
         photo=ph("bottom"), brief="Journal and pen")

c.save("Your complaint-call checklist",
       "Save this for <em>tough calls.</em>",
       ["<b>Listen fully,</b> don't interrupt.",
        "<b>Don't defend</b> or blame the student.",
        "<b>Own your part</b> out loud.",
        "<b>One fix</b> with a date.",
        "<b>Call back</b> on that date.",
        "<b>Check in again</b> two weeks later."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
