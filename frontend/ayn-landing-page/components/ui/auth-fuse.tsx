"use client";

import * as React from "react";
import { useState, useId } from "react";
import Link from "next/link";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Loader2, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, ApiError } from "@/lib/api";
import { AynLogo } from "@/components/ayn-logo";
import "@/app/platform/platform.css";
import { useUiLanguage } from "@/lib/ui-language-context";
import { authCopy } from "@/lib/i18n-auth";
import { LanguagePill } from "@/components/language-pill";

// Magnetic button wrapper
function Magnetic({ children }: { children: React.ReactNode }) {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY, currentTarget } = e;
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        setPosition({
            x: (clientX - centerX) * 0.1,
            y: (clientY - centerY) * 0.1,
        });
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    return (
        <motion.div
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 200, damping: 18, mass: 0.12 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full"
        >
            {children}
        </motion.div>
    );
}

// Reusable Custom Floating Input with Ayn Colors
interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const FloatingInput = React.forwardRef<HTMLInputElement, FloatingInputProps>(
    ({ className, label, ...props }, ref) => {
        const defaultId = useId();
        const id = props.id || defaultId;
        const { isArabic } = useUiLanguage();

        return (
            <div className="relative group w-full">
                <Input
                    id={id}
                    ref={ref}
                    className={cn(
                        "auth-glass-input peer h-14 w-full rounded-2xl border px-4 pt-5 pb-2 text-foreground outline-none transition-all duration-200 focus:border-primary/50 placeholder:text-transparent relative z-10 font-dmsans focus:ring-0",
                        className
                    )}
                    {...props}
                />
                <Label
                    htmlFor={id}
                    className={cn("absolute start-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground transition-all duration-200 ease-out pointer-events-none z-20 peer-focus:top-2.5 peer-focus:-translate-y-0 peer-focus:text-[10px] peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:-translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] font-dmsans", !isArabic && "peer-focus:tracking-[0.08em] peer-focus:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.08em] peer-[:not(:placeholder-shown)]:uppercase")}
                >
                    {label}
                </Label>
            </div>
        );
    }
);
FloatingInput.displayName = "FloatingInput";

// Reusable Custom Floating Password Input with Visibility Toggle and Ayn Colors
interface FloatingPasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const FloatingPasswordInput = React.forwardRef<HTMLInputElement, FloatingPasswordInputProps>(
    ({ className, label, ...props }, ref) => {
        const [showPassword, setShowPassword] = useState(false);
        const defaultId = useId();
        const id = props.id || defaultId;
        const { isArabic } = useUiLanguage();

        const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

        return (
            <div className="relative group w-full">
                <Input
                    id={id}
                    type={showPassword ? "text" : "password"}
                    ref={ref}
                    className={cn(
                        "auth-glass-input peer pe-12 h-14 w-full rounded-2xl border px-4 pt-5 pb-2 text-foreground outline-none transition-all duration-200 focus:border-primary/50 placeholder:text-transparent relative z-10 font-dmsans focus:ring-0",
                        className
                    )}
                    {...props}
                />
                <Label
                    htmlFor={id}
                    className={cn("absolute start-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground transition-all duration-200 ease-out pointer-events-none z-20 peer-focus:top-2.5 peer-focus:-translate-y-0 peer-focus:text-[10px] peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:-translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] font-dmsans", !isArabic && "peer-focus:tracking-[0.08em] peer-focus:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.08em] peer-[:not(:placeholder-shown)]:uppercase")}
                >
                    {label}
                </Label>
                <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute inset-y-0 end-0 z-20 flex h-full w-12 items-center justify-center rounded-2xl text-muted-foreground transition-all hover:bg-accent hover:text-foreground/90 focus-visible:outline-none"
                    aria-label={showPassword ? authCopy(isArabic).hidePassword : authCopy(isArabic).showPassword}
                >
                    {showPassword ? (
                        <EyeOff className="h-4.5 w-4.5" aria-hidden="true" />
                    ) : (
                        <Eye className="h-4.5 w-4.5" aria-hidden="true" />
                    )}
                </button>
            </div>
        );
    }
);
FloatingPasswordInput.displayName = "FloatingPasswordInput";

