# Sound-design study: sequence «المقدمة» (first intro, Podcast Mulhem)

Source: Premiere project `01 - المقدمة الأولى  بودكاست ملهم_1.prproj` (open in Premiere 2027, read only). Sequence «المقدمة», 25 fps. The video runs to 102.40 s and the logo overlay runs to 115.24 s. V1 is the render of the AE comp «00 - المقدمة», so **comp time = sequence time (offset 0)**. There are 139 SFX clips on A2–A16; the full table is in `study.json`. In this file, "early" or "−N f" means the sound starts N frames before the visual event, and "peak +N f" means its loudest point comes N frames after it.

## Track layout
| Track | Use |
|---|---|
| A1 | Dialogue: the audio of the rendered V1 mp4 (voices only, no music). It is razor-cut only where it is ducked. |
| A2 | Specials: reverb echoes of the voice (nested sequences), literal foley (cash register), B-roll clips' own audio, the first fire hit. |
| A3 | Sub drops (Japanese Scent), page-flip foley, clock tick, tail swoosh. |
| A4 | Booms (Boom 011), long whooshes, airplane. |
| A5 | UI click **Menu_2**: text line 1, or any single text pop. |
| A6 | UI tick-triplet **Menu_5**: text line 2, built word by word. Also holds two echo nests. |
| A7 / A8 | Two whoosh layers (Woosh 01 / Swoosh 03), plus risers on A8. |
| A9–A15 | A "pack stack" (Copied_3 reels pack: 10/08/11 Riser, 01/02 Whoosh, 24 Shine, 12 Impact). It is used **only at the 2 biggest moments**, and both stacks are identical. |
| A16 | Pad / music bed ("باد 3"), across the whole 0–102.4 s. |

## Rules
1. **Every text appearance gets a UI click.**
   - **Line 1** (or any single text) gets *Select, Dropdown, Menu_2*. The clip is placed **3 frames before** the text's first visible frame, so the click transient lands on that frame (0 to +2 f).
   - The click file is split into 2 pieces: 0–0.24 s at 100%, then 0.233–0.834 s at 94.8% speed.
   - **Line 2** (the bigger line, built word by word) gets *Menu_5* cut into **3 slices**: 0.28 s at 91.3%, 0.12 s at 87%, and 0.52 s at 78.9%. This gives 3 ticks about 0.1 s apart, each slightly lower in pitch. It starts 3–4 f early, and its first tick lands +1 to +3 f after line 2 begins.
2. **Click levels.** Gain is **+7 dB** only on the first two text events (3.24 s and 10.2 s), then 0 dB for the rest of the piece. The clicks are the quietest regular layer: about −18 dBFS RMS peak for line 1 and −23 dBFS for line 2.
3. **Text swaps inside a question sequence add a soft woosh.** These are the 24 s, 26 s and 28 s swaps.
   - The woosh is *Woosh 01* at 1.47× speed, **−9 dB**, on A7.
   - It starts on the line-2 click and peaks on the line-2 entrance, about 12 f after the clip start.
   - The first text of a new speaker gets the same woosh at 0 dB, peaking 3 f before the text (21.34 s for text at 21.44 s).
4. **Emphasis hits use a 2-layer "hit".** These sit on the emphasised key line or phrase, not on the hard cut.
   - **Layers:** a **sub drop** (Japanese Scent Deep Percussion, A3, **−9 dB**) plus **Boom 011** (A4/A7, **−6 dB**).
   - **Timing:** the boom is placed 2 f (0.08 s) after the sub drop. Both transients fall on the key text or emphasis frame (+0 to +2 f).
   - **Tails:** the full files are left to ring (6 s and 1.9 s) across the following cut.
   - **Where used (5×):** 15.9 s, 44.2 s, 53.8 s, 77.3 s, 83.3 s. The 4.4 s hit uses the boom alone.
5. **Dark bars closing, a red-tint close-up, or a punch zoom adds a whoosh pair under the hit.**
   - The pair is Woosh 01 on **both A7 and A8**, offset by 0–7 f.
   - It peaks about 0.3–0.5 s after the bars start, during the move.
   - Example: bars at 67.68 s → woosh peaks at 68.62 s and 68.71 s.
6. **The two climaxes use everything at once (12+ layers).** These are 43.6–44.8 s ("نسخ ملفّقة") and 75.2–76.4 s ("قد يفسد").
   - Layers: sub drop + boom + 2 wooshes, plus the 7-track pack stack.
   - The pack stack is 3 risers (start about 1–1.5 s before the text), 2 whooshes, a shine and an impact. All of them are at **−19 dB** and all peak within ±2 f of the text appearing.
   - At 44 s there is also a UI click, a reverb echo of the voice, and the dry voice ducked.
