import { Section, Eyebrow } from '@/components/ui/Section'
import { Placeholder } from '@/components/ui/Placeholder'
import { CtaButton } from '@/components/ui/CtaButton'
import { benefits, benefitsHeadline } from '@/content/copy'

/**
 * S3 베네핏 — 비용 · 사용법 · 계약 3축 (PRD §4-2 세 개의 약속).
 *
 * 이미지-텍스트를 좌우로 교차시키고(B1 텍스트 좌 / B2 우 / B3 좌),
 * 모바일에서는 항상 이미지 → 텍스트 순으로 쌓는다.
 *
 * 가운데 B2 만 다크 타일에 올렸다. 밝은 카톡 목업이 어두운 바탕에서
 * 가장 선명하고, 세 블록 중 가운데가 눌리면서 스크롤 리듬이 생긴다.
 * 섹션 사이에 선을 긋지 않는다 — 배경색 변화가 구분선이다.
 */

function BenefitBlock({
  benefit,
  reversed,
  onDark,
}: {
  benefit: (typeof benefits)[number]
  reversed: boolean
  onDark: boolean
}) {
  return (
    <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-2 lg:gap-16">
      {/* 비주얼. 모바일에서는 순서와 무관하게 항상 먼저 온다. */}
      <div className={reversed ? 'lg:order-1' : 'lg:order-2'} data-reveal>
        <Placeholder
          ratio="4 / 3"
          label={benefit.visual.label}
          asset={benefit.visual.asset}
          variant={onDark ? 'on-dark' : 'light'}
        />
      </div>

      <div className={reversed ? 'lg:order-2' : 'lg:order-1'} data-reveal data-reveal-delay="90">
        <Eyebrow onDark={onDark}>{benefit.eyebrow}</Eyebrow>

        <h2 className="text-[clamp(1.5rem,4.2vw,2.5rem)] font-bold">
          {benefit.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        {/* PRD §9-3 — 본문 문단은 3줄을 넘기지 않는다. */}
        <div className={`mt-5 space-y-4 text-[17px] ${onDark ? 'text-body-muted' : 'text-ink-80'}`}>
          {benefit.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        {'steps' in benefit && benefit.steps ? (
          <ol className={'mt-8 grid gap-5 sm:grid-cols-3'}>
            {benefit.steps.map((step) => (
              <li key={step.n} data-reveal data-reveal-delay={String(Number(step.n) * 90)}>
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[15px] font-bold ${
                    onDark ? 'bg-white/10 text-white' : 'bg-primary/10 text-primary'
                  }`}
                >
                  {step.n}
                </span>
                <p className="mt-2.5 font-semibold">{step.title}</p>
                <p className={`text-[15px] ${onDark ? 'text-body-muted' : 'text-ink-48'}`}>
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        ) : null}

        {benefit.cta ? (
          <CtaButton
            label={benefit.cta.label}
            position={benefit.id as 'benefit_1' | 'benefit_3'}
            microcopy={benefit.cta.microcopy}
            className="mt-8"
          />
        ) : null}
      </div>
    </div>
  )
}

export function Benefits() {
  const [b1, b2, b3] = benefits

  return (
    <>
      <Section id="benefits" tone="light">
        <h2
          className="mb-12 max-w-[24ch] text-[clamp(1.75rem,5vw,2.5rem)] font-bold md:mb-16"
          data-reveal
        >
          {benefitsHeadline}
        </h2>
        <BenefitBlock benefit={b1} reversed={false} onDark={false} />
      </Section>

      <Section tone="dark">
        <BenefitBlock benefit={b2} reversed onDark />
      </Section>

      <Section tone="light">
        <BenefitBlock benefit={b3} reversed={false} onDark={false} />
      </Section>
    </>
  )
}