// Sign In Form
function SignInForm(props: {
    handleEmail: (email: string, password: string) => void;
    loading: boolean;
    err: string | null;
    toggle: () => void;
}) {
    const { isArabic } = useUiLanguage();
    const t = authCopy(isArabic);
    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (props.loading) return;
        const data = new FormData(event.currentTarget);
        const email = data.get("email") as string;
        const password = data.get("password") as string;
        if (email && password) {
            props.handleEmail(email, password);
        }
    };

    return (
        <form
            onSubmit={onSubmit}
            autoComplete="on"
            className="flex flex-col gap-6 w-full font-dmsans"
            aria-describedby={props.err ? "auth-form-error" : undefined}
        >
            <div className="mt-1 flex flex-col gap-1 text-center">
                <h1 className="text-2xl font-semibold text-foreground tracking-[-0.03em] font-dmsans">{t.signInTitle}</h1>
                <p className="text-sm text-muted-foreground leading-relaxed font-dmsans">{t.signInSub}</p>
            </div>

            {props.err && (
                <div id="auth-form-error" role="alert" className="auth-error rounded-xl p-3 text-sm text-center">
                    {props.err}
                </div>
            )}

            {(
                <>
                    <div className="grid gap-4">
                        <FloatingInput
                            name="email"
                            type="email"
                            label={t.email}
                            required
                            placeholder=" "
                        />
                        
                        <FloatingPasswordInput
                            name="password"
                            label={t.password}
                            required
                            placeholder=" "
                        />
                        
                        <Button
                            type="submit"
                            className={cn(
                                "auth-cta-button relative overflow-hidden transition-all duration-200 h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 active:scale-[0.98] font-semibold mt-2 font-dmsans shadow-sm",
                                props.loading ? "cursor-wait opacity-90" : "cursor-pointer"
                            )}
                        >
                            <AnimatePresence mode="wait">
                                {props.loading ? (
                                    <motion.div
                                        key="loading-spinner"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ duration: 0.15 }}
                                        className="flex items-center justify-center w-full h-full"
                                    >
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    </motion.div>
                                ) : (
                                    <motion.span
                                        key="cta-text"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        {t.signInCta}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </Button>
                    </div>
                </>
            )}

            <div className="text-center text-sm text-muted-foreground mt-2">
                {t.noAccount}{" "}
                <Link href="/signup/" className="font-semibold text-foreground hover:underline transition-colors">
                    {t.createAccountLink}
                </Link>
            </div>
        </form>
    );
}

