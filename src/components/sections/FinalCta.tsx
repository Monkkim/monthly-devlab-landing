import { Section } from '@/components/ui/Section'
import { LeadForm } from '@/components/form/LeadForm'
import { CONSULT_ANCHOR, finalCta } from '@/content/copy'

/**
 * S6 최종 CTA + 리드 폼 (PRD §6 S6, §7-5).
 *
 * 다크 풀블리드 밴드로 배경을 반전시켜 마지막 전환 구간임을 알린다.
 * 데스크톱은 좌 텍스트 / 우 폼, 모바일은 세로 스택.
 *
 * 폼은 이 섹션에만 둔다. 페이지 위쪽 CTA 3개는 전부 여기로 스크롤한다 —
 * 폼을 여러 곳에 두면 어느 것이 제출됐는지 추적이 갈리고, 리드도 갈린다.
 */
export function FinalCta() {
  return (
    <Section id={CONSULT_ANCHOR} tone="dark">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <h2 className="text-[clamp(1.6rem,4.6vw,2.75rem)] font-bold">{finalCta.headline}</h2>

          <div className="mt-6 space-y-1 text-[17px] text-body-muted md:text-[18px]">
            {finalCta.sub.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <p className="mt-8 border-t border-white/15 pt-6 text-[15px] text-body-muted">
            {finalCta.microcopy}
          </p>
        </div>

        <div data-reveal data-reveal-delay="120">
          <LeadForm />
        </div>
      </div>
    </Section>
  )
}
