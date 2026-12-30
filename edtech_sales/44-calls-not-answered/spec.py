import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "_system"))
from esm import Carousel
P = json.load(open(os.path.join(HERE, "photos.json"))) if os.path.exists(os.path.join(HERE, "photos.json")) else {}
ph = lambda k: P.get(k, {}).get("file")

c = Carousel(HERE)

c.hook("Follow-up",
       "They didn't pick up. <em>That isn't a no.</em>",
       "What to do after the first missed call, without becoming a nuisance.",
       photo=ph("hook"), brief="Hands holding a phone")

c.side("The problem",
       "One try, <em>then \"not interested\".</em>",
       "The parent was driving, in a meeting or didn't know your number. The lead gets marked dead after a single call.",
       "An unanswered call tells you about the timing, not the interest.",
       tags=("Follow-up", "Leads"),
       photo=ph("side"), brief="Caller wearing a headset")

c.steps("The framework",
        "4 tries <em>over 5 days</em>",
        [("Day 1", "Call, then send one WhatsApp straight away."),
         ("Day 2", "Call at a different time of day."),
         ("Day 3", "Send something useful for their child's exam."),
         ("Day 5", "Last call, then a polite closing message.")])

c.script("After call one",
         "The message <em>that gets a reply</em>",
         [("You", "\"Hi Mrs Nair, this is Anu from Bright Path. You asked about NEET coaching for Arjun.\""),
          ("You", "\"I just tried calling. Is 6 pm today or 11 am tomorrow better?\""),
          ("Parent", "\"6 pm is fine.\"")],
         "Who you are, why you called, and two times to choose from.")

c.compare("The message",
          "Ignored vs <em>answered</em>",
          "Ignored", ["\"Call me back.\"", "\"Dear parent, greetings from our institute...\""],
          "Answered", ["Their name and their child's exam.", "One easy question with two choices."])

c.bottom("Pro tip",
         "Change the time, <em>not just the day.</em>",
         "No answer at 11 am? Try 7 pm. Working parents often can't talk during office hours.",
         "<strong>Rule:</strong> if they ask you to stop, stop the same day and mark it.",
         photo=ph("bottom"), brief="Phone in a hand")

c.save("Your no-answer checklist",
       "Save this for <em>your lead list.</em>",
       ["<b>Message</b> right after a missed call.",
        "<b>Say why</b> you're calling.",
        "<b>Offer two times,</b> not \"call me\".",
        "<b>Try another hour</b> on day 2.",
        "<b>Send something useful</b> on day 3.",
        "<b>Close politely</b> on day 5."])

c.follow()

if __name__ == "__main__":
    print("rule problems:", c.check_rules() or "none")
    print("exported", c.export(), "slides") if "--export" in sys.argv else print("built", c.build())
