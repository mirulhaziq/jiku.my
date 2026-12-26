## The problem

Business analysts in a bank turn an idea into formal requirements. They also have to work out which regulations apply. It is slow, careful work, and much of it repeats from project to project.

BAC is an assistant that drafts those documents with them. Azim Rudy and I built it for an internal hackathon at RHB, so this page stays high level. It leaves out internal documents, systems and data.

## How it works

BAC is a small team of AI agents built on Microsoft Copilot Studio.

- **An orchestrator** reads each message, works out what the person needs, and passes it to the right specialist.
- **A quick answer agent** handles short compliance questions.
- **A requirements agent** helps when there is only a rough idea. It asks a few questions and turns the answers into a brief.
- **A compliance agent** takes a brief through a set of drafting stages.

## Key decisions

### Route first, answer second

One large agent could try to do everything. We split the work, so each agent has one job and a smaller set of instructions to follow.

**The trade-off:** everything depends on the first step. If a message is sent to the wrong agent, the answer is wrong too. When a message is unclear, BAC asks a question instead of guessing.

### Only one agent talks to the user

The specialists report back to the orchestrator, and only the orchestrator replies. That gives one place to apply the safety checks.

**The trade-off:** every message takes an extra step.

### Tie answers to a source

BAC works from a fixed set of reference documents and names the source behind each point. The analyst can check it instead of trusting it.

**The trade-off:** the references need a person to keep them up to date.

## The result

BAC won 2nd place at Agents@RHB Hackathon 2026. It produces drafts. An analyst still reviews and owns the final document.
