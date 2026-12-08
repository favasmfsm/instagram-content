import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Upskilling",
       "\"Is there a job guarantee?\" <em>Never promise a job.</em>",
       "Here's the honest answer that still sells.",
       photo=ph("hook"), brief="Professional at a desk")

c.side("The trap",
       "A promise <em>you can't keep.</em>",
       "\"100% placement\" closes the sale today and brings angry reviews in six months. No institute controls who an employer hires.",
       "Say what you do control, and prove it.",
       tags=("Honesty", "Outcomes"),
       photo=ph("side"), brief="Two colleagues working")

c.script("On the call",
         "Honest, <em>and still selling</em>",
         [("Learner", "\"Is there a job guarantee?\""),
          ("You", "\"No one can guarantee a job, and I won't. Here's what we do guarantee.\""),
          ("You", "\"Portfolio projects, mock interviews, and referrals to our hiring partners.\"")],
         "Then share real outcomes of learners like them, with consent. Honesty builds trust; specifics sell.")

c.compare("What you say",
          "Risky vs <em>honest</em>",
          "Risky", ["\"100% job guarantee.\"", "\"Everyone gets placed in 3 months.\""],
          "Honest", ["\"Here's exactly what placement support includes.\"", "\"Here are real outcomes, shared with consent.\""])

c.steps("The framework",
        "Answer it <em>in 4 steps</em>",
        [("Be honest", "No one can promise a job. Say so first."),
         ("List the support", "Projects, mock interviews, referrals, resume help."),
         ("Show real outcomes", "Learners like them, with written consent."),
         ("Put it in writing", "Placement support and refund policy, sent the same day.")])

c.bottom("Pro tip",
         "Ask what <em>job they want.</em>",
         "\"Which role are you aiming for?\" Then show the skills and projects that role needs, and where the course covers them.",
         "<strong>Rule:</strong> if it isn't in writing, don't say it on the call.",
         photo=ph("bottom"), brief="Man at a desk with a phone")

c.save("Your job-guarantee checklist",
       "Save this for your <em>upskilling team.</em>",
       ["<b>Never promise</b> a job or salary.",
        "<b>Say what you guarantee:</b> the support.",
        "<b>Ask which role</b> they're aiming for.",
        "<b>Show real outcomes</b> with consent.",
        "<b>Placement policy</b> in writing.",
        "<b>Refund terms</b> clear before payment."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
