import { Section } from '@/components/ui/Section'
import { capabilities } from '@/content/copy'

/**
 * B4 만들 수 있는 것 (PRD §6 S3 선택 블록).
 *
 * 와이어프레임의 "Features secondary" 를 반영해 기능 나열은 베네핏 3블록
 * 다음, 후기 앞에 둔다. 카드는 Apple 의 store-utility-card 문법이다 —
 * 흰 배경 · 18px 반경 · 1px 실선 · 그림자 없음.
 */
export function Capabilities() {
  return (
    <Section tone="parchment">
      <h2 className="text-[clamp(1.5rem,4.2vw,2.25rem)] font-bold" data-reveal>
        {capabilities.headline}
      </h2>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.items.map((item, i) => (
          <li
            key={item.title}
            data-reveal
            data-reveal-delay={String(i * 70)}
            className="rounded-[18px] border border-hairline bg-white p-6 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-ink/20"
          >
            <p className="text-[17px] font-semibold text-ink">{item.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-80">{item.desc}</p>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-[17px] text-ink-80" data-reveal>
        {capabilities.footnote}
      </p>
    </Section>
  )
}
