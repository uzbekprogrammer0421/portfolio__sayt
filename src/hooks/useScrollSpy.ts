import { useEffect, useState } from "react"

export default function useScrollSpy() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const handler = () => {
      const sections = document.querySelectorAll("section[id]")
      let idx = 0
      sections.forEach((sec, i) => {
        if (window.scrollY >= (sec as HTMLElement).offsetTop - 120) idx = i
      })
      setActive(idx)
    }

    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  return active
}
