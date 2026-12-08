import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Counselling",
       "The parent pays. <em>The student decides whether they stay.</em>",
       "How to win the student on the call, not just the parent.",
       photo=ph("hook"), brief="Two people talking across a table")

c.side("The problem",
       "The student <em>never speaks.</em>",
       "The parent asks the questions and pays. The student joins a course they didn't choose, and stops attending in month two.",
       "Give the student a voice on the first call.",
       tags=("Students", "Retention"),
       photo=ph("side"), brief="Young student")

c.script("Ask the student",
         "3 questions, <em>just for them</em>",
         [("You", "\"Rahul, which subject feels hardest right now?\""),
          ("Student", "\"Physics. I get lost in numericals.\""),
          ("You", "\"What score would make you proud this year?\""),
          ("You", "\"And how do you like to study: videos, classes or tests?\"")],
         "When the student names the problem and the goal, the plan becomes theirs.")

c.compare("On the call",
          "Parent only vs <em>both</em>",
          "Parent only", ["\"Your son will join the morning batch.\"", "The student hears about it later."],
          "Both", ["\"Rahul, would mornings or evenings work better for you?\"", "The student chooses with the parent."])

c.steps("The framework",
        "Win both <em>in 4 steps</em>",
        [("Ask for both", "\"Is Rahul around? I'd like to hear from him too.\""),
         ("Student first", "Their hardest subject, goal and study style."),
         ("Parent next", "Their concerns, budget and timing."),
         ("Plan together", "Read the plan back to both and agree.")])

c.bottom("Pro tip",
         "Use the student's <em>own words.</em>",
         "Repeat what they told you: \"You said numericals are the problem. Here's how the batch fixes that.\"",
         "<strong>Rule:</strong> if the student says nothing, the call isn't done.",
         photo=ph("bottom"), brief="Two students looking at a phone")

c.save("Your student-first checklist",
       "Save this for <em>every parent call.</em>",
       ["<b>Ask for the student</b> to join the call.",
        "<b>Hardest subject,</b> goal and study style.",
        "<b>Let them choose</b> the timing.",
        "<b>Then the parent's</b> concerns and budget.",
        "<b>Use the student's words</b> in the pitch.",
        "<b>Agree the plan</b> with both."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
