## The problem

Applying for jobs is repetitive. You adjust your CV for each role, keep track of where you applied, and remember to follow up. C.A.R.I. is a career assistant that works out the next useful step and prepares it for you.

We built it in 40 hours as Team 3A+. I built the backend.

## How it works

The backend is an Express API written in TypeScript, with Supabase for data and OpenAI models for the AI work.

The agent runs in a simple loop:

- **Look.** It gathers your profile, CV score, applications, follow-ups and skill gaps.
- **Plan.** It gives that picture to the model, which must pick exactly one tool.
- **Act.** It runs that tool. The tools tailor a CV, draft an email, find jobs or adjust reminders.
- **Stage.** It saves the result as pending, for you to review.

## Key decisions

### One action at a time

The model could plan many steps at once. I made it choose one, using a clear order of priority. Each run is easier to follow and to debug.

**The trade-off:** bigger jobs need several runs.

### Draft first, send later

Follow-up emails are saved as drafts on day 7 and day 14. An email only goes out after the user approves it, and the server checks that the draft belongs to that user.

**The trade-off:** it is less automatic. For something sent in your name, that is the right side to be on.

### Score the CV again after rewriting it

After tailoring a CV, the backend scores the new version against the job. If the score is still low, it tries again.

**The trade-off:** more AI calls, so it is slower and costs more. The score also comes from a model, so it is a guide and not a measurement.

## What is not finished

This is a hackathon build. In the public code, the agent is written but its routes are not yet connected to the main API. Connecting and testing them end to end is the next step.
