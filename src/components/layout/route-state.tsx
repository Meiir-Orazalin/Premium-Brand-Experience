"use client";
import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/locales";
interface Value {
  locale: Locale;
  missing: string;
  error: string;
  retry: string;
  home: string;
  loading: string;
}
const Context = createContext<Value | null>(null);
export function RouteStateProvider({
  value,
  children,
}: {
  value: Value;
  children: ReactNode;
}) {
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useRouteState() {
  const state = useContext(Context);
  if (!state) throw new Error("Locale layout required");
  return state;
}
