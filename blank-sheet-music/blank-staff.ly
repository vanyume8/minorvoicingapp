\version "2.24.0"

% Blank staff paper: 12 empty staves per page, no clefs, time signatures or bar lines.
% Change the paper size, the number of staves, or the page count below.

#(set-default-paper-size "letter")   % or "a4"

staves = 12
pages  = 1

\header { tagline = ##f }

\paper {
  indent = 0
  top-margin = 15\mm
  bottom-margin = 15\mm
  left-margin = 15\mm
  right-margin = 15\mm
  ragged-last-bottom = ##f
  system-system-spacing.basic-distance = 0
}

\layout {
  \context {
    \Staff
    \remove Clef_engraver
    \remove Time_signature_engraver
    \remove Bar_engraver
  }
  \context {
    \Score
    \remove Bar_number_engraver
  }
}

\score {
  {
    \repeat unfold #(* staves pages) { s1 \break }
  }
  \layout { }
}
