"use client"

import { useState } from "react"
import Link from "next/link"

import s from "@/components/landing/thinker-landing.module.css"
import { api, ApiError } from "@/lib/api"
import { useUiLanguage } from "@/lib/ui-language-context"
import { authCopy } from "@/lib/i18n-auth"

const ROLES = ["STUDENT", "UNIVERSITY", "INSTITUTION", "TEACHER", "OTHER"] as const

/**
 * Sign in and sign up, on the same system as the rest of the public surface:
 * white ground, one hairline panel, the shared field and button styles.
 * The form posts exactly what it always posted (name, email, password, role).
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

  return (
    <div className={isArabic ? `${s.shell} ${s.shellAr}` : s.shell} dir={isArabic ? "rtl" : "ltr"}>
      <header className={s.header} data-scrolled="true">
        <div className={s.headerInner}>
          <Link href="/" className={s.brand} aria-label={t.backHome}>
            {isArabic ? "عين" : "Ayn"}
          </Link>
          <div className={s.headerRight}>
            <Link href="/" className={`${s.ghostLink} ${s.authBack}`}>
              {t.backHome}
            </Link>
            <div className={s.langToggle} role="group" aria-label={isArabic ? "اللغة" : "Language"}>
              <button
                type="button"
                data-on={isArabic ? "false" : "true"}
                aria-pressed={!isArabic}
                onClick={() => {
                  if (isArabic) toggleLanguage()
                }}
              >
                EN
              </button>
              <button
                type="button"
                data-on={isArabic ? "true" : "false"}
                aria-pressed={isArabic}
                onClick={() => {
                  if (!isArabic) toggleLanguage()
                }}
              >
                AR
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className={s.wrap}>
        <div className={s.authBody}>
          <div className={s.authGrid}>
            <section className={s.authForm}>
              <div className={s.authFormHead}>
                <h1 className={s.authFormTitle}>{isSignIn ? t.signInTitle : t.signUpTitle}</h1>
                <p className={s.authFormSub}>{isSignIn ? t.signInSub : t.signUpSub}</p>
              </div>

              {error ? (
                <div className={s.notice} data-tone="warn" id="auth-form-error" role="alert" style={{ marginBottom: 18 }}>
                  <span className={s.noticeMark} aria-hidden="true" />
                  <div>
                    <p className={s.noticeTitle}>
                      {isSignIn
                        ? isArabic
                          ? "تعذّر تسجيل الدخول"
                          : "Could not sign in"
                        : isArabic
                          ? "تعذّر إنشاء الحساب"
                          : "Could not create the account"}
                    </p>
                    <p className={s.noticeDesc}>{error}</p>
                  </div>
                </div>
              ) : null}

              <form onSubmit={onSubmit} autoComplete="on" aria-describedby={error ? "auth-form-error" : undefined}>
                <div className={s.authFields}>
                  {!isSignIn && (
                    <label className={s.field}>
                      <span className={s.fieldLabel}>{t.fullName}</span>
                      <input name="name" type="text" required autoComplete="name" placeholder=" " />
                    </label>
                  )}

                  <label className={s.field}>
                    <span className={s.fieldLabel}>{t.email}</span>
                    <input name="email" type="email" required autoComplete="email" placeholder=" " />
                  </label>

                  <label className={s.field}>
                    <span className={s.fieldHead}>
                      <span className={s.fieldLabel}>{t.password}</span>
                      <button
                        type="button"
                        className={s.fieldAction}
                        onClick={() => setShowPassword((v) => !v)}
                        aria-pressed={showPassword}
                      >
                        {showPassword ? t.hidePassword : t.showPassword}
                      </button>
                    </span>
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={isSignIn ? undefined : 8}
                      autoComplete={isSignIn ? "current-password" : "new-password"}
                      placeholder=" "
                    />
                  </label>

                  {!isSignIn && (
                    <label className={s.field}>
                      <span className={s.fieldLabel}>
                        {t.roleLabel} <span style={{ color: "var(--ink-4)", fontWeight: 400 }}>{t.optional}</span>
                      </span>
                      <div className={s.fieldSelect}>
                        <select value={role} onChange={(event) => setRole(event.target.value)} disabled={isLoading}>
                          <option value="">{t.selectRole}</option>
                          {ROLES.map((key) => (
                            <option key={key} value={key}>
                              {t.roles[key]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </label>
                  )}
                </div>

                <button
                  type="submit"
                  className={`${s.btn} ${s.btnPrimary} ${s.authSubmit}`}
                  disabled={isLoading}
                  style={isLoading ? { opacity: 0.85, cursor: "wait" } : undefined}
                >
                  {isLoading ? <span className={s.authSpinner} aria-hidden="true" /> : null}
                  {isSignIn ? t.signInCta : t.createAccountCta}
                </button>
              </form>

              <p className={s.authFoot}>
                {isSignIn ? t.noAccount : t.haveAccount}{" "}
                {isSignIn ? (
                  <Link href="/signup/">{t.createAccountLink}</Link>
                ) : (
                  <Link href="/login/">{t.signInLink}</Link>
                )}
              </p>
            </section>

            <aside className={s.authAside}>
              <h2 className={s.authAsideTitle}>{t.brandTitle}</h2>
              <p className={s.authAsideSub}>{t.brandSub}</p>
              <div className={s.authProof}>
                {proof.map((item, index) => (
                  <div key={item.title} className={s.authProofItem}>
                    <div className={s.authProofHead}>
                      <span className={s.authProofNum}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={s.authProofTitle}>{item.title}</span>
                    </div>
                    <p className={s.authProofBody}>{item.body}</p>
                  </div>
                ))}
              </div>
              <p className={s.authCredit}>
                <a href="https://www.thinkerlab.tech" target="_blank" rel="noopener noreferrer">
                  {isArabic ? "بُني بواسطة Thinker ↗" : "Built by Thinker ↗"}
                </a>
              </p>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}
