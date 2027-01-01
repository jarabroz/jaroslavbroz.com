---
title: Structural Engineering Should Be About Engineering
date: '2026-10-02'
category: AI in engineering
summary: >-
  A special edition of The Brož Code about Dlubal CALC, an AI workspace for
  structural engineers that runs in the browser and shows every step of its
  work.
featured: true
source: >-
  https://www.linkedin.com/pulse/structural-engineering-should-jaroslav-broz-poikf/
---
> This edition of The Brož Code is a special one. Instead of the usual mix of code, APIs and structural analysis, I want to take you inside Dlubal CALC, the AI workspace for structural engineers we have been building at Dlubal. No hype, no sci-fi. Just real workflows, honest limits, and what AI can actually take off your desk today.

## The part of the job nobody went to school for

I've talked to structural engineers for years, at conferences, in workshops and on support calls, and I keep hearing the same thing. The engineering itself is enjoyable. Getting there takes too long.

A typical week looks something like this:

Digging through design standards for one table value you need right now Interpolating snow and wind values because the roof pitch doesn't match the table Rebuilding the same Excel check you built last month, for the fourth project in a row Trying to understand a calculation a former colleague left behind Spending an afternoon turning finished results into a report a checker will accept

None of that is structural engineering. But it fills the calendar, and the actual engineering gets pushed into the background.

## Why AI, and why now

General-purpose AI chatbots are impressive, but most engineers have tried them and walked away with the same concern: I can't verify where that number came from. As an engineer, I share that concern. In a field where a wrong value ends up in steel and concrete, "sounds right" is not good enough.

That's the gap we set out to close. Not AI that replaces engineering judgment, but AI that handles the busywork around it and shows its work every single time.

## Meet Dlubal CALC

Dlubal CALC is the AI workspace for structural engineers, running directly in your browser. It's not another calculation module, and it's not one more desktop application to install.

You describe your task in your own words. CALC handles the modeling and calculation:

It understands the task, whether you type it, dictate it, or upload a sketch or drawing. It asks for what's missing. No span? No load case? CALC asks before it calculates. It calculates and shows every step: inputs, intermediate values, the governing check, and the exact clause of the design standard it applied. It documents the result as a reviewer-ready PDF report with one click.

Here's a simple example. Pick a ready-made template for a single-span steel beam: an IPE 300 in S235 over 6 m. Adjust the loads and supports. CALC runs bending, shear, lateral-torsional buckling and deflection checks, shows each utilization ratio, and lets you export the full calculation as a PDF.

