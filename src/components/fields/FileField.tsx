"use client";

import { useEffect, useRef, useState } from "react";

import { useCustomField } from "@/context/CustomFieldContext";
import { mimeMatches } from "@/lib/mime-match";

import { fieldShell, inputClass } from "./styles";

type Props = {
  /** MIME patterns, e.g. image/png, image/* — empty = any */
  acceptPatterns: string[];
};

type AssetFetch = {
  title?: string;
  content_type?: string;
};

async function fetchAssetMeta(
  sdk: { stack: unknown },
  uid: string,
): Promise<AssetFetch | null> {
  const stack = sdk.stack as {
    Asset: (u: string) => {
      only: (...keys: string[]) => { fetch: () => Promise<AssetFetch> };
    };
  };
  try {
    return await stack.Asset(uid).only("BASE", "content_type", "title").fetch();
  } catch {
    return null;
  }
}

export function FileField({ acceptPatterns }: Props) {
  const { bundle } = useCustomField();
  const inputRef = useRef<HTMLInputElement>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [resolved, setResolved] = useState<string | null>(null);

  useEffect(() => {
    if (!bundle) return;
    const { field } = bundle;
    const v = field.getData();
    const str = Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v);
    if (inputRef.current) inputRef.current.value = str;

    field.onChange?.((data) => {
      if (!inputRef.current) return;
      const s = Array.isArray(data)
        ? data.join(", ")
        : data == null
          ? ""
          : String(data);
      inputRef.current.value = s;
    });
  }, [bundle]);

  if (!bundle) return null;

  const validateAndSet = async (raw: string) => {
    const parts = raw
      .split(/[,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) {
      setHint(null);
      setResolved(null);
      void bundle.field.setData("");
      return;
    }

    if (acceptPatterns.length > 0) {
      for (const uid of parts) {
        const meta = await fetchAssetMeta(bundle.sdk, uid);
        const mime = meta?.content_type ?? "";
        if (!meta) {
          setResolved(null);
          setHint(`Could not load asset ${uid}. Check the UID.`);
          return;
        }
        if (!mimeMatches(mime, acceptPatterns)) {
          setResolved(null);
          setHint(
            `Asset "${meta.title ?? uid}" has type ${mime || "unknown"}, which is not allowed (${acceptPatterns.join(", ")}).`,
          );
          return;
        }
      }
    }

    const firstMeta = await fetchAssetMeta(bundle.sdk, parts[0]);
    setResolved(
      firstMeta
        ? [firstMeta.title, firstMeta.content_type].filter(Boolean).join(" · ")
        : null,
    );
    setHint(null);
    const value = parts.length === 1 ? parts[0] : parts;
    void bundle.field.setData(value);
  };

  return (
    <div className={`${fieldShell} space-y-1`}>
      {acceptPatterns.length > 0 ? (
        <p className="text-[11px] leading-snug text-zinc-600">
          Allowed MIME patterns: {acceptPatterns.join(", ")}
        </p>
      ) : (
        <p className="text-[11px] text-zinc-500">
          Any asset UID. Use comma-separated UIDs for multi-file fields.
        </p>
      )}
      <input
        ref={inputRef}
        type="text"
        className={inputClass}
        placeholder="blt… asset UID"
        onBlur={(e) => void validateAndSet(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") void validateAndSet(e.currentTarget.value);
        }}
      />
      {resolved ? (
        <p className="text-[11px] text-zinc-600">Resolved: {resolved}</p>
      ) : null}
      {hint ? <p className="text-[11px] text-amber-700">{hint}</p> : null}
    </div>
  );
}
