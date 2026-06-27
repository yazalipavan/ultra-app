import { createContext, useContext } from "react";
import useAccordianContext from "./useAccordianContext";

const AccordianContext = createContext({});

export const AccordianContextProvider = (props: any) => {
  const { children, ...rest } = props;

  const value = useAccordianContext(rest);

  return (
    <AccordianContext.Provider value={value}>
      {children}
    </AccordianContext.Provider>
  );
};

const useAccordianAppContext = () => {
  const context = useContext(AccordianContext);

  if (!context) {
    throw new Error(
      "useAccordianContext must be used within a AccordianContextProvider",
    );
  }
  return context;
};

export { useAccordianAppContext };
export default AccordianContextProvider;
