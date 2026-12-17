---
lang: "fr"
page: "tatouage-images"
kind: "project"
order: 10
title: "Tatouage invisible et robuste d'images"
card: {"name": "Tatouage invisible d'images", "where": "Recherche en traitement d’images", "big": "0,987", "bigLabel": "de corrélation après compression JPEG (qualité 70)", "line": "Reproduire une méthode publiée de tatouage numérique, puis la rendre plus robuste aux attaques."}
cover: "../../../assets/work/tatouage-comparaison.png"
coverAlt: "Comparaison du taux d’erreur entre la méthode d’origine et la version renforcée"
summary: ["Reproduction de la méthode d'Alomoush et al. (2023) : DCT par blocs de 8 × 8, corrélation de 0,987 après une compression JPEG de qualité 70.", "Version renforcée par un code correcteur (Reed-Solomon), une triple répétition avec vote majoritaire et un entrelacement, évaluée sur 100 images et 4 attaques."]
meta: "2025 · Python, OpenCV"
---

## Le principe

Cacher un message dans une image sans que l'œil le voie, puis le retrouver même après une compression, du bruit ou une rotation. La méthode de référence insère chaque bit dans les fréquences moyennes de blocs de 8 × 8 pixels.

## Ce qui a été ajouté

- un code correcteur Reed-Solomon, qui répare une partie des caractères abîmés ;
- le message répété trois fois, avec un vote majoritaire à l'extraction ;
- un entrelacement : chaque copie occupe un groupe différent de fréquences.

![Comparaison avec la méthode d’origine](../../../assets/work/tatouage-comparaison.png)

<p class="caption">Taux d’erreur sur les bits (BER) face aux quatre attaques : la version renforcée (en bleu) reste sous la méthode d’origine (en orange) dans chaque cas.</p>

![Effet de la redondance sur le taux d’erreur](../../../assets/work/tatouage-redondance.png)

<p class="caption">Plus le code correcteur ajoute de redondance, plus le taux d’erreur baisse, pour chaque attaque.</p>

<p class="src">Source : support de présentation du projet (100 images MS COCO, attaques JPEG, bruit gaussien, sel et poivre, rotation ; indicateurs PSNR, NC, BER).</p>
