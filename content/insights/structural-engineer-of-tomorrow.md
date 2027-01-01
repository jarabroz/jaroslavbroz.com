---
title: The Structural Engineer of Tomorrow Runs Code and Speaks with AI
date: '2026-04-30'
category: AI in engineering
summary: >-
  For most engineers, structural software still means point-and-click. A look at
  how that is changing toward code and conversation with AI.
source: >-
  https://www.linkedin.com/pulse/structural-engineer-tomorrow-runs-code-speaks-ai-jaroslav-broz-vpcwf/
---
> For most engineers, structural software still means point-and-click. Model something, run the analysis, read the numbers, iterate. It works. But it doesn't scale. And it doesn't have to stay that way. Two technologies are reshaping how structural engineers work: Python API automation and AI agents that actually take action. Neither requires a computer science degree. Both are available today.

## The API as a remote control

Think of an API as a remote control for your engineering software. Instead of navigating menus and clicking through dialogs, you issue commands through code, and the software executes them precisely, consistently, and without human error.

RFEM 6 exposes a fully documented Python API that enables three high-value workflows:

### Batch variant analysis

Need to test 20 cross-section variants across three load combinations? Doing that manually in the UI takes a full workday. A Python script handles the same task in minutes: it creates each model, applies parameters, runs the solver, and collects results into a clean summary.

### Integrated design checks

Many engineers still use Excel or VBA scripts to verify results. Those tools live outside the structural model and require manual data transfer, which opens the door to errors. With the API, design checks become part of the workflow itself: the script reads results directly from the model and compares them against your criteria automatically.

### External data pipelines

Modern projects exchange data across BIM tools, configuration apps, and parameter sheets. The API automates that transfer by pulling data from an external source and assembling the calculation model without any manual input.

A Python script that reads a bending moment from RFEM 6, compares it against design capacity, and raises a warning, in under 10 lines of code.

## Parametric modeling: the slider workflow

The API also enables a new design iteration paradigm through tools like Rhino and Grasshopper. An engineer defines structural parameters such as number of bays, story height, and bracing configuration, and the script automatically sends the model to RFEM for static analysis. Change any input parameter and updated results appear within seconds.

Instead of hours spent rebuilding models, you move a slider.

![Article content](/insights/structural-engineer-of-tomorrow/01.jpg)

*Integrating Rhino/Grasshopper with RFEM 6 via API: A Parametric scaffolding model with real-time structural analysis results*

## From chatbots to agents: the MCP shift

Language models like GPT and Claude have become standard productivity tools for many engineers, useful for drafting reports, searching through standards, or explaining calculation logic. They are sophisticated text assistants. They can talk about problems in depth. But they can't solve them on their own.

That's changing.

In January 2026, Dlubal Software released an MCP server for RFEM 6 alongside version 6.13. MCP, or Model Context Protocol, is an open standard initiated by Anthropic that defines how large language models communicate with external tools and applications.

## Recommended by LinkedIn

The architecture has three roles: the MCP Host is the controlling application, such as Claude Desktop, Cursor, or a custom company chatbot. The MCP Client is the connector component that lives inside the host and maintains the connection. The MCP Server is the software exposing its capabilities, in this case, RFEM 6.

The critical difference from traditional AI assistants is that MCP enables action, not just information retrieval. An AI agent connected through MCP can create and modify geometry, define load cases and combinations, run static analysis, and read and interpret results, all within a natural-language conversation.

## What this looks like in practice

> "Create a single-story frame using HEA 200 profiles, 6-meter span, 4-meter height, S355 steel. Add a uniform roof load of 5 kN/m² and run a linear static analysis."

The AI agent interprets the request, calls the appropriate MCP server functions, builds the model in RFEM 6, runs the solver, and returns results, all within a single conversation thread. The engineer can then follow up: "Does the maximum deflection meet the L/300 code requirement?" The agent reads the results directly from the model and responds with specific values.

![Article content](/insights/structural-engineer-of-tomorrow/02.jpg)

*Sample Interaction Between AI Agent Mia and RFEM 6: Chat interface dialogue and corresponding model operations.*

The standardization here matters. The AI model can dynamically discover which functions the server exposes and use them, with no custom integration required for each model-tool combination. One protocol, any compatible language model.

![Article content](/insights/structural-engineer-of-tomorrow/03.jpg)

*Demonstrating AI Agent Communication with the Geo-Zone Tool: Quickly determining load zones and generating a PDF report right from thhe chat.*

## Getting started

Both approaches are production-ready and don't require specialized programming experience. The Python API is fully documented at [dlubal.com](https://apidocs.dlubal.com/source/rfem_application.html#rfem-application), complete with code examples and tutorials. An engineer can build their first useful script in an afternoon using freely available online Python courses.

The RFEM 6 MCP server is available from version 6.13.0002. Getting started takes roughly 30 minutes: install a compatible MCP host (the free Claude Desktop works well), configure the connection to the server following the guide in the Dlubal knowledge base, and start prompting.

## The engineer isn't going anywhere

Automation and AI integration don't replace the structural engineer. Responsibility for structural safety, the ability to critically evaluate results, and the judgment to recognize inappropriate model assumptions remain the exclusive domain of a trained, experienced engineer.

What changes is how much of that engineer's time goes toward repetitive routine tasks versus actual thinking. These tools shift the center of gravity to where engineering value truly lies.

The digital transformation of structural engineering is not a distant future. It's a question of whether we choose to engage with it now.

### Useful Resources

[Integration of RFEM 6 into AI Applications via MCP Server](https://www.dlubal.com/en/support-and-learning/support/knowledge-base/002032)

[Dlubal API: Practical Use Cases and Key Benefits](https://www.dlubal.com/en/support-and-learning/support/knowledge-base/001947)
