---
lang: "en"
page: "bert"
kind: "case"
order: 4
title: "BERT versus TF-IDF: measure before you believe"
card: {"name": "BERT versus TF-IDF", "where": "Sentiment analysis, deep learning", "big": "92.66%", "bigLabel": "accuracy, against 81.88% for the classic method", "line": "A fine-tuned language model, compared with a classic method using statistical tests, then its errors read one by one."}
cover: "../../../assets/work/bert-resultats.png"
coverAlt: "Scores and confusion matrices of both methods"
summary: ["Fine-tuned BERT reaches 92.66% accuracy on the official SST-2 validation set, against 81.88% for TF-IDF with logistic regression.", "The +10.78-point gap is confirmed by McNemar’s test (p = 3.4 × 10⁻¹⁵) and a paired bootstrap, and it holds across three seeds (92.43% to 93.12%).", "Beyond the score: calibration fixed, data contamination brought down from 84% to 0.05%, 64 errors read and sorted by cause."]
meta: "November 2026 · Python, PyTorch, Hugging Face transformers and datasets, scikit-learn, SciPy, pandas, Google Colab (T4 GPU)"
code: "https://github.com/IlyasBBB/bert-sst2-sentiment"
---

## The problem

Sorting sentences from film reviews into positive and negative (SST-2). The question wasn't only "which model wins?", but "by how much, how sure can we be, and where does it go wrong?".

## Three approaches compared

- **TF-IDF and logistic regression**: the classic method, on words and word pairs.
- **Frozen BERT**: `bert-base-uncased` vectors without retraining, followed by logistic regression.
- **Fine-tuned BERT**: the whole model retrained, with a hand-written PyTorch loop (AdamW, learning-rate warm-up, gradient clipping, mixed precision), three epochs, about 11 minutes on a T4 GPU.

## A method that avoids fooling yourself

SST-2's training data holds fragments of the same sentence. Splitting the development set by original sentence brings contamination between training and development down from 84% to 0.05%. Every choice is made on that development set, and the official validation set is evaluated once per model.

Every comparison goes through Wilson intervals, an exact McNemar test and a 5,000-draw paired bootstrap. A difference is called significant only if its interval excludes zero.

![Scores and confusion matrices of TF-IDF and BERT](../../../assets/work/bert-resultats.png)

<p class="caption">Official validation set (872 sentences): 81.88% for TF-IDF, 92.66% for fine-tuned BERT. BERT’s errors are balanced; the classic method leans towards “positive”.</p>

## What the score didn't say

**BERT was overconfident.** 62.5% of its errors had a confidence of 0.9 or more. Temperature scaling, tuned on the development set, brings calibration error down from 0.048 to 0.013 without changing a single prediction.

![Calibration curves before and after scaling](../../../assets/work/bert-calibration.png)

<p class="caption">Calibration before and after temperature scaling.</p>

**Where does it really win?** The only statistically established advantage is on sentences longer than 30 words. For negation, contrast or rare words, the gap points the same way, but its interval contains zero.

![Accuracy by sentence subgroup](../../../assets/work/bert-sous-groupes.png)

<p class="caption">Accuracy by subgroup: length, negation, contrast, rare vocabulary.</p>

**Its 64 errors, one by one.** Debatable label (18), mixed review (14), irony (11), negation (9), rare vocabulary (6), other (6).

<p class="src">Source: the bert-sst2-sentiment repository README, its 16-page report and the results files.</p>

## Limits

The evaluation rests on the 872 validation sentences, since the test set has no public labels, which gives intervals of several points. The subgroup analyses are exploratory, with no correction for multiple tests, and the error classification rests on a single reading.
