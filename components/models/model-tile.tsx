import Image from "next/image";
import Link from "next/link";
import type { CatalogModel } from "@/lib/models/catalog";

interface ModelTileProps {
  model: CatalogModel;
  /** Price to show. Defaults to the lowest price across communities. */
  price?: string;
  sizes?: string;
  priority?: boolean;
}

/** Floor plan card. The whole card is one link, so it is easy to tap. */
export function ModelTile({
  model,
  price,
  sizes = "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw",
  priority = false,
}: ModelTileProps) {
  const showsRange = !price && model.prices.length > 1;
  const specs = [
    `${model.bedrooms} bed${model.dens ? ` + ${model.dens} dens` : ""}`,
    `${model.bathrooms} bath`,
    `${model.sqft} sq ft`,
  ];

  return (
    <Link
      href={`/models/${model.key}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090040] focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={model.image}
          alt={`Front exterior of the ${model.name} home`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-[center_65%]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3
            className="text-xl font-semibold text-[#090040]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {model.name}
          </h3>
          <p className="shrink-0 font-numeric text-lg font-semibold text-[#090040]">
            {showsRange && (
              <span className="mr-1 text-sm font-normal text-slate-600">From</span>
            )}
            {price ?? model.priceFrom}
          </p>
        </div>
        <p className="mt-2 font-numeric text-sm text-slate-700">{specs.join(" · ")}</p>
        <p className="mt-1 text-sm text-slate-600">
          {model.prices.map((item) => item.name).join(" and ")}
        </p>
        <span className="mt-4 text-sm font-semibold text-[#090040] underline-offset-4 group-hover:underline">
          See the {model.name}
        </span>
      </div>
    </Link>
  );
}
