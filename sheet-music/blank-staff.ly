\version "2.24.0"

% Blank staff paper: one letter-size page of empty staves.
% Change `staves` below to adjust how many staves fit on the page.
staves = 12

#(set-default-paper-size "letter")

\paper {
  indent = 0
  top-margin = 15\mm
  bottom-margin = 15\mm
  left-margin = 15\mm
  right-margin = 15\mm
  ragged-last-bottom = ##f
  print-page-number = ##f
  oddFooterMarkup = ##f
  evenFooterMarkup = ##f
}

\header { tagline = ##f }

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
    \repeat unfold \staves { s1 \break }
  }
}
