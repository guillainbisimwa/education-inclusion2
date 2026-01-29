import { createContext, useState } from "react";

export const Contexct = createContext();

export const AppContext = ({ children }) => {
  const [sidebox, setSidebox] = useState(false);
  const [model, setModel] = useState(false);
  return <Contexct.Provider value={{ sidebox, setSidebox, model, setModel }}>{children}</Contexct.Provider>;
};
