# karen-mode

Transform any message into a Karen-style complaint. Because your error messages deserve more drama.

## Install

```bash
npm install karen-mode
```

## Usage

```typescript
import { karenify } from "karen-mode";

karenify("connection timeout");
// → "EXCUSE ME?! Connection timeout?! I have been a LOYAL customer for YEARS..."

karenify("null pointer", "passive");
// → "Oh no, it's FINE. Null pointer. It's totally fine. I'm not mad..."

karenify("slow response", "yelp");
// → "⭐ 1/5 — Slow response. WORST experience of my life..."
```

## Modes

| Mode | Style |
|---|---|
| `"default"` | Full Karen meltdown |
| `"passive"` | Passive-aggressive, "it's fine" energy |
| `"yelp"` | 1-star Yelp review format |

## API

### `karenify(message: string, mode?: KarenMode): string`

- **message** — The issue to complain about
- **mode** — `"default"` | `"passive"` | `"yelp"` (defaults to `"default"`)

Returns a Karen-ified version of the message.

## License

MIT
