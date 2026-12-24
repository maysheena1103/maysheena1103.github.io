---
title: Teaching AI assistants our house style
summary: The team's AI tools kept suggesting outdated code. I gave them the same rules people follow, and a check that catches the rest.
categories: [tooling, design-systems]
tools: Node.js, GitHub Actions, SCSS
order: 3
---

## The problem

Developers were using AI assistants on a codebase halfway through a modernization. The instructions those tools read described the old version, so they kept writing the old patterns back in.

## What I did

I wrote the styling rules once, in plain documents for people. A script turns them into the shorter format each assistant reads, and the build fails if someone edits a copy by hand.

Behind that sits a checker that compares each change with a saved baseline. It ignores old problems and stops new ones.

## What I learned

Instructions help, but a check is what holds. It treats code the same way whoever, or whatever, wrote it.
