"use client";

import { useEffect, useState } from "react";

import { useCustomField } from "@/context/CustomFieldContext";

import { fieldShell, inputClass } from "./styles";

type RefItem = { uid: string; _content_type_uid: string };

type Props = {
  contentTypeUids: string[];
};

function parseRefs(data: unknown): RefItem[] {
  if (!data) return [];
  if (Array.isArray(data)) {
    return data
      .map((x) => {
        if (x && typeof x === "object" && "uid" in x) {
          const o = x as Record<string, unknown>;
          const uid = String(o.uid ?? "");
          const ct = String(o._content_type_uid ?? "");
          if (uid && ct) return { uid, _content_type_uid: ct };
        }
        return null;
      })
      .filter((x): x is RefItem => x !== null);
  }
  if (typeof data === "object" && data !== null && "uid" in data) {
    const o = data as Record<string, unknown>;
    const uid = String(o.uid ?? "");
    const ct = String(o._content_type_uid ?? "");
    if (uid && ct) return [{ uid, _content_type_uid: ct }];
  }
  return [];
}

export function ReferenceField({ contentTypeUids }: Props) {
  const { bundle } = useCustomField();
  const [entryUid, setEntryUid] = useState("");
  const [ctUid, setCtUid] = useState("");
  const [hint, setHint] = useState<string | null>(null);

  const singleCt = contentTypeUids.length === 1 ? contentTypeUids[0] : undefined;

  useEffect(() => {
    if (!bundle) return;
    const first = parseRefs(bundle.field.getData())[0];
    setEntryUid(first?.uid ?? "");
    setCtUid(singleCt ?? first?._content_type_uid ?? "");

    bundle.field.onChange?.((data) => {
      const f = parseRefs(data)[0];
      setEntryUid(f?.uid ?? "");
      setCtUid(singleCt ?? f?._content_type_uid ?? "");
    });
  }, [bundle, singleCt]);

  if (!bundle) return null;

  const effectiveCt = singleCt ?? ctUid.trim();

  const save = async () => {
    const eUid = entryUid.trim();
    const cUid = effectiveCt;

    if (!eUid || !cUid) {
      setHint("Enter entry UID and content type UID.");
      return;
    }

    if (contentTypeUids.length > 0 && !contentTypeUids.includes(cUid)) {
      setHint(
        `Content type "${cUid}" is not in the allowlist: ${contentTypeUids.join(", ")}.`,
      );
      return;
    }

    const path = `/v3/content_types/${encodeURIComponent(cUid)}/entries/${encodeURIComponent(eUid)}`;
    try {
      const res = await bundle.sdk.api(path, { method: "GET" });
      if (!res.ok) {
        setHint(
          `Entry not found or not accessible (${res.status}). Check UIDs and permissions.`,
        );
        return;
      }
    } catch {
      setHint("Could not validate entry.");
      return;
    }

    setHint(null);
    const payload: RefItem[] = [{ uid: eUid, _content_type_uid: cUid }];
    void bundle.field.setData(payload);
  };

  return (
    <div className={`${fieldShell} space-y-2`}>
      <p className="text-[11px] leading-snug text-zinc-600">
        Stores{" "}
        <code className="rounded bg-zinc-100 px-0.5">[{`{ uid, _content_type_uid }`}]</code>
        . Use{" "}
        <code className="rounded bg-zinc-100 px-0.5">?content_types=a,b</code>{" "}
        to mirror multi-type reference allowlists (similar to marketplace reference
        apps).
      </p>
      <input
        type="text"
        className={inputClass}
        placeholder="Entry UID (blt…)"
        value={entryUid}
        onChange={(e) => setEntryUid(e.target.value)}
      />
      {singleCt ? (
        <p className="text-[11px] text-zinc-600">
          Content type: <code className="font-mono">{singleCt}</code>
        </p>
      ) : contentTypeUids.length > 1 ? (
        <select
          className={inputClass}
          value={ctUid}
          onChange={(e) => setCtUid(e.target.value)}
        >
          <option value="">Content type…</option>
          {contentTypeUids.map((uid) => (
            <option key={uid} value={uid}>
              {uid}
            </option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          className={inputClass}
          placeholder="Content type UID"
          value={ctUid}
          onChange={(e) => setCtUid(e.target.value)}
        />
      )}
      <button
        type="button"
        className="rounded border border-[#dfe2e5] bg-white px-2 py-1 text-xs text-[#333] hover:bg-zinc-50"
        onClick={() => void save()}
      >
        Validate &amp; save to field
      </button>
      {hint ? <p className="text-[11px] text-amber-700">{hint}</p> : null}
    </div>
  );
}
