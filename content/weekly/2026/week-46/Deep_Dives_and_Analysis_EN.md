# One model is no longer enough

**Standfirst:** This week's launches from Anthropic, Google and Meta point the same way: the AI solution of the future isn't one model, but a team of models in which a large model plans and smaller models execute. That changes both the price and how you should choose a vendor.

**Period:** 9–15 November 2026

> **In brief**
> - Anthropic describes Fable 5.2 as an advisor to, or orchestrator of, smaller Claude models.
> - Google built Hydrogen to be the fast executor, while Carbon and Argon make the hard decisions.
> - Meta built Muse Ember specifically for the tasks agents repeat all day.
> - Google's Gemini Decision 1 chooses between fixed answers in 150–250 milliseconds and can be used to route tasks to the right model.
> - The price gap is large: Fable 5.2 costs $40 per million output tokens, Hydrogen $7.50.

## Contents

- [Large models plan, small models execute](#large-models-plan-small-models-execute)
- [Why it's about cost per task](#why-its-about-cost-per-task)
- [What it means for you](#what-it-means-for-you)

## Large models plan, small models execute

Anthropic writes that Fable 5.2 can act as an advisor, where Haiku, Sonnet or Opus consult it on hard problems, or as an orchestrator that delegates simpler tasks to smaller models.

Google describes the same pattern: Carbon and Argon provide deep judgement when designing systems or tracking down bugs, while Hydrogen writes code, runs tests and verifies changes. Google also introduced an Orchestrator feature in its Antigravity development tool to make this collaboration between models automatic.

Meta built Muse Ember for tool calls, routing and extraction – exactly the kind of work that runs thousands of times inside an agent. And Google's Gemini Decision 1 can decide which model a task should go to without writing a single word.

## Why it's about cost per task

The price gap between models is large. Fable 5.2 costs $40 per million output tokens, Hydrogen $7.50. If the large model is only used for planning and the small one for execution, the cost per solved task falls – without quality necessarily falling with it.

It also means it makes less sense to ask which model is best. The better question is which combination solves your task best at the lowest price.

## What it means for you

**Break the task down.** Find the steps that repeat many times and test whether a smaller model can handle them.

**Measure cost per task.** Price per token says little on its own. Measure what it costs to solve a whole task.

**Avoid lock-in.** When solutions combine models, it matters more that you can swap out one part without rebuilding everything.

## Sources

- [Introducing Claude Fable 5.2 and Claude Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) · Primary source · 9 November 2026 · Advisor and orchestrator
- [Introducing Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) · Primary source · 12 November 2026 · Multi-model workflows
- [Muse Ember](https://research.meta.ai/blog/muse-ember) · Primary source · 9 November 2026
- [Introducing the Gemini Decisions API](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) · Primary source · 11 November 2026

## FAQ

### Should we build our own multi-model solutions?

Not necessarily. Several tools do it automatically. But it's worth asking your vendor which models are used for what.

### Does this make AI cheaper?

Per task it can. But agents run more steps, so total usage can still rise.

### What's the risk?

More models mean more places where something can go wrong. Test the whole chain, not just the individual model.
