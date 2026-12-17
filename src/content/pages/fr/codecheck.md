---
lang: "fr"
page: "codecheck"
kind: "project"
order: 5
title: "CodeCheck : s'entraîner à Python, problème par problème"
card: {"name": "CodeCheck", "where": "Plateforme d'entraînement à Python", "big": "17", "bigLabel": "tests automatisés, après la reprise du code", "line": "Un test de niveau, des problèmes par domaine et une correction automatique du code soumis."}
cover: "../../../assets/work/codecheck-problemes.png"
coverAlt: "Liste des problèmes de CodeCheck, par domaine"
summary: ["Une plateforme Django : test de niveau en 10 questions, problèmes par domaine, exécution du code soumis contre des cas de test, points et niveaux.", "Reprise en novembre 2026 : trois failles corrigées, 17 tests, intégration continue, nouvelle interface."]
meta: "2024 – 2025, reprise en novembre 2026 · Django, Python, Docker"
code: "https://github.com/IlyasBBB/CodeCheck"
---

## Ce que fait la plateforme

Un nouveau membre passe un test de dix questions, de facile à difficile, qui fixe son niveau de départ. Il choisit ensuite des problèmes par domaine (bases, structures de données, algorithmes, chaînes, mathématiques). Le code soumis s'exécute côté serveur, cas de test par cas de test, avec un délai de cinq secondes, et chaque problème résolu rapporte des points.

![Grille des problèmes par domaine](../../../assets/work/codecheck-problemes.png)

<p class="caption">Chaque domaine est un bloc de cases, une par problème, qui se remplit à mesure des résolutions.</p>

![Page de résolution d’un problème](../../../assets/work/codecheck-probleme.png)

<p class="caption">La page d’un problème : énoncé, éditeur et résultat de chaque cas de test.</p>

## Ce qui a été corrigé en 2026

- **Score du test initial falsifiable** : le navigateur envoyait lui-même la liste des questions réussies. Le serveur les compte désormais.
- **Points cumulables** : resoumettre une solution déjà acceptée rapportait les points à chaque fois.
- **Double soumission** : chaque envoi partait deux fois.

<p class="src">Source : README du dépôt CodeCheck.</p>

## À savoir

Le code soumis n'est pas exécuté dans un bac à sable isolé. La plateforme ne doit donc pas être ouverte au public en l'état, et elle ne l'est pas.
