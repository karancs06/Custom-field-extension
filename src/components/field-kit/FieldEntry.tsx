"use client";

import dynamic from "next/dynamic";

import type { FieldAppRouterProps } from "@/components/field-kit/FieldAppRouter";

const FieldAppRouter = dynamic(
  () =>
    import("@/components/field-kit/FieldAppRouter").then(
      (m) => m.FieldAppRouter,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="p-1.5 text-xs text-zinc-500">Loading field…</div>
    ),
  },
);

export function FieldEntry(props: FieldAppRouterProps) {
  return <FieldAppRouter {...props} />;
}
