## The problem

Scam messages work because they rush you. By the time you wonder if one is real, you may have already tapped the link. Guidr gives people in Malaysia a place to check first.

Guidr is a VERiQ product, and I am part of the VERiQ core team. My teammates designed and wrote the code. This page explains how their product works.

## How it works

You give Guidr a suspicious message or a screenshot. An AI model investigates it with a set of tools, such as checking links against a known list of unsafe sites. You get a verdict, the reasons behind it, and what to do next.

You can also link a trusted person as a guardian, so you do not have to decide alone.

The web app runs on Next.js with Firebase. The Android app is built with Flutter. The AI work uses Google Gemini.

## Key decisions

### Investigate, then judge

A model could give a verdict from the text alone. Guidr lets it gather evidence first, so the verdict comes with reasons the user can read.

**The trade-off:** a check takes longer than a single AI reply.

### Let a check survive a closed screen

People switch apps while they wait. Checks run on the server and save their progress, so the result is still there when you come back.

**The trade-off:** more moving parts than a simple request and reply.

### Keep important records on the server

Usage limits, subscriptions and scan results can only be written by the server. The app can read them but not change them.

**The trade-off:** more server code for each feature.

## Where it is now

Guidr is in active development and being prepared for the Google Play Store.
