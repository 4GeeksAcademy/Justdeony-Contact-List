import { createContext, useContext, useReducer } from "react";
import storeReducer, { initialStore } from "../store";

// Create context
const StoreContext = createContext();


// Provider component
export const StoreProvider = ({ children }) => {
  const [store, dispatch] = useReducer(storeReducer, initialStore());
 
  return (
    <StoreContext.Provider value={{ store, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};

// Custom hook
export default function useGlobalReducer() {
  return useContext(StoreContext);
}
