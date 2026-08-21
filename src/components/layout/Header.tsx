'use client'

import { useEffect, useState } from 'react'
import { site, PENDING } from '@/content/site'

/**
 * 상단 고정 바. Apple 의 global-nav 를 따라 검정 44px 로 얇게 둔다.
 *
 * 여기에 CTA 버튼을 두지 않는다. PRD §8 은 Primary CTA 를 페이지에
 * 균등하게 4회만 두라고 정했고, 상시 노출 버튼을 더하면 그 리듬이 깨진다.
 * 대신 전화번호를 둔다 — 이 타깃에게는 CTA 가 아니라 신뢰 신호다.
 *
 * 스크롤하면 반투명 + 배경 흐림으로 바뀐다. Apple 의 sub-nav-frosted 와
 * 같은 방식으로, 내용 위에 떠 있다는 것을 색이 아니라 재질로 알린다.
 */
export function Header() {
  const hasPhone = site.phone !== PENDING
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 h-11 text-white transition-colors duration-300 ${
        scrolled ? 'bg-black/75 backdrop-blur-xl backdrop-saturate-150' : 'bg-black'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-8">
        <span className="text-[13px] font-semibold tracking-[-0.01em]">{site.brand}</span>

        {hasPhone ? (
          <a
            href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}
            className="text-[12px] text-white/80 transition-colors duration-200 hover:text-white"
          >
            {site.phone}
          </a>
        ) : (
          <span className="text-[12px] text-white/45">{site.phone} · 전화번호 미입력</span>
        )}
      </div>
    </header>
  )
}
