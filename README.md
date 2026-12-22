# ShopReply

**WhatsApp sales-reply assistant for Nigerian small sellers.** Paste a customer
message, and ShopReply checks your own catalogue, stock and delivery fees, then
drafts a correct reply you can copy into WhatsApp. It never invents a price:
unknown items trigger a question and an owner alert, and out-of-stock is said
plainly.

![ShopReply demo chat](docs/demo.svg)

## Why

Small sellers in Nigeria sell through Instagram and WhatsApp, but replies are
slow and repetitive: "How much?", "Do you deliver to my city?", "Last price?"
Existing WhatsApp tools are priced in dollars for bigger businesses. ShopReply
is a free, open-source starting point priced and worded for small sellers,
including friendly light-Pidgin tone options.

## Features

- Catalogue, stock and delivery-fee editor, saved in your browser
  (`localStorage`) — no account, no server, no API key
- Reply generator for price/availability, negotiation (5% floor),
  ready-to-buy order summaries, out-of-stock, unknown items, and
  complaint/money messages with owner handoff alerts
- Copy reply, or open it pre-filled in WhatsApp
- Reply templates and a simple ROI calculator
- Pure, tested core logic in [`src/core.js`](src/core.js)

## Run the demo

No build step. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Try the built-in demo messages, for example:
"Hi, how much is the blue gown? Do you deliver to Port Harcourt?"
The demo catalogue is fictional (Adaeze Styles).

## Tests

```bash
node tests/core.test.mjs
```

Tests cover item matching, the unknown-item guardrail, delivery zones,
order totals, quantity clamping, the negotiation floor and naira formatting.

## Honest status

ShopReply is an early MVP, first built in December 2026. It has no paying
customers yet and no download or usage numbers to report. This repository is
the public starting point so sellers and developers can try it, report issues
and contribute. Planned next steps: per-seller accounts, and optional
auto-send through Meta's official WhatsApp Business Platform only (never
unofficial automation).

## Privacy and safety

Everything runs locally in the browser. No customer data leaves the device,
there are no analytics, and there are no secrets or API keys in this repo.
Never commit real customer phone numbers, payment details or tokens.

## Contributing

Issues and pull requests are welcome, especially from Nigerian sellers:
what messages do your customers actually send, and what reply would you want?

## Licence

[MIT](LICENSE) © 2026 Daniel Ben
