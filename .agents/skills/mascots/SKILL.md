---
name: mascots
description: Design, build, animate, export, and polish product mascots — SVG characters, chat avatars, brand companions, Rive-ready vector exports, mood state machines, and cartoon state emotes. Use when creating a new mascot, refining readability at small UI sizes (24–48px), doing targeted visual edits against a reference, adding product states (idle, thinking, searching, planning, talking, happy, sleeping, eating, error), wiring a mascot state machine, debugging jitter/clipping/teleporting, or matching an app's palette to its mascot.
---

# Designing & Building Product Mascots

## Operating Posture

Agents fail at mascots in four predictable ways:
1. **Designing big before solving small.** They start with a polished character sheet full of pupils, glints, rosy cheeks, noses, mouths, and heavy outlines that collapse into visual noise at 24–48px.
2. **Drifting on edits or shipping the wrong format.** A one-part tweak ("wrap the clouds around") silently alters the face or adds an unrequested ring; or an editable SVG / Rive-ready vector request comes back as a vector-looking PNG or rough auto-trace.
3. **Animating the wrong layer.** They tilt, float, or wobble the whole character continuously — causing layout jumps, vertical teleports on state handoff, and distracting motion — instead of anchoring the body and letting eyes and crisp cartoon emotes speak.
4. **Verifying in isolation.** They preview the mascot in a static mockup or Storybook and miss `overflow: hidden` clipping, double landing bounces, repeated tool-call clutter, and broken event wiring inside the real app container.

A great product mascot starts at **the smallest place it has to work**, uses a **simple, decoupled vector base with a quiet body, expressive eyes, and a pure state machine**, preserves **approved geometry across targeted edits**, and is **verified frame-by-frame inside its real host container and target tool.**

---

## Hard Rules

1. **Start with the job, placement, and smallest size.** Define the mascot's role before drawing, and show the neutral character **in its actual UI at its actual size** on the first pass (beside a wrapped multi-line message, inside a closed launcher, or across mobile + desktop).
2. **Deliver the exact requested format — vector first for animated assets.** Never hand over a PNG when editable SVG was requested (a vector-looking PNG is a concept preview, not a deliverable), and never pass off a rough auto-trace as clean editable geometry. Treat an animated React SVG component, a Rive-import-ready grouped SVG, and a native `.riv` file as distinct deliverables.
3. **Translate vague aesthetic words into concrete choices.** Before drawing, turn terms like "realistic," "game-like," "subtle," or "simple, sweet, and professional" into explicit visual treatments the user can react to (e.g., "single-color line eyes + soft spherical shading + front/back cloud overlap").
4. **Eyes carry small-scale personality; record anatomy choices per project.** At ≤48px, default to two plain solid capsules or rounded lines with no nose and no mouth — drop sclera, pupils, glints, and blush. Add mouths or limbs only when larger placements (≥80px) or explicit project requirements call for them (e.g., head-only for a chat buddy vs hands and legs for a coaching character), and remember those choices per project.
5. **One organism, not stickers pasted on a circle.** Place face features under surface shading/highlights and move body details with the gaze. Drop heavy outlines unless the entire UI shares a sticker aesthetic.
6. **Challenge the subject when simplification stalls.** If stripping detail still leaves the mascot noisy or flat (e.g., a globe that is really the *world you explore*, not the *companion guiding you*), stop tweaking pixels and propose better character concepts.
7. **Keep targeted edits surgical and track approval scope.** When editing an approved reference, change *only* the requested part and check the result against the reference for drift in face geometry, silhouette, palette, crop, or unrequested additions (like an added orbit ring or re-introduced outline). When given a new reference image, clarify what to **borrow**, **keep**, and **ignore** before redrawing. Approving a layout or composition does not approve a mascot face or expression set.
8. **Verify in the real container, frame-by-frame, and state what you checked.** Lock visual direction before committing code, inspect the live result inside its real host layout across themes and reduced motion, and explicitly report any checks or target-tool imports that remain unverified.

