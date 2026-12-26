---
Topology: null
ai_abstract: null
kMDItemContentCreationDate: 2026-12-26 19:10:38 +0000
kMDItemContentModificationDate: 2026-12-26 19:21:43 +0000
kMDItemDateAdded: 2026-12-26 19:18:46 +0000
kMDItemFSFinderFlags: '0'
published: true
reading_time: 1.1
source_file: ML-05-SVM.md
tags: null
word_count: 223
---

Summary from jakevdp [here](https://github.com/jakevdp/PythonDataScienceHandbook/blob/master/notebooks_v1/05.07-Support-Vector-Machines.ipynb):`

!!! quote
    SVMs are a powerful classification method.

     **Pros**:

    - Their dependence on relatively few support vectors means that they are very compact models, and take up very little memory.

    - Once the model is trained, the prediction phase is very fast.

    - Because they are affected only by points near the margin, they work well with high-dimensional data—even data with more dimensions than samples, which is a challenging regime for other algorithms.

    - Their integration with kernel methods makes them very versatile, able to adapt to many types of data.

    **Cons**:

    - The scaling with the number of samples $N$ is $\mathcal{O}[N^3]$ at worst, or $\mathcal{O}[N^2]$ for efficient implementations. For large numbers of training samples, this computational cost can be prohibitive.

    - The results are strongly dependent on a suitable choice for the softening parameter $C$. This must be carefully chosen via cross-validation, which can be expensive as datasets grow in size.

    - The results do not have a direct probabilistic interpretation. This can be estimated via an internal cross-validation (see the ``probability`` parameter of ``SVC``), but this extra estimation is costly.

    Generally turn to SVMs once other simpler, faster, and less tuning-intensive methods have been shown to be insufficient.