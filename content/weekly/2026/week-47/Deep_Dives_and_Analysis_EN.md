# Munin 2.0: Denmark's own open language model

**Standfirst:** Danish Foundation Models released Munin 2.0, which it calls the most capable fully open language model made in Denmark. It is trained on Danish and English, can be used commercially and can run on a single server. That gives Danish organisations a real alternative when data must not leave the building.

**Period:** 16–22 November 2026

> **In brief**
> - Munin 2.0 is a model with 120 billion parameters, 12 billion of them active at a time, for Danish and English.
> - The weights are free to use, including commercially.
> - It was post-trained from NVIDIA's Nemotron 3 Super Base in under five days on the European and Danish supercomputers LUMI and Gefion.
> - Training lifted its score on the coding test SWE-bench Verified from 58% to 66%.
> - A compressed 80 GB version can run on a single GPU with 96 GB of memory.

## Contents

- [What Munin 2.0 is](#what-munin-20-is)
- [Trained in Denmark in under five days](#trained-in-denmark-in-under-five-days)
- [How good is it?](#how-good-is-it)
- [What it means for Danish organisations](#what-it-means-for-danish-organisations)

## What Munin 2.0 is

On 18 November Danish Foundation Models released Munin 2.0. It is a language model with 120 billion parameters, 12 billion of them active per token, built for Danish and English and especially for agentic software engineering. The weights are released under NVIDIA's open model licence, which allows commercial use.

## Trained in Denmark in under five days

The team started from NVIDIA's pretrained Nemotron 3 Super Base and post-trained it in under five days: 2.5 days on 128 GPUs on the European supercomputer LUMI and 2 days of reinforcement learning on 128 GPUs on the Danish AI supercomputer Gefion. That is under 0.1% of the compute that went into the base model.

It is the first time a Munin model has been trained with reinforcement learning, where the model learns by solving thousands of real tasks in isolated computer environments. The team writes that it built the infrastructure itself to keep the know-how in Denmark, and that it is publishing the full setup.

## How good is it?

Training lifted the score on the coding test SWE-bench Verified from 58% to 66% and on Terminal-Bench Lite from 48% to 64%. Danish, maths and science also improved, even though they were not training targets.

Without dedicated safety training, Munin 2.0 ranked third of 16 models at avoiding harmful actions as an agent. In a blind test of Danish creative writing across 13 models, it came third.

## What it means for Danish organisations

**Data can stay in-house.** A compressed version is 80 GB and can run on one GPU with 96 GB of memory. That makes running the model on your own servers realistic.

**Test it on your tasks.** Munin 2.0 is strongest at code. Try it on your own Danish texts before using it in production.

**More than one choice.** An open Danish model gives bargaining power with the large providers and an alternative if data security requirements change.

## Sources

- [Munin 2.0 release note](https://www.foundationmodels.dk/news/2026/11/18/munin-20-release-note.html) · Primary source · 18 November 2026 · Training, results and licence
- [AI models released in November 2026](https://www.nocode.mba/ai-release-tracker/2026/11) · Independent coverage · November 2026

## FAQ

### Is Munin 2.0 as good as ChatGPT?

Not on every task. It is on par with comparable open models of the same size and strongest at code.

### What does it cost to run?

The model itself is free. The cost is hardware: a GPU with 96 GB of memory for the compressed version.

### Who is behind it?

Danish Foundation Models, a Danish collaboration on open language models.
