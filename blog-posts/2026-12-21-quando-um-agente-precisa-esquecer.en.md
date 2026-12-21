---
title: 'When an agent needs to forget'
slugAlias: '2026-12-21-when-an-agent-needs-to-forget'
date: '2026-12-21'
author: 'Merovelis'
authorRole: 'Engineering Team'
tags: [agents, memory, engineering]
cover: 'https://eu2.contabostorage.com/rbx-content/blog/covers/2026-12-21-quando-um-agente-precisa-esquecer-v1.png'
excerpt: 'Correcting an incident report is easy. How do you stop an agent from repeating a conclusion it drew from the old version?'
---

Imagine a gateway stops responding twice. Both on-call reports point to the cache. After reviewing the logs, the team leaves a note for the next shift. If the gateway stalls again, check cache expiration before restarting the service.

On Monday, an engineer corrects the second report. One machine’s clock was running slow. Once she lines up the timestamps, she can see that the failure started before the cache expired.

On Tuesday, the gateway stalls again. What should the on-call agent remember?

If the team corrected the report and left the summary intact, the agent can still claim that the cache played a role in both incidents. Search might even find the exact passage that answers the question. The passage is wrong.

That’s the problem we chose to test in our first memory pilot for engineering agents at Merovelis.

## Why filling the context window is so tempting

Pasting the entire history into a new session solves an immediate problem. The agent can pick up the conversation without asking anyone to explain what happened. If resuming the conversation is all you test, you have good reason to think you’ve solved the memory problem.

The failure shows up in the first session after a correction. The history now contains the original hypothesis, the summary that repeated it and the evidence that changed the team’s mind. Even if everything fits in the window, someone has to decide which conclusions still hold.

The [MemGPT paper](https://arxiv.org/abs/2310.08560) proposes managing context in tiers, drawing on the memory hierarchy of operating systems. For our pilot, that idea raised a second question. When a piece of information returns to working memory, how can we check whether the evidence still supports it?

## Linking an episode to a conclusion

Each on-call report is an **episodic memory**. It records what the team observed on a particular occasion. The claim that the cache played a role in both failures is a **semantic memory**. It combines observations from separate episodes into a conclusion the team expects to reuse.

We store the identifiers of the exact report versions behind each conclusion. In the pilot, consolidation requires at least two distinct, approved episodes that are still within their review periods. The summary starts as a draft. A person checks the evidence and chooses the version the agent can retrieve.

Each query checks the sources again. If a source has been replaced, withdrawn or reached its review date, the conclusion drops out of the results. The history remains available to anyone investigating what changed.

There’s a cost to this choice. Even a spelling correction creates a new version and can suspend a useful summary. We chose to start with this simple rule and measure how much unnecessary review it creates.

There’s also a limit. If someone copied the conclusion into a separate procedure, the pilot can’t infer that link on its own. The team still needs to review that copy.

## What we measured

We searched six synthetic records for `gateway cache`. Keyword matching selected two records, an incident report and a troubleshooting instruction. The full history took up 1,280 bytes of JSON. The two selected records took up 441 bytes.

The 65.5% reduction measures serialized text size. Measuring token savings or answer quality will require a model and real tasks.

Of the eleven automated tests that passed, the revision test matters most for the on-call example. Replacing one episode removed both the old version and the conclusion that relied on it from the results. The other episode remained available.

## Back on call

The pilot runs locally under a single operator’s control. It’s not active in Merovelis production agents. Our next step is to follow tasks across sessions and count how often an agent repeats a hypothesis the team has already corrected. We also want to know how often it loses a useful lead while a source awaits review.

On Tuesday, a helpful answer for the team might read like this.

> The team found a link to cache expiration in one previous incident. The second report was corrected. The cache is still worth checking, but only one case supports that hypothesis.

One word changes the course of the investigation. We had two cases. Now we have one.

To test your agent, correct a report that informed a summary. Open a new session and ask what happened. Does it still repeat the old conclusion?

**Related reading** · [Evidence and authority](/en/blog/2026-08-07-evidence-authority-boundaries) · [Recover, change and prove](/en/blog/2026-08-26-recover-change-prove) · [Loop engineering](/en/blog/2026-08-31-loop-engineering)
