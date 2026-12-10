# The Sales Falcon: Reel standards

These are the standards for every Sales Falcon reel. The rules every page shares are in [../README.md](../README.md). Voice and content rules are in [CLAUDE.md](CLAUDE.md), [_system/carousel-brief.md](_system/carousel-brief.md) and [_system/design-brief.md](_system/design-brief.md). Logo files are described in [README.txt](README.txt).

## The character: the Falcon

One animated character appears in all Sales Falcon reels.

| | |
|---|---|
| Who | A strong cartoon falcon, an experienced sales leader. No clothes. |
| Look | Built like a peregrine: broad shoulders, slate-grey back and wings, a pale barred chest, gold beak and feet. His white head with swept-back blade feathers comes from the logo. Arms crossed by default. Confident, never a hype guru. |
| Colours | Wings and back in Muted `#8A8F98`, head and chest in Paper `#F6F4EF`, beak and feet in Accent `#FFC21A`, outlines in Ink `#111418`. No colours from outside the palette below. |
| Name | _To name later_ |
| Role | He coaches a sales manager: points to the line to say, shakes his head at the wrong move, nods at the right one. His beak moves when he speaks. |

- He only appears when a reel needs someone to explain. A reel that is just a script card or a cheat sheet can run without him.
- He looks the same in every reel. He is drawn once, in `reels/src/cast.js` (`falcon()`), and reused.
- The Falcon is the page's mascot. He never promotes our own products.

## Theme

Use only the Sales Falcon palette from [_system/design-brief.md](_system/design-brief.md):

| Role | Hex |
|---|---|
| Ink (dark base) | `#111418` |
| Paper (light base) | `#F6F4EF` |
| Accent | `#FFC21A` |
| Good / do | `#1FA855` |
| Bad / don't | `#E5484D` |
| Muted | `#8A8F98` |

As the design brief says, never reuse PyngDesk or Wabadesk colours, fonts, logos or illustration style.

## Content

- **Language:** Malayalam with everyday English sales terms, the same as the carousels ("Referral ചോദിച്ചിട്ടുണ്ടോ?").
- Show a **SAY THIS** line on screen wherever there is something to say: green for the right line, red for the wrong one.
- Money is in ₹ with lakh notation. Names are made up but realistic. Stats are sourced or labelled "Example".
- **Photos, when needed:** from our own posts or Unsplash, through the shared `../photo_library/`.
- **End card:** one CTA that matches the reel. **Hashtags in the caption** end with `#thesalesfalcon`.
