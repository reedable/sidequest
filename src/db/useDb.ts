import { createContext, useContext } from "react";
import type { Database } from "sql.js";

interface DbContextValue {
  db: Database | null;
  ready: boolean;
}

export const DbContext = createContext<DbContextValue>({
  db: null,
  ready: false,
});

export function useDb() {
  return useContext(DbContext);
}
