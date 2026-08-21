import { Section } from '@/components/ui/Section'
import { trust } from '@/content/copy'

/**
 * S2 신뢰 스트립 — C안(프리런칭).
 *
 * PRD §6 S2 는 세 갈래를 제시한다.
 *   A. 동의받은 고객사 로고 6곳 이상 → 그레이스케일 로고 그리드
 *   B. 실적 수치 있음               → 3분할 수치 스트립
 *   C. 실적 없음                    → 섹션을 비우지 말고 기술 신뢰 배지 1줄
 *
 * 지금은 C다. 빈 로고나 [OO] 수치로 자리를 채우는 것은 PRD 가 명시적으로
 * 금지했다 — 가짜 로고와 근거 없는 수치는 표시광고법 위반이고, 이 타깃에서
 * 한 번 잃은 신뢰는 회복되지 않는다.
 *
 * 실적이 쌓이면 B안(누적 제작 / 평균 납기 / 재계약률)으로 교체한다.
 */
export function TrustStrip() {
  return (
    <Section tone="parchment" padding="tight">
      <div className="mx-auto max-w-[44rem] text-center" data-reveal>
        {trust.lines.map((line, i) => (
          <p
            key={line}
            className={i === 0 ? 'text-[19px] font-semibold text-ink md:text-[21px]' : 'mt-1 text-[17px] text-ink-80'}
          >
            {line}
          </p>
        ))}
      </div>
    </Section>
  )
}
