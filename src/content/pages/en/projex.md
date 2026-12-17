---
lang: "en"
page: "projex"
title: "A ticketing app, written twice before it was right"
kind: "case"
summary: ["A Django ticket-tracking app, used by the 6-person team at Cosumar's Digital Factory.", "The first two versions were scrapped because I'd misunderstood the need; prototypes shown to the users then led to the right one.", "Two years later, I reworked the code: access flaws fixed, workflow enforced on the server, 32 tests, continuous integration."]
meta: "Cosumar's Digital Factory, Casablanca · July – August 2024 (6 weeks), reworked in November 2026 · web developer intern · Django, JavaScript"
code: "https://github.com/IlyasBBB/Gestion-de-projets"
order: 2
card: {"name": "ProjeX", "where": "Cosumar's Digital Factory", "big": "6", "bigLabel": "people on the team used it", "line": "A ticket-tracking app built with its users, then reworked to make it hold up."}
cover: "../../../assets/work/projex-tableau.png"
coverAlt: "The ProjeX administrator board"
---

## The need

The team received requests about its internal projects and wanted to track them in one place: each request linked to a project, with a type, an author and a status, moving through a fixed sequence.

## What happened

I started by revising Django and taking a JavaScript course, then I wrote the code. Twice in a row, I delivered a version that wasn't what the team expected. I had read the specification, but I hadn't talked enough to the people who would use it.

So I changed my approach: short prototypes, shown to the users, corrected and shown again. That's how the need took shape:
- two roles: the administrator creates projects, assigns members and moves tickets forward; a member reports tickets and follows their own;
- three ticket types: defect, system configuration, information request;
- a five-status workflow: reported, under analysis, in progress, closed, and rejected after analysis, with a mandatory comment;
- filters, comments, notifications and a dashboard.

**The result.** The team used the app to track its tickets.
<p class="src">Source: the repository README, and my internship report.</p>

## Two years later

In November 2026, I opened the code again. It worked, but several flaws didn't stand up to scrutiny:
- the admin pages didn't require a login, so anyone could delete a member;
- the workflow order only existed in the interface buttons;
- the statistics crashed when there were no tickets yet;
- Django's secret key was in the code;
- there were no tests.

I moved the rules into the model, enforced permissions on the server, removed the key from the whole git history, wrote 32 tests and added continuous integration. I also redesigned the interface, drawing on the visual management boards used in factories: one column per status, one card per ticket.
<p class="src">Source: the repository README and history.</p>

![The administrator board: one column per status, one card per ticket.](../../../assets/work/projex-tableau.png)

<p class="caption">The administrator board: one column per status, one card per ticket. 2026 version, made-up data.</p>

![A ticket, with its comments.](../../../assets/work/projex-ticket.png)

<p class="caption">A ticket, with its comments. 2026 version, made-up data.</p>

![Tickets as a team member sees them.](../../../assets/work/projex-membre.png)

<p class="caption">Tickets as a team member sees them. 2026 version, made-up data.</p>

## What I'd do differently

I'd show the users a prototype on day one, before writing a single line. It would have saved two versions.
