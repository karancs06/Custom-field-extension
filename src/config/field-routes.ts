export type FieldSegment =
  | "text"
  | "boolean"
  | "number"
  | "date"
  | "json"
  | "file"
  | "reference";

export type FieldRouteInfo = {
  segment: FieldSegment;
  path: string;
  title: string;
  short: string;
  queryHint?: string;
};

/** Documented routes for the landing page and Contentstack custom-field URLs */
export const FIELD_ROUTES: FieldRouteInfo[] = [
  {
    segment: "text",
    path: "/text",
    title: "Single-line text",
    short: "Plain text; maps to a Text custom field (or compatible).",
  },
  {
    segment: "boolean",
    path: "/boolean",
    title: "Boolean",
    short: "Checkbox bound to true/false.",
  },
  {
    segment: "number",
    path: "/number",
    title: "Number",
    short: "Numeric input; stores a number (or empty).",
  },
  {
    segment: "date",
    path: "/date",
    title: "Date / time",
    short: "Uses datetime-local; stores ISO 8601 strings.",
  },
  {
    segment: "json",
    path: "/json",
    title: "JSON",
    short: "Textarea with JSON validation before saving to the field.",
  },
  {
    segment: "file",
    path: "/file",
    title: "File (asset)",
    short:
      "Asset UID(s). Optional MIME allowlist via query string (see below).",
    queryHint:
      "?accept=image/png,image/jpeg or ?accept=image/* — validates picked UID against asset content type.",
  },
  {
    segment: "reference",
    path: "/reference",
    title: "Reference (entry)",
    short:
      "Entry UID + content type UID, stored in the modern reference shape. Optional allowlist of content types.",
    queryHint:
      "?content_types=blog,page — same idea as multi-type reference fields (e.g. marketplace patterns); narrows the CT picker.",
  },
];
