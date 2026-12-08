import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Objection",
       "\"Send me the details\" is where <em>most leads go quiet.</em>",
       "How to send the details and still get the call.",
       photo=ph("hook"), brief="Woman reading her phone")

c.side("What it means",
       "It's often <em>a polite exit.</em>",
       "Sometimes they're busy. Sometimes they want to compare. Either way, a brochure with no next step gets read \"later\".",
       "Say yes, but agree the next step before you hang up.",
       tags=("WhatsApp", "Follow-up"),
       photo=ph("side"), brief="Typing a message")

c.script("On the call",
         "Say yes, <em>then book the next step</em>",
         [("Parent", "\"Just send me the details on WhatsApp.\""),
          ("You", "\"Sure. So I send the right batch, is Riya in class 9 or 10?\""),
          ("Parent", "\"Class 10.\"")],
         "Then: \"Sending it now. Can I call at 7 tonight for 5 minutes?\" A fixed time makes the follow-up expected.")

c.compare("The message",
          "Brochure dump vs <em>useful details</em>",
          "Dump", ["Three PDFs and a fee chart.", "No name, no question."],
          "Useful", ["One batch, timing and fee for her class.", "\"Talk at 7 as planned?\""])

c.steps("The framework",
        "Details that <em>lead to a call</em>",
        [("Ask one question", "Class, exam or goal, so you send the right thing."),
         ("Send one thing", "The batch that fits, not the whole catalogue."),
         ("Fix a time", "Book a 5-minute call before sending."),
         ("Call on time", "Open with \"Did you get a chance to look?\"")])

c.bottom("Pro tip",
         "Send a <em>voice note</em> too.",
         "A 20-second voice note with their name and the batch you chose stands out in a chat full of forwards.",
         "<strong>Rule:</strong> keep it short and end with the time you'll call.",
         photo=ph("bottom"), brief="Man on a phone call")

c.save("Your \"send details\" checklist",
       "Save this for <em>your next call.</em>",
       ["<b>Say yes,</b> don't argue.",
        "<b>Ask one question</b> before sending.",
        "<b>Send one batch,</b> not the catalogue.",
        "<b>Book a call time</b> before you hang up.",
        "<b>Add a short voice note.</b>",
        "<b>Call on time,</b> every time."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
