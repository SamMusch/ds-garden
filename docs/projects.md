---
Topology: null
ai_abstract: null
kMDItemContentCreationDate: 2025-10-07 22:23:24 +0000
kMDItemContentModificationDate: 2026-04-04 18:16:23 +0000
kMDItemDateAdded: 2025-10-07 22:23:24 +0000
kMDItemFSFinderFlags: '0'
published: true
reading_time: 2.0
source_file: projects.md
tags: null
word_count: 410
---

- Time Series Multivariate Deep Learning with LSTM

    - [Code in Google Colab](https://colab.research.google.com/drive/14Z3BsEq12YfcDTmO_OJi9YmiLhpm2bw_#scrollTo=29e2r-xyXrQN)

    - [[ML-TS]] - Notes

This was a project I completed after taking a deep-dive into LSTMs. The objective is to predict daily household electricity consumption given 4 years of data.

---

- Time Series Multivariate Customer Forecasting (LSTM, LightGBM)

    - [Report with Code](https://htmlpreview.github.io/?https://github.com/SamMusch/Predictive-Project-Time-Series/blob/master/Predictive%20KT.html)

    - [Presentation Slides](https://docs.google.com/presentation/d/1bUKSU8vLlv2M4-dflHaJGDqiRqiWalr-/edit?usp=sharing&ouid=111023174892277357363&rtpof=true&sd=true)

    - [Github Repository](https://github.com/SamMusch/Predictive-Project-Time-Series)

This was a project we completed for our course in Predictive Analytics (supervised learning) in Fall 2019. We were looking to forecast the number of daily visitors for 150 different restaurants located in different parts of Japan. Our final model was an ensemble of RNN (sequential neural network model) and LightGBM (faster than XGboost to handle our large dataset).

---

- Marketing (A/B Testing, Multivariate Causal Inference)

    - [Final Report with Code](https://htmlpreview.github.io/?https://github.com/SamMusch/00-Data-Science/blob/main/Marketing%20Causal%20Analysis.html)

    - [Kaggle Dataset](https://www.kaggle.com/bletchley/bank-marketing#balanced_bank.csv)

This repository includes the project our team performed for Causal Inference. Our dataset compared 2 marketing campaigns against a control group. We used a technique called “matching” to make sure that we were comparing people against those who were similar to them, and we also used a technique called “difference in difference” to evaluate how the campaigns differed after a surprise news story.