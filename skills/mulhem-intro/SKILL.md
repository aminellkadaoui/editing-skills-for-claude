---
name: mulhem-intro
description: «مساعد مقدمات بوتكاست ملهم» — طريقة شغل مقدمات «بودكاست ملهم» من البداية للتسليم — Build a new intro for the Mulhem podcast (بودكاست ملهم) the same way as intros 1 and 2: transcript → HTML plan → After Effects from the «قالب» template (text comps, flashes, light leaks, ornaments, text behind the speaker via a cut layer, camera moves on the rule-of-thirds grid, label colours per camera) → H.264 render → Premiere sound design (study → decisions → apply agents) → logo outro grouped with its sounds. Use whenever Amine says «مقدمة ملهم»، «المقدمة الثالثة/الجديدة لملهم»، «زي المقدمة الأولى»، «بنفس طريقة مقدمة ملهم»، «SFX زي المقدمة الأولى»، «حط الشعار في الآخر»، or opens a project under بوتكاست ملهم.
---

# مساعد مقدمات بوتكاست ملهم

Built from intro 1 (`01 - المقدمة الأولى | بودكاست ملهم`) and intro 2 (`02 - المقدمة الثانية`), Nov–Dec 2026.
Write to Amine in Arabic. Do only what he names; no camera/creative decisions he didn't ask for.

## 0. Places
- Podcast root: `/Users/user/Desktop/Work/01 - معاذ ميديا /3 - عشوائي/بوتكاست ملهم/` — each intro is `NN - المقدمة …/` with `01-Projects/{01-Premiere Pro,02-After effects}`, `02-Assets/{1-Footage,5-Audio Files,6-After Effects Export,8-Resources}`. New intro = copy `0000-Project Template`.
- AE project with everything: `01 - المقدمة الأولى | بودكاست ملهم/01-Projects/02-After effects/work .aep` (comp «قالب» = template from intro 1; comp «02 - المقدمة الثانية_1 Linked Comp 01» = intro 2). Template alone: `…/02-After effects/قالب.aep`. Intro 1 original: `…/المقدمة .aep` (comp «00 - المقدمة», 25 fps 3840×2160).
- Logo outro render: `01 - المقدمة الأولى…/02-Assets/6-After Effects Export/انميشن الشعار المعتمد .mov` (15 s).
- SFX study of intro 1 (139 clips, rules): `references/sfx-study.md` + `.json`. Intro 2 plan as an example: `references/sfx-decisions-intro2.*`.
- Scripts: `scripts/ae/` (run with `python3 ~/.claude/skills/mogrt-maker/scripts/ae_run.py X.jsx cfg.json`, CFG injected), `scripts/premiere/` (ExtendScript used through the Premiere MCP), `scripts/tools/`.

## 1. Every AE edit
Save → copy to `02-After effects/Backups/work_before_<what>_<HH-MM>.aep` → `beginUndoGroup` → change → `app.purge(PurgeTarget.UNDO_CACHES)` → save. Check with `saveFrameToPng` (async: wait for the file; AE-MCP render_frame can be stale). AE prefs/shortcut files: edit only with AE closed (he closes it; never quit his apps yourself).

## 2. Steps
1. **Transcript**: `scripts/tools/tr.py` (whisper large-v3-turbo, ar) → word/segment timings in SOURCE time of the camera file.
2. **Plan**: HTML storyboard (Arsenica + Thmanyah fonts embedded, frames) sent as a file card — never .md, never bare paths. Example: `02 - المقدمة الثانية/02-Assets/8-Resources/تخطيط المقدمة الثانية/index.html`.
3. **AE build** (`build_intro2.jsx`): stack bottom→top = ornaments/haze/opening adjustments → texts → cut layers (person in front) → flashes + light leaks. The layer staircase must go UP («درجات تطلع مو دركات»).
   - Texts = duplicates of the template comps «نص - …»: set `MAIN TEXT` only (LIGHT SWEEP reads it by expression). Font ArsenicaArabicAntiquaTrial (Light/Medium/Demibold). Size via `MOGRT CONTROLS` scale (260 big lines, ~150 questions, ~90 small sub-line); masks on MAIN TEXT need Mask Expansion 2500 or text gets clipped. Keep comps inside 1920×1080 — long lines: lower ctl, not layer scale.
   - Pairs: line 1 Light + line 2 Demibold (e.g. «من كان مبتدئًا / في العربية» mirrors «فهو مبتدئ / في الشريعة»): same position/scale as the reference pair (`pair.jsx`). Small sub-line under a big line: duplicate the big comp, ctl ≈90, y +300, in = the spoken word (`la_nahtaj.jsx`).
   - Timing = the spoken word (comp = source + clip startTime). Text renames: `txt_hadd.jsx`.
   - Flashes: Shape Layer pairs sliding (y 260→1080 / 3632→2708, 1.32 s, 75 % ease) + red adjustment «أحمر»; light leaks `6303606_Light_Leak_Transition` (one at 103.9 %, one at −100 %); ornament «زخرفة» scale 0→168.9, rotation `time*10`.
