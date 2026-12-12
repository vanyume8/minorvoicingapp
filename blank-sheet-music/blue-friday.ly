\version "2.24.0"

% BLUE FRIDAY: blank score for trumpet, piano and contrabass.
% 4/4, concert key of D-flat. 3 bars per page, 3 pages (9 bars).
% The trumpet staff is written for B-flat trumpet, so it shows E-flat (3 flats).

#(set-default-paper-size "letter")

\header {
  title = "BLUE FRIDAY"
  composer = "Kenny Dorham"
  tagline = ##f
}

\paper {
  top-margin = 12\mm
  bottom-margin = 12\mm
  left-margin = 15\mm
  right-margin = 12\mm
  ragged-last-bottom = ##f
  ragged-bottom = ##f
  % Spread each page's single system down the whole page
  system-system-spacing = #'((basic-distance . 20) (stretchability . 100))
  score-system-spacing = #'((basic-distance . 18) (padding . 4))
}

global = {
  \key des \major
  \time 4/4
}

% 9 empty bars, 3 per system, each system on its own page
blank = {
  s1 s1 s1 \break \pageBreak
  s1 s1 s1 \break \pageBreak
  s1 s1 s1 \bar "|."
}

\score {
  <<
    \new Staff \with {
      instrumentName = \markup \center-column { "Trumpet" "in B♭" }
      shortInstrumentName = "Tpt."
    } {
      \transposition bes
      \clef treble
      \transpose bes c' \global
      \blank
    }
    \new PianoStaff \with {
      instrumentName = "Piano"
      shortInstrumentName = "Pno."
    } <<
      % Keep the grand staff together; the extra space goes between instruments
      \new Staff \with {
        \override VerticalAxisGroup.staff-staff-spacing =
          #'((basic-distance . 13) (minimum-distance . 11) (padding . 2) (stretchability . 0))
      } { \clef treble \global \blank }
      \new Staff { \clef bass \global \blank }
    >>
    \new Staff \with {
      instrumentName = "Contrabass"
      shortInstrumentName = "Cb."
    } {
      \clef bass
      \global
      \blank
    }
  >>
  \layout {
    \context {
      \Score
      % Let the staves within a system stretch to fill the page
      \override StaffGrouper.staffgroup-staff-spacing.stretchability = #100
      barNumberVisibility = #all-bar-numbers-visible
      \override BarNumber.break-visibility = ##(#f #f #t)
    }
    \context {
      \Staff
      \override VerticalAxisGroup.staff-staff-spacing =
        #'((basic-distance . 14) (minimum-distance . 10) (padding . 2) (stretchability . 100))
    }
  }
}
