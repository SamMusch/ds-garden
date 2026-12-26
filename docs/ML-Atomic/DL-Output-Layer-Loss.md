---
Topology: null
ai_abstract: null
kMDItemContentCreationDate: 2026-12-26 19:55:47 +0000
kMDItemContentModificationDate: 2026-12-26 20:11:15 +0000
kMDItemDateAdded: 2026-12-26 19:55:47 +0000
kMDItemFSFinderFlags: '0'
published: true
reading_time: 1.1
source_file: DL-Output-Layer-Loss.md
tags: null
word_count: 221
---

A neural net's task determines its output layer and loss. This holds for any architecture (MLP, CNN, RNN, transformer); only the hidden layers differ.

| Task                                                | Output neurons        | Output activation | Loss                          | Keras loss                                                                                          |
| --------------------------------------------------- | --------------------- | ----------------- | ----------------------------- | --------------------------------------------------------------------------------------------------- |
| **Regression**                                      | 1 per predicted value | None (linear)     | MSE, or MAE/Huber if outliers | `mse`, `mae`, `Huber`                                                                               |
| **Binary classification**                           | 1                     | Sigmoid           | Binary cross-entropy          | `binary_crossentropy`                                                                               |
| **Multilabel** (several labels can be true at once) | 1 per label           | Sigmoid (on each) | Binary cross-entropy          | `binary_crossentropy`                                                                               |
| **Multiclass** (exactly one class is true)          | 1 per class           | Softmax           | Categorical cross-entropy     | `sparse_categorical_crossentropy` (integer labels), <br>`categorical_crossentropy` (one-hot labels) |

**Regression with a limited output range**: ReLU or softplus if outputs must be positive; sigmoid (0 to 1) or tanh (-1 to 1) if bounded, with targets scaled to match.

### Why these pairings

- **Linear**: leaves the output free to take any value.

- **Sigmoid**: squashes each output to 0-1 independently, so multilabel probabilities don't need to sum to 1.

- **Softmax**: makes the outputs compete, so the class probabilities sum to 1.

- **Cross-entropy**: heavily penalizes confident wrong predictions. With sigmoid or softmax, the gradient stays large when the prediction is badly wrong. MSE's gradient would shrink toward 0 there because the activation saturates.

- **Huber**: quadratic for small errors, linear for large ones. Less sensitive to outliers than MSE, and converges faster than MAE.