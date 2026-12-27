# 말문 Malmun

A complete Korean course that runs in the browser: from the first letter of Hangul to about lower intermediate (A1 to B1). Free, offline, no account.

말문이 트이다, "the gate of speech opens", is what Koreans say when someone finally starts to talk.

## What's in it

- **Hangul** in 8 short lessons, including the sound changes that make spelling and speech differ.
- **48 lessons** in 4 stages. Each has words, one grammar pattern, and a conversation you then play a part in.
- **Reviews** scheduled with FSRS, a modern spaced-repetition algorithm. Words start as recognition; once they're solid you have to produce them.
- **Practice**: role-play, shadowing, dictation, sound pairs, verb gym, numbers, particles, journal.
- **Reader** with 12 stories, plus any Korean text you paste. Tap a word, however it's conjugated, to see what it is and how it was built.
- **Dictionary, grammar reference and travel phrasebook.**
- **Hangul keyboard** built in, so nobody has to install one.

## Run it

There is no build step and nothing to install.

```bash
npm start    # http://localhost:3000 (uses python3)
npm test     # Node 22 or newer
```

It has to be served over HTTP; opening `index.html` as a file won't work because it uses JavaScript modules.

## Deploy

Vercel serves the folder as it is (`vercel.json`), so pushing to the connected branch deploys it. Any static host works. Speech recognition, recording and offline use need HTTPS.

## Where things are

| Path | What it holds |
| --- | --- |
| `content/` | All course material. Edit lessons, stories and phrases here. |
| `js/lib/` | Korean engine with no UI: Hangul, conjugation, word analysis, numbers, FSRS, speech |
| `js/player.js` | Exercise types and the lesson runner |
| `js/views/` | One file per area of the app |
| `js/store.js` | Learner progress (localStorage key `malmun-v1`) |
| `css/app.css` | Styles; colors are at the top |
| `sw.js` | Offline support |
| `tests/` | Engine, content, progress and app-shell tests |
| `tools/subset-fonts.py` | Rebuilds the fonts in `fonts/` |

**Changing content:** run `npm test` afterwards. It checks that every Korean word can be explained when tapped, that particles match their nouns, and that every question has exactly one right answer.

**Adding a file:** list it in `sw.js` too (a test will remind you).

## Good to know

- Audio uses the Korean voice on the learner's device. Settings explains how to add one.
- Speech recognition comes from the browser. In Chrome that means audio is sent to Google. Recordings made to compare yourself stay on the device.
- Progress lives in one browser. Settings has backup and restore.

## Fonts

Hahmlet and IBM Plex Sans KR, subset and renamed under the SIL Open Font License. Licenses are in `fonts/`.
