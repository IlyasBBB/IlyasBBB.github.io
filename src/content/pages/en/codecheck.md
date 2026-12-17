---
lang: "en"
page: "codecheck"
kind: "project"
order: 5
title: "CodeCheck: practising Python, one problem at a time"
card: {"name": "CodeCheck", "where": "Python practice platform", "big": "17", "bigLabel": "automated tests, after the code was reworked", "line": "A placement test, problems by topic and automatic marking of submitted code."}
cover: "../../../assets/work/codecheck-problemes.png"
coverAlt: "CodeCheck problem list, by topic"
summary: ["A Django platform: a 10-question placement test, problems by topic, submitted code run against test cases, points and levels.", "Reworked in November 2026: three flaws fixed, 17 tests, continuous integration, new interface."]
meta: "2024–2025, reworked in November 2026 · Django, Python, Docker"
code: "https://github.com/IlyasBBB/CodeCheck"
---

## What the platform does

A new member takes a ten-question test, from easy to hard, which sets their starting level. They then pick problems by topic (basics, data structures, algorithms, strings, maths). Submitted code runs on the server, one test case at a time, with a five-second limit, and every solved problem earns points.

![Grid of problems by topic](../../../assets/work/codecheck-problemes.png)

<p class="caption">Each topic is a block of squares, one per problem, filling up as problems are solved.</p>

![A problem page](../../../assets/work/codecheck-probleme.png)

<p class="caption">A problem page: statement, editor and the result of each test case.</p>

## What was fixed in 2026

- **Forgeable placement score**: the browser itself sent the list of correct answers. The server now counts them.
- **Stackable points**: resubmitting an accepted solution earned the points again.
- **Double submission**: every submission was sent twice.

<p class="src">Source: the CodeCheck repository README.</p>

## Worth knowing

Submitted code isn't run in an isolated sandbox, so the platform must not be opened to the public as it stands, and it isn't.
