"use client";

import type { FieldSegment } from "@/config/field-routes";

import { BooleanField } from "@/components/fields/BooleanField";
import { DateField } from "@/components/fields/DateField";
import { FieldChrome } from "@/components/fields/FieldChrome";
import { FileField } from "@/components/fields/FileField";
import { JsonField } from "@/components/fields/JsonField";
import { NumberField } from "@/components/fields/NumberField";
import { ReferenceField } from "@/components/fields/ReferenceField";
import { TextField } from "@/components/fields/TextField";
import { CustomFieldProvider } from "@/context/CustomFieldContext";

export type FieldAppRouterProps = {
  segment: FieldSegment;
  /** Parsed `accept` query for /file */
  fileAccept?: string[];
  /** Parsed `content_types` query for /reference */
  referenceContentTypes?: string[];
};

function FieldBody({
  segment,
  fileAccept = [],
  referenceContentTypes = [],
}: FieldAppRouterProps) {
  switch (segment) {
    case "text":
      return <TextField />;
    case "boolean":
      return <BooleanField />;
    case "number":
      return <NumberField />;
    case "date":
      return <DateField />;
    case "json":
      return <JsonField />;
    case "file":
      return <FileField acceptPatterns={fileAccept} />;
    case "reference":
      return (
        <ReferenceField contentTypeUids={referenceContentTypes} />
      );
    default:
      return null;
  }
}

export function FieldAppRouter(props: FieldAppRouterProps) {
  return (
    <CustomFieldProvider>
      <FieldChrome>
        <FieldBody {...props} />
      </FieldChrome>
    </CustomFieldProvider>
  );
}
