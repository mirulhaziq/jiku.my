## The problem

New traders often lose money to habits, not only to bad luck. Most lessons sit on a different site, far from the moment a decision is made. Our team built a coach that sits inside the trading page.

## How it works

A Chrome extension adds a panel to the Deriv trading page. It talks to a Python backend built with FastAPI. The backend looks at trading history and asks an AI model for feedback the trader can use.

## My part

This was a team build. I worked on the AI side:

- Connecting the backend to the Claude API.
- The learning system, with short lessons, quizzes and points.
- Linking the extension to those services.

## Key decisions

### Coach the habit, not the trade

The feedback instructions tell the model not to give financial advice or recommend trades. It looks at patterns, such as how often someone trades or how large their losses are.

**The trade-off:** some users want to be told what to buy. That is not what a coach should do.

### Fix most lessons in advance

AI could have written everything. We fixed the topics and most of the quizzes in advance, and used AI for selected parts.

**The trade-off:** less variety, but the content can be checked before a learner sees it.

### Two versions of each lesson

A trader who follows fast moves needs different examples from one who waits for a reversal. Each lesson has a focus for both types.

**The trade-off:** twice as many examples to write and check.

## The result

We placed in the top 50 at Deriv AI Hackathon 2026.
