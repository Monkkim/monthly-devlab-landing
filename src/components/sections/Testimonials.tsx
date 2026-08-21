import { Section } from '@/components/ui/Section'
import { SampleBadge } from '@/components/ui/SampleBadge'
import { testimonialsSection } from '@/content/copy'
import { IS_SAMPLE, testimonials } from '@/content/testimonials'

/**
 * S4 고객 후기 (PRD §6 S4).
 *
 * 세 후기는 각각 다른 반론을 해소한다 — 가격(T1) · AI 품질(T2) ·
 * 속도와 사용법(T3). 감상문("좋았어요")은 쓰지 않는다.
 *
 * 지금 담긴 것은 PRD 의 톤 참고용 예시문이다. IS_SAMPLE 이 true 인 동안
 * 카드마다 샘플 배지가 붙고, 프로덕션 빌드는 launch-guard 가 막는다.
 *
 * 후기가 하나도 없으면 섹션 자체가 사라진다 — 빈 카드로 자리를 채우지
 * 않는 것이 PRD 의 수집 규칙이다.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <Section id="testimonials" tone="light">
      <div className="flex flex-wrap items-center gap-3" data-reveal>
        <h2 className="text-[clamp(1.5rem,4.2vw,2.25rem)] font-bold">
          {testimonialsSection.headline}
        </h2>
        {IS_SAMPLE ? <SampleBadge /> : null}
      </div>

      {IS_SAMPLE ? (
        <p className="mt-3 text-[15px] text-ink-48">
          아래 후기는 레이아웃 확인용 예시문입니다. 실제 고객 인터뷰와 서면 동의를 확보한 뒤
          교체합니다.
        </p>
      ) : null}

      {/* 모바일은 가로 스와이프 (PRD §9-4) */}
      {/*
        리빌은 카드가 아니라 목록에 건다. 모바일에서는 2·3번 카드가 가로
        스와이프 영역 바깥에 있어 뷰포트와 교차하지 않는다 — 카드마다 걸면
        스와이프하기 전까지 영영 투명한 채로 남는다.
      */}
      <ul
        data-reveal
        data-reveal-delay="60"
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0"
      >
        {testimonials.map((t) => (
          <li
            key={t.id}
            className="flex w-[85vw] max-w-[420px] shrink-0 snap-start flex-col rounded-[18px] border border-hairline bg-white p-6 md:w-auto md:max-w-none"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7 shrink-0 text-hairline"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.5 6C6.5 7.5 5 10 5 13v5h6v-6H8.2c.1-1.8.9-3.1 2.6-4L9.5 6zm9 0C15.5 7.5 14 10 14 13v5h6v-6h-2.8c.1-1.8.9-3.1 2.6-4L18.5 6z" />
            </svg>

            <blockquote className="mt-4 flex-1 space-y-1.5 text-[17px] leading-relaxed text-ink">
              {t.quote.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline pt-5">
              {/* 실사 사진 자리 (PRD §13) */}
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-parchment text-[10px] text-ink-48"
              >
                사진
              </span>
              <span className="text-[15px] leading-tight">
                <span className="block font-semibold text-ink">{t.name}</span>
                <span className="block text-ink-48">{t.role}</span>
              </span>
            </figcaption>
          </li>
        ))}
      </ul>
    </Section>
  )
}
