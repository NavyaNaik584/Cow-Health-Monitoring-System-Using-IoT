
import { createContext, useState, useContext,} from "react";

const CattleContext = createContext();

export function CattleProvider({ children }) {
  const [cows, setCows] = useState([
    { id: 1, name: "Lakshmi", age: 4, breed: "Gir", lastCheckup: "2025-08-25", temp: 38.6, heart: 74 },
  ]);

  return (
    <CattleContext.Provider value={{ cows, setCows }}>
      {children}
    </CattleContext.Provider>
  );
}

export function useCattle() {
  const context = useContext(CattleContext);
  if (!context) {
    throw new Error("useCattle must be used within a CattleProvider");
  }
  return context;
}