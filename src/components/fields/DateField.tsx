"use client";

import { useEffect, useRef } from "react";

import { useCustomField } from "@/context/CustomFieldContext";

import { fieldShell, inputClass } from "./styles";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function isoToDatetimeLocalValue(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function DateField() {
  const { bundle } = useCustomField();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!bundle) return;
    const { field } = bundle;
    const v = field.getData();
    const str =
      typeof v === "string" ? isoToDatetimeLocalValue(v) : "";
    if (inputRef.current) inputRef.current.value = str;

    field.onChange?.((data) => {
      if (!inputRef.current) return;
      const s =
        typeof data === "string" ? isoToDatetimeLocalValue(data) : "";
      inputRef.current.value = s;
    });
  }, [bundle]);

  if (!bundle) return null;

  return (
    <div className={fieldShell}>
      <input
        ref={inputRef}
        type="datetime-local"
        className={inputClass}
        onChange={() => {
          const el = inputRef.current;
          if (!el) return;
          const raw = el.value;
          if (!raw) {
            void bundle.field.setData("");
            return;
          }
          void bundle.field.setData(new Date(raw).toISOString());
        }}
      />
    </div>
  );
}
