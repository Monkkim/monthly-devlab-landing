'use client'

import { Section } from '@/components/ui/Section'
import { faqSection } from '@/content/copy'
import { faqs } from '@/content/faq'
import { track } from '@/lib/analytics'

/**
 * S5 FAQ (PRD §6 S5).
 *
 * <details>/<summary> 네이티브 아코디언을 쓴다. 키보드 조작 · 스크린리더
 * 대응 · 브라우저 내 검색(Ctrl+F 로 접힌 내용까지 찾기)이 공짜로 따라오고,
 * 자바스크립트가 죽어도 열린다.
 *
 * F1 만 기본 펼침, 여러 개 동시 펼침 허용 (PRD 동작 규칙).
 * name 속성을 주면 하나만 열리는 아코디언이 되므로 주지 않는다.
 */
export function Faq() {
  return (
    <Section id="faq" tone="parchment">
      <div data-reveal>
        <h2 className="text-[clamp(1.5rem,4.2vw,2.25rem)] font-bold">{faqSection.headline}</h2>
        <p className="mt-3 text-[17px] text-ink-80">{faqSection.sub}</p>
      </div>

      <div className="mt-10 border-t border-hairline">
        {faqs.map((item, i) => (
          <details
            key={item.id}
            data-reveal
            data-reveal-delay={String(i * 55)}
            className="faq-item border-b border-hairline"
            open={item.defaultOpen}
            onToggle={(e) => {
              if ((e.currentTarget as HTMLDetailsElement).open) {
                track('faq_open', { question_id: item.id })
              }
            }}
          >
            <summary className="flex items-start justify-between gap-4 py-5 text-[17px] font-semibold text-ink md:text-[19px]">
              <span>{item.question}</span>
              <svg
                viewBox="0 0 24 24"
                className="faq-plus mt-1 h-5 w-5 shrink-0 text-ink-48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>

            <div className="faq-answer space-y-3 pb-6 pr-8 text-[17px] leading-relaxed text-ink-80">
              {item.answer.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </details>
        ))}
      </div>

      <p className="mt-10 text-[17px] text-ink-80" data-reveal>
        {faqSection.closing}
      </p>
    </Section>
  )
}
