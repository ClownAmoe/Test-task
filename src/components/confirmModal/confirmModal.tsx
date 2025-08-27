import { useDispatch } from "react-redux";

import { Button } from "../button/button";

import { AppDispatch } from "@/state/store";
import { delProduct } from "@/state/product/productSlice";
import { CLASSNAME } from "./classname";

export const ConfirmModal = ({
  id,
  close,
}: {
  id: number;
  close: () => void;
}) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = async () => {
    await dispatch(delProduct(id));
  };

  return (
    <div className={CLASSNAME.WRAPPER}>
      <div className="w-1/3">
        <Button
          type={"submit"}
          variation={"delete"}
          click={() => handleDelete()}
        >
          Delete
        </Button>
      </div>
      <div className="w-1/3">
        <Button type={"button"} variation={"reset"} click={close}>
          Cancel
        </Button>
      </div>
    </div>
  );
};
