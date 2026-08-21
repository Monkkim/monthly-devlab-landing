import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileStickyCta } from '@/components/layout/MobileStickyCta'
import { ScrollDepth } from '@/components/ui/ScrollDepth'
import { Reveal } from '@/components/ui/Reveal'
import { Hero } from '@/components/sections/Hero'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { Benefits } from '@/components/sections/Benefits'
import { Capabilities } from '@/components/sections/Capabilities'
import { Testimonials } from '@/components/sections/Testimonials'
import { Faq } from '@/components/sections/Faq'
import { FinalCta } from '@/components/sections/FinalCta'
import { CONSULT_ANCHOR } from '@/content/copy'

/**
 * 「월간개발실」 랜딩페이지 (PRD §5 정보구조).
 *
 * 섹션 순서와 배경 리듬:
 *   Header(black) → S1 Hero(white) → S2 신뢰(parchment)
 *   → S3 B1 비용(white) → B2 사용법(dark) → B3 계약(white)
 *   → B4 만들 수 있는 것(parchment) → S4 후기(white)
 *   → S5 FAQ(parchment) → S6 최종CTA+폼(dark) → S7 푸터(parchment)
 *
 * Primary CTA 는 정확히 4회 등장한다 (Hero / B1 / B3 / 폼 제출 버튼) —
 * 여기에 모바일 고정 바가 별도로 붙는다 (PRD §8).
 */
export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        본문으로 건너뛰기
      </a>

      <Header />

      <main id="main">
        <Hero />
        <TrustStrip />
        <Benefits />
        <Capabilities />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>

      <Footer />

      <Reveal />
      <MobileStickyCta />
      <ScrollDepth sections={['benefits', 'testimonials', 'faq', CONSULT_ANCHOR]} />
    </>
  )
}