---

## Phase 1 — Role, Concept & Base Character

### Define the job first
Role dictates detail, motion, and presence:
- **Onboarding guide:** friendly focal point that works on mobile and desktop without competing with the primary CTA.
- **Secondary help / launcher:** quiet presence with one recognizable cue that still reads while closed.
- **Chat speaker:** calm speaker identity beside wrapped multi-line messages and repeated tool calls.
- **Selectable / interactive companion:** tactile feedback (eyes, micro-motion, optional sound) without visual fatigue.
- **Marketing / hero showcase:** single-frame composition reviewed at its final crop alongside the product.

### Establish a recognizable base before variants
- Anchor the character in the product's metaphor (growing seed/acorn for progress, soft cloud buddy for travel, tiny arcade post for feed filtering, tappable heart for reading appreciation).
- Define the silhouette, face proportions, **3–4 color palette**, and **1–2 identifying anchor features** (e.g., acorn cap + leaf, folded paper corner) that carry identity from a 24px mark to a full-body pose.
- **Build the compact form first** when the product needs one, then grow larger poses, limbs, and props from that same base. Test at 24px, 32px, and 48px on light and dark backgrounds — if it does not read as a solid black silhouette, cut details.
- **For a family of mascots, differentiate the outer silhouette itself.** Keep shared family DNA (eye style, scale, corner softness, shading language), but give every sibling its own unmistakable contour (e.g., puzzle tab, folded page, book spine, suitcase handle) rather than recoloring the same rounded square with small stickers. Each sibling must pass the solid-black silhouette test *against the others*.
- **Add a subtle top-left shine/glow when space permits.** A soft translucent highlight arc hugging the top-left corner (paired with a gentle bottom shade) gives flat vector heads warm tactile depth without adding clutter. Include it only when the silhouette has clear breathing room there — skip it if the mascot is too tiny or a trait occupies that corner.
- Keep the logo a clean typographic wordmark rather than forcing the mascot inside letters.
- **Use theme-adaptive color tokens instead of hardcoded hex** when the app supports light and dark modes (e.g., semantic CSS/OKLCH tokens per mascot) — or derive the app's light/dark palette from the mascot, then audit contrast in both modes (especially dark-mode surfaces and primary/success colors where light-mode `--primary` can be too dark on dark backgrounds).
- Strip foreign chrome when porting a mascot to a new surface (e.g., drop frosted pill backdrops made for busy photos when moving onto a plain sidebar).

### Scale budget
| Placement | Size | Allowed detail |
| --- | --- | --- |
| Compact (header, chat avatar, launcher, trigger) | 24–48px | Solid silhouette + 2 simple eyes + ≤1 iconic trait + external state emotes |
| Expressive (hero, profile, onboarding, coaching) | 80px+ | Same base silhouette + optional mouth poses, limbs, and multi-beat props (fork, binoculars, brush) |
| Marketing / showcase | Final crop | Richer lighting/composition reviewed together with the product frame |

---

## Phase 2 — Format, Layers & State Architecture

### Match the deliverable to the target tool
- **Editable SVG / Rive import:** hand-structured clean paths with semantic, independently grouped layers (`Body`, `Eyes`, `Mouth`, `Limbs`, `Accessory`) reused identically across states. Never substitute a raster preview or uncleaned auto-trace.
- **Animated React / Native component:** keep geometry, palette, and timing tokens in `data/`, pure motion math in `lib/`, and each visual layer in its own component.
- **Verify in the target runtime:** confirm `.riv` import in Rive, SVG rendering in the real app, or final crop/transparency for promo imagery — and explicitly flag anything unverified.

