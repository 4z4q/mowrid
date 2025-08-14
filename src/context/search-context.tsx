"use client";

import { createContext, useContext, useState } from "react";

type SearchContextType = {
  input: string;
  setInput: (value: string) => void;
  select: string;
  setSelect: (value: string) => void;
};

const SearchContext = createContext<SearchContextType | null>(null);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [input, setInput] = useState("");
  const [select, setSelect] = useState("all");

  return (
    <SearchContext.Provider value={{ input, setInput, select, setSelect }}>
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("useSearch must be used within SearchProvider");
  return ctx;
};
