"use client";

import { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { setProductAsync } from "@/state/product/productSlice";
import { AppDispatch, RootState } from "@/state/store";

import { ProductCard } from "../productCard/productCard";

import { CLASSNAME } from "./classname";

export const Cards = () => {
  const products = useSelector((state: RootState) => state.product.products);
  const dispatch = useDispatch<AppDispatch>();

  const [sortType, setSortType] = useState<"alphabet" | "count">("alphabet");

  useEffect(() => {
    dispatch(setProductAsync());
  }, [dispatch]);

  const sortedProducts = useMemo(() => {
    const sorted = [...products].sort((a, b) => {
      const nameCompare = a.name.localeCompare(b.name);
      if (nameCompare !== 0) return nameCompare;

      return (a.count || 0) - (b.count || 0);
    });

    if (sortType === "count") {
      return sorted.sort((a, b) => b.count - a.count);
    }

    return sorted;
  }, [products, sortType]);

  return (
    <div>
      <div className={CLASSNAME.WRAPPER}>
        <label className={CLASSNAME.LABEL}>Sort by:</label>
        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value as "alphabet" | "count")}
          className={CLASSNAME.SELECT}
        >
          <option value="alphabet">Alphabetically</option>
          <option value="count">Count</option>
        </select>
      </div>

      <div className={CLASSNAME.CONTAINER}>
        {sortedProducts.map(
          ({ id, imageUrl, name, count, size, weight }, i) => (
            <ProductCard
              id={Number(id)}
              imageUrl={imageUrl}
              name={name}
              weight={weight}
              count={count}
              size={size}
              key={i}
            />
          )
        )}
      </div>
    </div>
  );
};
