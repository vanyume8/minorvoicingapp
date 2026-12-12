\version "2.24.0"

% Blank manuscript paper: 12 empty staves on one letter-size page.
#(set-default-paper-size "letter")

\paper {
  indent = 0
  ragged-last-bottom = ##f
  print-page-number = ##f
  tagline = ##f
  top-margin = 15\mm
  bottom-margin = 15\mm
  left-margin = 15\mm
  right-margin = 15\mm
  system-system-spacing = #'((basic-distance . 14) (padding . 2))
}

\layout {
  \context {
    \Staff
    \remove "Time_signature_engraver"
    \remove "Clef_engraver"
    \remove "Bar_engraver"
  }
  \context {
    \Score
    \remove "Bar_number_engraver"
  }
}

\score {
  {
    \repeat unfold 12 { s1 \break }
  }
}
