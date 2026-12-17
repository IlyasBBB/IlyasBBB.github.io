---
lang: "en"
page: "ia"
title: "How I work with AI"
kind: "page"
lead: "I give AI the jobs it does well, and I write code to check the rest. Two projects show how."
---

## What I hand over

In InvestMind, the language model does what it's good at: understanding a request in French, working out the priorities behind it, choosing the order of the tools and writing a readable answer. What it does badly, I took out of its hands: it calculates no figures and never sees the raw data.

## What I check

A quote is accepted only if it appears word for word in the sources. Every figure in the final text has to come from a tool. A pipeline without AI serves as the baseline: if the agent does worse, it shows.

## Where it went wrong

Two rewordings of the prompt fixed nothing: the errors simply moved. And a newer model was too slow for a laptop. I only found out by measuring.

## Measure before you believe

On another project, BERT, a language model fine-tuned to classify the sentiment of sentences, was compared with a classic method (TF-IDF). BERT wins clearly: 92.66% accuracy against 81.88%, a gap confirmed by paired statistical tests and stable across three runs. The overall score didn't show where it went wrong, which led to three further checks:
- BERT was overconfident: 62.5% of its errors had a confidence of 0.9 or more. A calibration step brought its calibration error down from 0.048 to 0.013 without changing a single prediction.
- Its 64 errors were read one by one and sorted by cause: debatable label, mixed review, irony, negation, rare vocabulary.
- The original data mixed fragments of the same sentence between training and validation. Splitting by sentence brought contamination down from 84% to 0.05%.
<p class="src">Source: the bert-sst2-sentiment repository README and its 16-page report.</p>
