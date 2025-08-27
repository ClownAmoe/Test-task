export type buttonProps = {
  children: React.ReactNode;
  type: "submit" | "reset" | "button";
  variation: "add" | "delete" | "reset" | "edit";
  click: (e: React.MouseEvent<HTMLButtonElement>) => void;
  rootClass?: string;
};
