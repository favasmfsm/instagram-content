import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Objection",
       "\"She already goes to tuition.\" <em>Good. Now ask this.</em>",
       "The parent has already said yes to paying for help. Find out if it's working.",
       photo=ph("hook"), brief="Tutor with books")

c.side("The problem",
       "Don't attack <em>the other tutor.</em>",
       "\"Our teachers are better\" makes the parent defend a choice they made. Now you're arguing, not helping.",
       "Ask about the result, not about the teacher.",
       tags=("Objection", "Parents"),
       photo=ph("side"), brief="Counsellor and student at a desk")

c.script("On the call",
         "Ask about <em>the result</em>",
         [("Parent", "\"She already goes to tuition for maths.\""),
          ("You", "\"That's good. How have her last two test marks been?\""),
          ("Parent", "\"About the same, actually.\""),
          ("You", "\"Do you know where she loses marks?\"")],
         "Let the parent spot the gap. Don't point at it for them.")

c.compare("Your reply",
          "Attack vs <em>ask</em>",
          "Attack", ["\"Local tuition won't get her 90.\"", "\"You should switch to us.\""],
          "Ask", ["\"What's going well there?\"", "\"What would you like to be better?\""])

c.steps("The framework",
        "From tuition to <em>a trial</em>",
        [("Respect it", "\"Good that she's getting help.\""),
         ("Ask for the result", "Last two test marks, not opinions."),
         ("Name one gap", "Tests, doubts, feedback or timing."),
         ("Offer a small step", "One free test or one demo class.")])

c.bottom("Pro tip",
         "If it's working, <em>say so.</em>",
         "\"Her marks are going up. Stay there, and call me if class 11 feels different.\" Parents remember that.",
         "<strong>Rule:</strong> never ask a parent to leave a tutor who is getting results.",
         photo=ph("bottom"), brief="Two people talking at a table")

c.save("Your tuition checklist",
       "Save this for <em>your next call.</em>",
       ["<b>Respect</b> the current tutor.",
        "<b>Ask for marks,</b> not opinions.",
        "<b>Find one gap</b> together.",
        "<b>Offer a free test</b> or a demo.",
        "<b>Don't push</b> a mid-term switch.",
        "<b>If it's working,</b> say so."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
