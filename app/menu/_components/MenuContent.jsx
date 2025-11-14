"use client";

import { useState } from "react";

import MenuCard from "@/components/MenuCard";
import FilterButton from "./FilterButton";
import Button from "@/components/Button";

import items from "@/data/items.json";

const categories = ["pizza", "burger", "sandwich"];

function MenuContent() {
  const [filters, setFilters] = useState({
    categories: [],
    featured: false,
  });

  const filteredMenu = items.filter((item) => {
    const categoryMatch =
      filters.categories.length === 0 ||
      filters.categories.includes(item.category);

    const featuredMatch = !filters.featured || item.featured === true;

    return categoryMatch && featuredMatch;
  });

  const toggleCategory = (category) => {
    setFilters((prev) => {
      const isSelected = prev.categories.includes(category);

      const newCategories = isSelected
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category];

      return { ...prev, categories: newCategories };
    });
  };

  return (
    <section className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap justify-center relative">
        <aside
          className={`sm:max-w-3xs max-w-2xs w-full sm:h-screen sm:px-6 py-6 sm:border-r max-sm:border-b border-foreground/30 flex flex-1 flex-col sm:gap-6 gap-4 transition duration-300 ease-out sm:sticky top-12 left-0`}
        >
          <h4 className="text-primary">Apply Filters</h4>

          <div className="flex sm:flex-col sm:gap-2 gap-4 items-start">
            {categories.map((category, index) => (
              <FilterButton
                key={index}
                onClick={() => toggleCategory(category)}
                selected={filters.categories.includes(category)}
                className="capitalize"
              >
                {category}
              </FilterButton>
            ))}
          </div>

          <FilterButton
            onClick={() =>
              setFilters((prev) => ({
                ...prev,
                featured: filters.featured ? false : true,
              }))
            }
            selected={filters.featured}
          >
            Featured Only
          </FilterButton>
        </aside>

        <div className="flex-1 flex flex-wrap items-start justify-center sm:gap-4 gap-6 py-6 sm:px-4 ">
          {filteredMenu.map(({ id, item, variants, image }) => (
            <MenuCard
              key={id}
              itemName={item}
              variants={variants}
              imageUrl={image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MenuContent;
