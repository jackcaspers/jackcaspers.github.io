---
title: "My AI development setup: a desktop that works, a laptop that tests, a phone that decides"
summary: How an always-on desktop running unattended coding sessions, a laptop and my phone changed the way I build side projects, and the rules that make it trustworthy.
tags: [ai, tooling, workflow]
aiAssisted: true
draft: true
---

Not long ago, working on a side project meant opening a laptop, finding where I left off and writing code for an evening. Now most of the code gets written while I'm doing something else, and my job is to decide what gets built and check that it's right. This post is about how that works day to day: the setup, the loop, the rules that make me trust it, and what it has changed.

[How I set up the desktop](/blog/setting-up-a-linux-dev-workstation) is its own post. This one is about how I work with it.

## Three devices, three jobs

- **The desktop does the work.** It's always on, and it's where coding agent sessions run: they read a repo's to-do list, write the code and tests, open pull requests and merge them once CI passes. It also runs CI itself for my private repos.
- **The laptop is for hands-on testing.** When something needs a real look, like trying an app on a device or poking at a page, I do it on the laptop.
- **The phone is the control panel.** I read results, answer questions and start work from it, wherever I am.

## The daily loop

Everything goes through GitHub, so there's no special app to check.

1. A scheduler on the desktop checks each repo for work. A session starts when there's something to do: a new answer from me, a new commit, or a session that was cut off by a usage limit and has work left.
2. The session catches up first. It reads the repo's to-do list and plan, my answers to its earlier questions, and any open pull requests, then picks the top item that isn't waiting on me.
3. Each item becomes one pull request with tests. CI runs, a second review pass looks for bugs, and the PR merges only when every check is green.
4. Every day gets one "questions" issue. Its first line is a live status (what the session is working on, what's next, how much usage is left), so I can check in from my phone without starting anything. When the session ends, the body lists what was merged, the choices it made on its own and the questions it needs me to answer, with a recommended answer for each.
5. I answer in a comment, usually a line per question, and often just "recommended for all". The scheduler notices the new comment and the next session picks it up.

## The rules that make it trustworthy

Handing the keyboard to an agent only works if I know what it will and won't do. The rules are written down in the session prompt and in each repo's to-do list:

- **One pull request per item.** Small, focused changes with tests, branched from `main`. Nothing is pushed to `main` directly.
- **CI must pass.** No merging on red, and no weakening a check to get a PR through. A PR that still fails after two fix attempts is parked as a draft with notes on what was tried, and the session moves on.
- **Decide or ask.** Easy-to-undo choices (layout, names, copy, defaults, how to split the work) the session makes itself and reports, so I can object later. Anything public, anything that costs money, data formats that are painful to change, deleting things it didn't create, and anything written in my voice (like this post) it asks about first.
- **Nothing public or paid without me.** No changing repo visibility, no new accounts or services, no posts or messages to anyone.
- **Usage caps.** Each session checks its usage before every item and every merge, and stops cleanly at its share of the limit, pushing any work in progress so the next session can continue. A cap leaves room during the day for my own use.

## What changed

The first pull requests merged on December 10th. By the morning of December 12th, the two repos this runs on had 51 merged pull requests between them: 26 on this site and 25 on an Android app. That includes this site going from a "Hello World" page to a prerendered React site with a blog, CI, screenshots and a Lighthouse audit.

My role changed more than my output did. I write much less code. Instead I decide what gets built, answer questions, review what was merged and test on real devices. It feels closer to leading a small team than to programming.

That comes with a cost: I lose track of how the code works. With the app changing this fast, I stopped knowing how it fits together, and needed a guide to catch up. Reviewing pull requests helps, but it's not the same as having written the code. I now think of "can I still explain this code?" as something to maintain on purpose, not something that happens by itself.

## What didn't work at first

- **Sessions stalled on questions.** Early sessions often stopped with usage left, because every remaining item was waiting on an answer from me. The fix was the decide-or-ask list: small, reversible choices get made and reported, and a question no longer ends a session; it moves on to other work.
- **Answers waited too long.** At first there was one run a night, then one an hour, so an answer I gave in the afternoon could sit unused for a long time. Now the scheduler checks every ten minutes and starts a session only when something changed, so answers get picked up quickly without wasted runs.
- **CI minutes on a private repo.** GitHub-hosted runners are free for public repos but metered for private ones, and an Android build with emulator tests uses a lot of minutes. Private repos now run CI on a self-hosted runner on the desktop, and public repos stay on GitHub's runners, since a self-hosted runner on a public repo would run code from anyone's pull request on my machine.

## What I'd tell someone starting out

- Write the rules down before handing anything over, and be specific about what "done" means.
- Make the agent's work arrive somewhere you already look. For me that's GitHub issues and pull requests.
- Let it make the small decisions. Waiting on you is the slowest part of the loop.
- Keep CI strict. It's the thing that lets you trust work you didn't watch happen.
- Budget time to understand the code, not just to review it.
