'use client'

import { useEffect } from 'react'

/**
 * 스크롤 진입 애니메이션 컨트롤러.
 *
 * 래퍼 컴포넌트로 만들지 않고 컨트롤러 하나가 문서 전체의
 * [data-reveal] 을 찾아 관찰한다. <li> 나 <h2> 를 <div> 로 감싸면
 * 목록·제목 구조가 깨지는데, 속성만 붙이는 방식은 마크업을 건드리지
 * 않는다.
 *
 * data-reveal-delay 로 스태거를 준다 (카드 그리드 · 3스텝 등).
 *
 * 화면 밖으로 나갈 때 되돌리지 않는다 — 위아래로 스크롤할 때마다
 * 내용이 깜빡이면 읽는 데 방해가 된다.
 */
export function Reveal() {
  useEffect(() => {
    // JS 가 살아 있을 때만 감춤 규칙을 켠다 (globals.css 의 html.js 선택자).
    document.documentElement.classList.add('js')

    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (els.length === 0) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const el of els) el.classList.add('is-visible')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          const delay = Number(el.dataset.revealDelay ?? 0)
          if (delay > 0) el.style.transitionDelay = `${delay}ms`
          el.classList.add('is-visible')
          io.unobserve(el)
        }
      },
      // 요소가 조금 올라온 뒤에 시작해야 자연스럽다.
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )

    for (const el of els) io.observe(el)
    return () => io.disconnect()
  }, [])

  return null
}