### Decouple character, expression, and state accessory
Keep these three layers independent so you can swap characters, strip the character to keep only state elements, or reuse one mascot across quiet and expressive placements:
- **`Body` / `Head`**: base silhouette, surface shading, and clip paths.
- **`Eyes` / `Expression`**: independent left/right eyes so blinks, glances, squints, and `^ ^` arcs animate without touching the body.
- **`Face` overlay layer** *(for rich scenes)*: moves *with* the body transform so mid-animation swaps (open chomp mouth → pinched `)(` chewing mouth) stay locked to the face.
- **`State Accessory` / `Effects` layer**: external cues (`Z`, `?`, magnifying glass, map, lightbulb, sparks, crumbs, `+1` scores) anchored cleanly outside the silhouette.

### Design states around real product activities
Start from a neutral base and map states to what the user actually needs to understand (e.g., `idle`, `thinking`, `searching`, `planning`, `talking`, `happy`, `error`):
- Define `moods` / `expressions` as a single source of truth (`const` map → derived union type). Never scatter raw string literals across components.
- Model transitions in a **pure typed transition table** (`nextMood(mood, event)`, `accepts(mood, event)`, `timeout(mood)`), not ad-hoc booleans. Ignore unaccepted events.
- Keep the store/hook thin: hold only the current state and auto-settle timers (e.g., `happy` / `laughing` settles back to `idle` after ~1.5–2s).
- Wire reactions to the **canonical domain event source**, not a single UI branch (e.g., trigger a feed-filter mascot from the history count so *both* hidden and blurred posts react).

### Single-mascot handoff (chat & feed UI)
- Render **only one active mascot** on the latest message/item, and place a fixed-size empty slot (`AgentAvatarSlot`) on older rows so bubbles never shift sideways.
- When animating handoff between rows (e.g., `layoutId`), **gate landing squash/bounce by actual downward travel** (e.g., `deltaY > 8px`) so replacing a thinking placeholder with a reply at the same Y position does not double-bounce.

---

## Phase 3 — Animation & Choreography

### Quiet body, expressive eyes & cartoon emotes
- **Eyes lead every reaction:** glance up/side on thinking or hover, perk/widen on talking, squeeze into `^ ^` arcs on success, go asymmetric on error/confused. In a list of sibling mascots, add subtle **staggered idle blinks** so they feel alive without blinking in robotic unison.
- **Never teleport parts between states.** Keep the body, eyes, and traits **mounted** across `idle ↔ interested ↔ excited` — never swap un-transitioned branches, remount `<g key={state}>`, or replace DOM nodes on hover/press. Interpolate every transform, rotation, scale, and path change along one consistent spring or matched `cubic-bezier` curve (e.g., `cubic-bezier(0.22, 1, 0.36, 1)`), and animate temporary emotes smoothly in and out.
- **Anchor the body's center:** continuous tilt or restarting float loops cause 3–4px vertical teleports during state swaps. Keep idle body bobbing ≤2px (or zero when the mascot moves across rows).
- **Prefer unique, character-specific emotes over generic sparkles or noisy body distortion:** at 24–48px, external cues tied to the character's trait (e.g., check badge, `"Aa"` bubble, flying paper plane) read far better than recycling one generic burst on every mascot — *provided* each emote has enough silhouette weight to register instantly at 40px (cut overly thin or abstract strokes like a tiny floating line that blends into whitespace):
  - `idle` (after inactivity): slow drifting `Z`s
  - `thinking`: drifting `?`
  - `searching` / `planning`: simple magnifying glass or map cue
  - `talking` start: one-shot lightbulb pop and fade
  - `celebrate` / action: crisp trait-matched emote or particle burst (sparks, confetti, rising `+1` score) instead of spinning or violent jumping

