import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Results day",
       "Results day is your busiest admissions day. <em>Are you ready?</em>",
       "Every family is deciding what's next. Have the scripts ready before the results come out.",
       photo=ph("hook"), brief="Phone showing the time")

c.side("The problem",
       "Most teams <em>wing it.</em>",
       "Counsellors call everyone with the same pitch, or wait a week. By then, families have already decided.",
       "Two scripts, one list, and calls within 24 hours.",
       tags=("Results", "Timing"),
       photo=ph("side"), brief="Student holding a laptop")

c.script("If they did well",
         "Congratulate, <em>then plan</em>",
         [("You", "\"Congratulations to Neha! How is she feeling?\""),
          ("Parent", "\"Very happy, thank you.\""),
          ("You", "\"She's earned it. What's the next goal, and how can we help her get there?\"")],
         "Celebrate first. The next step comes from their goal, not your batch list.")

c.script("If it didn't go well",
         "Listen first, <em>pitch later</em>",
         [("You", "\"I saw the results. How is Arjun doing?\""),
          ("Parent", "\"He's upset. We expected more.\""),
          ("You", "\"That's hard. When he's ready, I'd like to understand what went wrong and show a plan.\"")],
         "Empathy first. Book a later call, don't sell on a bad day.", ground="es-slide--sky")

c.steps("The framework",
        "Results-day <em>plan</em>",
        [("Before results", "Write both scripts and split the list by counsellor."),
         ("Within 24 hours", "Call every lead and current student."),
         ("Listen first", "Ask how they're feeling before anything else."),
         ("Book the next step", "A counselling session with a date.")])

c.bottom("Pro tip",
         "Call <em>your own students</em> first.",
         "Families you already teach decide on next year fastest. A call from you on results day builds trust for the renewal.",
         "<strong>Rule:</strong> no fee talk on the first results-day call.",
         photo=ph("bottom"), brief="Man on a phone call")

c.save("Your results-day checklist",
       "Save this before <em>results come out.</em>",
       ["<b>Two scripts ready:</b> did well and didn't.",
        "<b>Lead list split</b> by counsellor.",
        "<b>Call within 24 hours.</b>",
        "<b>Ask how they feel</b> before anything else.",
        "<b>No fee talk</b> on the first call.",
        "<b>Book a session</b> with a fixed date."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
