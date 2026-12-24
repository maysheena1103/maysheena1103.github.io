---
title: Cleaning up a live app, one phase at a time
summary: Years of overrides and hard-coded colours, brought under one set of rules while the team kept shipping.
categories: [refactoring, design-systems]
tools: Angular, SCSS, Kendo UI
order: 1
---

## The problem

Component styles overrode the UI library, utility classes overrode those, and `!important` settled the arguments. A rewrite was not an option: people used the app every day, and other developers were changing the same files.

## What I did

I wrote the rules first, so the problem stopped growing. Then I split the cleanup into phases, each making one kind of change. Reviewers had a single pattern to look for, and a mistake was easy to trace.

A tidy diff in SCSS can still change which rule wins, so I compared the compiled CSS before and after each step.

## How it turned out

I planned the programme and carried it through 12 phases, in about 40 pull requests over three months. The admin app's JavaScript bundle came out 7.6 MB smaller, because shared styles were no longer copied into it again and again.

The team kept something more useful than a clean codebase: written rules, and a check that fails when a change adds a new style problem.
