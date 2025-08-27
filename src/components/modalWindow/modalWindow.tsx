import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { Input } from "../input/input";
import { Button } from "../button/button";

import { addProduct } from "@/state/product/productSlice";
import { RootState } from "@/state/store";
import { CLASSNAME } from "./classname";

export const ModalWindow = ({ close }: { close: () => void }) => {
  const [img, setImg] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [count, setCount] = useState<number>(0);
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [weight, setWeight] = useState<string>("");

  const comments: number[] = [];

  const products = useSelector((state: RootState) => state.product.products);
  const dispatch = useDispatch();

  console.log("products: " + products);

  const id =
    products.length > 0
      ? Math.max(...products.map((product) => Number(product.id))) + 1
      : 1;

  const inputsValues = [
    {
      value: img,
      type: "text",
      placeholder: "ImageUrl",
      change: (e: any) => setImg(e.target.value),
    },
    {
      value: name,
      type: "text",
      placeholder: "Name",
      change: (e: any) => setName(e.target.value),
    },
    {
      value: count,
      type: "number",
      placeholder: "Count",
      change: (e: any) => setCount(e.target.value),
    },
    {
      value: width,
      type: "number",
      placeholder: "Width",
      change: (e: any) => setWidth(e.target.value),
    },
    {
      value: height,
      type: "number",
      placeholder: "Height",
      change: (e: any) => setHeight(e.target.value),
    },
    {
      value: weight,
      type: "text",
      placeholder: "Weight",
      change: (e: any) => setWeight(e.target.value),
    },
  ];

  const newItem = {
    id: String(id),
    imageUrl: img,
    name: name,
    count: count,
    size: {
      width: width,
      height: height,
    },
    weight: weight,
    comments: comments,
  };

  console.log(newItem);

  const handleConfirm = async () => {
    if (img && name && count && width && height && weight) {
      await dispatch(addProduct(newItem) as any);
      close();
    } else {
      alert("Every input should have value");
    }
  };

  return (
    <div className={CLASSNAME.WRAPPER}>
      <h1 className={CLASSNAME.TITLE}>Add new product</h1>
      <div className={CLASSNAME.CONTAINER}>
        {inputsValues.map(({ value, type, placeholder, change }, i) => (
          <Input
            value={type === "number" && value === 0 ? "" : value}
            type={type}
            placeholder={placeholder}
            change={change}
            key={i}
          />
        ))}
      </div>
      <div className={CLASSNAME.BUTTONS}>
        <div className="w-1/3">
          <Button
            type={"submit"}
            variation={"add"}
            click={() => handleConfirm()}
          >
            Confirm
          </Button>
        </div>
        <div className="w-1/3">
          <Button type={"submit"} variation={"delete"} click={close}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};
