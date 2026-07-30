import Link from "next/link";
import { categories } from "@/registry/assets";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="text-3xl font-extrabold text-black/90" style={{ fontFamily: "var(--font-heading)" }}>
        ¿Qué pieza vamos a crear hoy?
      </h1>
      <p className="mt-2 text-black/50 max-w-xl">
        Elige una categoría para ver las opciones disponibles. Cada pieza sale con el diseño real de tu marca.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/${category.slug}`}
            className="card p-6 flex flex-col gap-2 hover:border-black/20 transition-colors"
          >
            <span className="text-xs font-bold uppercase tracking-wide text-black/40">
              {category.types.length} {category.types.length === 1 ? "opción" : "opciones"}
            </span>
            <span className="text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
              {category.label}
            </span>
            <span className="text-sm text-black/55">{category.description}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