// Sign Up Form
function SignUpForm(props: {
    handleEmail: (name: string, email: string, password: string, role?: string) => void;
    loading: boolean;
    err: string | null;
    toggle: () => void;
}) {
    const { isArabic } = useUiLanguage();
    const t = authCopy(isArabic);
    const [selectedRole, setSelectedRole] = useState<string>("");

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (props.loading) return;
        const data = new FormData(event.currentTarget);
        const name = data.get("name") as string;
        const email = data.get("email") as string;
        const password = data.get("password") as string;
        if (name && email && password) {
            props.handleEmail(name, email, password, selectedRole || undefined);
        }
    };

    return (
        <form
            onSubmit={onSubmit}
            autoComplete="on"
            className="flex flex-col gap-6 w-full font-dmsans"
            aria-describedby={props.err ? "auth-form-error" : undefined}
        >
            <div className="mt-1 flex flex-col gap-1 text-center">
                <h1 className="text-2xl font-semibold text-foreground tracking-[-0.03em] font-dmsans">{t.signUpTitle}</h1>
                <p className="text-sm text-muted-foreground leading-relaxed font-dmsans">{t.signUpSub}</p>
            </div>

            {props.err && (
                <div id="auth-form-error" role="alert" className="auth-error rounded-xl p-3 text-sm text-center">
                    {props.err}
                </div>
            )}

            <div className="grid gap-4">
                <FloatingInput
                    name="name"
                    type="text"
                    label={t.fullName}
                    required
                    placeholder=" "
                />
                <FloatingInput
                    name="email"
                    type="email"
                    label={t.email}
                    required
                    placeholder=" "
                />
                <FloatingPasswordInput
                    name="password"
                    label={t.password}
                    required
                    placeholder=" "
                    minLength={8}
                />
                
                <div className="grid gap-2 mt-1 relative w-full">
                    <Label className="text-xs text-muted-foreground font-medium font-dmsans">{t.roleLabel} <span className="text-muted-foreground font-normal">{t.optional}</span></Label>
                    <div className="relative w-full">
                        <Select
                            value={selectedRole || "__skip__"}
                            onValueChange={(v) => setSelectedRole(v === "__skip__" ? "" : v)}
                            disabled={props.loading}
                        >
                            <SelectTrigger
                                className="auth-glass-input h-12 w-full rounded-xl border text-foreground/90 focus:ring-0 [&>span]:line-clamp-1 relative z-10 font-dmsans focus:border-primary/50 transition-all"
                            >
                                <SelectValue placeholder={t.selectRole} />
                            </SelectTrigger>
                            <SelectContent 
                                data-section-theme="dark"
                                className="auth-select-dropdown border-border z-[100] !opacity-100 font-dmsans !bg-popover !backdrop-blur-none"
                            >
                                <SelectItem 
                                    value="__skip__" 
                                    className="text-foreground/70 shadow-none cursor-pointer !border-0 !bg-transparent hover:!bg-accent focus:!bg-accent data-[highlighted]:!bg-accent data-[highlighted]:!text-foreground"
                                    
                                >
                                    {t.selectRole}
                                </SelectItem>
                                <SelectItem 
                                    value="STUDENT" 
                                    className="text-foreground/90 shadow-none cursor-pointer !border-0 !bg-transparent hover:!bg-accent focus:!bg-accent data-[highlighted]:!bg-accent data-[highlighted]:!text-foreground"
                                    
                                >
                                    {t.roles.STUDENT}
                                </SelectItem>
                                <SelectItem 
                                    value="UNIVERSITY" 
                                    className="text-foreground/90 shadow-none cursor-pointer !border-0 !bg-transparent hover:!bg-accent focus:!bg-accent data-[highlighted]:!bg-accent data-[highlighted]:!text-foreground"
                                    
                                >
                                    {t.roles.UNIVERSITY}
                                </SelectItem>
                                <SelectItem 
                                    value="INSTITUTION" 
                                    className="text-foreground/90 shadow-none cursor-pointer !border-0 !bg-transparent hover:!bg-accent focus:!bg-accent data-[highlighted]:!bg-accent data-[highlighted]:!text-foreground"
                                    
                                >
                                    {t.roles.INSTITUTION}
                                </SelectItem>
                                <SelectItem 
                                    value="TEACHER" 
                                    className="text-foreground/90 shadow-none cursor-pointer !border-0 !bg-transparent hover:!bg-accent focus:!bg-accent data-[highlighted]:!bg-accent data-[highlighted]:!text-foreground"
                                    
                                >
                                    {t.roles.TEACHER}
                                </SelectItem>
                                <SelectItem 
                                    value="OTHER" 
                                    className="text-foreground/90 shadow-none cursor-pointer !border-0 !bg-transparent hover:!bg-accent focus:!bg-accent data-[highlighted]:!bg-accent data-[highlighted]:!text-foreground"
                                    
                                >
                                    {t.roles.OTHER}
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <Button
                    type="submit"
                    className={cn(
                        "auth-cta-button relative overflow-hidden transition-all duration-200 h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 active:scale-[0.98] font-semibold mt-2 font-dmsans shadow-sm",
                        props.loading ? "cursor-wait opacity-90" : "cursor-pointer"
                    )}
                >
                    <AnimatePresence mode="wait">
                        {props.loading ? (
                            <motion.div
                                key="loading-spinner"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.15 }}
                                className="flex items-center justify-center w-full h-full"
                            >
                                <Loader2 className="h-5 w-5 animate-spin" />
                            </motion.div>
                        ) : (
                            <motion.span
                                key="cta-text"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.15 }}
                            >
                                {t.createAccountCta}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground mt-2">
                {t.haveAccount}{" "}
                <Link href="/login/" className="font-semibold text-foreground hover:underline transition-colors">
                    {t.signInLink}
                </Link>
            </div>
        </form>
    );
}

