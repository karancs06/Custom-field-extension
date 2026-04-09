"use client";

import { useEffect, useRef } from "react";

import { useCustomField } from "@/context/CustomFieldContext";

import { fieldShell } from "./styles";

export function BooleanField() {
  const { bundle } = useCustomField();
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!bundle) return;
    const { field } = bundle;
    const v = field.getData();
    const checked = v === true || v === "true";
    if (ref.current) ref.current.checked = checked;

    field.onChange?.((data) => {
      if (!ref.current) return;
      ref.current.checked = data === true || data === "true";
    });
  }, [bundle]);

  if (!bundle) return null;

  return (
    <div className={`${fieldShell} flex items-center gap-2`}>
      <input
        ref={ref}
        type="checkbox"
        className="h-4 w-4 rounded border border-[#dfe2e5] text-blue-600"
        onChange={(e) => {
          void bundle.field.setData(e.target.checked);
        }}
      />
      <span className="text-xs text-[#333]">Enabled</span>
    </div>
  );
}
