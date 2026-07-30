import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, getType } from "@/registry/assets";
import { AssetWorkspace } from "./AssetWorkspace";

export default async function TypePage({
  params,
}: {
  params: Promise<{ category: string; type: string }>;
}) {
  const { category: categorySlug, type: typeSlug } = await params;
  const category = getCategory(categorySlug);
  const type = getType(categorySlug, typeSlug);
  if (!category || !type) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <nav className="text-sm text-black/40 mb-6">
        <Link href="/" className="hover:text-black/70">
          Inicio
        </Link>{" "}
        <span className="mx-1">/</span>{" "}
        <Link href={`/${category.slug}`} className="hover:text-black/70">
          {category.label}
        </Link>{" "}
        <span className="mx-1">/</span> {type.label}
      </nav>
      <AssetWorkspace categorySlug={category.slug} typeSlug={type.slug} />
    </div>
  );
}