*(Video: see the [original post on LinkedIn](https://www.linkedin.com/pulse/structural-engineering-should-jaroslav-broz-poikf/).)*

## "But can I trust it?" How CALC keeps AI honest

This is the question every engineer should ask, so let's answer it directly. CALC splits the work into two very different jobs:

Deterministic engineering. Design checks, internal forces and zone values are computed, not predicted by a language model. Same input, same result. AI where AI is good. Understanding your question, explaining a result, finding the right clause, and writing the documentation.

![Article content](/insights/structural-engineering-should-be-about-engineering/01.jpg)

Every value in a CALC report tells you where it came from: calculated by the RFEM solver, calculated by a calculation skill, or answered by the language model. You stay the engineer of record. CALC just makes the trail easy to follow.

And yes, like any AI, CALC can make mistakes. That's exactly why every result comes with its derivation and source, so you can check it in seconds rather than redo it in hours.

## 8 everyday situations where CALC helps

Features are easy to list. What matters is whether a tool fixes something that annoyed you last week. These are real situations engineers described to us, and how they now handle them in CALC.

![Article content](/insights/structural-engineering-should-be-about-engineering/02.jpg)

*No guessing: when inputs are missing, CALC asks before it calculates.*

1. "Snow and wind loads eat my whole morning." Especially when the roof pitch falls between two table values and you have to interpolate. With CALC, you describe the building in a prompt, add a rough sketch, and get a graphical summary of the loads with control values you can check at a glance.

2. "I don't have the standard in front of me." You're on site, or the PDF is on another machine. Just ask: What's the imposed load for residential floors? CALC answers and cites the provision it took the value from, and it flags where national requirements differ from the base standard.

3. "It's a small structure. A full FEA package feels like overkill." A single transfer beam doesn't need a 3D model. Describe it in one prompt, and CALC returns the member design with complete documentation.

4. "My software has no function for this." Tell CALC what you want done in RFEM 6. Defined one imposed load over an entire floor slab, but now need it as separate loads per bay? Ask CALC to split it, and it changes the model for you.

5. "I only have a product catalog image, not section properties." Upload the picture from the manufacturer's catalog. CALC builds the cross-section in RSECTION, calculates the section properties and uses them in your next check.

6. "I can't follow my predecessor's calculation." Load the old calculation into CALC and ask your questions. Why was a 1 m tributary width assumed here? You get an explanation, not a guess.

## Recommended by LinkedIn

7. "I'm done with the analysis. The report will take all afternoon." Click PDF in the chat. You get a finished report with inputs, calculation steps, governing provisions and technical sketches, in your office's format.

8. "I'm too expensive for repetitive tasks." Say you need fastening plans for facade panels in different sizes, all according to a manufacturer's fastening guideline. Upload the guideline once, save the procedure as a skill, then just enter the panel layout each time. More on skills below.

## Under the hood: four features that make CALC yours

### Skills: your procedures, saved once

A skill is a saved, reusable engineering workflow: fixed inputs, a defined calculation path, and cited sources. CALC ships with more than 40 ready-made skills for routine design checks, drawing analysis, file conversion and RFEM data exchange. Each one carries a version and date, so you can trace which procedure a project used.

The best part: you can build your own without writing a line of code. The Skill Author walks you through it in a conversation. Pair skills with the Prompts Library, where your team saves and tags well-phrased questions, and a recurring check becomes a two-second task.

![Article content](/insights/structural-engineering-should-be-about-engineering/03.jpg)

*The Skills Library: versioned, reusable procedures your whole team can run.*

### Company Knowledge: design to your own rules

Every office has standards that go beyond code minimums. Maybe you hold floor deflection to L/350 where the code allows L/250. Maybe your fabricator only uses certain bolt grades. Upload those guidelines, qualified details, past reports and report templates as they are: PDF, Word, Excel, PowerPoint, CSV and more.

From then on, answers follow your rules and cite the internal document and section they came from. Ask about deflection, and CALC replies with your L/350 limit, the allowed and computed values, and a reference to your design guideline. Your knowledge base serves only your workspaces. It is never used to answer other people's questions or as training data.

It also solves a classic management headache: when your team keeps making the same mistake, document it once. CALC will point it out the next time a related question comes up.

![Article content](/insights/structural-engineering-should-be-about-engineering/04.jpg)

*Company Knowledge: answers built on your own tables and guidelines, with the source named.*

### RFEM 6 connector: an agent inside your model

This is the part I'm personally most excited about. Through the Dlubal Connector, CALC works with RFEM 6 and RSECTION as an agent, using the licenses you already have. It can generate new models or open existing ones, read internal forces, support reactions and cross-sections, and use them directly in further calculations.

You simply tell CALC the result you want. Ask "Why is my model in RFEM unstable?" and it inspects the active model, finds the cause and fixes it. Need site loads? The Geo-Zone Tool connector turns a project address into calculated snow, wind and seismic values with their zone and source.

![Article content](/insights/structural-engineering-should-be-about-engineering/05.jpg)

*Connect RFEM 6 and the Geo-Zone Tool once, then work on your model through conversation.*

### Your files and your stack

CALC reads IFC, DXF, STEP, DSTV, STL, SDNF and GLB files, plus PDF drawings and photos of hand sketches. Upload a huge BIM model as it is, and CALC pulls out only the part you asked about. For developers, the public Dlubal API (gRPC, with Python and C# support) lets you batch-process models and push finished PDF reports straight into your document management system.

## Try it on your own task

We didn't build Dlubal CALC because AI is the latest trend. We built it because you should spend your time on engineering, and on enjoying structural analysis.

The best way to judge it is to throw a real task at it:

Start for free at [calc.dlubal.com](http://calc.dlubal.com). Your first 30 requests are one sign-up away. Launch offer: until October 30, the Starter plan comes with +100 bonus credits and the Professional plan with +500. See [plans and pricing](https://calc.dlubal.com/pricing). Explore the features: [Skills &amp; Prompts](https://www.dlubal.com/en/products/calc/features/skills-and-prompts) | [Company Knowledge](https://www.dlubal.com/en/products/calc/features/company-knowledge) | [Connectors &amp; API](https://www.dlubal.com/en/products/calc/features/integrations-and-api)

![Article content](/insights/structural-engineering-should-be-about-engineering/06.jpg)

*One click from chat to a reviewer-ready PDF report.*

## Dlubal CALC is nominated for two awards

I'm proud to share that Dlubal CALC has been nominated in the Construction Computing Awards 2026 in two categories: Structural Engineering Application of the Year and Artificial Intelligence Implementation of the Year

The Structural Engineering Application category is decided by public vote. If CALC has saved you time, or you like where it's heading, I'd be grateful for your support: [Vote for Dlubal CALC](https://constructioncomputingawards.co.uk/index.php?page=cca2026vote). The winners will be announced on November 12, 2026, in London.

Now over to you: which task from your week would you hand over to CALC first? Tell me in the comments.

Enjoy structural analysis,

Jaroslav
