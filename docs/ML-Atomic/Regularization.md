---
Topology: null
ai_abstract: null
kMDItemContentCreationDate: 2026-10-03 19:29:35 +0000
kMDItemContentModificationDate: 2026-12-26 19:55:47 +0000
kMDItemDateAdded: 2026-10-03 19:30:03 +0000
kMDItemFSFinderFlags: '0'
published: true
reading_time: 1.2
source_file: Regularization.md
tags: null
word_count: 245
---

One remedy for overfitting (see [[Over-Under-Fitting]]).

Regularization adds a penalty on the size of the weights to the loss: `loss + α · penalty(w)`. The penalty always applies and grows with the weights. Larger α ⟶ simpler model ⟶ more bias, less variance.

- The bias/intercept term is usually **not** penalized.

- **Scale features first.** The penalty treats every weight equally, so unscaled features get penalized unevenly.

**Strength hyperparameter**

- sklearn `Ridge` / `Lasso` / `ElasticNet`: `alpha` (higher = stronger). `ElasticNet`'s `l1_ratio` sets the L1/L2 mix (1 = pure Lasso).

- sklearn `LogisticRegression` / `SVC`: `C` is the **inverse** (smaller C = stronger).

- Keras: per-layer `kernel_regularizer` (`l1`, `l2`, or `l1_l2`).

| **Type**        | **Penalty**                            | **Key Characteristics**                                                                                                                                                                  |
| --------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **L1 (Lasso)**  | Sum of _absolute_ values of weights    | - *Feature selection*: drives some weights to exactly 0, because each gradient step subtracts a constant amount regardless of the weight's size<br>- Erratic with strongly correlated features (tends to keep one arbitrarily)<br>- With gradient descent, bounces near the optimum ⟶ reduce the learning rate over time |
| **L2 (Ridge)**  | Sum of _squared_ values of weights     | - Shrinks weights smoothly, rarely to 0, because each gradient step shrinks them in proportion to their size<br>- More stable with correlated features<br>- Good default                                                                                     |
| **Elastic Net** | Weighted mix of L1 and L2 (`l1_ratio`) | - Keeps L1's feature selection with L2's stability<br>- Prefer over Lasso when features outnumber instances or are strongly correlated                                                   |

**Choosing**: start with Ridge. Switch to Lasso or Elastic Net if you expect only a few features to matter.