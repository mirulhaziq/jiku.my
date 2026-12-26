## The problem

RHB GO is a campaign web app for the RHB MySiswa debit card. It is aimed at public university students. The card comes with student deals, but a deal only helps if you know it exists and it is near you.

We were a team of three, and we surveyed 160 students to shape the product. Azim handled the RHB and merchant data. Qiqi handled marketing. I owned the tech and development.

## What I built

- **A deals map.** It lists merchants near you, sorted by distance, with the discount shown up front.
- **A card portal.** Promotions, how-to guides and spending tips in one place.
- **ADI, a chatbot.** It answers general questions about the MySiswa card.
- **A student challenge.** Registration, social post submissions and a leaderboard.

## How it works

The front end and API routes run on Next.js. Data sits in Supabase, which is a hosted PostgreSQL database. Mapbox draws the map.

When you open the map, your location goes to an API route. The route asks the database for merchants inside a radius, adds the active discount for each one, and returns the list nearest first.

## Key decisions

### Let the database do the distance search

The alternative is to load every merchant and work out distances in code. I used PostGIS, which adds location types to PostgreSQL. Each merchant is stored as a point with a spatial index, so the database only returns the ones in range.

**The trade-off:** the search logic lives in SQL, so changing it needs a database migration.

### Put a hard limit on AI spending

ADI ran on a small prepaid balance, and the chat was open to anyone. One spike could have used it all. So there are three limits: messages per minute for each visitor, messages per conversation, and total calls per day.

**The trade-off:** when the daily limit is reached, ADI stops answering. It shows a friendly message and the RHB phone number instead of an error.

### Keep the chatbot on a short leash

ADI only knows the card information written into its instructions. It is told never to make up rates, fees or products. Questions about a personal account are sent to RHB.

**The trade-off:** it can say less, and a person has to update its information when a deal changes.

### Test without paying for it

The API routes have automated tests. During a test run the chat route returns a fixed reply, so testing does not use AI credit.

## The result

RHB GO won 2nd place at the RHB MySiswa Brand Challenge 2026.
