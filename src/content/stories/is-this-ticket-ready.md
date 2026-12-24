---
title: Is this ticket ready to build?
summary: Small requests kept touching parts of the system nobody expected. I made a tool that asks the awkward questions early.
categories: [tooling]
tools: Dependency mapping, Claude
order: 6
---

## The problem

In a large system, a one-line request can reach data, permissions and screens far from where it starts. Often the team only found out halfway through the work.

## What I did

I mapped how the parts depend on each other, then built a check on top of the map. Paste in a ticket and it says ready or not ready, with its reasons, the questions to ask, and what else the change touches.

I tried it on past tickets first, using only their original descriptions, to see whether it would have caught the real problems. Developers, the product owner and QA now use it.

## What I learned

A long ticket isn't always a ready one. One of the most detailed examples still missed two things that caused follow-up work.
