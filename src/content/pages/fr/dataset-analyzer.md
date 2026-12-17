---
lang: "fr"
page: "dataset-analyzer"
kind: "project"
order: 6
title: "Dataset Analyzer : une API pour analyser un CSV"
card: {"name": "Dataset Analyzer", "where": "API d'analyse de jeux de données", "big": "14", "bigLabel": "tests, et 6 bugs corrigés à la reprise", "line": "On envoie un CSV, on récupère des statistiques, un export Excel et un rapport PDF de graphiques."}
cover: "../../../assets/work/dataset-iris.png"
coverAlt: "La page web de Dataset Analyzer avec le jeu Iris"
summary: ["Une API REST écrite pour le test technique d'une candidature, en mai 2025 : import de CSV, métadonnées, statistiques descriptives, export Excel, rapport PDF de graphiques.", "La page web est un ajout personnel au-delà de l'énoncé. Reprise en 2026 : 6 bugs corrigés, 14 tests, intégration continue."]
meta: "Mai 2025, reprise en novembre 2026 · FastAPI, pandas, matplotlib"
code: "https://github.com/IlyasBBB/fastapi-dataset-analyzer"
---

![Page web avec le jeu Iris](../../../assets/work/dataset-iris.png)

<p class="caption">La page web : boîtes à moustaches par colonne, tableau des statistiques et journal des requêtes envoyées à l’API.</p>

## Ce qui a été corrigé en 2026

Un CSV vide faisait planter l'API et laissait un fichier orphelin. Les statistiques plantaient dès qu'une colonne avait une valeur manquante. Un nom de fichier accentué cassait les téléchargements. Les dépendances dataient de février 2024.

![La page sur téléphone](../../../assets/work/dataset-mobile.png)

<p class="caption">La même page sur téléphone.</p>

<p class="src">Source : README du dépôt fastapi-dataset-analyzer.</p>