### Emote & particle craft
- **Scale detail *down* as emote size shrinks — and don't silently shrink emotes with a bigger `viewBox`.** On a 40px mascot, a floating emote is only ~10–14px wide (smaller than a favicon). Keep each emote to **1–2 bold strokes or 1 clean silhouette** (`strokeWidth ≥ 1.8–2.2px` in rendered screen pixels) rather than cramming multi-part icons, inner folds, rings, or sub-7px text into a tiny badge. When adding protruding head traits (knobs, handles, crowns), let them extend with `overflow-visible` instead of inflating the `viewBox` (e.g., `40 → 48`), which shrinks every stroke, badge, and glyph across the whole mascot.
- **Animate individual copies, never grouped blocks.** Render each drifting `Z` or `?` as its own staggered element (`copies = [0, 1]`, half-cycle offset). Animating two `Z`s as one `<g>` overlaps into a cluttered stack of four.
- **Clear the silhouette.** Spawn emote trajectories outside the mascot's head/edge so symbols never clip the body on entry.
- **Pace by mood:**
  - Delay idle/sleep emotes until genuine inactivity (e.g., 3s delay), at a slower tempo than active states.
  - Make state-entry cues (like a lightbulb) **one-shot**, not infinite loops.
  - Place floating scores/badges in their own unclipped container (never inside an `overflow-hidden` button) and keep them legible long enough to register (~1.5–4s).

### Multi-beat scene choreography
For richer scenes (eating, scouting with binoculars, sweeping with a brush):
1. **Lead with the prop or gaze** (enter → wind-up/anticipation → lunge/action).
2. **Sync secondary effects to impact** (body squash + mouth snap + crumbs/sparks spraying *past* the chin/edge — never sitting on the face like spots).
3. **Hold the signature beat** (chew cycles, brush sweeps) before a clean settle and return to `idle`.

### Technical motion traps
- **Delta-accumulated frame clock:** accumulate `timeSincePreviousFrame` in frame callbacks instead of resetting elapsed time on state change; resetting freezes incoming loops.
- **Double-buffered state transitions:** render two expression/effect slots (`first` / `second`) and blink/blend between them (~250–280ms) so mood changes never snap harshly.
- **SVG path morphing:** every keyframe `d` string must share the exact same command sequence and vertex count; wait for any entrance spring to settle before starting a looping morph so it doesn't snap back to idle each cycle.
- **Bundle check on `layoutId`:** inside a `LazyMotion` tree, check whether one `layoutId` pulls `domMax` onto the initial landing bundle.
- **Reduced motion (`prefers-reduced-motion`):** drop continuous loops (bobbing, wobble, blinking, drifting trails) and hold clear static poses/icons per state.
- **Sound (optional multiplier):** for directly tappable mascots, subtle audio (rising pitch per tap, chime on milestone) makes the character feel alive; load audio lazily on first interaction.

---

## Phase 4 — Verification & Completion Test

Verify all five before reporting done, and explicitly state which checks you completed:

1. **Both ends of the size range:** check at the smallest real placement (24–48px) and largest pose/crop in both **light and dark** modes (including transparency, crop, and edge quality).
2. **Real host container:** inspect inside the actual scrolling chat, header, or button — check for `overflow: hidden` clipping on floating emotes/scores and check legibility across repeated tool calls.
3. **Frame-by-frame transitions:** scrub every state change (`idle → interested → excited → idle`, `thinking → talking → happy`, `error`, rapid re-triggers, and repeated playback) for teleported/un-eased parts, double bounces, clock freezes, loop snaps, and overlapping particles.
4. **Reference & trigger fidelity:** on targeted edits, diff against the supplied reference to confirm zero unrequested changes; verify every domain event path triggers the right reaction.
5. **Reduced motion & target tool:** confirm every state reads cleanly with reduced motion enabled, and confirm the delivered file opens cleanly in the requested tool/runtime.

### Completion Test
A mascot pass is done only when someone can:
1. **Recognize** the character at its smallest intended size,
2. **Tell what state** the product is in (including in real scrolling flows and reduced motion),
3. **Request a one-part edit** without redesigning the character or introducing drift, and
4. **Open and use** the delivered asset in the exact format and tool they asked for.
