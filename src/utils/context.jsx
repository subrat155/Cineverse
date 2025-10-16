import { createContext, useState } from "react";

// Context for sharing filtered search data across the app
export const FilterDataContext = createContext(null);

export const FilterDataProvider = ({ children }) => {
  const [searchData, setSearchData] = useState([]);

  // Provide both the current data and a setter so consumers can read and update
  const value = { searchData, setSearchData };

  return (
    <FilterDataContext.Provider value={value}>
      {children}
    </FilterDataContext.Provider>
  );
};
