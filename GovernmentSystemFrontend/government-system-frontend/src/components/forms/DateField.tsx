import type { ComponentProps } from "react";
import { InputField } from "./InputField";

type DateFieldProps = Omit<ComponentProps<typeof InputField>, "type"> & {
  showTime?: boolean;
};

export const DateField = ({ showTime = false, ...props }: DateFieldProps) => {
  return <InputField type={showTime ? "datetime-local" : "date"} {...props} />;
};
