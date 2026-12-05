"use client"

import { AuthUI } from "@/components/ui/auth-fuse"
import { BuiltByThinker } from "@/components/built-by-thinker"

export default function SignupPage() {
  return (
    <>
      <AuthUI defaultMode="signup" />
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center text-white">
        <BuiltByThinker className="pointer-events-auto text-slate-700 bg-white/60 backdrop-blur" />
      </div>
    </>
  )
}
