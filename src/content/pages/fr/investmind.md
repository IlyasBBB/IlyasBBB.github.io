---
lang: "fr"
page: "investmind"
title: "Un agent IA qui n'a pas le droit d'inventer"
kind: "case"
summary: ["On écrit une demande en français, par exemple « des projets peu risqués avec un fort impact environnemental ». L'agent rend les 3 projets à retenir parmi 2 000 projets réels de la Banque mondiale, avec un passage des documents qui justifie le choix.", "Il tourne sur un PC portable, sans carte graphique ni appel à un service externe : environ 2 minutes par analyse.", "Sur 8 analyses évaluées, aucun chiffre ni aucune citation inventés."]
meta: "Novembre 2026 · Python, Ollama (Qwen 2.5, 3 milliards de paramètres), scikit-learn, LightGBM, Streamlit, Three.js"
code: "https://github.com/IlyasBBB/ia-agentique-investissement"
order: 3
card: {"name": "InvestMind", "where": "Agent IA d'aide à la décision", "big": "8 sur 8", "bigLabel": "analyses sans chiffre ni citation inventés", "line": "Une demande écrite en français devient un classement chiffré, avec ses sources."}
cover: "../../../assets/work/investmind-application.png"
coverAlt: "L'application InvestMind"
---

## Le problème

Un comité d'investissement reçoit des centaines de dossiers : des chiffres (coût, durée, pays, secteur) et du texte. Il doit estimer ce que chaque projet rapportera et quel risque il porte, écarter les dossiers suspects, puis classer selon ses priorités du jour, qui changent d'une réunion à l'autre. Un modèle de langage comprend bien ce genre de demande, mais il peut aussi inventer un chiffre ou une citation avec beaucoup d'aplomb.

## Les contraintes

- Tout en local : un petit modèle de langage sur un PC portable, sans carte graphique.
- La Banque mondiale ne publie ni la rentabilité ni le risque de ses projets. Ces deux colonnes sont donc simulées, par une formule publiée avec le code. Tout le reste est réel. Le projet montre une méthode complète, pas un outil de décision sur de vraies rentabilités.

## Les décisions

**Le modèle de langage ne calcule rien.** Il lit la demande, en tire l'importance de sept critères, choisit les outils à appeler et rédige la réponse. Les chiffres viennent de cinq outils : prédiction de la rentabilité et du risque (Ridge, LightGBM), notation des textes (TF-IDF) et recherche de passages (embeddings), détection des dossiers anormaux (Isolation Forest), classement multicritère (TOPSIS). Chaque outil traite tout le portefeuille d'un coup : le modèle ne voit jamais les 2 000 lignes, seulement un résumé.

**Le code vérifie ce que le modèle écrit.** Une citation n'est acceptée que si elle figure mot pour mot dans un passage retrouvé ; sinon, le contrôle la signale et donne le vrai passage. Les étapes oubliées sont relancées d'office, les arguments inventés sont ignorés. Si le modèle ne répond pas ou tourne en rond, l'agent finit sans lui et le dit.

**Le choix du modèle.** J'ai mesuré avant de choisir. Qwen 3 (4 milliards de paramètres) demandait environ 10 minutes par tour : écarté, au profit de Qwen 2.5 (3 milliards).

**Le choix du classement.** Entre TOPSIS et une somme pondérée, la règle de choix a été écrite avant la mesure. Les deux méthodes sont stables, mais la somme pondérée ne réagissait pas à 3 profils de poids sur 7, parce qu'un coût aberrant écrasait sa normalisation. TOPSIS a été retenu.

## Les données

28 245 projets téléchargés le 16 novembre 2026, dont 2 000 tirés au sort. 40 anomalies ont été glissées exprès dans le jeu pour voir si l'agent les repère. Il retrouve les 13 durées incohérentes sur 13, 19 anomalies sur 40 en tout, avec 81 fausses alertes, toutes mesurées.

## L'évaluation

Cinq scénarios (des demandes variées, des poids imposés, une demande hors sujet), joués deux fois chacun, comparés à un pipeline fixe qui enchaîne les cinq outils sans modèle de langage :
- passages cités dans 8 analyses sur 8, aucun chiffre ni aucune citation inventés ;
- mêmes résultats aux deux passages ;
- demande hors sujet refusée ;
- poids adaptés à la demande dans 6 analyses sur 8 ;
- environ 2 minutes par analyse.

Deux reformulations du prompt ont déplacé les erreurs au lieu de les supprimer ; le rapport d'évaluation les décrit.
<p class="src">Source : README du dépôt et rapport d'évaluation de l'agent (`reports/role4/tests_agent.md`).</p>

## L'application

Une application Streamlit : on choisit les projets, on écrit sa demande, on lance l'analyse. Le portefeuille s'affiche en relief 3D, une colonne cliquable par projet, qui se réordonne quand on change les poids. Le journal montre chaque étape de l'agent.

![L’application : la demande, les poids et le relief 3D du portefeuille.](../../../assets/work/investmind-application.png)

<p class="caption">L’application : la demande, les poids et le relief 3D du portefeuille.</p>

![Le résultat d’une analyse : les trois projets retenus et les dossiers anormaux écartés.](../../../assets/work/investmind-recommandation.png)

<p class="caption">Le résultat d’une analyse : les trois projets retenus et les dossiers anormaux écartés.</p>

## Ce que je ferais autrement

Je testerais l'agent sur bien plus de scénarios avant de toucher au prompt. Cinq scénarios et deux passages, c'est peu pour conclure qu'une reformulation améliore quoi que ce soit.
