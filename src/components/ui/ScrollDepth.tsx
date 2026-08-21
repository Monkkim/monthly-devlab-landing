'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'

/**
 * 섹션별 스크롤 도달률 (PRD §12-2 보조 지표).
 * 섹션당 최초 1회만 발화한다.
 */
export function ScrollDepth({ sections }: { sections: string[] }) {
  useEffect(() => {
    const fired = new Set<string>()

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (entry.isIntersecting && !fired.has(id)) {
            fired.add(id)
            track('scroll_depth', { section: id })
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.25 },
    )

    for (const id of sections) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }

    track('page_view')
    return () => io.disconnect()
  }, [sections])

  return null
}
