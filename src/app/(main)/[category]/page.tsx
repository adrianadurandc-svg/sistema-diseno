import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory } from "@/registry/assets";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <nav className="text-sm text-black/40 mb-4">
        <Link href="/" className="hover:text-black/70">
          Inicio
        </Link>{" "}
        <span className="mx-1">/</span> {category.label}
      </nav>
      <h1 className="text-3xl font-extrabold" style={{ fontFamily: "var(--font-heading)" }}>
        {category.label}
      </h1>
      <p className="mt-2 text-black/50 max-w-xl">{category.description}</p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {category.types.map((type) => (
          <Link
            key={type.slug}
            href={`/${category.slug}/${type.slug}`}
            className="card p-6 flex flex-col gap-2 hover:border-black/20 transition-colors"
          >
            <span className="text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
              {type.label}
            </span>
            <span className="text-sm text-black/55">{type.description}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
