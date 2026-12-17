---
lang: "fr"
page: "cfl-cargo"
title: "Huit mois sur l'ERP d'un opérateur de fret ferroviaire"
kind: "case"
summary: ["−65 % de temps sur chaque campagne de tests de non-régression : environ 2 heures à la main, autour de 40 minutes une fois automatisée.", "Pilotage fonctionnel d'un module de l'ERP, du besoin à la mise en production : comité de projet chaque semaine, recette de chaque livraison, formation des utilisateurs.", "Tout le suivi du projet passé de Microsoft Planner à Jira, devenu l'outil de l'équipe."]
meta: "CFL Cargo, Dudelange (Luxembourg) · septembre 2025 – avril 2026 · stagiaire dans l'équipe de gestion de projet de l'ERP Corail, encadré par le manager de l'équipe"
order: 1
card: {"name": "CFL Cargo", "where": "ERP de fret ferroviaire, Luxembourg", "big": "−65 %", "bigLabel": "de temps de test", "line": "Tests de non-régression automatisés, puis pilotage fonctionnel d'un module, du besoin à la mise en production."}
cover: "../../../assets/work/cfl-cover.png"
coverAlt: "Schéma du parcours d'une visite de train, du quai à l'ERP"
---

## Le contexte

CFL Cargo fait circuler des trains de marchandises. Son ERP, Corail, a été développé pour elle et gère presque toute l'activité : la planification des trains (combien de wagons, chargés de quoi, avec quel conducteur), leur suivi (départs, arrêts, arrivées), les fiches du personnel et les visites des trains.

Une visite se passe sur le quai. Avant le départ, et parfois à l'arrivée, un agent, le visiteur, inspecte les wagons qui lui sont attribués. Il a une application mobile reliée à l'ERP : il y retrouve sa visite et ses wagons, colle sur chaque wagon les tickets qui correspondent aux problèmes trouvés (ticket K, M, I…), déclare les avaries, puis valide. Tout arrive dans l'ERP, sans feuille ni stylo, et sans ressaisie au bureau.

<figure class="diagram" tabindex="0"><img src="/diagrams/cfl-visite-fr.svg" alt="" width="1200" height="520" loading="lazy" decoding="async" /><figcaption>Parcours d'une visite : du quai à l'ERP, sans ressaisie. Schéma redessiné, sans donnée interne.</figcaption></figure>

## Septembre à décembre 2025 : automatiser des tests sans voir le code

**Le problème.** À chaque nouvelle version de l'ERP, quelqu'un du bureau refaisait à la main les tests de non-régression, pour vérifier que rien d'ancien n'était cassé. Une campagne prenait environ deux heures.

**Les contraintes.** J'étais en boîte noire, sans accès au code. L'application est écrite en WinDev et tourne dans une machine virtuelle : les outils d'automatisation ne voyaient ni ses champs ni ses boutons. Et comme stagiaire, je ne pouvais rien installer.

**Les options.**
- Rester en manuel. Ça marche, mais ça coûte deux heures à chaque version.
- Un outil qui pilote l'interface en lisant ses composants. Impossible ici : dans la machine virtuelle, il n'y a rien à lire.
- Piloter le clavier et la souris, et lire l'écran comme une image. C'est ce que j'ai retenu : AutoIt pour les actions, l'OCR Tesseract pour lire ce qui s'affiche.

AutoIt était le seul outil d'automatisation du catalogue de l'entreprise : le choix final a été rapide, la recherche pour y arriver beaucoup moins. Le service informatique a accepté d'installer Tesseract.

**Le résultat.** On lance le script, il déroule la campagne seul. S'il bloque, on sait à quelle étape chercher l'erreur. Une campagne prend 65 % de temps en moins.
<p class="src">Source : ma mesure, en comparant avec le temps que je passais moi-même à exécuter ces tests à la main.</p>

<figure class="diagram" tabindex="0"><img src="/diagrams/cfl-test-fr.svg" alt="" width="1200" height="520" loading="lazy" decoding="async" /><figcaption>Boucle d'un test automatisé : AutoIt agit, l'OCR lit l'écran, le script compare au résultat attendu. Schéma redessiné.</figcaption></figure>

J'ai aussi contrôlé et corrigé des données en production, et rédigé la documentation technique et le wiki du projet.

## Janvier à avril 2026 : piloter le module Visiteurs

En l'absence du responsable du module Visiteurs, j'en ai repris le pilotage fonctionnel. Pendant cette période, j'étais parfois le seul à pouvoir expliquer certaines de ses fonctions.

**Le comité de projet, chaque semaine.** Trois heures le matin avec les développeurs. Je présentais les tâches prioritaires et le besoin derrière chacune. Pour un nouveau besoin, on discutait de sa faisabilité, de son urgence et de ce qu'il apportait : est-il critique, ou peut-il attendre ? Quand un test n'était pas validé, j'expliquais le bug et le comportement attendu. On y préparait aussi les mises en production.

Exemple de question tranchée en comité : quand un wagon revient en visite, les tickets posés lors de la visite précédente doivent-ils réapparaître, ou la nouvelle visite repart-elle de zéro ? Les deux se défendent : garder l'historique sous les yeux du visiteur, ou lui éviter de traîner des tickets déjà traités.

**La recette.** J'ai testé chaque livraison avant qu'elle parte en production, et géré les habilitations selon le poste de chaque utilisateur.

**L'adoption.** J'ai présenté le module aux utilisateurs clés au moment de la mise en production. Je suis allé sur le terrain voir les visiteurs travailler, pour comprendre ce qui leur manquait ou les gênait dans l'application. En fin de stage, j'ai eu accès à l'outil d'assistance : je répondais directement aux demandes des utilisateurs, je créais les tâches pour les bugs qu'ils remontaient, et je les aidais à se débloquer.

**Jira.** Le suivi du projet vivait dans Microsoft Planner. J'ai lancé le passage à Jira et je l'ai mené jusqu'au bout : à la fin de mon stage, tout le suivi y était, et l'équipe s'en servait.

## Ce que je ferais autrement

Avant de chercher un outil pour automatiser les tests, je prendrais plus de temps pour comprendre l'architecture de l'application et pour planifier mes tâches. J'aurais compris plus tôt pourquoi les outils classiques ne lisaient rien.
