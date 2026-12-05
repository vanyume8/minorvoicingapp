# minorvoicingapp
App to help learn Minor 4 note comping patterns on the piano

## Apps

- **`index.html` — Minor ii-V-i Voicing Explorer.** Four-note one-handed voicings in all 12 keys, with voice leading between keys.
  - **Ear training — name that voicing.** A panel under the finger-movement box. It plays a voicing from the current formula; you name the chord (ii / V / i), the voicing type (A / B) and, optionally, the top note, then get feedback with the voicing revealed.
- **`looper.html` — YouTube Transcriber Looper.** A-B looping with speed control for transcribing from recordings.

Both are static pages: open them in a browser, no build step.

## Tests

The ear-trainer logic lives in `ear-trainer.js` and is tested with Node's built-in runner (Node 18+, no dependencies):

```
npm test
```
