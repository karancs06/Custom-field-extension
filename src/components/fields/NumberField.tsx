"use client";

import { useEffect, useRef } from "react";

import { useCustomField } from "@/context/CustomFieldContext";

import { fieldShell, inputClass } from "./styles";

export function NumberField() {
  const { bundle } = useCustomField();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!bundle) return;
    const { field } = bundle;
    const v = field.getData();
    if (inputRef.current) {
      if (v === null || v === undefined || v === "") {
        inputRef.current.value = "";
      } else {
        inputRef.current.value = String(v);
      }
    }

    field.onChange?.((data) => {
      if (!inputRef.current) return;
      if (data === null || data === undefined || data === "") {
        inputRef.current.value = "";
      } else {
        inputRef.current.value = String(data);
      }
    });
  }, [bundle]);

  if (!bundle) return null;

  return (
    <div className={fieldShell}>
      <input
        ref={inputRef}
        type="number"
        className={inputClass}
        placeholder="0"
        onInput={() => {
          const el = inputRef.current;
          if (!el) return;
          const raw = el.value.trim();
          if (raw === "") {
            void bundle.field.setData(null);
            return;
          }
          const n = Number(raw);
          if (!Number.isNaN(n)) void bundle.field.setData(n);
        }}
      />
    </div>
  );
}
