import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Fees",
       "\"Can we pay in instalments?\" <em>is a buying signal.</em>",
       "Don't fumble it. Here's how to explain payment options clearly.",
       photo=ph("hook"), brief="Two people talking at a table")

c.side("Why it matters",
       "They're asking <em>how,</em> not whether.",
       "A parent who asks about instalments is picturing the child in the course. A confusing answer brings back the doubt.",
       "Be clear, be honest, and finish on the same call.",
       tags=("Fees", "EMI"),
       photo=ph("side"), brief="Laptop and notepad")

c.script("On the call",
         "Check, then <em>explain simply</em>",
         [("Parent", "\"Can we pay in parts?\""),
          ("You", "\"Yes. Before options: is this the batch you want for Aman?\""),
          ("Parent", "\"Yes, the weekend one.\"")],
         "Then give two options, full or 3 parts, with exact dates. Now the talk is how to pay, not whether to join.")

c.compare("How you explain",
          "Confusing vs <em>clear</em>",
          "Confusing", ["\"EMI is available, details in the PDF.\"", "Hidden processing fees found later."],
          "Clear", ["Each amount and date, said out loud.", "Every charge and the refund rule in writing."])

c.steps("The framework",
        "Instalments <em>in 4 steps</em>",
        [("Confirm the batch", "They're sold on the course before you talk payment."),
         ("Give two options", "Full payment or a fixed plan. Not five."),
         ("Say every number", "Amounts, dates, any EMI or loan charges."),
         ("Pay on the call", "Send the link and stay on while they pay the first part.")])

c.bottom("Pro tip",
         "Put it <em>in writing</em> the same day.",
         "Send a short message with each amount, each due date, and the refund policy. It prevents arguments in month three.",
         "<strong>Rule:</strong> never let a parent discover a charge later.",
         photo=ph("bottom"), brief="Writing on paper")

c.save("Your instalment checklist",
       "Save this for your <em>fee conversations.</em>",
       ["<b>Treat the question</b> as a buying signal.",
        "<b>Confirm the batch</b> first.",
        "<b>Offer two options,</b> not five.",
        "<b>Say every amount and date</b> out loud.",
        "<b>All charges and refunds</b> in writing.",
        "<b>First payment</b> on the same call."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
