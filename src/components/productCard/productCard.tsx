"use client";

import Image from "next/image";
import Link from "next/link";

import { productCardProp } from "./type";
import { Button } from "../button/button";
import { useState } from "react";
import { ConfirmModal } from "../confirmModal/confirmModal";
import { CLASSNAME } from "./classname";

export const ProductCard = ({
  id,
  imageUrl,
  name,
  count,
  size,
  weight,
}: productCardProp) => {
  const [show, setShow] = useState<boolean>(false);
  return (
    <div className={CLASSNAME.WRAPPER}>
      {show && (
        <div className={CLASSNAME.MODAL_WRAPPER}>
          <ConfirmModal id={id} close={() => setShow(!show)} />
        </div>
      )}

      <div className={CLASSNAME.BUTTON_WRAPPER}>
        <Button
          type={"submit"}
          variation={"delete"}
          click={(e : any) => {
            e.stopPropagation(); 
            setShow(!show);
          }}
        >
          Delete
        </Button>
      </div>

      <Link href={`/products/${id}`}>
        <Image
          width={300}
          height={300}
          alt={name}
          src={imageUrl}
          className="rounded-lg cursor-pointer"
        />
        <div className={CLASSNAME.CONTAINER}>
          <h1>{name}</h1>
          <div className="flex">
            <p>{size.height}</p>x<p>{size.width}</p>
          </div>
          <p>{count} left</p>
          <p>{weight}</p>
        </div>
      </Link>
    </div>
  );
};
