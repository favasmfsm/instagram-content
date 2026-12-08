import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Walk-ins",
       "A parent walked in. <em>Don't hand them a brochure.</em>",
       "A walk-in is your warmest lead. Here's how to make the visit count.",
       photo=ph("hook"), brief="Reception desk")

c.side("The problem",
       "Brochure, <em>goodbye.</em>",
       "The parent waits, gets a fee sheet and a brochure, and leaves to visit two other centres the same afternoon.",
       "Every walk-in should leave with a booked demo.",
       tags=("Centre", "Front desk"),
       photo=ph("side"), brief="Two people in a meeting")

c.steps("The framework",
        "Walk-in to demo <em>in 4 steps</em>",
        [("Greet in a minute", "Stand up, use their name, offer water."),
         ("Sit and listen", "Ask about the student before showing anything."),
         ("Show, don't tell", "A classroom, a test report or a live class for 5 minutes."),
         ("Book the demo", "Date and time fixed before they leave.")])

c.script("At the desk",
         "Listen <em>before you show</em>",
         [("Parent", "\"What are your fees for class 11?\""),
          ("You", "\"I'll go through that. First, which stream is your daughter in, and how is she finding it?\""),
          ("Parent", "\"Science. Maths is the problem.\""),
          ("You", "\"Let me show you our maths class for 5 minutes, then we'll look at fees.\"")],
         "The fee makes sense once they've seen what it pays for.")

c.compare("The visit",
          "Brochure vs <em>experience</em>",
          "Brochure", ["\"Here's our fee sheet, take a look.\"", "No name or number collected."],
          "Experience", ["A short look at a real class.", "Name, number and demo time saved."])

c.bottom("Pro tip",
         "Call them <em>the same evening.</em>",
         "\"Thank you for visiting today. Priya's demo is on Saturday at 10. Any questions before then?\"",
         "<strong>Rule:</strong> no walk-in leaves without a name, a number and a next date.",
         photo=ph("bottom"), brief="Empty meeting room")

c.save("Your walk-in checklist",
       "Save this for your <em>front desk.</em>",
       ["<b>Greet within a minute,</b> by name.",
        "<b>Sit down and ask</b> about the student.",
        "<b>Show a class</b> or a test report.",
        "<b>Then the fees,</b> with context.",
        "<b>Book the demo</b> before they leave.",
        "<b>Call the same evening.</b>"])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
