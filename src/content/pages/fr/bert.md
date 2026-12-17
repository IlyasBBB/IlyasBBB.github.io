---
lang: "fr"
page: "bert"
kind: "case"
order: 4
title: "BERT contre TF-IDF : mesurer avant de croire"
card: {"name": "BERT contre TF-IDF", "where": "Analyse de sentiment, apprentissage profond", "big": "92,66 %", "bigLabel": "de bonnes réponses, contre 81,88 % pour la méthode classique", "line": "Un modèle de langage affiné, comparé à une méthode classique avec des tests statistiques, puis ses erreurs lues une à une."}
cover: "../../../assets/work/bert-resultats.png"
coverAlt: "Scores et matrices de confusion des deux méthodes"
summary: ["BERT affiné atteint 92,66 % de bonnes réponses sur la validation officielle de SST-2, contre 81,88 % pour TF-IDF avec une régression logistique.", "L'écart de +10,78 points est confirmé par un test de McNemar (p = 3,4 × 10⁻¹⁵) et un bootstrap apparié, et il tient sur trois graines (92,43 % à 93,12 %).", "Au-delà du score : calibration corrigée, contamination des données ramenée de 84 % à 0,05 %, 64 erreurs lues et classées par cause."]
meta: "Novembre 2026 · Python, PyTorch, Hugging Face transformers et datasets, scikit-learn, SciPy, pandas, Google Colab (GPU T4)"
code: "https://github.com/IlyasBBB/bert-sst2-sentiment"
---

## Le problème

Classer des phrases de critiques de films en positives ou négatives (SST-2). La question n'était pas seulement « quel modèle gagne ? », mais « de combien, avec quelle certitude, et où se trompe-t-il ? ».

## Les trois approches comparées

- **TF-IDF et régression logistique** : la méthode classique, sur les mots et les paires de mots.
- **BERT gelé** : les vecteurs de `bert-base-uncased` sans réentraînement, suivis d'une régression logistique.
- **BERT affiné** : le modèle entier réentraîné, avec une boucle PyTorch écrite à la main (AdamW, montée progressive du taux d'apprentissage, écrêtage des gradients, précision mixte), trois époques, environ 11 minutes sur un GPU T4.

## Une méthode qui évite de se tromper soi-même

Les données d'entraînement de SST-2 contiennent des morceaux de la même phrase. En découpant le jeu de développement par phrase d'origine, la contamination entre entraînement et développement tombe de 84 % à 0,05 %. Tous les choix se font sur ce jeu de développement, et la validation officielle n'est évaluée qu'une fois par modèle.

Chaque comparaison passe par des intervalles de Wilson, un test exact de McNemar et un bootstrap apparié de 5 000 tirages. Une différence n'est dite significative que si son intervalle exclut zéro.

![Scores et matrices de confusion de TF-IDF et de BERT](../../../assets/work/bert-resultats.png)

<p class="caption">Validation officielle (872 phrases) : 81,88 % pour TF-IDF, 92,66 % pour BERT affiné. BERT fait ses erreurs de façon équilibrée, la méthode classique penche vers « positif ».</p>

## Ce que le score ne disait pas

**BERT était trop sûr de lui.** 62,5 % de ses erreurs avaient une confiance d'au moins 0,9. Un réglage de température, fait sur le jeu de développement, ramène l'erreur de calibration de 0,048 à 0,013 sans changer aucune prédiction.

![Courbes de calibration avant et après le réglage](../../../assets/work/bert-calibration.png)

<p class="caption">Calibration avant et après le réglage de température.</p>

**Où gagne-t-il vraiment ?** Le seul avantage établi statistiquement porte sur les phrases de plus de 30 mots. Pour la négation, l'opposition ou les mots rares, l'écart va dans le même sens, mais son intervalle contient zéro.

![Précision par sous-groupe de phrases](../../../assets/work/bert-sous-groupes.png)

<p class="caption">Précision par sous-groupe : longueur, négation, opposition, vocabulaire rare.</p>

**Ses 64 erreurs, une par une.** Étiquette discutable (18), avis mitigé (14), ironie (11), négation (9), vocabulaire rare (6), autre (6).

<p class="src">Source : README du dépôt bert-sst2-sentiment, son rapport de 16 pages et les fichiers de résultats.</p>

## Les limites

L'évaluation repose sur les 872 phrases de validation, faute d'étiquettes publiques pour le test, ce qui donne des intervalles de plusieurs points. Les analyses par sous-groupe sont exploratoires, sans correction pour tests multiples, et le classement des erreurs repose sur une seule lecture.
