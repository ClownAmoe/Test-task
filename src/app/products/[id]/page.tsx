"use client";

import Image from "next/image";

import { use, useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import { AppDispatch, RootState } from "@/state/store";
import { setProductAsync, change } from "@/state/product/productSlice";

import { Input } from "@/components/input/input";
import { Button } from "@/components/button/button";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const dispatch = useDispatch<AppDispatch>();
  const product = useSelector((state: RootState) =>
    state.product.products.find((x) => x.id == id)
  );

  useEffect(() => {
    dispatch(setProductAsync());
  }, [dispatch]);

  const [isOnEditMode, setIsOnEditMode] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [count, setCount] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [weight, setWeight] = useState<string>("");

  useEffect(() => {
    if (product) {
      setName(product.name);
      setImageUrl(product.imageUrl);
      setCount(product.count || 0);
      setWidth(product.size?.width || 0);
      setHeight(product.size?.height || 0);
      setWeight(product.weight);
    }
  }, [product]);

  const inputsValues = useMemo(
    () => [
      {
        value: name,
        placeholder: "Name",
        type: "text",
        change: (e: any) => setName(e.target.value),
      },
      {
        value: imageUrl,
        placeholder: "Image URL",
        type: "text",
        change: (e: any) => setImageUrl(e.target.value),
      },
      {
        value: count,
        placeholder: "Count",
        type: "number",
        change: (e: any) => setCount(Number(e.target.value)),
      },
      {
        value: width,
        placeholder: "Width",
        type: "number",
        change: (e: any) => setWidth(Number(e.target.value)),
      },
      {
        value: height,
        placeholder: "Height",
        type: "number",
        change: (e: any) => setHeight(Number(e.target.value)),
      },
      {
        value: weight,
        placeholder: "Weight",
        type: "text",
        change: (e: any) => setWeight(e.target.value),
      },
    ],
    [name, imageUrl, count, width, height, weight]
  );

  const handleSave = () => {
    if (!product) return;

    const updatedProduct = {
      id: product.id,
      name,
      imageUrl,
      count,
      size: { width, height },
      weight,
      comments: product.comments,
    };

    setName(updatedProduct.name);
    setImageUrl(updatedProduct.imageUrl);
    setCount(updatedProduct.count);
    setWidth(updatedProduct.size.width);
    setHeight(updatedProduct.size.height);
    setWeight(updatedProduct.weight);

    dispatch(change(updatedProduct));
    setIsOnEditMode(false);
  };

  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center bg-amber-100 p-10">
      {product ? (
        <div className="relative  bg-pink-300 w-2/3 max-w-3xl p-6 rounded-xl ring-2 ring-sky-300 flex flex-col gap-6">
          <div className="absolute top-3 right-3">
            <Button
              type={"button"}
              variation={"edit"}
              click={() => setIsOnEditMode(!isOnEditMode)}
            >
              {isOnEditMode ? "Cancel Edit" : "Edit Product"}
            </Button>
          </div>

          {isOnEditMode && (
            <div className="w-1/2">
              <Button type={"button"} variation={"add"} click={handleSave}>
                Save
              </Button>
            </div>
          )}

          {isOnEditMode ? (
            <div className="flex flex-col gap-4">
              {inputsValues.map(({ value, placeholder, type, change }, i) => (
                <Input
                  key={i}
                  value={value}
                  type={type}
                  placeholder={placeholder}
                  change={change}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <Image
                src={product.imageUrl}
                alt={name}
                width={300}
                height={300}
                className="rounded-lg"
              />
              <h1 className="text-2xl font-bold">{name}</h1>
              <p>Count: {count}</p>
              <p>
                Size: {width} x {height}
              </p>
              <p>Weight: {weight}</p>
            </div>
          )}
        </div>
      ) : (
        <p className="text-xl text-red-600">Product not found</p>
      )}
    </div>
  );
}
