---
lang: "fr"
page: "outils-candidature"
kind: "project"
order: 8
title: "Mes outils de candidature"
card: {"name": "Mes outils de candidature", "where": "Veille automatisée et extension Chrome", "big": "3 h", "bigLabel": "entre deux passages de la veille", "line": "Une veille qui trie les offres de stage, puis une extension qui remplit les formulaires de candidature."}
cover: "../../../assets/work/outils-extension.png"
coverAlt: "L'extension remplit un formulaire de candidature de démonstration"
summary: ["Une veille qui passe toutes les 3 heures sur les sites d'offres, écarte celles qui ne respectent pas mes contraintes et note les autres de 0 à 100 avec une IA gratuite.", "Une extension Chrome qui lit le CV de l'offre et remplit le formulaire de candidature. Elle ne l'envoie jamais : je relis puis j'envoie."]
meta: "2026 · Python, GitHub Actions, Google Gemini, JavaScript (extension Chrome)"
---

## La veille

Elle passe toutes les trois heures sur les sites d'offres et ne garde que ce qui respecte des règles strictes : un vrai stage, un début au plus tôt le 8 mars 2027, une durée de 5 à 6 mois, un niveau Bac+5. Une IA gratuite lit ensuite chaque offre à côté de ma base de faits et lui donne une note de 0 à 100, avec ses raisons. Je reçois un seul mail par passage, seulement s'il y a du nouveau, avec un dossier par offre : un CV d'une page et une lettre. Une même offre publiée sur deux sites n'arrive jamais deux fois.

## L'extension

![Formulaire de démonstration rempli par l'extension](../../../assets/work/outils-extension.png)

<p class="caption">Sur un formulaire de démonstration, l'extension a lu mon CV : les champs remplis sont entourés en vert et le panneau en bas à droite les compte.</p>

Elle détecte le formulaire, lit le CV (PDF, LaTeX, Word ou le zip envoyé par la veille), remplit l'identité, les coordonnées, les expériences et la disponibilité, et joint les fichiers. Les champs qu'elle n'a pas su remplir sont signalés en orange. Rien ne quitte le navigateur, et le formulaire n'est jamais envoyé automatiquement.

<p class="src">Source : README des dépôts veille-pfe et Candidature-Auto-PFE (privés).</p>
