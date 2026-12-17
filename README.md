# Wonkka TypeScript SDK

The official client for the [Wonkka API](https://wonkka.app/developers). It has
no dependencies and runs wherever `fetch` and Web Crypto do: Node 20+, Bun,
Deno, Cloudflare Workers and the browser.

```bash
npm install wonkka
```

```ts
import { Wonkka } from "wonkka";

const wonkka = new Wonkka({ apiKey: process.env.WONKKA_API_KEY });

const { data: orders } = await wonkka.orders.list({ status: "confirmed" });
```

A key that starts with `wk_test_` talks to the sandbox: no money moves and no
real customer is written to.

## Every page of a list

```ts
import { paginate } from "wonkka";

for await (const product of paginate(wonkka.products.list, { limit: 100 })) {
  console.log(product.name);
}
```

## Errors

A request the API refuses throws a `WonkkaError`. Branch on its `code`, which
never changes; the `message` is for people.

```ts
import { WonkkaError } from "wonkka";

try {
  await wonkka.orders.progress(id, { status: "ready" });
} catch (error) {
  if (error instanceof WonkkaError && error.code === "order.cannot_move") {
    // The order is already past that step.
  } else throw error;
}
```

## Webhooks

`verifyWebhook` checks the signature against the raw body and returns the
event. It throws when the request does not come from Wonkka.

```ts
import { verifyWebhook, type Event } from "wonkka";

export async function POST(request: Request) {
  const event = await verifyWebhook<Event>(
    await request.text(),
    request.headers,
    process.env.WONKKA_WEBHOOK_SECRET,
  );
  if (event.type === "order.created") {
    // event.data is the order.
  }
  return new Response(null, { status: 204 });
}
```

The client is generated from the API's contract, so its methods and types
are always the ones the API answers with.
