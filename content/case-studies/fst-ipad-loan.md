## The problem

The faculty has shared equipment, starting with one iPad used across three rooms. Staff need to know when it is free, and an admin needs to know who has it.

I built the booking portal on my own, from the database to the handover guide.

## How it works

Staff sign in with their UKM Google account, choose the equipment, room and time, and send a request. An admin approves or rejects it. When the item comes back, staff mark it as returned and the admin confirms.

The app runs on Next.js and Supabase. Emails go out when a request changes, and the database checks for expired and overdue bookings every five minutes.

## Key decisions

### Let the database stop double bookings

The usual way is to check whether a slot is free, then save. If two people do that at the same moment, both can pass the check. I used a PostgreSQL exclusion constraint, a rule that refuses any overlapping booking for the same item.

**The trade-off:** the database returns a technical error, so the app has to turn it into a clear message.

### Show when, not who

Staff need to see which times are taken. They do not need to know who booked them. A separate view shows only the times, and database rules keep the rest private.

**The trade-off:** staff cannot contact the other person directly. They have to go through the admin.

### Design for more than one iPad

Equipment is stored as a general list with a type and allowed rooms. An admin can add a laptop or a speaker without new code.

**The trade-off:** a little more design work at the start, for a system that began with one item.

### Hand over the accounts, not just the code

The plan puts the hosting, database and email accounts under the faculty, with me as a team member. If I leave, the system stays with them.

**The trade-off:** more setup for the faculty, so I wrote a step-by-step guide in Malay.
