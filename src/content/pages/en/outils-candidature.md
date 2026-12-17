---
lang: "en"
page: "outils-candidature"
kind: "project"
order: 8
title: "My application tools"
card: {"name": "My application tools", "where": "Automated job watch and Chrome extension", "big": "3 h", "bigLabel": "between two passes of the watch", "line": "A watch that sorts internship offers, then an extension that fills in application forms."}
cover: "../../../assets/work/outils-extension.png"
coverAlt: "The extension filling in a demo application form"
summary: ["A watch that checks job sites every 3 hours, drops offers that break my constraints and scores the rest from 0 to 100 with a free AI.", "A Chrome extension that reads the CV for an offer and fills in the application form. It never submits: I check, then I send."]
meta: "2026 · Python, GitHub Actions, Google Gemini, JavaScript (Chrome extension)"
---

## The watch

Every three hours it checks job sites and keeps only what passes strict rules: a real internship, a start on 8 March 2027 at the earliest, 5 to 6 months, master's level. A free AI then reads each offer next to my fact base and gives it a score from 0 to 100, with its reasons. I get one email per pass, only when there's something new, with a folder per offer: a one-page CV and a cover letter. An offer posted on two sites never arrives twice.

## The extension

![Demo form filled in by the extension](../../../assets/work/outils-extension.png)

<p class="caption">On a demo form, the extension has read my CV: filled fields are outlined in green and the panel at the bottom right counts them.</p>

It detects the form, reads the CV (PDF, LaTeX, Word or the zip sent by the watch), fills in identity, contact details, experience and availability, and attaches the files. Fields it couldn't fill are flagged in orange. Nothing leaves the browser, and the form is never submitted automatically.

<p class="src">Source: the veille-pfe and Candidature-Auto-PFE repository READMEs (private).</p>
