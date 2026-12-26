# Bring the opening section back to life

## What I found
I compared the current opening section with the version you approved before the consulting rewrite. The layout came back, but these parts did not:

1. **The rotating headline is frozen.** It used to cycle through three phrases ("14 Days", "24/7 Speed", "90-Day Scale"). It now cycles between "7–14 Days" and "7–14 Days", so nothing visibly moves.
2. **The third preview tab was stripped down.** It used to show six live status cards with green indicators, a "99.4% Inbox Rate" badge and a detailed side panel. It now shows three plain boxes.
3. **The trust line lost its star rating** (five stars + "Top Rated GTM Engine – 4.9/5").
4. **A stray "Play / Pause headline animation" button** was added inside the preview window. It was never part of your design.
5. **The orange glow on buttons and the background** was flattened to a plain grey shadow.

Further back in the history, the page also had a moving capability strip, floating live-activity cards and a Live Command Center. Those were removed in earlier rounds, before the approved version.

## What I will change

### Restore (exactly as approved, consulting wording only)
- Rotating headline with three different phrases again: **"7–14 Days" → "24/7 AI Replies" → "10 Appointments / Quarter"**, same underline and slide-in motion.
- Orange glow on the main button, the "apply directly" pill and the page background.
- Third tab rebuilt to its original richness: six live pipeline cards with green status dots, a status badge, the info strip and the detailed side panel, now showing the Complimentary GHL CRM.
- Remove the stray play/pause button.
- Trust line back to its original five-item format with separators.

### Make it dynamic
- Preview tabs switch on their own every few seconds with a thin orange progress line under the active tab; they stop when you hover or click.
- Rows inside each tab appear one after another instead of all at once.
- Key numbers count up when the preview first comes into view.
- The AI reply in the second tab types itself out.
- Keep the hover effects already added: lift, orange border glow, and the soft highlight that follows the mouse.

### Not touched
- All three offers, prices and benefits stay exactly as approved.
- Every section below the opening stays as it is.
- Fonts, colours and the whitish look stay as they are.

## One thing I need from you
The "4.9/5 Top Rated" star rating: I left it out because I have no source for it. I will put the stars back only if you confirm it is a real rating; otherwise the fifth item becomes "Complimentary GHL CRM".

## Optional ideas
- Bring back the moving capability strip under the opening section.
- Bring back the floating live-activity cards around the preview window.
- Bring back the Live Command Center section.

Say which of these you want and I will add them in the same round.

## Technical details
- Only `src/routes/index.tsx` (the `Hero` function) and the hero block in `src/styles.css` change.
- Source for the restore: `Hero` at commit `1a82efc`, with copy swapped for the consulting offer.
- Auto-switching tabs, counters and typing start after the page loads in the browser and are switched off for visitors who ask for reduced motion.
- Check on desktop (1280), your preview size (784) and phone (390): headline rotation, tab auto-switch and pause on hover, all three tabs' content, no sideways scrolling, no browser errors.
