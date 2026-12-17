---
lang: "en"
page: "cfl-cargo"
title: "Eight months on a rail freight operator's ERP"
kind: "case"
summary: ["65% less time per regression test run: about 2 hours by hand, around 40 minutes once automated.", "Functional lead on one ERP module, from requirement to go-live: a project committee every week, acceptance testing of every release, user training.", "All project tracking moved from Microsoft Planner to Jira, which became the team's tool."]
meta: "CFL Cargo, Dudelange (Luxembourg) · September 2025 – April 2026 · intern in the Corail ERP project team, supervised by the team manager"
order: 1
card: {"name": "CFL Cargo", "where": "Rail freight ERP, Luxembourg", "big": "−65%", "bigLabel": "testing time", "line": "Automated regression tests, then functional lead on one module, from requirement to go-live."}
cover: "../../../assets/work/cfl-cover.png"
coverAlt: "Diagram of a train inspection, from the platform to the ERP"
---

## Context

CFL Cargo runs freight trains. Its ERP, Corail, was built for the company and covers almost everything it does: train planning (how many wagons, carrying what, with which driver), train tracking (departures, stops, arrivals), staff records and train inspections.

An inspection happens on the platform. Before departure, and sometimes on arrival, an inspector checks the wagons assigned to them. They use a mobile app linked to the ERP: they find their inspection and their wagons, stick the right tag on each wagon for any problem found (K, M or I tags, and others), record any damage, then sign off. Everything goes straight into the ERP, with no paper forms and nothing to retype back at the office.

<figure class="diagram" tabindex="0"><img src="/diagrams/cfl-visite-en.svg" alt="" width="1200" height="520" loading="lazy" decoding="async" /><figcaption>An inspection, from the platform to the ERP, with nothing retyped. Redrawn diagram, no internal data.</figcaption></figure>

## September to December 2025: automating tests without seeing the code

**The problem.** With every new version of the ERP, someone in the office re-ran the regression tests by hand to make sure nothing that used to work had broken. A run took about two hours.

**The constraints.** I was testing a black box, with no access to the code. The application is written in WinDev and runs inside a virtual machine, so automation tools couldn't see its fields or buttons. And as an intern, I wasn't allowed to install software.

**The options.**
- Keep testing by hand. It works, but it costs two hours per release.
- A tool that drives the interface by reading its components. Not possible here: inside the virtual machine, there's nothing for it to read.
- Drive the keyboard and mouse, and read the screen as an image. That's what I chose: AutoIt for the actions, Tesseract OCR to read what's on screen.

AutoIt was the only automation tool in the company's software catalogue, so the final choice was quick; the research it took to get there was not. The IT department agreed to install Tesseract.

**The result.** You start the script and it runs the whole test suite on its own. If it stops, you know which step to look at. A run takes 65% less time.
<p class="src">Source: my own measurement, compared with the time I spent running these tests by hand.</p>

<figure class="diagram" tabindex="0"><img src="/diagrams/cfl-test-en.svg" alt="" width="1200" height="520" loading="lazy" decoding="async" /><figcaption>One automated test: AutoIt acts, OCR reads the screen, the script compares with the expected result. Redrawn diagram.</figcaption></figure>

I also checked and corrected production data, and wrote the technical documentation and the project wiki.

## January to April 2026: leading the Visiteurs module

The Visiteurs module is the part of the ERP that handles inspections. While the person in charge of it was away, I took over as its functional lead. During that time, I was sometimes the only one who could explain how parts of it worked.

**The weekly project committee.** A three-hour meeting with the developers every week, from 9 am to noon. I presented the priority tasks and the need behind each one. For a new requirement, we discussed whether it was feasible, how urgent it was and what it would add: is it critical, or can it wait? When a test failed, I explained the bug and the expected behaviour. We also planned the go-lives there.

One question we had to settle: when a wagon comes back for inspection, should the tags from the previous inspection reappear, or should the new inspection start from scratch? Both made sense. One keeps the history in front of the inspector; the other spares them tags that have already been dealt with.

**Acceptance testing.** I tested every release before it went to production, and managed each user's access rights according to their role.

**Adoption.** I demonstrated the module to key users at go-live. I went out to watch inspectors at work, to understand what was missing or getting in their way. Towards the end of my internship, I was given access to the support desk: I answered users' requests directly, logged tasks for the bugs they reported and helped them get unblocked.

**Jira.** Project tracking lived in Microsoft Planner. I started the move to Jira and saw it through: by the end of my internship, all tracking was in Jira and the team was using it.

## What I'd do differently

Before looking for a test automation tool, I'd spend more time understanding the application's architecture and planning my tasks. I'd have understood sooner why standard tools couldn't read anything.
