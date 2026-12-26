---
Topology: null
ai_abstract: null
kMDItemContentCreationDate: 2026-12-26 20:01:53 +0000
kMDItemContentModificationDate: 2026-12-26 20:08:59 +0000
kMDItemDateAdded: 2026-12-26 20:01:53 +0000
kMDItemFSFinderFlags: '0'
published: true
reading_time: 1.1
source_file: DL-Architectures.md
tags: null
word_count: 220
---

For NN architectures:

- **main difference**: how their layers are connected

- **main similarity**: the training loop

| Architecture                           | What's distinctive                                                                    | Suited to                                             | Main limitation                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------- |
| **MLP**                                | Dense layers: every neuron connects to every neuron in the previous layer             | Tabular or other fixed-length inputs                  | Ignores spatial and sequence structure                                 |
| **CNN**                                | Small filters slide across the input, reusing the same weights at every position      | Images and grids; also 1D sequences                   | Each layer sees only a local window, so wide context needs more layers |
| **RNN**                                | Reuses the same weights at every time step and carries a hidden state forward         | Sequences, time series                                | Steps run one at a time (slow); struggles with long-range dependencies |
| **Transformer**                        | Attention relates every token to every other token; each block also has a small MLP   | Text; also images, audio                              | Standard attention cost grows with the square of sequence length       |
| **Autoencoder** <br>(not a layer type) | Encoder compresses the input, decoder reconstructs it. The target is the input itself | Representation learning, denoising, anomaly detection | Reconstructing well doesn't guarantee useful features                  |

### What stays the same

- **Training loop**: initialize weights → forward pass → compute loss → backpropagate gradients → update weights → repeat over mini-batches & epochs.

- **Nonlinear activations** between layers: see [[DL-Activation-Functions]].

- **Output layer and loss**, which depend on the task: see [[DL-Output-Layer-Loss]].

- **Overfitting fixes**: see [[Over-Under-Fitting]].