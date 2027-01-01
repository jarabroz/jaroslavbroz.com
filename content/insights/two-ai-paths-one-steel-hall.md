---
title: Two AI Paths. One Steel Hall.
date: '2026-11-24'
category: AI in engineering
summary: >-
  We gave Dlubal CALC and Claude with the Dlubal MCP server the same drawing
  set. Both delivered a calculated RFEM 6 model of a 60 × 72 m production hall.
source: >-
  https://www.linkedin.com/pulse/two-ai-paths-one-steel-hall-jaroslav-broz-kcbie/
---
> We gave Dlubal CALC and Claude with the Dlubal MCP server the same drawing set. Both delivered a calculated RFEM 6 model of a 60 × 72 m production hall. Here is what was different.

At Dlubal Community Days in Brno, we showed how AI can build a structural model in RFEM 6. Not a textbook portal frame, but a real-sized production hall, modeled from a set of drawings. We ran the job twice, with two different AI tools, and measured the time, the effort and the cost of each run.

## The task

We prepared a steel production hall of 60 × 72 m: thirteen Warren roof trusses spanning 30 m, two side naves, a 20 t crane runway, an office mezzanine, and roof and wall bracing. The input was three drawing sheets and a written project brief. Nothing was simplified for the AI.

![Drawing S-101 of the 60 × 72 m steel production hall with the key facts: 13 trusses with a 30 m span, a 20 t crane plus an office mezzanine, three drawing sheets plus a written brief](/insights/two-ai-paths-one-steel-hall/01.jpg)

*Drawing S-101 of the 60 × 72 m steel hall with the key facts: 13 trusses with a 30 m span, a 20 t crane, an office mezzanine, three drawing sheets and a written brief*

The job had four steps: read the drawings, build the model in RFEM 6, apply seven load cases and five combinations, then run the analysis and report the key results. We ran it twice on the same day, with the same drawings and the same brief: once with Dlubal CALC, once with Claude Code and the Dlubal MCP server.

![Diagram of the same task taking two paths into RFEM 6: drawings and brief go through Dlubal CALC and the local Dlubal Connector, or through Claude Code and the local Dlubal MCP server. Note: CALC needs no Python, pip or manual API key setup](/insights/two-ai-paths-one-steel-hall/02.jpg)

## Path 1: Dlubal CALC

CALC is built for engineers, not developers. There is no Python environment to install, no API key to set up by hand and no configuration file. You open CALC in the browser or straight from RFEM 6, pick the Drawing Analysis skill, attach the PDFs and describe the task. The only local piece is the Dlubal Connector, which CALC offers to install the first time it needs RFEM.

![Dlubal CALC start screen with the Drawing Analysis skill selected, the prompt and two attached PDF drawing files](/insights/two-ai-paths-one-steel-hall/03.jpg)

*One prompt, two PDFs and the Drawing Analysis skill.*

Mia extracted the grid, levels, member schedule and truss geometry into clean tables. Before writing anything to RFEM, Mia also listed the ambiguities in the drawings and the modeling assumptions to be used.

![Dlubal CALC table with the member schedule extracted from drawing sheet S-101: member marks, profiles and materials](/insights/two-ai-paths-one-steel-hall/04.jpg)

*The member schedule, read directly from sheet S-101.*

![Dlubal CALC answer listing the ambiguities, discrepancies and modeling assumptions found in the drawings before modeling starts](/insights/two-ai-paths-one-steel-hall/05.jpg)

*Ambiguities and assumptions, listed before modeling starts.*

We then asked CALC to build the hall in stages with the RFEM Modeling skill: columns and crane runway, the 13 trusses, roofs and purlins, then bracing and the mezzanine. After every stage, CALC read the model back from RFEM 6 and showed a verification table before moving on.

![Dlubal CALC prompt with the RFEM Modeling skill selected and RFEM 6 connected through the Dlubal Connector](/insights/two-ai-paths-one-steel-hall/06.jpg)

*The RFEM Modeling skill, with RFEM 6 connected through the Dlubal Connector.*

![RFEM 6 showing the first modeling stage created by Dlubal CALC: the columns and the crane runway of the steel hall](/insights/two-ai-paths-one-steel-hall/07.jpg)

*In RFEM 6, the model grows stage by stage.*

![Dlubal CALC read-back verification table for modeling stage 2, comparing member counts and lengths in RFEM 6 with the drawings](/insights/two-ai-paths-one-steel-hall/08.jpg)

*Each stage is read back from RFEM 6 and checked against the drawings.*

CALC also asks before it acts. At one point, a planned deletion targeted a different model that we had open. The approval card stopped it, we declined, and nothing was lost. That is the kind of guardrail you want when an AI writes into your engineering model.

Loads and combinations followed the same pattern. CALC created all seven load cases and five combinations, read the load totals back from RFEM 6 and reported the key results in a single table.

![Dlubal CALC table of applied load totals for load cases LC1 to LC7, read back from RFEM 6](/insights/two-ai-paths-one-steel-hall/09.jpg)

*Load totals per load case, read back from RFEM 6.*

