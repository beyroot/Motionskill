---
name: "cryptoyar-motion"
description: "Build, polish or review motion and animation in the CryptoYar PWA: price tickers, charts, sheets, toasts, page transitions, onboarding, gestures."
---

# CryptoYar Motion System

Distilled from joeseesun/qiaomu-design (motion-craft, motion-review, apple-fluid-interfaces, which build on Emil Kowalski's principles), then fitted to a crypto trading/analysis PWA.

CryptoYar is a money app. Its motion style is **crisp, fast, trustworthy**. Motion must never get in the way of reading a price or placing an action. Only celebrations and onboarding are allowed to be playful.

## 0. Setup (run once per repo)

Look at package.json first. Reuse what's already installed, and add only what's missing.

```bash
npm i motion                # Motion (ex-Framer Motion): springs, layout, gestures, AnimatePresence
npm i @number-flow/react    # animated price/number digits (or: number-flow for vanilla)
npm i vaul sonner           # drawer/bottom-sheet + toasts with correct physics built in
npm i lottie-react          # only if designers ship Lottie JSON (onboarding, success states)
```

If the project isn't React, swap these for the vanilla versions: `motion` (vanilla API), `number-flow`, plain CSS transitions and WAAPI.

Add these global tokens (`globals.css` or the theme file):

```css
:root {
  --ease-out:    cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --dur-press: 140ms; --dur-pop: 180ms; --dur-menu: 220ms; --dur-sheet: 400ms;
  --up: #16c784; --down: #ea3943;   /* adjust to brand */
}
```

## 1. Decision gate: answer these before writing any animation

1. **How often does the user see it?**
   - 100+ times a day (keyboard shortcuts, tab switches, command palette): no animation.
   - Dozens of times a day (hover, list navigation, live ticks): tiny feedback only.
   - Occasionally (modals, sheets, toasts): standard motion.
   - Rare or first-time (onboarding, first trade, goal reached): delight is allowed.
2. **What is it for?** Allowed reasons are spatial continuity, state change, feedback, and avoiding abrupt pop-in. "It looks cool" is not a reason.
3. **Easing.** Enter and exit use `--ease-out`. On-screen movement uses `--ease-in-out`. Color and hover use `ease`. Marquees use `linear`. **Never use ease-in** in UI.
4. **Duration.** Press 100–160ms. Tooltip 125–200ms. Dropdown 150–250ms. Modal/sheet 200–500ms. Keep UI motion **under 300ms** unless there's a stated reason.

## 2. Crypto-specific patterns

### Live price tick
- Animate digits with NumberFlow (`<NumberFlow value={price} format={{ style:'currency', currency:'USD' }} />`). Only the changed digits roll.
- Direction flash: tint the text or background to `--up`/`--down` for about 120ms, then fade back over about 600ms with `ease-out`. Animate color/opacity only; never shift layout.
- Use tabular figures (`font-variant-numeric: tabular-nums`) so the width never jitters.
- Throttle visual updates to at most 4–5 per second per cell, even if the socket pushes faster. Batch updates inside `requestAnimationFrame`.
- Under `prefers-reduced-motion`, keep the color flash and skip the digit roll.

### Order book / trade feed
- New rows come in with a 150ms opacity fade plus a background tint. No sliding, because sliding rows are unreadable at high frequency.
- Depth bars animate `transform: scaleX()` with origin at the side the bar grows from. Never animate `width`.

### Charts
- First draw: a stroke-dashoffset line reveal or a clip-path wipe, 400–600ms, once per mount. **Don't** replay it on every data refresh.
- Live updates: append the point and move the last segment. Don't redraw the whole chart.
- Switching timeframes: crossfade the old and new series over about 200ms. Add a 2px blur during the crossfade if the ghosting looks off.
- The crosshair and tooltip follow the pointer 1:1 with no easing. A lagging crosshair reads as a bug.

### Portfolio and P&L numbers
- Count up on first view only (NumberFlow, or a spring with `bounce: 0`). Later changes just tick.
- Never animate a negative P&L in a celebratory way.

### Buy/sell actions
- The button responds on `:active` with `scale(0.97)` over `--dur-press`.
- Confirm success with a short check morph or toast (Sonner). Confetti or Lottie is allowed **only** for rare milestones (first trade, goal hit), and never on every order.
- Hold-to-confirm for risky actions: the hold runs 1.5–2s `linear` fill, and releasing snaps back in 200ms `ease-out`.

### Watchlist and asset cards
- On list entry, stagger items 30–60ms apart with `opacity` plus `translateY(8px)`. Never block taps while it plays.
- Reordering uses Motion `layout` with `transition={{ type:'spring', bounce:0, duration:0.35 }}`.
- Card press uses `scale(0.98)`. Hover lift only inside `@media (hover:hover) and (pointer:fine)`.

### Sheets, drawers, modals (PWA on mobile)
- Use Vaul for bottom sheets: 1:1 drag, velocity-based dismiss, rubber-band at the edges.
- Popovers and menus scale from their trigger (`transform-origin` = trigger). Only modals scale from the center.
- Enter from `scale(0.95)` plus `opacity:0`. **Never from `scale(0)`.**
- Exit faster than enter (for example 400ms in, 250ms out).

### Page and route transitions
- Keep them short: a 150–200ms fade, plus an 8–12px slide when the move has a direction.
- In RTL (Persian UI), mirror every horizontal direction. Forward means sliding toward the left side of the screen. Use logical properties and read `dir` before deciding x signs.
- Skeleton shimmer for loading uses a `linear` loop, and it stops the moment data arrives.

## 3. Springs and gestures

- Default UI spring: `{ type:'spring', duration:0.35, bounce:0 }`.
- Use bounce 0.1–0.25 only after a real flick or drag release, and pass the release `velocity` along.
- Interruptible animations continue from the current on-screen value. Use transitions or springs for anything that can be tapped repeatedly (toasts, toggles), never restarting keyframes.
- Drag: `setPointerCapture`, keep the grab offset, and lock the axis after about 10px. Dismiss when velocity is over about 0.11 px/ms even if the distance threshold wasn't crossed.
- Choose the target by projected landing point: `pos + (v/1000)*0.998/(1-0.998)`, then snap to the nearest point.

## 4. Performance rules (PWA on mid-range phones)

- Animate only `transform` and `opacity`. Never animate `width`, `height`, `top`, `left`, `margin` or `padding`.
- No `transition: all`.
- Under load, prefer a full `transform` string over Motion `x`/`y`/`scale` shorthands.
- Add `will-change` just before an animation and remove it after.
- Use CSS for predefined motion, because it runs on the compositor. Use JS/WAAPI only for dynamic or interruptible motion.
- Pause offscreen or idle animations (IntersectionObserver, `document.hidden`).
- Lottie: lazy-load it, and keep it out of the critical path.

## 5. Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  /* keep opacity/color feedback; remove movement, digit rolls, parallax, confetti */
}
```
In Motion, use `useReducedMotion()`. Reduced motion means gentler, not zero. Never convey up/down with color alone: pair the color with an arrow or sign.

## 6. Review mode

When asked to review animation code, output a table first:

| Before | After | Why |
| --- | --- | --- |

Flag on sight: `transition: all`, ease-in, `scale(0)`, UI motion over 300ms, layout-property animation, keyframes on rapid-fire components, missing reduced-motion, hover without pointer gating, chart intro replaying on refresh, price cells shifting layout.

Then give a verdict:
- **Block** for sluggish feel, animation on high-frequency actions, `scale(0)`, ease-in, or easy non-GPU fixes.
- **Approve** otherwise, with the remaining polish ordered by impact.

## 7. Workflow

1. Read package.json and the existing motion code. Match what exists.
2. Set the dials: motion intensity is 3–4 for trading screens, 6–7 for landing/onboarding.
3. Implement with the tokens above.
4. Verify in a browser at 0.25× speed (DevTools Animations panel), on a throttled mobile profile, in RTL, and with reduced motion on.