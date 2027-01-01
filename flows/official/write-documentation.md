dockazor-flow: 1
version: 1

# Write documentation

## Write
id: write
agent: any
level: ask
brief:
    Identify the target audience, prerequisites, and task outcome. Verify exact behavior directly in code rather than older docs. Update the existing doc page or create one in the repo's docs tree with prerequisites, step-by-step instructions, a minimal working example using safe dummy values, expected output, and recovery for the likeliest error. Leave product code unchanged.

## Follow the guide
id: follow
agent: any
level: ask
brief:
    Execute the guide cold in a temp directory outside the repo using only what is written, verifying actual output against every claim. Skip destructive, billing, or external publishing steps and list them as unverified. Audit links, symbol names, and neighboring pages for contradictions. Leave repo files unchanged. Report edited pages, verification results, and skipped steps in chat.
way back: to write, at most 3
when: a step fails, is missing or ambiguous, a link or symbol name is wrong, or output diverges from the doc
