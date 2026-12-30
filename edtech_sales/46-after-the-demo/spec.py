import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Follow-up",
       "They liked the demo. <em>Then nobody followed up.</em>",
       "Four touches in five days, each with a reason to talk.",
       photo=ph("hook"), brief="Parent and child at a laptop")

c.side("The problem",
       "\"Any update, <em>ma'am?\"</em>",
       "That message gives the parent nothing new. It only reminds them that you want the money.",
       "Every follow-up should be useful even if they never join.",
       tags=("Demo", "Follow-up"),
       photo=ph("side"), brief="Mother and daughter with a laptop")

c.steps("The framework",
        "4 touches <em>in 5 days</em>",
        [("Within 1 hour", "Call. Ask the student how the class felt."),
         ("Day 1", "Send the notes or a clip from that class."),
         ("Day 3", "Call the parent about one thing the teacher saw."),
         ("Day 5", "Share the real batch date and ask directly.")])

c.script("Day 3 call",
         "Bring <em>something new</em>",
         [("You", "\"Our teacher noticed Diya solves quickly but skips steps.\""),
          ("Parent", "\"Yes, she loses marks for that in school too.\""),
          ("You", "\"In this batch they practise full written answers every week. Would that help her?\"")],
         "A detail about their child is worth more than any brochure.")

c.compare("Your message",
          "Chasing vs <em>helping</em>",
          "Chasing", ["\"Any update, ma'am?\"", "\"Last 2 seats, hurry!\""],
          "Helping", ["\"Here are Diya's notes from today.\"", "\"The batch starts on the 12th.\""])

c.bottom("Pro tip",
         "Ask the teacher <em>for one line.</em>",
         "After every demo, get one line about each student: what they did well, or where they got stuck.",
         "<strong>Rule:</strong> only use a deadline that is real.",
         photo=ph("bottom"), brief="Student working by lamp light")

c.save("Your after-demo checklist",
       "Save this for <em>your next demo.</em>",
       ["<b>Call within an hour</b> of the class.",
        "<b>Talk to the student</b> first.",
        "<b>Send notes</b> or a clip on day 1.",
        "<b>One teacher detail</b> on day 3.",
        "<b>Real batch date</b> on day 5.",
        "<b>Ask directly:</b> yes, no or when."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
