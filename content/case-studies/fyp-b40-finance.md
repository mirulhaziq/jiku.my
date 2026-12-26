## The problem

Many small business owners in the B40 group, the lower-income 40% of Malaysian households, do not keep daily records. After a long day of selling, nobody wants to fill in a form. Without records, it is hard to know if the business made money.

My final year project lets them speak instead of type. It shares its codebase with CAKAPnBAYAR, the voice ordering app.

## What I built

- **Voice entry.** Say what was sold. The app picks out the item, quantity and price.
- **Expenses and shifts.** Record what was spent and who was working.
- **Daily summaries.** Sales, expenses and profit for each day, split by payment type.
- **Reports.** A balance sheet that compares with last month and exports to PDF or Excel.

## How it works

The app is built with Next.js and React. Speech becomes text, a language model turns the text into structured data, and PostgreSQL stores it.

## Key decisions

### Move to a relational database

The first version used Convex, a hosted real-time database. I moved it to PostgreSQL with Prisma. Money records are connected: a sale belongs to a shift, and a summary adds up many sales. A relational database fits that well.

**The trade-off:** I had to rebuild the data layer partway through the project.

### Store money as exact decimals

Computers can introduce tiny errors when they store money as ordinary decimal numbers. The database uses an exact decimal type instead, so totals add up.

**The trade-off:** values need converting before the app can use them.

### Keep the person in control

Voice is fast but not perfect. The app shows what it understood before anything is saved as a sale.

**The trade-off:** one more tap for each sale.

## The result

The extraction step passed 90% accuracy in testing.
