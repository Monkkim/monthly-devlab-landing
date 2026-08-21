/**
 * 비주얼 자리 표시자.
 *
 * 실제 스크린샷·목업이 아직 없다 (PRD §13 콘텐츠 준비 체크리스트).
 * aspect-ratio 를 고정해 두었으므로 나중에 이미지를 끼워도 레이아웃이
 * 흔들리지 않는다 (CLS 0, PRD §10 성능 목표).
 *
 * 교체 방법: 이 컴포넌트를 next/image 로 바꾸고 ratio 를 그대로 유지한다.
 */
export function Placeholder({
  ratio = '4 / 3',
  label,
  asset,
  variant = 'light',
  className = '',
}: {
  ratio?: string
  /** 이 자리에 무엇이 들어갈지 (화면에 표시됨) */
  label: string
  /** PRD §13 체크리스트 항목명 */
  asset: string
  variant?: 'light' | 'on-dark'
  className?: string
}) {
  const onDark = variant === 'on-dark'
  const stroke = onDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.10)'

  return (
    <div
      role="img"
      aria-label={`${label} (이미지 준비 중)`}
      style={{ aspectRatio: ratio }}
      className={`relative w-full overflow-hidden rounded-[18px] border ${
        onDark ? 'border-white/15 bg-white/5' : 'border-hairline bg-parchment'
      } ${className}`}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke={stroke} vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke={stroke} vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-6 text-center">
        <span
          className={`text-[15px] font-semibold leading-snug ${onDark ? 'text-white/80' : 'text-ink-80'}`}
        >
          {label}
        </span>
        <span className={`text-xs ${onDark ? 'text-white/45' : 'text-ink-48'}`}>{asset}</span>
      </div>
    </div>
  )
}
