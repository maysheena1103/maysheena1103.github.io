---
title: New foundation, same look
summary: A major Angular and UI library upgrade, planned so that the people using the app would barely notice.
categories: [upgrades]
tools: Angular, Kendo UI, SCSS
order: 4
---

## The problem

A new major version of a UI library brings new defaults: different spacing, colours and markup. Accept them all and every screen changes at once. Fight them all and you inherit a pile of overrides.

## What I did

I kept the two decisions apart. First came the upgrade, with one small, clearly named file that held on to the old look. The style cleanup came later, as its own piece of work.

I checked the screens in a browser as well as in the build, because a template can compile and still look wrong.

## What I learned

An upgrade is easier to review when it is boring. Keeping the look steady meant any visual difference was a bug, not a debate.
