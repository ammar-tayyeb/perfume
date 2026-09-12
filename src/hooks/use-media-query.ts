"use client"
// hooks/use-media-query.ts
import { useState, useEffect } from 'react';


export function useMediaQuery(query: string): boolean | null {
  // ✅ null = ما نعرف بعد (SSR / أول render)
  const [matches, setMatches] = useState<boolean | null>(null)

  useEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)

    const handler = (e: MediaQueryListEvent) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])

  return matches
}
