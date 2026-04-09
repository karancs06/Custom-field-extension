import Link from "next/link";

import { FIELD_ROUTES } from "@/config/field-routes";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-[#333]">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
        Contentstack custom field routes
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
        This Next.js app hosts multiple custom-field UIs for the Contentstack App
        SDK. Register each path as a separate Custom Field URL in Developer Hub,
        or point one app location at a single route and duplicate the app for
        other field types.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
        Each route loads only in the entry editor iframe. Opening a route in a
        normal browser tab shows a connection message instead of stack data.
      </p>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        Routes
      </h2>
      <div className="mt-3 overflow-hidden rounded-lg border border-zinc-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 text-xs font-medium text-zinc-600">
            <tr>
              <th className="px-3 py-2">Path</th>
              <th className="px-3 py-2">Use for</th>
              <th className="px-3 py-2">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white">
            {FIELD_ROUTES.map((r) => (
              <tr key={r.path}>
                <td className="px-3 py-2 font-mono text-xs">
                  <Link
                    className="text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-800"
                    href={r.path}
                  >
                    {r.path}
                  </Link>
                </td>
                <td className="px-3 py-2 text-zinc-800">{r.title}</td>
                <td className="px-3 py-2 text-xs text-zinc-600">
                  <span className="block">{r.short}</span>
                  {r.queryHint ? (
                    <span className="mt-1 block text-zinc-500">{r.queryHint}</span>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        File &amp; reference query strings
      </h2>
      <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-zinc-600">
        <li>
          <strong className="font-medium text-zinc-800">File</strong> —{" "}
          <code className="rounded bg-zinc-100 px-1">/file?accept=image/png,image/jpeg</code>{" "}
          or{" "}
          <code className="rounded bg-zinc-100 px-1">?accept=image/*</code>.
          After you paste an asset UID, the app loads the asset and checks its
          MIME type before calling <code className="rounded bg-zinc-100 px-1">setData</code>.
        </li>
        <li>
          <strong className="font-medium text-zinc-800">Reference</strong> —{" "}
          <code className="rounded bg-zinc-100 px-1">
            /reference?content_types=blog,page
          </code>{" "}
          restricts which content type UIDs appear in the dropdown (one allowed
          CT locks the field; several show a selector). This mirrors how
          multi-type reference fields and marketplace apps scope which entries
          can be chosen.
        </li>
      </ul>

      <p className="mt-8 text-xs text-zinc-500">
        Base URL is your deployment (e.g. Vercel) or{" "}
        <code className="rounded bg-zinc-100 px-1">localhost</code> during{" "}
        <code className="rounded bg-zinc-100 px-1">npm run dev</code>.
      </p>
    </div>
  );
}
