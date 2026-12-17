---
lang: "fr"
page: "projex"
title: "Une application de tickets, écrite deux fois avant d'être la bonne"
kind: "case"
summary: ["Une application Django de suivi des tickets, utilisée par l'équipe de 6 personnes de la Digital Factory de Cosumar.", "Deux premières versions écartées parce que j'avais mal compris le besoin, puis des prototypes montrés aux utilisateurs jusqu'à la bonne.", "Deux ans plus tard, le code repris : failles d'accès corrigées, workflow appliqué côté serveur, 32 tests, intégration continue."]
meta: "Digital Factory de Cosumar, Casablanca · juillet – août 2024 (6 semaines), reprise en novembre 2026 · stagiaire développeur web · Django, JavaScript"
code: "https://github.com/IlyasBBB/Gestion-de-projets"
order: 2
card: {"name": "ProjeX", "where": "Digital Factory de Cosumar", "big": "6", "bigLabel": "personnes de l'équipe s'en servaient", "line": "Une application de suivi des tickets, construite avec ses utilisateurs, puis reprise pour la rendre solide."}
cover: "../../../assets/work/projex-tableau.png"
coverAlt: "Tableau de l'administrateur de ProjeX"
---

## Le besoin

L'équipe recevait des demandes sur ses projets internes et voulait les suivre au même endroit : chaque demande rattachée à un projet, avec un type, un auteur et un état, et qui avance dans un ordre fixe.

## Ce qui s'est passé

J'ai commencé par réviser Django et suivre un cours de JavaScript, puis j'ai codé. Deux fois de suite, j'ai livré une version qui ne correspondait pas à ce que l'équipe attendait. J'avais lu le cahier des charges, je n'avais pas assez parlé à ceux qui allaient s'en servir.

J'ai changé de méthode : des prototypes courts, montrés aux utilisateurs, corrigés, remontrés. C'est comme ça que le besoin s'est précisé :
- deux rôles : l'administrateur crée les projets, affecte les membres et fait avancer les tickets ; le membre déclare et suit les siens ;
- trois types de ticket : anomalie, paramétrage système, demande d'information ;
- un workflow à cinq états : déclaré, en cours d'analyse, en cours de traitement, clôturé, et rejeté après analyse, avec une remarque obligatoire ;
- des filtres, des commentaires, des notifications et un tableau de bord.

**Le résultat.** L'équipe s'est servie de l'application pour suivre ses tickets.
<p class="src">Source : README du dépôt, et mon rapport de stage.</p>

## Deux ans plus tard

En novembre 2026, j'ai rouvert le code. Il fonctionnait, mais plusieurs défauts ne tenaient pas un examen :
- les pages d'administration ne demandaient pas d'être connecté : n'importe qui pouvait supprimer un membre ;
- l'ordre du workflow n'existait que dans les boutons de l'interface ;
- les statistiques plantaient tant qu'il n'y avait aucun ticket ;
- la clé secrète de Django était dans le code ;
- il n'y avait aucun test.

J'ai déplacé les règles dans le modèle, contrôlé les droits côté serveur, retiré la clé de tout l'historique git, écrit 32 tests et ajouté une intégration continue. J'ai aussi refait l'interface, inspirée des tableaux de management visuel des ateliers : une colonne par état, une fiche par ticket.
<p class="src">Source : README et historique du dépôt.</p>

![Le tableau de l’administrateur : une colonne par état, une fiche par ticket.](../../../assets/work/projex-tableau.png)

<p class="caption">Le tableau de l’administrateur : une colonne par état, une fiche par ticket. Version 2026, données fictives.</p>

![La fiche d’un ticket, avec ses commentaires.](../../../assets/work/projex-ticket.png)

<p class="caption">La fiche d’un ticket, avec ses commentaires. Version 2026, données fictives.</p>

![Les tickets vus par un membre de l’équipe.](../../../assets/work/projex-membre.png)

<p class="caption">Les tickets vus par un membre de l’équipe. Version 2026, données fictives.</p>

## Ce que je ferais autrement

Je montrerais un prototype aux utilisateurs dès le premier jour, avant d'écrire la moindre ligne. Ça m'aurait évité deux versions.
