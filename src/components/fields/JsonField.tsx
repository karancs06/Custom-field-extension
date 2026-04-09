"use client";

import { useEffect, useRef, useState } from "react";

import { useCustomField } from "@/context/CustomFieldContext";

import { fieldShell, textareaClass } from "./styles";

function stringify(v: unknown): string {
  try {
    return JSON.stringify(v ?? {}, null, 2);
  } catch {
    return "{}";
  }
}

export function JsonField() {
  const { bundle } = useCustomField();
  const taRef = useRef<HTMLTextAreaElement>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!bundle) return;
    const { field, frame } = bundle;
    const v = field.getData();
    const text = stringify(v);
    if (taRef.current) taRef.current.value = text;
    void frame.updateHeight?.(320);

    field.onChange?.((data) => {
      if (!taRef.current) return;
      taRef.current.value = stringify(data);
    });
  }, [bundle]);

  if (!bundle) return null;

  const push = () => {
    const el = taRef.current;
    if (!el) return;
    try {
      const parsed = JSON.parse(el.value || "{}") as unknown;
      setErr(null);
      void bundle.field.setData(parsed);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  return (
    <div className={`${fieldShell} space-y-1`}>
      <textarea
        ref={taRef}
        className={`${textareaClass} ${err ? "border-red-400" : ""}`}
        spellCheck={false}
        onBlur={push}
        onChange={() => setErr(null)}
      />
      {err ? (
        <p className="text-xs text-red-600">{err}</p>
      ) : (
        <p className="text-[11px] text-zinc-500">
          Blur or fix JSON to save. Invalid JSON is not written to the field.
        </p>
      )}
    </div>
  );
}
