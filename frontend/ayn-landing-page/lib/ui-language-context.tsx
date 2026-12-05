"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

export type UiLanguage = "en" | "ar"

const STORAGE_KEY = "ayn-ui-language"

type UiLanguageContextValue = {
  language: UiLanguage
  isArabic: boolean
  setLanguage: (language: UiLanguage) => void
  toggleLanguage: () => void
}

const UiLanguageContext = createContext<UiLanguageContextValue | null>(null)

function applyLanguage(language: UiLanguage) {
  const isArabic = language === "ar"

  document.documentElement.lang = language
  document.documentElement.setAttribute("data-ui-language", language)
  document.documentElement.dir = isArabic ? "rtl" : "ltr"
}

function getInitialLanguage(): UiLanguage {
  if (typeof window === "undefined") return "en"

  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === "ar" || saved === "en") return saved

  return "en"
}

export function UiLanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<UiLanguage>("en")

  useEffect(() => {
    const initial = getInitialLanguage()
    setLanguageState(initial)
  }, [])

  useEffect(() => {
    applyLanguage(language)
  }, [language])

  const setLanguage = (nextLanguage: UiLanguage) => {
    setLanguageState(nextLanguage)
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage)
    }
  }

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en")
  }

  const value = useMemo(
    () => ({
      language,
      isArabic: language === "ar",
      setLanguage,
      toggleLanguage,
    }),
    [language, setLanguage, toggleLanguage],
  )

  return (
    <UiLanguageContext.Provider value={value}>
      {children}
    </UiLanguageContext.Provider>
  )
}

export function useUiLanguage() {
  const context = useContext(UiLanguageContext)
  if (!context) {
    throw new Error("useUiLanguage must be used within UiLanguageProvider")
  }
  return context
}
