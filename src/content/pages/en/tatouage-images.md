---
lang: "en"
page: "tatouage-images"
kind: "project"
order: 10
title: "Invisible, robust image watermarking"
card: {"name": "Invisible image watermarking", "where": "Image processing research", "big": "0.987", "bigLabel": "correlation after JPEG compression (quality 70)", "line": "Reproducing a published digital watermarking method, then making it more robust to attacks."}
cover: "../../../assets/work/tatouage-comparaison.png"
coverAlt: "Bit error rate of the original method versus the robust version"
summary: ["Reproduction of the method by Alomoush et al. (2023): DCT on 8 × 8 blocks, a correlation of 0.987 after quality-70 JPEG compression.", "A robust version with error-correcting codes (Reed-Solomon), triple repetition with majority voting and interleaving, tested on 100 images against 4 attacks."]
meta: "2025 · Python, OpenCV"
---

## The idea

Hide a message inside an image so the eye can't see it, then recover it even after compression, noise or rotation. The reference method embeds each bit in the mid frequencies of 8 × 8 pixel blocks.

## What was added

- a Reed-Solomon error-correcting code, which repairs some of the damaged characters;
- the message repeated three times, with a majority vote on extraction;
- interleaving: each copy sits in a different group of frequencies.

![Comparison with the original method](../../../assets/work/tatouage-comparaison.png)

<p class="caption">Bit error rate (BER) under the four attacks: the robust version (blue) stays below the original method (orange) in every case.</p>

![Effect of redundancy on error rate](../../../assets/work/tatouage-redondance.png)

<p class="caption">The more redundancy the error-correcting code adds, the lower the error rate, for every attack.</p>

<p class="src">Source: project presentation slides (100 MS COCO images; JPEG, Gaussian noise, salt-and-pepper and rotation attacks; PSNR, NC and BER metrics).</p>
