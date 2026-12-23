"use client";

import { useMemo, useState } from "react";
import type { Community } from "@/types/model";
import type { CatalogModel } from "@/lib/models/catalog";
import { ModelTile } from "./model-tile";
import { cn } from "@/lib/utils";

type CommunityFilter = Community | "all";

const COMMUNITY_OPTIONS: { value: CommunityFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "labelle", label: "LaBelle" },
  { value: "lehigh-acres", label: "Lehigh Acres" },
];

const BEDROOM_OPTIONS = [
  { value: 0, label: "Any" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
];

interface FilterGroupProps<T extends string | number> {
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

function FilterGroup<T extends string | number>({
  legend,
  options,
  value,
  onChange,
}: FilterGroupProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold text-slate-700">{legend}</legend>
      <div className="flex gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={cn(
              "min-h-11 cursor-pointer whitespace-nowrap rounded-lg border px-4 text-sm font-semibold transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090040] focus-visible:ring-offset-2",
              option.value === value
                ? "border-[#090040] bg-[#090040] text-white"
                : "border-slate-300 bg-white text-slate-700 hover:border-[#090040]"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ModelsBrowser({ models }: { models: CatalogModel[] }) {
  const [community, setCommunity] = useState<CommunityFilter>("all");
  const [bedrooms, setBedrooms] = useState(0);

  const visible = useMemo(
    () =>
      models.filter(
        (model) =>
          (community === "all" ||
            model.prices.some((item) => item.community === community)) &&
          (bedrooms === 0 || Number(model.bedrooms) === bedrooms)
      ),
    [models, community, bedrooms]
  );

  const reset = () => {
    setCommunity("all");
    setBedrooms(0);
  };

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:flex-wrap sm:items-end sm:gap-10">
        <FilterGroup
          legend="Community"
          options={COMMUNITY_OPTIONS}
          value={community}
          onChange={setCommunity}
        />
        <FilterGroup
          legend="Bedrooms"
          options={BEDROOM_OPTIONS}
          value={bedrooms}
          onChange={setBedrooms}
        />
        <p className="text-sm text-slate-600 sm:ml-auto sm:pb-3" aria-live="polite">
          {visible.length} {visible.length === 1 ? "floor plan" : "floor plans"}, lowest price first
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-slate-700">
            We don&apos;t have a floor plan with that combination.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 min-h-11 cursor-pointer rounded-lg border border-[#090040] px-5 text-sm font-semibold text-[#090040] hover:bg-[#090040]/5"
          >
            Show all floor plans
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((model, index) => (
            <li key={model.key}>
              <ModelTile
                model={model}
                priority={index === 0}
                price={
                  community === "all"
                    ? undefined
                    : model.prices.find((item) => item.community === community)?.price
                }
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
