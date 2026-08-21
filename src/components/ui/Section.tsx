import type { ReactNode } from 'react'

/**
 * 풀블리드 섹션 타일.
 *
 * 섹션 사이에 테두리도 그림자도 두지 않는다. 배경색이 바뀌는 것 자체가
 * 구분선이다 (Apple 시스템의 핵심 규칙).
 */

type Tone = 'light' | 'parchment' | 'dark' | 'dark-2'

const TONE_CLASS: Record<Tone, string> = {
  light: 'bg-canvas text-ink',
  parchment: 'bg-parchment text-ink',
  dark: 'bg-tile-1 text-white on-dark',
  'dark-2': 'bg-tile-2 text-white on-dark',
}

export function Section({
  id,
  tone = 'light',
  padding = 'normal',
  className = '',
  children,
}: {
  id?: string
  tone?: Tone
  /** tight 는 얇은 스트립용. PRD §9-4 는 모바일에서 세로 여백을 조인다. */
  padding?: 'normal' | 'tight'
  className?: string
  children: ReactNode
}) {
  const pad = padding === 'tight' ? 'py-12 md:py-14' : 'py-16 md:py-20 lg:py-24'

  return (
    <section id={id} className={`${TONE_CLASS[tone]} ${pad} ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">{children}</div>
    </section>
  )
}

/** 섹션 상단의 작은 분류 텍스트. PRD §9-3 스캔 가능성의 세 축 중 하나. */
export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`mb-3 text-sm font-semibold tracking-[0.02em] ${
        onDark ? 'text-primary-on-dark' : 'text-primary'
      }`}
    >
      {children}
    </p>
  )
}
