---
lang: "en"
page: "investmind"
title: "An AI agent that isn't allowed to make things up"
kind: "case"
summary: ["You write a request in French, such as \"low-risk projects with a strong environmental impact\". The agent returns the 3 projects to shortlist out of 2,000 real World Bank projects, with a passage from the documents that supports the choice.", "It runs on a laptop, with no GPU and no call to an outside service: about 2 minutes per analysis.", "Across the 8 analyses evaluated, no invented figure and no invented quote."]
meta: "November 2026 · Python, Ollama (Qwen 2.5, 3 billion parameters), scikit-learn, LightGBM, Streamlit, Three.js"
code: "https://github.com/IlyasBBB/ia-agentique-investissement"
order: 3
card: {"name": "InvestMind", "where": "AI agent for investment decisions", "big": "8 of 8", "bigLabel": "analyses with no invented figure or quote", "line": "A request written in plain French becomes a ranked shortlist, with its sources."}
cover: "../../../assets/work/investmind-application.png"
coverAlt: "The InvestMind app"
---

## The problem

An investment committee receives hundreds of applications: figures (cost, duration, country, sector) and text. It has to estimate what each project will return and how risky it is, set aside suspicious files, then rank the rest by the day's priorities, which change from one meeting to the next. A language model understands this kind of request well, but it can also invent a figure or a quote with great confidence.

## The constraints

- Everything local: a small language model on a laptop, with no GPU.
- The World Bank doesn't publish the return or the risk of its projects. Those two columns are therefore simulated, using a formula published with the code. Everything else is real. The project shows a complete method, not a decision tool for real returns.

## The decisions

**The language model calculates nothing.** It reads the request, works out how much weight to give seven criteria, chooses which tools to call and writes the answer. The figures come from five tools: return and risk prediction (Ridge, LightGBM), text scoring (TF-IDF) and passage retrieval (embeddings), anomaly detection (Isolation Forest), and multi-criteria ranking (TOPSIS). Each tool processes the whole portfolio at once, so the model never sees the 2,000 rows, only a summary.

**The code checks what the model writes.** A quote is accepted only if it appears word for word in a retrieved passage; otherwise the check flags it and shows the real passage. Steps the model forgets are run anyway, and arguments it invents are ignored. If the model doesn't answer or goes round in circles, the agent finishes without it and says so.

**Choosing the model.** I measured before choosing. Qwen 3 (4 billion parameters) took about 10 minutes per turn, so it was dropped in favour of Qwen 2.5 (3 billion).

**Choosing the ranking method.** Between TOPSIS and a weighted sum, the selection rule was written down before measuring. Both methods are stable, but the weighted sum didn't respond to 3 of the 7 weight profiles, because one outlier cost flattened its normalisation. TOPSIS was kept.

## The data

28,245 projects downloaded on 16 November 2026, of which 2,000 were drawn at random. 40 anomalies were planted in the data on purpose, to see whether the agent would catch them. It finds all 13 inconsistent durations and 19 of the 40 anomalies overall, with 81 false alarms, all measured.

## The evaluation

Five scenarios (varied requests, imposed weights, an off-topic request), each run twice and compared with a fixed pipeline that chains the five tools without a language model:
- passages quoted in 8 analyses out of 8, with no invented figure or quote;
- the same results on both runs;
- the off-topic request refused;
- weights adapted to the request in 6 analyses out of 8;
- about 2 minutes per analysis.

Two rewordings of the prompt moved the errors around instead of removing them; the evaluation report describes them.
<p class="src">Source: the repository README and the agent evaluation report (`reports/role4/tests_agent.md`).</p>

## The app

A Streamlit app: you pick the projects, write your request and run the analysis. The portfolio appears as a 3D relief, one clickable column per project, which reorders itself when you change the weights. A log shows every step the agent takes.

![The app: the request, the weights and the 3D relief of the portfolio.](../../../assets/work/investmind-application.png)

<p class="caption">The app: the request, the weights and the 3D relief of the portfolio.</p>

![The result of an analysis: the three shortlisted projects and the anomalous files set aside.](../../../assets/work/investmind-recommandation.png)

<p class="caption">The result of an analysis: the three shortlisted projects and the anomalous files set aside.</p>

## What I'd do differently

I'd test the agent on far more scenarios before touching the prompt. Five scenarios run twice isn't enough to conclude that a rewording improves anything.
