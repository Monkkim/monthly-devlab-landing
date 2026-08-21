import { site, PENDING } from '@/content/site'

/**
 * 푸터 (PRD §6 S7).
 *
 * 사업자 정보 표기는 전자상거래법 요구사항이고(§11 L1),
 * 개인정보처리방침은 상시 접근 가능해야 하며 시각적으로 강조한다(§11 L4).
 */

function LegalLink({ label, href, bold = false }: { label: string; href: string | null; bold?: boolean }) {
  const cls = bold ? 'font-bold text-ink' : 'text-ink-80'

  // 본문이 아직 없다 (PRD §13). 없는 링크를 있는 척 걸지 않는다.
  if (!href) {
    return (
      <span className={`${cls} opacity-60`}>
        {label}
        <span className="ml-1 text-[13px] font-normal text-ink-48">(준비 중)</span>
      </span>
    )
  }

  return (
    <a href={href} className={`${cls} underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline`}>
      {label}
    </a>
  )
}

export function Footer() {
  const b = site.business
  const anyPending = [b.name, b.ceo, b.regNo, b.address, site.email, site.phone].some(
    (v) => v === PENDING,
  )

  return (
    <footer className="bg-parchment py-14 text-ink-80">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8" data-reveal>
        <p className="text-[17px] font-bold text-ink">{site.brand}</p>

        <div className="mt-5 space-y-1 text-[14px] leading-relaxed">
          <p>
            상호 {b.name} · 대표 {b.ceo} · 사업자등록번호 {b.regNo}
          </p>
          <p>주소 {b.address}</p>
          <p>
            이메일 {site.email} · 전화 {site.phone}
          </p>
        </div>

        {anyPending ? (
          <p className="mt-4 text-[13px] text-ink-48">
            대괄호 항목은 사업자 정보 확정 후 <code>src/content/site.ts</code> 에서 채웁니다.
          </p>
        ) : null}

        <nav
          aria-label="약관 및 정책"
          className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px]"
        >
          <LegalLink label="이용약관" href={site.legal.terms} />
          <span aria-hidden="true" className="text-hairline">
            |
          </span>
          {/* PRD §S7 규칙 — 개인정보처리방침만 볼드 */}
          <LegalLink label="개인정보처리방침" href={site.legal.privacy} bold />
          <span aria-hidden="true" className="text-hairline">
            |
          </span>
          <a href="#faq" className="text-ink-80 underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline">
            자주 묻는 질문
          </a>
        </nav>

        <p className="mt-8 text-[12px] text-ink-48">
          © {site.copyrightYear} {site.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