7. **Voice echo is a signature effect.**
   - The key spoken phrase is copied into a **nested sequence**, on A2 or A6, at 0 dB.
   - Effects: Studio Reverb (wet about 0.67, short room) + FFT Filter (band-limited curve).
   - The nest is made **1–2.8 s longer** than the phrase so the reverb tail rings into the next shot.
   - The dry voice on A1 is **ducked −8 to −13 dB** (clip gain) for the duration of the phrase.
   - Used 5×: 3.04 s, 15.48 s, 43.64 s, 76.88 s, 96.96 s. It is usually paired with a hit or a light-leak flash.
8. **Light-leak flashes and cut transitions get a whoosh that peaks on the flash or cut.**
   - Lead-in is 0.5–1.6 s.
   - Examples: Swoosh 03 → blur transition at 42.3 s; Swoosh 03 (1.395×, −9 dB) → cut to B-roll, peak +2 f after the cut at 89.32 s.
   - Deep or slow variants are made with **speed < 1 + Pitch Shifter + Lowpass + Studio Reverb** (Swoosh 03 / Woosh 01 at 0.47–0.82×).
9. **Literal foley for literal images.**
   - Page-flip foley on book B-roll, starting on the cut, slowed to 0.83×.
   - Paper rustle on the manuscripts reveal.
   - Clock Tension tick exactly on the cut to the 2nd book.
   - Counter tick sfx under counting digits, plus a Glass Riser peaking on the reveal.
   - Airplane sfx starting 3–5 f before the jet shot, with an 0.88 s fade-in and a 2 s fade-out.
   - Cash register on "25,000 ﷼" (peak +6 f).
   - The AI B-roll's own audio (gloved hands) is re-edited in.
10. **Opening and outro.**
    - **Opening:** Fire Whoosh (−14 dB) + Fire Burst (−19 dB, trimmed to start at its swell) on the opening light-leak flash. Then a Deep Low Riser (1.9–6.3 s) builds into the first B-roll section, with Fire Whoosh again at the cut.
    - **Logo:** each animation beat gets a sound. Woosh at the circle (100.6 s); tick-triplet + long 04_Whoosh as it becomes a mic (101.0–101.4 s); Woosh at the mic stand (102.0 s); a deep Swoosh 03 (0.9×, −9 dB) on the wordmark write-on (103.15 s). There is no boom on the logo.
11. **Levels and mix.**
    - Clip **Volume is 0 dB everywhere**, with no keyframes. All balancing is done with clip **Gain**: +7, 0, −6 (boom), −9 (sub drop, secondary whooshes), −10/−14 (whooshes), −19 (all pack layers, fire burst).
    - Many SFX carry a default Lowpass or Bandpass (normalized cutoff 0.25) as a "tone-down" insert.
    - The pad on A16 sits at **−4 dB with Lowpass at 0.096**, so it is dark and constant. It has no ducking and no fades; it is the only bed, with no music track.
12. **Fades and silence.**
    - Fades are rare. They appear only on long or tonal tails: Custom Fade-outs of 0.8–1.6 s, a 28 f fade on a long whoosh, a 6 f Constant Power crossfade between foley slices, and a 1 s fade on an echo nest.
    - Hard cuts between two talking-head shots of the same speaker are **left silent**: 0.8, 12.64, 30.4, 34.72, 57.36, 65.0, 87.6 s.
    - Ordinary zoom drifts get no sound.
    - Plain cuts to the other speaker get sound only when they come out of a hit tail (16.76 s) or carry text.
    - Density: about 1 event every 1–3 s in the first 30 s, then sparse until the 43 s climax.

## Event → sound cheat sheet
| Visual event | Sound (track, gain) | Timing |
|---|---|---|
| Text line 1 / single pop | Menu_2 click 2-slice (A5, 0 dB) | clip −3 f, transient on first visible frame |
| Text line 2 word-build | Menu_5 3-slice ticks (A6, 0 dB) | clip −3/−4 f, ticks over the build |
| Text swap (series of questions) | + Woosh 01 1.47× (A7, −9 dB) | peak on line 2 |
| Key emphasis text / phrase | sub drop (A3 −9) + Boom 011 (A4 −6) | transients on text frame; full tails |
| Bars close / punch zoom / red close-up | Woosh 01 ×2 (A7+A8, 0 dB) | peak mid-move (+8…+13 f) |
| Climax | all of the above + 7-layer pack at −19 dB | risers start ~1–1.5 s early, everything peaks on text ±2 f |
| Light-leak flash / transition | Swoosh 03 or Woosh 01, often pitched down + reverb | peak on flash/cut |
| Key spoken phrase | reverb echo nest (0 dB) + dry voice −8…−13 dB | phrase-length + 1–3 s tail |
| Literal image | matching foley | on the cut or at the reveal |
| Logo animation beats | woosh / ticks / long whoosh / deep swoosh | one sound per morph |
| Whole piece | dark pad −4 dB + Lowpass | 0 → end, no fades |
