"use client"

import { AuthUI } from "@/components/ui/auth-fuse"
import { BuiltByThinker } from "@/components/built-by-thinker"
import { AUTH_TOKENS } from "@/components/marketing/tokens"

export default function SignupPage() {
  return (
    <div className="ay-auth" style={AUTH_TOKENS}>
      <AuthUI defaultMode="signup" />
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center text-white">
        <BuiltByThinker className="pointer-events-auto text-slate-800 bg-white/70 opacity-100 backdrop-blur" />
      </div>
    </div>
  )
}
