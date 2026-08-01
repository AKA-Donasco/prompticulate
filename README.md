# Prompticulate

## Introduction

There are countless AI tools that promise better prompts: one-click optimisers, prompt enhancers that ask a few follow-up questions, and assistants that rewrite your prompt before sending it to an AI model.

As I explored prompt engineering, I kept asking myself a simple question.

> *"If ChatGPT can improve my prompts, why do I need another prompt engineering tool?"*

That question changed how I thought about the problem.

I realised I didn't want to build another prompt optimiser. I wanted to build a workspace—a place where prompt engineering feels like software development rather than trial and error.

**Prompticulate is my attempt to build an IDE for prompt engineering.**

---

## The Problem

Prompt engineering today is surprisingly primitive.

You type a prompt.

You ask an AI to improve it.

It rewrites everything.

You copy.

You paste.

You repeat.

The process works, but it lacks structure.

Imagine writing software by repeatedly asking someone to rewrite your entire codebase every time you wanted to improve a single function.

That would sound ridiculous.

Yet that's exactly how most prompt engineering tools work.

Prompticulate approaches the problem differently.

Instead of treating prompts as a block of text, it treats them as systems that can be analysed, broken apart, refined and engineered.

---

## The Vision

Prompticulate isn't designed to replace thinking.

It's designed to augment it.

Every great engineer works inside an environment built to help them reason about complex systems.

Software developers have IDEs.

Designers have Figma.

Data scientists have notebooks.

Prompt engineers deserve an environment built specifically for prompt engineering.

Not another textbox.

A workspace.

---

## Prompt Diagnostics

<img width="1470" height="834" alt="image" src="https://github.com/user-attachments/assets/5d630dde-e408-4222-bdad-725253fdaef9" />

Every engineering discipline starts with analysis before optimisation.

Software engineers profile applications before rewriting them.

Network engineers diagnose bottlenecks before upgrading infrastructure.

Prompt engineering should be no different.

Prompt Diagnostics analyses prompts before suggesting improvements.

Rather than immediately rewriting everything, it identifies strengths, weaknesses and missing components.

Questions like:

- Is the objective actually clear?
- Are constraints defined?
- Is important context missing?
- Could ambiguity produce inconsistent outputs?
- Does the prompt specify an appropriate output structure?

Instead of simply saying *"Here's a better prompt"*, Prompticulate first explains *why* the original prompt succeeds or fails.

Understanding becomes more important than rewriting.

---

## The Workspace

Prompt engineering shouldn't feel like filling out a form.

It should feel like building something.

Each tab represents one dimension of a prompt rather than one giant rewrite button.

### Direction

<img width="1470" height="834" alt="image" src="https://github.com/user-attachments/assets/f8a8d657-593b-4a9d-96ba-71a18b41ca61" />


Every prompt starts with intent.

This tab focuses on what the AI is actually being asked to accomplish.

Instead of rewriting sentences, it helps clarify objectives, purpose and desired outcomes.

---

### Structure

<img width="1470" height="834" alt="image" src="https://github.com/user-attachments/assets/4c6e3510-c84b-4868-815c-a9f06f3e1e81" />


Great prompts are organised.

This workspace helps transform ideas into structured instructions, improving readability for both humans and language models.

---

### Constraints

Most poor AI outputs aren't caused by bad instructions.

They're caused by missing boundaries.

This tab allows constraints to be engineered explicitly.

Tone.

Length.

Formatting.

Limitations.

Requirements.

Everything that narrows the solution space.

---

### Examples

Large language models learn from patterns.

Providing carefully designed examples often improves output quality more than rewriting instructions.

This workspace helps engineer those examples intentionally rather than treating them as an afterthought.

---

### Refinement

Iteration is where engineering happens.

Rather than replacing prompts, Prompticulate encourages continuous refinement through small, deliberate improvements.

The goal isn't to generate another prompt.

The goal is to engineer a better one.

---

## Beyond Prompt Optimisation

Prompticulate isn't trying to become another AI wrapper.

The long-term vision is much larger.

Version history.

Prompt comparison.

Reusable prompt components.

Prompt testing.

Evaluation.

Experimentation.

Iteration.

The same workflow software engineers expect from modern development environments.

Prompt engineering deserves tools built around engineering principles—not just text generation.

---

## Current Status

Prompticulate is currently under active development.

The project is evolving feature by feature as I continue exploring prompt engineering and refining the workflow I wish existed.

The goal isn't simply to build another AI tool.

It's to rethink what prompt engineering software should feel like.
