import { useMemo, useState } from "react";

interface IAccordianContext {
  allowMultiple?: boolean;
  value?: string[];
  defaultValue?: string[];
  handleChange?: (value: string[]) => void;
}
const useAccordianContext = (props: IAccordianContext) => {
  const { allowMultiple, value, defaultValue, handleChange } = props;

  const [internalValue, setInternalValue] = useState(defaultValue || []);

  const isControlled = value !== undefined;

  const openItems = value ?? internalValue;

  const handleStateUpdate = (data: string[]) => {
    if (isControlled) {
      handleChange && handleChange(data);
    } else {
      setInternalValue(data);
    }
  };

  const toggleState = (id: string) => {
    if (allowMultiple) {
      if (openItems.includes(id)) {
        openItems.filter((item) => item !== id);
        handleStateUpdate(openItems);
      } else {
        handleStateUpdate([...openItems, id]);
      }
    } else {
      if (openItems.includes(id)) handleStateUpdate([]);
      else handleStateUpdate([id]);
    }
  };

  return useMemo(
    () => ({
      openItems,
      toggleState,
    }),
    [openItems],
  );
};

export default useAccordianContext;
