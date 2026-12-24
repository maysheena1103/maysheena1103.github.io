---
title: Finding the colours of one busy screen
summary: A scheduling board set its colours in dozens of places. I gathered them into one palette, and measured before deleting anything.
categories: [refactoring, design-systems]
tools: SCSS, CSS custom properties
order: 5
---

## The problem

The board had its own look, built from overrides scattered across many files. Some mattered, some did nothing, and they all looked the same in the code.

## What I did

I switched groups of overrides off in the browser and compared the results. Some made no difference. Others mattered a lot: without them a date field lost its background, and a dropdown lost its border in one theme.

The unused ones went. The rest moved into one palette file, and a new check stops shared values being defined anywhere else.

## What I learned

Code that looks redundant is a guess until you test it. The few minutes of measuring paid for themselves.
