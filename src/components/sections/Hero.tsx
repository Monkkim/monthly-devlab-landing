import { Section, Eyebrow } from '@/components/ui/Section'
import { Placeholder } from '@/components/ui/Placeholder'
import { CtaButton } from '@/components/ui/CtaButton'
import { hero } from '@/content/copy'

/**
 * S1 Hero — 3초 안에 "나에게 필요한 것"임을 인지시킨다 (PRD §5).
 *
 * H1 이 "AI" 가 아니라 "개발자 안 뽑고" 로 시작하는 것이 이 페이지의
 * 핵심 판단이다. 타깃이 이미 머릿속에서 계산해 본 유일한 대안(채용)을
 * 정면으로 지목해 주의를 잡는다 (PRD §6 S1 카피 작성 의도).
 *
 * 별점 + "[OO]개 회사" 신뢰 스트립은 두지 않았다. 검증된 수치가 없는
 * 상태에서 표시하면 표시광고법 위반이다 (PRD §4-4, §11 L8).
 * 실적이 쌓이면 마이크로카피 아래에 되살린다.
 */
export function Hero() {
  return (
    <Section id="hero" tone="light" className="pt-12 md:pt-16">
      <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-[55fr_45fr] lg:gap-16">
        <div>
          <div className="rise-in">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </div>

          <h1
            className="rise-in text-[clamp(1.75rem,6.2vw,3.5rem)] font-bold"
            style={{ animationDelay: '60ms' }}
          >
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <div
            className="rise-in mt-6 max-w-[36rem] space-y-1 text-[17px] text-ink-80 md:text-[18px]"
            style={{ animationDelay: '140ms' }}
          >
            {hero.sub.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          {/* 모바일에서는 비주얼 다음에 CTA 가 오도록 순서를 바꾼다 (PRD §6 S1 레이아웃). */}
          <div className="rise-in hidden lg:block" style={{ animationDelay: '220ms' }}>
            <CtaButton
              label={hero.cta}
              position="hero"
              microcopy={hero.microcopy}
              className="mt-8"
            />
          </div>
        </div>

        <div className="rise-in" style={{ animationDelay: '180ms' }}>
          <Placeholder
            ratio="4 / 3"
            label="실제로 만들어 드린 재고 입력 화면 목업"
            asset="Hero 스크린샷 (PRD §13)"
          />
        </div>

        <CtaButton
          label={hero.cta}
          position="hero"
          microcopy={hero.microcopy}
          className="rise-in lg:hidden"
        />
      </div>
    </Section>
  )
}
