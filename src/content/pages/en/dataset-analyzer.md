---
lang: "en"
page: "dataset-analyzer"
kind: "project"
order: 6
title: "Dataset Analyzer: an API to analyse a CSV"
card: {"name": "Dataset Analyzer", "where": "Dataset analysis API", "big": "14", "bigLabel": "tests, and 6 bugs fixed in the rework", "line": "Send a CSV, get back statistics, an Excel export and a PDF report of charts."}
cover: "../../../assets/work/dataset-iris.png"
coverAlt: "The Dataset Analyzer web page with the Iris dataset"
summary: ["A REST API written as the technical test for an internship application in May 2025: CSV upload, metadata, descriptive statistics, Excel export, PDF chart report.", "The web page was my own addition beyond the brief. Reworked in 2026: 6 bugs fixed, 14 tests, continuous integration."]
meta: "May 2025, reworked in November 2026 · FastAPI, pandas, matplotlib"
code: "https://github.com/IlyasBBB/fastapi-dataset-analyzer"
---

![Web page with the Iris dataset](../../../assets/work/dataset-iris.png)

<p class="caption">The web page: one box plot per column, the statistics table and a log of every request sent to the API.</p>

## What was fixed in 2026

An empty CSV crashed the API and left an orphan file behind. Statistics crashed as soon as a column had a missing value. A file name with accents broke downloads. Dependencies dated from February 2024.

![The page on a phone](../../../assets/work/dataset-mobile.png)

<p class="caption">The same page on a phone.</p>

<p class="src">Source: the fastapi-dataset-analyzer repository README.</p>
