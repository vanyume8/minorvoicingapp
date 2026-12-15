\version "2.24.0"

% Casbah (Tadd Dameron) — lead sheet engraved from the supplied image.

#(set-default-paper-size "letter")

\paper {
  indent = 0
  ragged-last = ##f
  ragged-bottom = ##t
  print-page-number = ##f
  system-system-spacing.basic-distance = #16
}

\header {
  title = "Casbah"
  composer = "Tadd Dameron"
  tagline = ##f
}

melody = \relative c' {
  \clef treble
  \key g \major
  \numericTimeSignature
  \time 4/4
  \bar ".|:"

  \repeat volta 2 {
    % 1–4
    \tuplet 3/2 { d4 d' b } fis2 |
    r4. g8 a g fis g |
    \tuplet 3/2 { bes4 c es } c2 |
    R1 | \break
    % 5–8
    \tuplet 3/2 { d,4 d' b } fis2 |
    r4. g8 a g fis g |
    \tuplet 3/2 { b4 cis e } cis2 |
    r2 r4. e,8 | \break

    \alternative {
      {
        % 9–12
        a4 b8 c r b4 a8 |
        b4 c8 d~ d4 r |
        c4 a r8 b4 gis8 |
        a2 r | \break
        % 13–16
        bes4. des8~ des4 es~ |
        es8 bes4. des4 es |
        << { \voiceOne d1 }
           \new Voice { \voiceTwo r8 d,8 fis a b4 bes } >> \oneVoice |
        \tuplet 3/2 { g4 aes bes } d4 c | \break
      }
      {
        % 17–20
        a4 b8 c r b4 a8 |
        b4 c8 d~ d4 r8 e,8 |
        a4 b8 c r b r c |
        d8 c b a g4 es | \break
        % 21–24
        \tuplet 3/2 { d'4 b d } \tuplet 3/2 { cis4 bes cis } |
        \tuplet 3/2 { c4 a c } b4 d |
        a2 r |
        R1 \bar "|."
      }
    }
  }
}

halfDimException = {
  <c es ges bes>1-\markup { "m" \super { "7" \flat "5" } }
}
myChordExceptions = #(append
  (sequential-music-to-chord-exceptions halfDimException #t)
  ignatzekExceptions)

harmony = \chordmode {
  \repeat volta 2 {
    g1:maj7 | g1:maj7 | bes1:m7 | es1:7 |
    g1:maj7 | g1:maj7 | b1:m7 | e1:7 |
    \alternative {
      {
        a1:m7 | b2:m7.5- e2:7.9- | a1:m7 | a1:m7 |
        bes1:m7 | es1:7 | b2:m7 e2:7 | es2:maj7 aes2:7 |
      }
      {
        a1:m7 | b2:m7.5- e2:7.9- | a1:m7 | c2:m7 f2:7 |
        b2:m7 bes2:dim7 | a2:m7 d2:7 | g1:maj7 | g1:maj7 |
      }
    }
  }
}

\score {
  <<
    \new ChordNames \with {
      chordChanges = ##t
      chordNameExceptions = #myChordExceptions
      majorSevenSymbol = \markup { \triangle ##f }
    } \harmony
    \new Staff \melody
  >>
  \layout { }
}
