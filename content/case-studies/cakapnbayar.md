## The problem

At a busy food stall, typing an order is slow. People also speak the way Malaysians speak, with Malay and English in one sentence. CAKAPnBAYAR lets the person at the counter say the order and see it appear on screen.

## How it works

- **Record.** The browser records the order.
- **Transcribe.** Whisper, running on Groq, turns the speech into text.
- **Understand.** A language model matches the text to the stall's own menu and returns a structured order.
- **Confirm.** The items appear on screen, ready to check before payment.

## Key decisions

### Ask when an order is unclear

"Mango" could be a juice or a dessert. Instead of guessing, the app shows the possible matches and asks.

**The trade-off:** an extra step for the user. A wrong order costs more.

### Separate adding from changing

"Two more" and "make it two" sound alike but mean different things. The model has to say whether it is adding, changing or removing an item, so the total stays right.

**The trade-off:** longer instructions for the model, and more cases to test.

### Allow more than one AI provider

The step that reads the order can run on Groq or on Claude, chosen in settings.

**The trade-off:** two models can read the same sentence differently, so both need testing.

## What came next

The ordering screen is one part of a larger app. The same codebase grew sales, expense and shift records, which I cover in my final year project.
