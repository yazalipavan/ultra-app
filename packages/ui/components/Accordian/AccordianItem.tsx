import { createContext, useContext } from "react";

export const context = createContext({});

export const useAccordianItemContext = () => useContext(context);

function AccordianItem({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <context.Provider value={id}>
      <div style={{ border: "1px solid #dddd", marginBottom: "8px" }}>
        {children}
      </div>
    </context.Provider>
  );
}

export default AccordianItem;
