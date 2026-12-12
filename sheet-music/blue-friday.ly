\version "2.24.0"

% Blank lead sheet / score template: BLUE FRIDAY (Kenny Dorham)
% Trumpet (concert pitch), piano grand staff, contrabass.
% 3 bars per system, 3 systems per page, 3 pages = 27 bars.

#(set-default-paper-size "letter")

barsPerLine = 3
lines = 9

\paper {
  top-margin = 12\mm
  bottom-margin = 12\mm
  left-margin = 15\mm
  right-margin = 12\mm
  ragged-last = ##f
  ragged-bottom = ##f
  ragged-last-bottom = ##f
  systems-per-page = 3
  page-count = 3
  system-system-spacing.basic-distance = #16
}

\header {
  title = "BLUE FRIDAY"
  composer = "Kenny Dorham"
  tagline = ##f
}

global = {
  \key des \major
  \numericTimeSignature
  \time 4/4
  \repeat unfold \lines { \repeat unfold \barsPerLine { s1 } \break }
  \bar "|."
}

\score {
  <<
    \new Staff \with {
      instrumentName = "Trumpet (C)"
      shortInstrumentName = "Tpt."
    } { \clef treble \global }

    \new PianoStaff \with {
      instrumentName = "Piano"
      shortInstrumentName = "Pno."
    } <<
      \new Staff { \clef treble \global }
      \new Staff { \clef bass \global }
    >>

    \new Staff \with {
      instrumentName = "Contrabass"
      shortInstrumentName = "Cb."
    } { \clef bass \global }
  >>
  \layout {
    \context {
      \Score
      \override BarNumber.break-visibility = ##(#f #f #t)
    }
  }
}
