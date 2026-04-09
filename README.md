# Contentstack custom field app

A [Next.js](https://nextjs.org/) app that hosts multiple **Custom Field** UIs for [Contentstack](https://www.contentstack.com/) using the [**App SDK**](https://www.contentstack.com/docs/developers/sdks/contentstack-app-sdk/typescript/get-started-with-contentstack-app-sdk) (`@contentstack/app-sdk`). Each field type has its own URL path so you can register different routes in Developer Hub for different content-type fields.

The home page (`/`) is a **documentation landing page** that lists every route and how query strings work. Field routes are meant to load **inside the entry editor iframe**; opening them in a normal browser tab only shows a “connect from Contentstack” message.

## Requirements

- Node.js 18+ (recommended: current LTS)
- npm (or pnpm/yarn/bun)

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the route index, or go directly to a field path (for example [http://localhost:3000/text](http://localhost:3000/text)).

```bash
npm run build   # production build
npm run start   # run production server locally
npm run lint    # ESLint
```

## Routes

| Path | Use for | Stored value (conceptually) |
|------|---------|-----------------------------|
| `/` | Index and usage notes | — |
| `/text` | Single-line text | String |
| `/boolean` | Yes/no | `true` / `false` |
| `/number` | Numeric input | Number or empty |
| `/date` | Date and time | ISO 8601 string |
| `/json` | JSON object | Parsed JSON (invalid JSON is not saved) |
| `/file` | File / asset field | Asset UID string, or comma-separated UIDs for multi-file |
| `/reference` | Reference field | Array of `{ uid, _content_type_uid }` (modern reference shape) |

Route metadata is also defined in `src/config/field-routes.ts` (used by the landing page).

## Query strings

### File route: `accept`

Restrict which asset MIME types are allowed after the editor pastes an asset UID. On blur or Enter, the app loads the asset via the SDK and checks `content_type`.

Examples:

- `/file?accept=image/png,image/jpeg`
- `/file?accept=image/*`

Omit `accept` to allow any asset UID (still validated that the asset exists when an allowlist is used).

### Reference route: `content_types`

Comma-separated **content type UIDs** allowed for the referenced entry (similar in spirit to multi-type reference configuration in Contentstack and marketplace-style apps).

Examples:

- `/reference?content_types=blog_post`
- `/reference?content_types=blog_post,author`

Behavior:

- **One** UID in the list: that content type is fixed (no CT picker).
- **Several** UIDs: dropdown to pick the content type.
- **None**: you type the content type UID manually.

Use **Validate & save** to run a CMA check (`GET /v3/content_types/{ct}/entries/{entry}`) before writing the field.

## Contentstack setup

1. Create or open an app in [Developer Hub](https://www.contentstack.com/docs/developers/developer-hub/).
2. Add a **Custom Field** UI location and set the **hosted app URL** to your deployed origin plus the path you need, for example:
   - `https://your-domain.example/text`
   - `https://your-domain.example/file?accept=image/*`
3. In the content type, add a field that uses this custom field and set the **field data type** to match what the route stores (Text, Boolean, Number, Date, JSON, File, Reference, etc.).

The App SDK only receives stack context when the iframe runs inside the Contentstack UI; local development usually requires a tunnel (ngrok, Cloudflare Tunnel, etc.) so Developer Hub can load `https` URLs.

## How it works (technical)

- **`@contentstack/app-sdk`** — `ContentstackAppSDK.init()`, then `sdk.location.CustomField` for `field.getData` / `field.setData`, `frame.enableAutoResizing()`, and `sdk.setReady()`.
- **No SSR for the SDK** — field UI is loaded with `next/dynamic` and `ssr: false` because the SDK expects a browser environment at module load.
- **Shared context** — `src/context/CustomFieldContext.tsx` initializes the SDK once per field view; individual field components live under `src/components/fields/`.

## Project layout (short)

```
src/
  app/                 # App Router pages (/, /text, /file, …)
  components/
    field-kit/         # FieldAppRouter, FieldEntry (dynamic loader)
    fields/            # Per–field-type UI (TextField, FileField, …)
  config/field-routes.ts
  context/CustomFieldContext.tsx
  lib/                 # Helpers (query parsing, MIME matching)
```

## Further reading

- [Custom Field location](https://www.contentstack.com/docs/developers/developer-hub/custom-field-location)
- [Contentstack App SDK](https://www.contentstack.com/docs/developers/sdks/contentstack-app-sdk/typescript/reference)
- [Next.js documentation](https://nextjs.org/docs)

## License

Private / internal use unless you add a public license.
