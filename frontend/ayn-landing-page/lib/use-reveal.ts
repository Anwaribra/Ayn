"use client"

import { useEffect } from "react"

/**
 * Reveal on first sight, once.
 *
 * Elements carrying data-reveal start hidden (see the module CSS) and are
 * flipped to data-reveal-in="true" the first time they come into view. Any
 * page that uses data-reveal must call this, or its content stays hidden.
 */
export function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    if (!nodes.length) return
    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((node) => node.setAttribute("data-reveal-in", "true"))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute("data-reveal-in", "true")
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}
