import { CLASSNAME } from "./classname";
import { buttonProps } from "./type";

export const Button = ({
  children,
  type,
  variation,
  click,
  rootClass,
}: buttonProps) => {
  let style = "";
  if (variation === "add") {
    style = CLASSNAME.ADD;
  } else if (variation === "delete") {
    style = CLASSNAME.DELETE;
  } else if (variation === "reset") {
    style = CLASSNAME.RESET;
  } else if (variation === "edit") {
    style = CLASSNAME.EDIT;
  }

  return (
    <button type={type} className={style + rootClass} onClick={click}>
      {children}
    </button>
  );
};
