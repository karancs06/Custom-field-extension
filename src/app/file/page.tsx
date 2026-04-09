import { FieldEntry } from "@/components/field-kit/FieldEntry";
import { splitCommaParam } from "@/lib/field-query";

export default async function FileFieldPage({
  searchParams,
}: {
  searchParams: Promise<{ accept?: string }>;
}) {
  const sp = await searchParams;
  const fileAccept = splitCommaParam(sp.accept);
  return <FieldEntry segment="file" fileAccept={fileAccept} />;
}