![Dlubal CALC key results summary with displacements, internal forces and support reactions of the steel hall](/insights/two-ai-paths-one-steel-hall/10.jpg)

*The key results as reported by CALC.*

### Path 2: Claude Code and the Dlubal MCP server

The Dlubal MCP server is the open door. Any AI client that supports the Model Context Protocol can drive RFEM 6 through the Dlubal API. Setup requires a Python environment, a pip install, your Dlubal API key and one command to register the server in Claude Code.

Keep in mind that every change the MCP server makes to the model, every calculation it starts and every result it reads is a Dlubal API request. On top of the AI costs, this path therefore needs a Dlubal API subscription with enough requests. The free plan includes 500 requests per month.

From there, Claude needed four prompts. Before touching RFEM, it read all three sheets and produced a ranked list of conflicts between the drawings and the brief, three of which needed a decision before modeling. One was a set of floor beams drawn in the opposite direction to the brief, exactly the kind of conflict a careful engineer catches in review.

## Recommended by LinkedIn

![Claude Code answer listing the conflicts between the drawings and the project brief, ranked by importance, before any change in RFEM 6](/insights/two-ai-paths-one-steel-hall/11.jpg)

*Claude ranked the conflicts between the drawings and the brief before touching RFEM.*

Then it wrote and ran Python scripts against the RFEM API, with 127 MCP tool calls in total. Getting from the first task prompt to the results took 44 minutes, with no approvals and no manual steps in between.

## Same drawings, same model

This is the part I care about most as an engineer. Both paths ended with the same structure and the same numbers.

![RFEM 6 showing the complete 3D model of the 60 × 72 m steel hall with columns, roof trusses, crane runway, purlins and bracing](/insights/two-ai-paths-one-steel-hall/12.jpg)

*The complete hall in RFEM 6, built with Dlubal MCP and Claude*

![Both paths built the same model: 691 nodes, 239.5 t of steel, a maximum support reaction of 519.6 kN and a maximum displacement of the main structure of 136.4 mm, with identical load totals in all seven load cases](/insights/two-ai-paths-one-steel-hall/13.jpg)

*Results of both models*

The member count differs (1,305 vs. 1,422) only because the two tools subdivided the truss chords differently. The topology, the load totals of all seven load cases and every key result match to within rounding, from the self-weight reaction to the bending moments in the crane runway beams.

## Where the paths differ

![Where the paths differ. Dlubal CALC: no Python, runs in the browser, every stage read back from RFEM 6, asks before it writes, $1.44 AI cost for the full run. Claude with the Dlubal MCP server: open standard for any AI client, faster run of 44 minutes, four prompts with no approvals, needs Python and a Dlubal API plan](/insights/two-ai-paths-one-steel-hall/14.jpg)

*Comparison of both paths*

Claude with MCP was faster and more autonomous: 44 minutes and four prompts. The CALC run took 82 minutes, but about 15 of them went to an RFEM graphics driver crash and an auto-backup dialog, neither of which was caused by CALC. Without these, the run took roughly 67 minutes. CALC also needed more interaction: 16 messages in total, including eight planned prompts and five one-click confirmations.

On cost, the picture flips. The CALC run cost 74 credits, or $1.44 in AI usage. The AI part of the Claude run would cost $13.38 at API list prices (or come out of a Claude subscription), and the Dlubal API requests are billed on top. For the AI alone, that is roughly nine times more for the same model.

## Which path is right for you?

If you are a developer who wants an agent to run unattended, or you are building your own automation, the MCP server is hard to beat. It is open, it works with any MCP client, and in this test it was simply faster.

Most structural engineers I meet, however, do not want to manage a Python environment. They want to start right away, keep control of every step and know where each number comes from. That is what Dlubal CALC is built for. It costs less per run, it asks before it writes, it verifies what it has written, and once a workflow works, you can save it as a skill that your whole team can reuse.

> Both paths end in RFEM 6. Pick the one that matches the way you work.

## What this says about AI in structural engineering

AI modeling demos usually show a simple portal frame. This test used a 60 × 72 m hall with a crane runway, a mezzanine and more than 1,300 members. It was modeled, loaded and solved twice, by two different tools, and the results matched.

What has not changed is who makes the decisions. Neither AI signs the calculation.

![Four rules for working with AI. 1 Inputs: missing data is requested, never invented. 2 Origin: know which numbers were computed. 3 Independent check: equilibrium, estimate or a second program. 4 Codes: exact clause, edition and National Annex. The engineer signs the calculation, not the AI](/insights/two-ai-paths-one-steel-hall/15.jpg)

*Four rules for working with AI: inputs, origin of numbers, independent check and design codes*

## Watch both runs

Each video condenses the full workflow into about two minutes, edited from the recordings of both runs.

*(Video: see the [original post on LinkedIn](https://www.linkedin.com/pulse/two-ai-paths-one-steel-hall-jaroslav-broz-kcbie/).)*

Try Dlubal CALC at [calc.dlubal.com](http://calc.dlubal.com). To connect your own AI client, follow the [MCP Server guide](https://apidocs.dlubal.com/installation_mcp.html) in the Dlubal API documentation.

Which path would you choose for your next project, and why?
