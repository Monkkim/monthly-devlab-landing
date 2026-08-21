import { ImageResponse } from 'next/og'
import { hero } from '@/content/copy'
import { site } from '@/content/site'

/**
 * OG 이미지 — 카톡 공유 시 미리보기 (PRD §10).
 *
 * 실제 디자인 이미지가 아직 없다 (PRD §13). 그때까지 카피만으로
 * 1200×630 을 생성한다. 링크를 카톡에 붙였을 때 미리보기가 비어 있는
 * 것보다 낫고, 이 타깃의 유입 상당수가 카톡 공유다.
 *
 * 실제 이미지가 나오면 이 파일을 지우고 app/opengraph-image.png 를 둔다.
 */

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = hero.headline.join(' ')

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: '#ffffff',
          padding: '96px',
        }}
      >
        <div style={{ fontSize: 30, color: '#0066cc', fontWeight: 600 }}>{hero.eyebrow}</div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: 28,
            fontSize: 76,
            fontWeight: 700,
            color: '#1d1d1f',
            letterSpacing: '-0.02em',
            lineHeight: 1.22,
          }}
        >
          {hero.headline.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        <div style={{ marginTop: 40, fontSize: 32, color: '#333333' }}>
          월 정액 · 요청은 무제한, 한 번에 한 건씩 · 평균 3영업일
        </div>
        <div style={{ marginTop: 'auto', fontSize: 28, color: '#7a7a7a' }}>{site.brand}</div>
      </div>
    ),
    size,
  )
}
