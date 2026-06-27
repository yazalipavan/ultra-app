import AccordianContextProvider from "./AccordianContext/AccordianContext";
interface IAccordianProps {
  allowMultiple?: boolean;
  value?: string[];
  defaultValue?: string[];
  handleChange?: (value: string[]) => void;
  children: React.ReactNode;
}

export default function Accordian(props: IAccordianProps) {
  const { children, ...rest } = props;
  return (
    <AccordianContextProvider value={rest}>{children}</AccordianContextProvider>
  );
}
