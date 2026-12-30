import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Lead generation",
       "200 students took your scholarship test. <em>Who called them?</em>",
       "The test brings the leads. The result call brings the admissions.",
       photo=ph("hook"), brief="Empty exam classroom")

c.side("The problem",
       "Results sent. <em>Nobody called.</em>",
       "Many institutes send a rank and a discount code on WhatsApp, then wait. The parent sees a number and no reason to act.",
       "A test result is a reason to talk. Use it.",
       tags=("Scholarship test", "Follow-up"),
       photo=ph("side"), brief="Student writing a test")

c.steps("The framework",
        "Test to admission <em>in 4 steps</em>",
        [("Before the test", "Collect the parent's number and the target exam."),
         ("Within 48 hours", "Call with the result, before you message it."),
         ("Explain the paper", "Two strong chapters, two weak ones."),
         ("Invite both", "A 20-minute review with parent and student.")])

c.script("The result call",
         "Marks first, <em>offer later</em>",
         [("You", "\"Rahul scored 62 out of 100. His algebra is strong.\""),
          ("Parent", "\"Is 62 good?\""),
          ("You", "\"It's a fair start. He lost most marks in geometry. Can you both come on Saturday? We'll go through his paper.\"")],
         "You're giving them something useful before you ask for anything.")

c.compare("After the test",
          "Discount vs <em>diagnosis</em>",
          "Discount", ["\"You won 40% off! Offer ends tonight.\"", "Same message to all 200 families."],
          "Diagnosis", ["\"Here's where he lost marks.\"", "One call about one student."])

c.bottom("Pro tip",
         "Be honest <em>about the scholarship.</em>",
         "Publish the slabs before the test. If everyone \"wins\" 50%, parents talk to each other and stop believing you.",
         "<strong>Rule:</strong> same marks, same scholarship, for every family.",
         photo=ph("bottom"), brief="Student at a classroom window")

c.save("Your test-day checklist",
       "Save this for <em>your next test.</em>",
       ["<b>Parent's number</b> on every form.",
        "<b>Scholarship slabs</b> published first.",
        "<b>Call within 48 hours</b> of the test.",
        "<b>Two strong,</b> two weak chapters.",
        "<b>Invite parent and student</b> together.",
        "<b>Fees come after</b> the review."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
