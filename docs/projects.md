---
DateAdded: 2025-10-07 22:23:24
DateCreated: 2025-10-07 22:23:24
DateModified: 2026-04-04 18:16:23
Topology: null
ai_abstract: null
kMDItemFSFinderFlags: '0'
published: true
reading_time: 2.0
source_file: projects.md
tags: null
word_count: 410
---

### Independent Projects

**Agentic RAG Application** (*LangGraph*, *FastAPI*, *Ollama*)

- [GitHub Repository](https://github.com/SamMusch/llm_code)

- [[01-RAG-Intro]] - Notes

Built an end-to-end retrieval-augmented generation (RAG) application that answers natural-language questions over a document collection and a Postgres database. A LangGraph agent uses semantic search (FAISS) and SQL tools to gather evidence, with guardrails that prompt the model to ground its answers in retrieved sources. The LLM and embedding models run locally through Ollama, with AWS Bedrock as an alternative provider. The application is containerized with Docker, served through a FastAPI streaming interface, and instrumented with OpenTelemetry and Grafana for observability.

---

**Energy Demand Forecasting** (*LSTM*, *Prophet*)

- [Code in Google Colab](https://colab.research.google.com/drive/14Z3BsEq12YfcDTmO_OJi9YmiLhpm2bw_#scrollTo=29e2r-xyXrQN)

- [[ML-TS]] - Notes

Developed an encoder-decoder LSTM to forecast daily household electricity consumption seven days ahead, using four years of data. The model uses the prior week of consumption along with seven related measurements, including voltage, current intensity, and sub-metered usage. I evaluated it with walk-forward validation over 46 weeks of held-out data and built a seasonal moving-average baseline and a Prophet model as benchmarks.

### University of Minnesota, 2019-2020

**Restaurant Demand Forecasting** (*LSTM*, *LightGBM*)

- [Report with Code](https://htmlpreview.github.io/?https://github.com/SamMusch/Predictive-Project-Time-Series/blob/master/Predictive%20KT.html)

- [Presentation Slides](https://docs.google.com/presentation/d/1bUKSU8vLlv2M4-dflHaJGDqiRqiWalr-/edit?usp=sharing&ouid=111023174892277357363&rtpof=true&sd=true)

- [GitHub Repository](https://github.com/SamMusch/Predictive-Project-Time-Series)

Forecasted daily visitor volume for 829 restaurants across Japan as part of a team project in Predictive Analytics (Fall 2019). We benchmarked ARIMA, Prophet, LightGBM, and a sequence-to-sequence LSTM, selecting LightGBM over XGBoost for its training efficiency on a large dataset. The final LSTM and LightGBM ensemble achieved the lowest error, with an RMSLE of 0.500 compared to 0.561 for the ARIMA baseline.

---

**Marketing Campaign Effectiveness** (*Causal Inference*, *Propensity Score Matching*, *Difference-in-Differences*)

- [Final Report with Code](https://htmlpreview.github.io/?https://github.com/SamMusch/00-Data-Science/blob/main/Marketing%20Causal%20Analysis.html)

- [Kaggle Dataset](https://www.kaggle.com/bletchley/bank-marketing#balanced_bank.csv)

Estimated the relative effectiveness of bank telemarketing campaigns in generating customer deposits as part of a team project in Causal Inference. We compared two campaigns against a baseline group of all other campaigns, using propensity score matching to reduce selection bias from observed customer characteristics. After matching, one campaign showed 20.5% higher odds of a deposit than the baseline (p < 0.01), while the other showed no statistically significant difference. We then used difference-in-differences, supported by a placebo test, to measure how campaign performance shifted after a major political news event.