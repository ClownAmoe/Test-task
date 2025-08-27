import { CLASSNAME } from "./classname";
import { inputProps } from "./type";

export const Input = ({ value, type, placeholder, change }: inputProps) => {
  return (
    <input
      type={type}
      placeholder={String(placeholder)}
      onChange={change}
      value={value}
      className={CLASSNAME.INPUT}
    />
  );
};
