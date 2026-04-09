import { FieldEntry } from "@/components/field-kit/FieldEntry";
import { splitCommaParam } from "@/lib/field-query";

export default async function ReferenceFieldPage({
  searchParams,
}: {
  searchParams: Promise<{ content_types?: string }>;
}) {
  const sp = await searchParams;
  const referenceContentTypes = splitCommaParam(sp.content_types);
  return (
    <FieldEntry
      segment="reference"
      referenceContentTypes={referenceContentTypes}
    />
  );
}
