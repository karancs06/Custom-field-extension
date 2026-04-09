"use client";

import ContentstackAppSDK from "@contentstack/app-sdk";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type FieldLike = {
  getData: (opts?: { resolved?: boolean }) => unknown;
  setData: (data: unknown) => Promise<unknown>;
  setFocus?: () => Promise<void>;
  onChange?: (callback: (data: unknown) => unknown) => void;
};

export type FrameLike = {
  enableAutoResizing: () => unknown;
  updateHeight?: (height?: number) => Promise<void>;
};

export type AppSdk = Awaited<ReturnType<typeof ContentstackAppSDK.init>>;

export type CustomFieldBundle = {
  field: FieldLike;
  frame: FrameLike;
  /** Current entry (sidebar/custom field context) */
  entry: unknown;
  /** Full UI location SDK — `stack`, `api`, etc. */
  sdk: AppSdk;
};

type Status = "loading" | "ready" | "no-location" | "error";

type Ctx = {
  status: Status;
  bundle: CustomFieldBundle | null;
};

const CustomFieldContext = createContext<Ctx | null>(null);

export function CustomFieldProvider({ children }: { children: ReactNode }) {
  const [ctx, setCtx] = useState<Ctx>({
    status: "loading",
    bundle: null,
  });

  useEffect(() => {
    let cancelled = false;

    ContentstackAppSDK.init()
      .then((sdk) => {
        if (cancelled) return;
        const raw = sdk.location.CustomField as {
          field: FieldLike;
          frame: FrameLike;
          entry: unknown;
        } | null;

        if (!raw) {
          setCtx({ status: "no-location", bundle: null });
          return;
        }

        raw.frame.enableAutoResizing();
        void sdk.setReady();

        setCtx({
          status: "ready",
          bundle: {
            field: raw.field,
            frame: raw.frame,
            entry: raw.entry,
            sdk,
          },
        });
      })
      .catch(() => {
        if (cancelled) return;
        setCtx({ status: "error", bundle: null });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => ctx, [ctx]);

  return (
    <CustomFieldContext.Provider value={value}>
      {children}
    </CustomFieldContext.Provider>
  );
}

export function useCustomField() {
  const v = useContext(CustomFieldContext);
  if (!v) {
    throw new Error("useCustomField must be used inside CustomFieldProvider");
  }
  return v;
}
