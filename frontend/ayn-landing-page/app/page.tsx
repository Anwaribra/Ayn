import { SessionChecker } from "@/components/landing/SessionChecker"
import ThinkerLanding from "@/components/landing/ThinkerLanding"

export default function Home() {
  return (
    <div dir="ltr">
      <SessionChecker />
      <ThinkerLanding />
    </div>
  )
}
