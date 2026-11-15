"use client"

import * as React from "react"

import { getDict, type Lang } from "@/lib/i18n"

const LangContext = React.createContext<Lang>("en")

export function LangProvider({
  lang,
  children,
}: {
  lang: Lang
  children: React.ReactNode
}) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export function useLang() {
  return React.useContext(LangContext)
}

export function useT() {
  return getDict(useLang())
}
