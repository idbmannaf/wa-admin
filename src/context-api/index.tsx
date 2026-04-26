import { createContext } from "react";
import { LayoutContextType } from "./type";

export const ContextApi = createContext<LayoutContextType | null>(null);
