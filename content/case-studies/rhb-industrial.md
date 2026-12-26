## About this page

This was six months of industrial training at a bank, so I keep it general. It leaves out internal systems, designs and data.

## What I worked on

I joined a team exploring digital identity for a mobile app. It was a proof of concept, which means a small build to test whether an idea works.

- I wrote API specifications, the documents that tell two systems how to talk to each other.
- I built screens for the verification step.
- I worked on polling, where the app keeps asking the server whether a request is done.

## What I can explain

### Agree on the specification first

When the API is written down before the code, the app and server teams can work at the same time.

**The trade-off:** it takes time at the start, and the document must change when the design does.

### Why polling

When a user confirms something in another app, the first app needs to find out. Asking every few seconds is simple and works on most networks.

**The trade-off:** it sends extra requests, so it needs a sensible gap between them and a point where it stops.
