import { notFound } from "next/navigation";
import { getType } from "@/registry/assets";
import { getExportContent } from "@/lib/exportCache";

export const dynamic = "force-dynamic";

export default async function PrintPage({
  params,
}: {
  params: Promise<{ category: string; type: string; id: string }>;
}) {
  const { category, type: typeSlug, id } = await params;
  const type = getType(category, typeSlug);
  if (!type) notFound();

  const content = await getExportContent(id);
  if (!content) notFound();

  const Template = type.Template;
  return <Template content={content} scale={1} />;
}
