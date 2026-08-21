'use client'

import { CONSULT_ANCHOR } from '@/content/copy'
import { track } from '@/lib/analytics'

/**
 * 페이지 전체에서 단 하나뿐인 Primary CTA.
 *
 * PRD §8 규칙 두 가지를 타입으로 강제한다.
 *  · 시각 스타일은 한 종류뿐 — variant prop 자체를 두지 않았다.
 *    보조 버튼("더 알아보기" 류)을 두면 선택지가 늘어 전환이 떨어진다.
 *  · 마이크로카피 없는 CTA 금지 — microcopy 가 필수 prop 이라
 *    빠뜨리면 타입 검사에서 걸린다.
 */

type Position = 'hero' | 'benefit_1' | 'benefit_3' | 'final' | 'sticky'

/** CTA 클릭 → 폼으로 이동 → 첫 필드에 포커스. 모든 CTA 가 같은 동작을 한다. */
export function scrollToConsult() {
  const target = document.getElementById(CONSULT_ANCHOR)
  if (!target) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })

  // 스크롤이 끝난 뒤 포커스를 옮긴다. 바로 포커스하면 브라우저가
  // 스크롤을 가로채 애니메이션이 끊긴다.
  window.setTimeout(
    () => {
      document.querySelector<HTMLInputElement>('#lead-company')?.focus({ preventScroll: true })
    },
    reduced ? 0 : 700,
  )
}

export function CtaButton({
  label,
  position,
  microcopy,
  align = 'left',
  className = '',
}: {
  label: string
  position: Position
  /** PRD §8 — 마이크로카피 없는 CTA 를 만들 수 없게 필수로 둔다. */
  microcopy: string
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      <button
        type="button"
        onClick={() => {
          track('cta_click', { position })
          scrollToConsult()
        }}
        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary px-6 py-3 text-[17px] font-semibold text-white transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-px hover:bg-[#0058b0] hover:shadow-[0_6px_20px_rgba(0,102,204,0.28)] active:translate-y-0 active:scale-95 active:duration-100"
      >
        {label}
      </button>
      <p
        className={`mt-3 text-sm ${
          align === 'center' ? '' : ''
        } text-ink-48 [.on-dark_&]:text-body-muted`}
      >
        {microcopy}
      </p>
    </div>
  )
}
