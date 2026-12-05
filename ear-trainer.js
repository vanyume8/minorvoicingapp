// ── Ear trainer: pure logic ──────────────────────────────────────────────────
// Question generation, voicing pitches and grading for the "Ear training"
// panel in index.html. No DOM or audio here, so it can be tested with
// `node --test`.
//
// Works in the browser (window.EarTrainer) and in Node (module.exports).
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EarTrainer = api;
})(this, function () {
  var CHORDS = ['ii', 'V', 'i'];
  var TYPES  = ['A', 'B'];

  // Root pitch class of each chord in a minor ii-V-i, given the key root (0–11).
  function chordRoot(kr, chord) {
    return chord === 'ii' ? (kr + 2) % 12 : chord === 'V' ? (kr + 7) % 12 : kr;
  }

  // Right-hand voicing as MIDI notes, bottom to top: bottom voice in the
  // C3 octave (48–59, the "ideal register"), each upper voice stacked above.
  // Mirrors voiceMidi() in index.html.
  function voicingMidi(IV, formula, type, kr, chord) {
    var cr  = chordRoot(kr, chord);
    var pcs = IV[formula][type][chord].map(function (iv) { return (cr + iv) % 12; });
    var midis = [48 + pcs[0]];
    for (var i = 1; i < pcs.length; i++) {
      var prev = midis[i - 1];
      var up = ((pcs[i] - (prev % 12)) + 12) % 12;
      if (up === 0) up = 12;
      midis.push(prev + up);
    }
    return midis;
  }

  // Left-hand bass root, in the octave below the voicing (MIDI 36–47).
  function bassMidi(kr, chord) {
    return 36 + chordRoot(kr, chord);
  }

  function pick(arr, rng) {
    return arr[Math.floor(rng() * arr.length) % arr.length];
  }

  // Build a question.
  //   IV       voicing interval table from index.html
  //   formula  'HN' | 'LN' | 'R'
  //   opts.key       fixed key root (0–11), or null/undefined for a random key
  //   opts.previous  last question, so the same chord+type+key isn't repeated
  //   rng      function returning [0, 1); defaults to Math.random
  function makeQuestion(IV, formula, opts, rng) {
    opts = opts || {};
    rng  = rng || Math.random;
    var fixedKey = typeof opts.key === 'number';
    var q, tries = 0;
    do {
      var key   = fixedKey ? opts.key : Math.floor(rng() * 12) % 12;
      var chord = pick(CHORDS, rng);
      var type  = pick(TYPES, rng);
      q = { key: key, chord: chord, type: type, formula: formula };
      tries++;
    } while (opts.previous && sameQuestion(q, opts.previous) && tries < 20);
    q.midi  = voicingMidi(IV, formula, q.type, q.key, q.chord);
    q.bass  = bassMidi(q.key, q.chord);
    q.topPc = q.midi[q.midi.length - 1] % 12;
    q.bottomPc = q.midi[0] % 12;
    return q;
  }

  function sameQuestion(a, b) {
    return a.key === b.key && a.chord === b.chord && a.type === b.type && a.formula === b.formula;
  }

  // Grade an answer. answer = { chord, type, top } where top is a pitch class
  // (0–11) or null when the top-note question is switched off.
  function grade(q, answer) {
    var r = {
      chord: answer.chord === q.chord,
      type:  answer.type === q.type,
      top:   answer.top === null || answer.top === undefined ? null : answer.top === q.topPc
    };
    r.allCorrect = r.chord && r.type && r.top !== false;
    return r;
  }

  // Running score: { right, total, streak, best }.
  function updateScore(score, result) {
    var s = {
      right:  score.right + (result.allCorrect ? 1 : 0),
      total:  score.total + 1,
      streak: result.allCorrect ? score.streak + 1 : 0,
      best:   score.best
    };
    if (s.streak > s.best) s.best = s.streak;
    return s;
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  return {
    CHORDS: CHORDS,
    TYPES: TYPES,
    chordRoot: chordRoot,
    voicingMidi: voicingMidi,
    bassMidi: bassMidi,
    makeQuestion: makeQuestion,
    grade: grade,
    updateScore: updateScore,
    midiToFreq: midiToFreq
  };
});
