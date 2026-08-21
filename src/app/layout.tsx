import type { Metadata, Viewport } from 'next'
import './globals.css'
import { seo } from '@/content/copy'
import { faqs } from '@/content/faq'
import { site, PENDING } from '@/content/site'
import { assertLaunchReady, showSampleMarkers } from '@/lib/launch-guard'

/* 미완성 콘텐츠 상태로 프로덕션 빌드가 나가지 않도록 여기서 막는다. */
assertLaunchReady()

/**
 * 샘플 후기나 미기재 사업자 정보가 남아 있는 동안에는 검색 색인을 막는다.
 * 가드를 우회해 시안을 배포할 때(ALLOW_SAMPLE_CONTENT=true) 그 페이지가
 * 검색에 잡히면 가드를 둔 의미가 없다.
 */
const launchReady = !showSampleMarkers && process.env.ALLOW_SAMPLE_CONTENT !== 'true'

/**
 * 배포 도메인. Vercel 이 주는 값을 우선 쓰고, 없으면 로컬로 떨어진다.
 * 이 값이 없으면 OG 이미지 경로가 상대경로로 남아 카톡 미리보기가 깨진다.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    : new URL('http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: seo.title,
  description: seo.description,
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: 'website',
    locale: 'ko_KR',
    siteName: site.brand,
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
  },
  robots: launchReady ? { index: true, follow: true } : { index: false, follow: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

/**
 * 구조화 데이터. 카피를 고치면 이쪽이 따라 바뀌도록 content 모듈에서 만든다.
 * 손으로 옮겨 적으면 언젠가 화면과 어긋난다.
 */
function jsonLd() {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'LocalBusiness',
      '@id': '#business',
      name: site.business.name === PENDING ? site.brand : site.business.name,
      description: seo.description,
      ...(site.phone !== PENDING ? { telephone: site.phone } : {}),
      ...(site.email !== PENDING ? { email: site.email } : {}),
      ...(site.business.address !== PENDING
        ? { address: { '@type': 'PostalAddress', streetAddress: site.business.address } }
        : {}),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer.join(' ') },
      })),
    },
  ]

  return { '@context': 'https://schema.org', '@graph': graph }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard — PRD §9-2. 한글 가독성이 이 페이지 타깃(50대 독자)에 직결된다. */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