4. **Text behind the speaker**: duplicate the clip as «قص - X» ABOVE texts/shapes; Amine applies Object Matte (Samurai — not scriptable) selecting sheikh + chair + mic + table + glass (EVERYTHING in front, not only the person). Parent the original clip to its cut layer and animate the cut layer. Fallback matte: `fgmatte.swift` (Apple Vision) + `combine.py` static polygons per camera, as luma track matte.
5. **Camera moves (copied from intro 1, only when he asks)** — put keys on the cut layer:
   - slow push-in 100→125 over 8.92 s from the cut (end key past the shot), linear speed, 17 % ease; slow pull-out 125→100 the same way after a push-in shot; slow pan at 126 % x 2253→1784 over the whole shot; punch-in 100→114 in 1.12 s, 75 % mountain ease, 0.28 s after a red flash. Many shots stay static (opening, flash shots).
   - Rule of thirds: detect the face (`face.swift`), position P = T − s·(F − (1920,1080)), T = thirds point (eyes on y 720; guest x 2560, host x 1280). Stay within ±(s−1)·1920 / ±(s−1)·1080. Code: `zooms2.jsx`.
6. **Arrange like intro 1** (`arrange3.jsx`): never split layers; each layer sits above the last clip it covers. Label colour per camera part (`labels.jsx`: guest = blues/greens, host = oranges, close-up = purple).
7. **Render**: plain H.264 MP4 at 4K into `02-Assets/6-After Effects Export/`. Never ProRes/.mov.
8. **Premiere SFX** — three agents in a row (he asked for this pipeline):
   a. study the reference (already done: `references/sfx-study.*`; redo only if he changes the style),
   b. decisions: map every event of the new render (verify frame by frame with ffmpeg; the render is the truth) to the study rules → `decisions.json` (track, start, source path, in/out, speed, gain, effects, fades),
   c. apply via Premiere MCP + ExtendScript (`scripts/premiere/`): import into bin «SFX - …», new tracks A2+, never touch V1/A1, backup the .prproj into `Backups/` first.
   Key rules: UI click on every text (line 1 Menu_2 +7 dB first two, then 0; word-built line 2 = Menu_5 tick triplet at 91/87/79 % speed); emphasis = sub drop (−9) + Boom 011 (−6); red flash/punch = 2× Woosh 01 (A7/A8); question swaps = Woosh 1.47× −9; light leaks = deep Swoosh 03; 1–2 climaxes get the 7-layer pack (A9–A15, −19); voice echo nest (Studio Reverb + FFT) on the 3–5 key phrases with the dry voice ducked −8…−13; pad «باد 3» −4 dB + Lowpass under everything; silence on same-speaker cuts and slow drifts.
   Limits: ExtendScript can't set Clip Gain → use Volume Level; ducking A1 needs keyframes (don't razor A1).
9. **Logo outro**: `انميشن الشعار المعتمد .mov` on V2 starting 2.16 s before the main video ends, plus its 6 sounds shifted by the same offset (Woosh 2.14× → 04_Whoosh + tick triplet → Woosh 1.47× → Swoosh 03 0.9× −9), busy tracks → new tracks; then select only those clips and `link_selection` → they become one Group that moves together.

## 3. Gotchas (learned the hard way)
- Logi Options+ «Pr» profile is bound to Premiere 2026; he works in 2027 — add 2027 as its own app. Premiere Option+wheel zoom jumping: LinearMouse → Adobe Premiere → وضع التمرير «حسب الأسطر». See memory `mouse-setup-m650`.
- Keyboard is often Arabic: single-letter shortcuts fail; use Cmd/Ctrl combos. AE shortcut file syntax for two keys: `"(U)(macControl+U)"` — wrong syntax makes AE reset ALL his shortcuts.
- Premiere project names can't contain `\/:*?"<>|` (the intro 1 folder has `|`).
- Two Premiere projects are often open at once — confirm the active project before any script.
- No AI images in these intros. No screen control. Deletions → Trash only.
