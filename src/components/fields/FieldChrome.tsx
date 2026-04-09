"use client";

import type { ReactNode } from "react";

import { useCustomField } from "@/context/CustomFieldContext";

export function FieldChrome({ children }: { children: ReactNode }) {
  const { status } = useCustomField();

  if (status === "loading") {
    return (
      <div className="p-1.5 text-xs text-zinc-500">Loading Contentstack…</div>
    );
  }

  if (status === "no-location") {
    return (
      <div className="space-y-1 p-1.5 text-xs text-zinc-600">
        <p>
          Connect from the Contentstack entry editor: this page must load inside
          a Custom Field iframe.
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="p-1.5 text-xs text-red-600">
        Could not initialize the app SDK. Open inside the entry editor.
      </div>
    );
  }

  return <>{children}</>;
}
