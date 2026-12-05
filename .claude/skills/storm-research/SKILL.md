---
name: storm-research
description: Deep, multi-perspective research on any topic using a four-stage method modeled on Stanford's STORM (NAACL 2024) — expert-perspective scan, contradiction map, synthesis briefing, and self peer review with confidence scores. Use this whenever the user wants to research, deeply understand, investigate, or get "the full picture" on a topic, especially before writing an article or report, making a business or investment decision, preparing for an interview, negotiation or presentation, or learning a new field. Also use when the user says "research this like a PhD", "STORM method", "multi-perspective research", "steelman both sides", or asks for a research briefing — even if they don't name the method.
---

# STORM-Style Multi-Perspective Research

A single question to a model returns the consensus framing. Real expertise comes from asking the same question from several angles that see different things, finding where those angles collide, synthesizing across them, and then critiquing the result. This skill runs that loop in four stages.

Source: adapted from Ray Fu's guide "How to Make Claude Research Like a PhD in 5 Minutes" (raycfu.com), which applies the Stanford OVAL Lab STORM method (storm.genie.stanford.edu) as prompts.

Don't use this for a quick factual lookup (a date, a definition, a single number): the four stages are meant for questions where perspectives genuinely differ.

## Before starting: pin down two inputs

1. **Topic** — must be specific. "AI" is too broad; "the impact of AI coding agents on freelance software development rates in 2026" is researchable. If the user's topic is vague, propose a sharper framing (or two) and confirm, or proceed with the sharpest reasonable reading and state it.
2. **Role / situation** — who the user is and what decision they face (founder entering a market, grad student writing a thesis, investor evaluating a space, candidate interviewing at a company). This drives the actionable insight in Stage 3. If it's not given and not inferable, ask once; if the user wants you to just go, use a sensible default and say which.

## Grounding in evidence

When web search or fetch tools are available, use them during Stage 1 to gather real evidence for each perspective (studies, data, practitioner accounts, market figures, historical cases) and cite sources inline. Without tools, draw on your own knowledge but be explicit that claims are unverified and flag anything you're unsure of — Stage 4 depends on honest uncertainty, so don't present recalled figures as checked facts.

## The four stages

Run all four in order in one response unless the user asks to go step by step. In step-by-step mode, deliver one stage, then stop and wait for the user to say "next" (or to redirect) before the following stage. Each stage builds on the previous ones; use clear headings so the result reads as one research file.

### Stage 1 — Multi-perspective scan

Simulate five expert perspectives. Each sees something the others miss:

| Perspective | Lens |
|---|---|
| **Practitioner** | Works with this daily. Knows the practical realities academics and commentators overlook. |
| **Academic** | Has studied it for years. Reports what the peer-reviewed evidence actually says, especially where it contradicts popular belief. |
| **Skeptic** | Believes the mainstream view is wrong. Gives the strongest counterargument and the evidence proponents ignore. |
| **Economist** | Follows the money. Who profits from the current narrative? What incentives shape the research and the discourse? |
| **Historian** | Has seen this pattern before. Which historical parallels apply and how did they play out? |

For each perspective give:
- **Core position** in two sentences
- **Strongest supporting evidence**
- **The one thing only this perspective would tell you**

If the topic clearly calls for a different or additional lens (regulator, end user, engineer, clinician, ethicist), add it as a sixth — or swap one out — and say why.

Make the perspectives genuinely disagree. If they all sound alike, the method has failed; push each to its strongest, most distinct form.

### Stage 2 — Contradiction map

This is where surface understanding turns into real understanding, because it's where the comfortable consensus breaks.

1. **Direct conflicts** — each place two or more perspectives clash, with the specific claims that collide.
2. **Evidence strength** — which perspective has the strongest evidence, which the weakest, and why.
3. **The resolving question** — the single question that, if answered, would settle the biggest contradiction.
4. **Universal agreement** — what every perspective agrees on. When opponents confirm something, it's probably true.
5. **The blind spot** — what no perspective addressed. This gap in the field is often the most valuable and original finding; give it real attention.

### Stage 3 — Synthesis briefing

1. **One-paragraph summary** — as if briefing a CEO with 60 seconds who needs nuance, not just the headline.
2. **Five key findings, ranked by reliability** — for each, note which perspectives support it and which challenge it.
3. **The hidden connection** — one non-obvious link between findings that only appears when viewing all perspectives together.
4. **The actionable insight** — what someone in the user's specific role/situation should actually *do* differently. Be concrete.
5. **The frontier question** — the one question that, if answered, would most change how we understand this topic.

### Stage 4 — Peer review

STORM's known weakness (flagged by its own authors) is that it doesn't self-critique, so source bias and misattributed facts slip through. This stage fixes that. Be genuinely critical — a review that finds nothing wrong is not useful.

1. **Confidence scores** — rate each of the five key findings 1–10 for reliability, with a one-line justification each.
2. **Weakest link** — the claim you're least confident in and exactly what information would verify it.
3. **Bias check** — which perspective is overrepresented in the synthesis? Did one voice dominate?
4. **Missing perspective** — a further angle that might change the conclusions.
5. **Overall grade** — what a rigorous professor would grade this briefing, why, and what they'd tell you to fix.

## After the four stages

End with a short **Next research steps** list drawn from Stage 4: the weakest link to verify, the missing perspective to add, and the frontier question to pursue. Offer to rerun the process with the missing perspective included or with a different topic framing — a second pass with a slightly different framing often catches what the first missed.

If the user wants to keep the result, offer to save the whole file as a Markdown document (e.g. `research/<topic-slug>.md`) so they can refer back to it.

## Output shape

```
# Research: <topic>
_For: <role/situation>_

## 1. Perspectives
### Practitioner … ### Academic … ### Skeptic … ### Economist … ### Historian …
## 2. Contradiction map
## 3. Synthesis briefing
## 4. Peer review
## Next research steps
```

Keep each section tight — dense insight beats length. The value is in the tension between views and the honesty of the review, not in word count.
