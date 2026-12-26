---
Topology: null
ai_abstract: null
kMDItemContentCreationDate: 2026-12-26 20:01:53 +0000
kMDItemContentModificationDate: 2026-12-26 20:05:31 +0000
kMDItemDateAdded: 2026-12-26 20:01:53 +0000
kMDItemFSFinderFlags: '0'
published: true
reading_time: 1.2
source_file: DL-Activation-Functions.md
tags: null
word_count: 249
---

An activation function is applied to each neuron's weighted sum. It must be **nonlinear** in the hidden layers, or else adding layers adds no modeling power.

### Why nonlinear
Stacked linear layers collapse into a *single linear layer*. If `f(x) = 2x + 3` and `g(x) = 5x − 1`, then `f(g(x)) = 10x + 1`.

With *nonlinear activations*, a large enough network can approximate any continuous function.

### Why not the step function
The original Perceptron used a step function. It's nonlinear, but its flat segments have zero gradient, so gradient descent has nothing to follow. Backpropagation became practical once the step was replaced with the sigmoid, which has a nonzero derivative everywhere.

### Common functions

| Function                   | Output range  | Typical use                                      | Watch out for                                              |
| -------------------------- | ------------- | ------------------------------------------------ | ---------------------------------------------------------- |
| **Step**                   | 0 or 1        | Original Perceptron                              | No usable gradient                                         |
| **Sigmoid**                | 0 to 1        | Output layer (binary, multilabel); LSTM/GRU gates | Saturates; a poor choice for deep hidden layers            |
| **Tanh**                   | -1 to 1       | RNN hidden states                                | Also saturates, but is centered on 0                       |
| **ReLU**                   | 0 to ∞        | Default for hidden layers; fast to compute       | *Dying ReLUs*: neurons stuck outputting 0                  |
| **Leaky ReLU, PReLU, ELU** | Below 0 to ∞  | Hidden layers when ReLUs die                     | ELU is slower to compute; PReLU adds parameters to learn   |
| **GELU**                   | About -0.17 to ∞ | Hidden layers in many transformers            | Slower to compute than ReLU                                |
| **Softmax**                | 0 to 1, sums to 1 | Output layer (multiclass)                    | Only for mutually exclusive classes                        |

Saturation and dying ReLUs: see [[DL-Vanishing-Gradients]]. Choosing the output activation: see [[DL-Output-Layer-Loss]].