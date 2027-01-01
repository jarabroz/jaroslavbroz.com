---
title: "Neither AI signs the calculation"
date: 2027-01-01
category: "AI in engineering"
summary: "Two AI tools modelled the same 60 × 72 m steel hall and the results matched. Why that is encouraging, and why it proves less than it seems."
---
In November we gave two AI tools the same job: turn three drawing sheets and a written brief into a calculated RFEM 6 model of a 60 × 72 m steel production hall. Thirteen trusses, a 20 t crane runway, an office mezzanine, more than 1,300 members. One run used Dlubal CALC. The other used Claude Code with the Dlubal MCP server. The [full write-up is on LinkedIn](https://www.linkedin.com/pulse/two-ai-paths-one-steel-hall-jaroslav-broz-kcbie/).

Both runs ended with the same structure and the same numbers. The load totals of all seven load cases and every key result matched to within rounding.

## Why the match is useful

It is tempting to read that as proof. It is not, but it is good evidence about the process.

The two tools worked very differently. CALC built the model in stages and read each stage back from RFEM 6 before moving on. Claude wrote and ran Python against the API, with 127 MCP tool calls in total. A mistake that one of them makes by chance is much less likely to be repeated, identically, by the other. Agreement between independent paths is a check on the execution: the geometry, the loads, the combinations, the solver input.

## What it does not prove

Both tools read the same drawings and the same brief. If the brief is wrong, both are wrong together. Shared inputs mean shared blind spots.

The most valuable moment of the whole test was not the matching result. It came before anything was written to RFEM. CALC listed the ambiguities in the drawings and the modelling assumptions it would use. Claude ranked the conflicts between the drawings and the brief, and three of them needed a decision before modelling. One was a set of floor beams drawn in the opposite direction to the brief. That is a question for the engineer, and a second run from the same inputs would not have found it.

## Where the engineer stays

I keep coming back to four rules when I work with AI on engineering models:

- **Inputs.** State the assumptions and review them before anything is built.
- **Origin of numbers.** Every value should trace back to a drawing, a table or a calculation, and the tool should show which.
- **Independent check.** A second path, a hand check or a colleague. In this test the second path was another AI, which is a start, not a substitute.
- **Design codes.** The standard is applied and interpreted by the engineer.

Neither AI signs the calculation. The engineer does. What the tools can do is make that signature easier to give honestly: by showing their derivations, by asking before they write into a model, and by surfacing the conflicts in the inputs before the numbers exist.
