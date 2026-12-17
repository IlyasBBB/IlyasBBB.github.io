---
lang: "fr"
page: "ia"
title: "Comment je travaille avec l'IA"
kind: "page"
lead: "Je confie à l'IA ce qu'elle fait bien, et j'écris du code pour vérifier le reste. Deux projets le montrent."
---

## Ce que je lui confie

Dans InvestMind, le modèle de langage fait ce qu'il fait bien : comprendre une demande en français, en déduire des priorités, choisir l'ordre des outils, rédiger une réponse lisible. Ce qu'il fait mal, je l'ai retiré de ses mains : il ne calcule aucun chiffre et ne voit jamais les données brutes.

## Ce que je vérifie

Une citation n'est acceptée que si elle figure mot pour mot dans les sources. Chaque chiffre du texte final doit venir d'un outil. Un pipeline sans IA sert de référence : si l'agent fait moins bien que lui, on le voit.

## Où elle s'est trompée

Deux reformulations du prompt n'ont rien corrigé : les erreurs se sont simplement déplacées. Et un modèle plus récent était trop lent pour un PC portable. Je ne l'ai su qu'en mesurant.

## Mesurer avant de croire

Sur un autre projet, BERT, un modèle de langage affiné pour classer le sentiment de phrases, a été comparé à une méthode classique (TF-IDF). BERT gagne nettement : 92,66 % de bonnes réponses contre 81,88 %, un écart confirmé par des tests statistiques appariés et stable sur trois essais. Le score global ne disait pas où il se trompait, d'où trois vérifications de plus :
- BERT était trop sûr de lui : 62,5 % de ses erreurs avaient une confiance d'au moins 0,9. Un réglage de calibration a ramené son erreur de calibration de 0,048 à 0,013, sans changer aucune réponse.
- Ses 64 erreurs ont été lues une par une et classées par cause : étiquette discutable, avis mitigé, ironie, négation, vocabulaire rare.
- Les données d'origine mélangeaient des morceaux d'une même phrase entre entraînement et validation. En découpant par phrase, la contamination est tombée de 84 % à 0,05 %.
<p class="src">Source : README du dépôt bert-sst2-sentiment et son rapport de 16 pages.</p>