export function AuthUI({ defaultMode = "signin" }: { defaultMode?: "signin" | "signup" }) {
    const { isArabic } = useUiLanguage();
    const t = authCopy(isArabic);
    const logoVariant = "on-light";
    const [isSignIn, setIsSignIn] = useState(defaultMode === "signin");
    const [isLoading, setIsLoading] = useState(false);
    const prefersReducedMotion = useReducedMotion();
    const [error, setError] = useState<string | null>(null);

    // Upstream failures get a short, localised line. Raw upstream text never reaches the UI.
    const describeAuthError = (err: unknown, fallback: string) => {
        if (err instanceof ApiError) {
            if (err.status >= 500 || !err.message) return t.errService;
            return err.message;
        }
        if (err instanceof TypeError) return t.errService;
        return err instanceof Error && err.message ? err.message : fallback;
    };

    const onEmailSignIn = async (email: string, password: string) => {
        setError(null);
        setIsLoading(true);
        try {
            const response = await api.login(email, password);
            localStorage.setItem("access_token", response.access_token);
            localStorage.setItem("user", JSON.stringify(response.user));
            const redirectPath = sessionStorage.getItem("redirectAfterLogin");
            sessionStorage.removeItem("redirectAfterLogin");
            window.location.href = redirectPath || "/platform/dashboard";
        } catch (err) {
            setError(describeAuthError(err, t.errLogin));
            setIsLoading(false);
        }
    };

    const onEmailSignUp = async (name: string, email: string, password: string, role?: string) => {
        setError(null);
        setIsLoading(true);
        try {
            const response = await api.register({ name, email, password, role });
            localStorage.setItem("access_token", response.access_token);
            localStorage.setItem("user", JSON.stringify(response.user));
            window.location.href = "/onboarding";
        } catch (err) {
            setError(describeAuthError(err, t.errSignup));
            setIsLoading(false);
        }
    };

        return (
            <div className="relative min-h-screen w-full overflow-hidden" dir={isArabic ? "rtl" : "ltr"} style={{ backgroundColor: "transparent" }}>
                <div
                    className={cn("min-h-screen relative flex min-h-screen w-full flex-col bg-background text-foreground", isArabic && "font-arabic")}
                    data-section="platform"
                    data-platform-theme="light"
                >

                {/* Back — top of card, standard UX placement */}
                <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 pt-5 sm:px-8 lg:px-12 lg:pt-6">
                        <Link
                            href="/"
                            className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
                            aria-label={t.backHome}
                        >
                            <ArrowLeft className={cn("h-4 w-4 shrink-0", isArabic && "rotate-180")} aria-hidden />
                            <span className="hidden sm:inline">{t.backHome}</span>
                            <span className="sm:hidden">{t.back}</span>
                        </Link>
                        <div className="flex items-center gap-2">
                            <LanguagePill />
                            <AynLogo size="nav" withGlow={false} variant={logoVariant} isArabic={isArabic} className="lg:hidden" />
                        </div>
                    </div>

                <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 pb-10 pt-2 sm:px-8 lg:px-12 lg:pb-12 xl:px-16">
                    <motion.div
                        layout
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className={cn(
                            "auth-glass-card relative w-full overflow-hidden rounded-[28px] md:rounded-[32px]",
                            !isSignIn && "auth-glass-card-signup"
                        )}
                    >
                        <div className="relative z-10 flex flex-col lg:flex-row lg:items-stretch">
                            {/* LEFT: Branding (desktop) */}
                            <div className={cn("hidden lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:border-border p-8 xl:p-10 font-dmsans", isArabic ? "lg:border-l" : "lg:border-r")}>
                                <AynLogo size="nav" withGlow={false} variant={logoVariant} isArabic={isArabic} className="mb-6 justify-start" />

                                <h2 className="mb-4 text-4xl font-semibold leading-tight tracking-[-0.03em] text-foreground">
                                    {t.brandTitle}
                                </h2>

                                <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
                                    {t.brandSub}
                                </p>

                                <div className="flex flex-col gap-6">
                                    <div className="flex items-start gap-4">
                                        <div className="auth-chip mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                                            <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-foreground">{t.feat1Title}</h4>
                                            <p className="mt-0.5 text-xs text-muted-foreground">{t.feat1Body}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="auth-chip mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                                            <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-foreground">{t.feat2Title}</h4>
                                            <p className="mt-0.5 text-xs text-muted-foreground">{t.feat2Body}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="auth-chip mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                                            <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-foreground">{t.feat3Title}</h4>
                                            <p className="mt-0.5 text-xs text-muted-foreground">{t.feat3Body}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT: Auth form */}
                            <div className={cn(
                                "flex w-full flex-1 items-center justify-center p-8 sm:p-9 lg:p-10",
                                isSignIn ? "lg:max-w-[440px]" : "lg:max-w-[480px]"
                            )}>
                                <AnimatePresence mode="wait">
                                    {isSignIn ? (
                                        <motion.div
                                            key="signin-form"
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -15 }}
                                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                            className="w-full max-w-[92vw] sm:max-w-[420px]"
                                        >
                                            <SignInForm
                                                                handleEmail={onEmailSignIn}
                                                loading={isLoading}
                                                err={error}
                                                toggle={() => setIsSignIn(false)}
                                            />
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="signup-form"
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -15 }}
                                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                            className="w-full max-w-[92vw] sm:max-w-[460px]"
                                        >
                                            <SignUpForm
                                                                handleEmail={onEmailSignUp}
                                                loading={isLoading}
                                                err={error}
                                                toggle={() => setIsSignIn(true)}
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
