"use client"

import { useState } from "react"
import Link from "next/link"
import { Brain, ShieldCheck, TrendingUp } from "lucide-react"

import { api, ApiError } from "@/lib/api"
import { useUiLanguage } from "@/lib/ui-language-context"
import { authCopy } from "@/lib/i18n-auth"

const ROLES = ["STUDENT", "UNIVERSITY", "INSTITUTION", "TEACHER", "OTHER"] as const

const BULLET_ICONS = [ShieldCheck, Brain, TrendingUp]

/**
 * Sign in and sign up on the baseline auth surface: a dark split card, brand
 * panel on one side, form on the other. The form posts exactly what it always
 * posted (name, email, password, role) through the same api client, and keeps
 * the localised copy and the language toggle.
 */
export function AuthUI({ defaultMode = "signin" }: { defaultMode?: "signin" | "signup" }) {
  const { isArabic, toggleLanguage } = useUiLanguage()
  const t = authCopy(isArabic)
  const [isSignIn, setIsSignIn] = useState(defaultMode === "signin")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState("")

  // Upstream failures get a short, localised line. Raw upstream text never reaches the UI.
  const describeAuthError = (err: unknown, fallback: string) => {
    if (err instanceof ApiError) {
      if (err.status >= 500 || !err.message) return t.errService
      return err.message
    }
    if (err instanceof TypeError) return t.errService
    return err instanceof Error && err.message ? err.message : fallback
  }

  const onEmailSignIn = async (email: string, password: string) => {
    setError(null)
    setIsLoading(true)
    try {
      const response = await api.login(email, password)
      localStorage.setItem("access_token", response.access_token)
      localStorage.setItem("user", JSON.stringify(response.user))
      const redirectPath = sessionStorage.getItem("redirectAfterLogin")
      sessionStorage.removeItem("redirectAfterLogin")
      window.location.href = redirectPath || "/platform/dashboard"
    } catch (err) {
      setError(describeAuthError(err, t.errLogin))
      setIsLoading(false)
    }
  }

  const onEmailSignUp = async (name: string, email: string, password: string, chosenRole?: string) => {
    setError(null)
    setIsLoading(true)
    try {
      const response = await api.register({ name, email, password, role: chosenRole })
      localStorage.setItem("access_token", response.access_token)
      localStorage.setItem("user", JSON.stringify(response.user))
      window.location.href = "/onboarding"
    } catch (err) {
      setError(describeAuthError(err, t.errSignup))
      setIsLoading(false)
    }
  }

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isLoading) return
    const data = new FormData(event.currentTarget)
    const email = data.get("email") as string
    const password = data.get("password") as string
    if (!email || !password) return
    if (isSignIn) {
      onEmailSignIn(email, password)
      return
    }
    const name = data.get("name") as string
    if (!name) return
    onEmailSignUp(name, email, password, role || undefined)
  }

  const switchMode = () => {
    setError(null)
    setShowPassword(false)
    setRole("")
    setIsSignIn((v) => !v)
  }

  const proof = [
    { title: t.feat1Title, body: t.feat1Body },
    { title: t.feat2Title, body: t.feat2Body },
    { title: t.feat3Title, body: t.feat3Body },
  ]

  const fieldClass =
    "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[15px] text-white outline-none transition-colors placeholder:text-white/25 focus:border-primary/60 focus:bg-white/[0.06]"
  const labelClass = "mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55"

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="relative min-h-screen overflow-hidden bg-[#050810] text-white">
      {/* the same single accent the public site uses, kept faint on the dark ground */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[160px]" />
        <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-primary/[0.07] blur-[140px]" />
      </div>

      <header className="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-6 pt-7">
        <Link href="/" className="text-[1.35rem] font-bold leading-none tracking-[-0.04em] text-white">
          {isArabic ? "عين" : "Ayn"}
          <span className="text-primary">.</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            ← {t.backHome}
          </Link>
          <div className="flex items-center rounded-full border border-white/12 p-0.5" role="group" aria-label={isArabic ? "اللغة" : "Language"}>
            {(["EN", "AR"] as const).map((code) => {
              const on = code === "AR" ? isArabic : !isArabic
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    if (!on) toggleLanguage()
                  }}
                  className={
                    on
                      ? "rounded-full bg-white/12 px-2.5 py-1 text-[11px] font-semibold text-white"
                      : "rounded-full px-2.5 py-1 text-[11px] font-semibold text-white/45 hover:text-white/80"
                  }
                >
                  {code}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 md:py-14">
        <div className="grid overflow-hidden rounded-[26px] border border-white/10 bg-[#0a0e17] shadow-[0_40px_120px_-60px_rgba(0,0,0,0.9)] md:grid-cols-[1.02fr_1fr]">
          {/* Brand panel */}
          <aside className="hidden flex-col justify-center border-white/10 p-10 md:flex md:border-e">
            <p className="mb-8 text-[1.2rem] font-bold leading-none tracking-[-0.04em] text-white">
              {isArabic ? "عين" : "Ayn"}
            </p>
            <h2 className="mb-4 max-w-sm text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-white">
              {t.brandTitle}
            </h2>
            <p className="mb-8 max-w-sm text-[13.5px] leading-relaxed text-white/55">{t.brandSub}</p>
            <ul className="space-y-5">
              {proof.map((item, index) => {
                const Icon = BULLET_ICONS[index] ?? ShieldCheck
                return (
                  <li key={item.title} className="flex gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/[0.12] text-primary">
                      <Icon className="h-4 w-4" strokeWidth={1.7} />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-white">{item.title}</span>
                      <span className="mt-0.5 block text-[12.5px] leading-relaxed text-white/50">{item.body}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </aside>

          {/* Form panel */}
          <section className="flex flex-col justify-center p-6 sm:p-10">
            <div className="mb-7 text-center md:text-start">
              <h1 className="mb-2 text-balance text-2xl font-semibold tracking-[-0.02em] text-white">
                {isSignIn ? t.signInTitle : t.signUpTitle}
              </h1>
              <p className="text-[13px] text-white/50">{isSignIn ? t.signInSub : t.signUpSub}</p>
            </div>

            {error ? (
              <div
                id="auth-form-error"
                role="alert"
                className="mb-5 rounded-xl border border-rose-400/25 bg-rose-500/[0.08] px-4 py-3"
              >
                <p className="text-[12px] font-semibold text-rose-200">
                  {isSignIn
                    ? isArabic
                      ? "تعذّر تسجيل الدخول"
                      : "Could not sign in"
                    : isArabic
                      ? "تعذّر إنشاء الحساب"
                      : "Could not create the account"}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-rose-100/80">{error}</p>
              </div>
            ) : null}

            <form onSubmit={onSubmit} autoComplete="on" aria-describedby={error ? "auth-form-error" : undefined} className="space-y-4">
              {!isSignIn && (
                <div>
                  <label className={labelClass} htmlFor="auth-name">
                    {t.fullName}
                  </label>
                  <input id="auth-name" name="name" type="text" required autoComplete="name" className={fieldClass} />
                </div>
              )}

              <div>
                <label className={labelClass} htmlFor="auth-email">
                  {t.email}
                </label>
                <input id="auth-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
              </div>

              <div>
                <div className="mb-2 flex items-baseline justify-between">
                  <label className={`${labelClass} mb-0`} htmlFor="auth-password">
                    {t.password}
                  </label>
                  <button
                    type="button"
                    className="text-[11px] font-semibold text-primary/80 transition-colors hover:text-primary"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? t.hidePassword : t.showPassword}
                  </button>
                </div>
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={isSignIn ? undefined : 8}
                  autoComplete={isSignIn ? "current-password" : "new-password"}
                  className={fieldClass}
                />
              </div>

              {!isSignIn && (
                <div>
                  <label className={labelClass} htmlFor="auth-role">
                    {t.roleLabel} <span className="font-normal text-white/35">{t.optional}</span>
                  </label>
                  <select
                    id="auth-role"
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                    disabled={isLoading}
                    className={`${fieldClass} appearance-none`}
                  >
                    <option value="" className="bg-[#0a0e17]">
                      {t.selectRole}
                    </option>
                    {ROLES.map((key) => (
                      <option key={key} value={key} className="bg-[#0a0e17]">
                        {t.roles[key]}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#548cee,#2b57b4)] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_26px_-14px_rgba(43,87,180,0.95),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:brightness-105 disabled:cursor-wait disabled:opacity-85"
              >
                {isLoading ? (
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/35 border-t-white"
                  />
                ) : null}
                {isSignIn ? t.signInCta : t.createAccountCta}
              </button>
            </form>

            <p className="mt-6 text-center text-[13px] text-white/50">
              {isSignIn ? t.noAccount : t.haveAccount}{" "}
              <button
                type="button"
                onClick={switchMode}
                className="font-semibold text-white transition-colors hover:text-primary"
              >
                {isSignIn ? t.createAccountLink : t.signInLink}
              </button>
            </p>

            <p className="mt-8 text-center text-[11px] text-white/30">
              <a href="https://www.thinkerlab.tech" target="_blank" rel="noopener noreferrer" className="hover:text-white/60">
                {isArabic ? "بُني بواسطة Thinker ↗" : "Built by Thinker ↗"}
              </a>
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
