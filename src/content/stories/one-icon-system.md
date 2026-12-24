---
title: One name for every icon
summary: Several icon fonts had piled up in one app. I moved its icons to a single set of named SVGs.
categories: [design-systems, refactoring]
tools: Angular, SVG, Kendo UI
order: 2
---

## The problem

Each icon font had its own class names, sizes and quirks. To add an icon, you first had to guess which system the screen used.

## What I did

I built one registry where every icon has a name, and generated the SVGs from the fonts already in use, so the shapes stayed the same. Templates now ask for an icon by name.

The hard part was what nobody could see. Old styles targeted the old elements and silently stopped matching. An icon with no name used to be blank, and now printed a broken word on the screen.

## What I learned

"Finished" needs a definition. A few fonts still load because saved data and an outside component ask for them by class. I wrote down why, so nobody deletes them by accident.
