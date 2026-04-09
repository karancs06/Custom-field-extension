"use client";

import { useEffect, useRef } from "react";

import { useCustomField } from "@/context/CustomFieldContext";

import { fieldShell, inputClass } from "./styles";

export function TextField() {
  const { bundle } = useCustomField();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!bundle) return;
    const { field } = bundle;
    const initial = field.getData();
    const str = initial == null ? "" : String(initial);
    if (inputRef.current) inputRef.current.value = str;

    field.onChange?.((data) => {
      if (!inputRef.current) return;
      inputRef.current.value = data == null ? "" : String(data);
    });
  }, [bundle]);

  if (!bundle) return null;

  return (
    <div className={fieldShell}>
      <input
        ref={inputRef}
        type="text"
        className={inputClass}
        placeholder="Enter value…"
        onInput={() => {
          const el = inputRef.current;
          if (!el) return;
          void bundle.field.setData(el.value);
        }}
      />
    </div>
  );
}
