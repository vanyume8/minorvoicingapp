// Run with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ET = require('../ear-trainer.js');

// Load the real voicing tables (IV, LBL) from index.html so the tests check
// the same data the app uses.
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
function extractVar(name) {
  const m = html.match(new RegExp('var ' + name + ' = (\\{[\\s\\S]*?\\n\\});'));
  assert.ok(m, 'could not find var ' + name + ' in index.html');
  // JSON round-trip so arrays belong to this realm (deepStrictEqual checks prototypes).
  return JSON.parse(JSON.stringify(vm.runInNewContext('(' + m[1] + ')')));
}
const IV = extractVar('IV');
const LBL = extractVar('LBL');

// Deterministic RNG for repeatable questions.
function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

test('voicings sit in the ideal register and ascend', () => {
  for (const f of ['HN', 'LN', 'R'])
    for (const t of ['A', 'B'])
      for (const c of ['ii', 'V', 'i'])
        for (let k = 0; k < 12; k++) {
          const m = ET.voicingMidi(IV, f, t, k, c);
          assert.equal(m.length, 4);
          assert.ok(m[0] >= 48 && m[0] <= 59, `bottom ${m[0]} out of C3 octave`);
          for (let i = 1; i < 4; i++) assert.ok(m[i] > m[i - 1], 'voices must ascend');
          assert.ok(m[3] - m[0] < 24, 'voicing spans less than two octaves');
          const cr = ET.chordRoot(k, c);
          m.forEach((n, i) => assert.equal(n % 12, (cr + IV[f][t][c][i]) % 12));
        }
});

test('known voicing: D minor HN Type A ii chord is Eø7 = G Bb D F#', () => {
  // E half-diminished with natural 9: b3 G, b5 Bb, b7 D, 9 F#
  assert.deepEqual(ET.voicingMidi(IV, 'HN', 'A', 2, 'ii'), [55, 58, 62, 66]);
  assert.deepEqual(LBL.HN.A.ii, ['b3', 'b5', 'b7', '9']);
});

test('bass root sits below the voicing', () => {
  for (let k = 0; k < 12; k++)
    for (const c of ['ii', 'V', 'i']) {
      const b = ET.bassMidi(k, c);
      assert.ok(b >= 36 && b <= 47);
      assert.equal(b % 12, ET.chordRoot(k, c));
    }
});

test('makeQuestion respects a fixed key and fills in pitches', () => {
  const rng = seeded(1);
  for (let n = 0; n < 50; n++) {
    const q = ET.makeQuestion(IV, 'LN', { key: 9 }, rng);
    assert.equal(q.key, 9);
    assert.ok(ET.CHORDS.includes(q.chord));
    assert.ok(ET.TYPES.includes(q.type));
    assert.deepEqual(q.midi, ET.voicingMidi(IV, 'LN', q.type, 9, q.chord));
    assert.equal(q.topPc, q.midi[3] % 12);
    assert.equal(q.bottomPc, q.midi[0] % 12);
  }
});

test('makeQuestion covers every chord, type and key over time', () => {
  const rng = seeded(42);
  const seen = { chord: new Set(), type: new Set(), key: new Set() };
  for (let n = 0; n < 500; n++) {
    const q = ET.makeQuestion(IV, 'HN', {}, rng);
    seen.chord.add(q.chord); seen.type.add(q.type); seen.key.add(q.key);
  }
  assert.equal(seen.chord.size, 3);
  assert.equal(seen.type.size, 2);
  assert.equal(seen.key.size, 12);
});

test('makeQuestion does not repeat the previous question', () => {
  const rng = seeded(7);
  let prev = ET.makeQuestion(IV, 'R', { key: 0 }, rng);
  for (let n = 0; n < 200; n++) {
    const q = ET.makeQuestion(IV, 'R', { key: 0, previous: prev }, rng);
    assert.ok(!(q.chord === prev.chord && q.type === prev.type), 'repeated question');
    prev = q;
  }
});

test('grade marks each part and the overall result', () => {
  const q = ET.makeQuestion(IV, 'HN', { key: 2 }, seeded(3));
  const wrongChord = ET.CHORDS.find((c) => c !== q.chord);
  const wrongType = q.type === 'A' ? 'B' : 'A';

  assert.deepEqual(ET.grade(q, { chord: q.chord, type: q.type, top: null }),
    { chord: true, type: true, top: null, allCorrect: true });
  assert.deepEqual(ET.grade(q, { chord: q.chord, type: q.type, top: q.topPc }),
    { chord: true, type: true, top: true, allCorrect: true });
  assert.deepEqual(ET.grade(q, { chord: q.chord, type: q.type, top: (q.topPc + 1) % 12 }),
    { chord: true, type: true, top: false, allCorrect: false });
  assert.equal(ET.grade(q, { chord: wrongChord, type: q.type, top: null }).allCorrect, false);
  assert.equal(ET.grade(q, { chord: q.chord, type: wrongType, top: null }).allCorrect, false);
});

test('updateScore tracks streak and best', () => {
  let s = { right: 0, total: 0, streak: 0, best: 0 };
  const ok = { allCorrect: true }, bad = { allCorrect: false };
  for (const r of [ok, ok, ok, bad, ok]) s = ET.updateScore(s, r);
  assert.deepEqual(s, { right: 4, total: 5, streak: 1, best: 3 });
});

test('midiToFreq: A4 = 440 Hz, middle C ≈ 261.63 Hz', () => {
  assert.equal(ET.midiToFreq(69), 440);
  assert.ok(Math.abs(ET.midiToFreq(60) - 261.6256) < 0.001);
});
