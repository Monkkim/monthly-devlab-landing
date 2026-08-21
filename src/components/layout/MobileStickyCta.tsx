'use client'

import { useEffect, useState } from 'react'
import { scrollToConsult } from '@/components/ui/CtaButton'
import { CTA_LABEL, CONSULT_ANCHOR } from '@/content/copy'
import { track } from '@/lib/analytics'

/**
 * 모바일 하단 고정 CTA 바 (PRD §7-5).
 *
 * 400px 이후 등장한다. 폼 섹션이 화면에 들어오면 스스로 사라진다 —
 * 폼 바로 위에 같은 버튼이 하나 더 떠 있으면 어느 쪽을 눌러야 하는지
 * 헷갈리고, 폼 마지막 필드를 가린다.
 *
 * PRD §9-4 는 모바일이 1순위라고 못 박았다. 이 컴포넌트가 그 근거다.
 */
export function MobileStickyCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let scrolled = window.scrollY > 400
    let formInView = false

    const update = () => setVisible(scrolled && !formInView)

    const onScroll = () => {
      scrolled = window.scrollY > 400
      update()
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    const target = document.getElementById(CONSULT_ANCHOR)
    const io = target
      ? new IntersectionObserver(
          ([entry]) => {
            formInView = entry.isIntersecting
            update()
          },
          { threshold: 0 },
        )
      : null
    if (target && io) io.observe(target)

    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-parchment/85 px-4 py-3 backdrop-blur-xl backdrop-saturate-150 transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      // 숨어 있을 때는 탭 순서와 스크린리더에서도 빠져야 한다.
      // (translate 로 밀어냈을 뿐 화면 밖에 여전히 존재한다)
      inert={!visible}
      style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
    >
      <button
        type="button"
        onClick={() => {
          track('cta_click', { position: 'sticky' })
          scrollToConsult()
        }}
        className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-primary px-6 text-[17px] font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-[#0058b0] active:scale-[0.97]"
      >
        {CTA_LABEL}
      </button>
    </div>
  )
}
