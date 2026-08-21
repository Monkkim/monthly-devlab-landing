import { IS_SAMPLE } from '@/content/testimonials'
import { pendingFields } from '@/content/site'

/**
 * 미완성 콘텐츠 상태로 프로덕션 빌드가 나가는 것을 막는다.
 *
 * 사람 기억에 맡기면 언젠가 반드시 새어 나가는 두 가지를 빌드가 막는다.
 *  1. 샘플 후기 게시  → 표시광고법 위반 (PRD §11 L7)
 *  2. 사업자 정보 누락 → 전자상거래법 위반 (PRD §11 L1)
 *
 * 시안 공유용으로 배포해야 하면 ALLOW_SAMPLE_CONTENT=true 로 우회한다.
 * 개발 서버(next dev)는 항상 통과하고 화면에 샘플 배지만 노출한다.
 */
export function assertLaunchReady(): void {
  if (process.env.NODE_ENV !== 'production') return
  if (process.env.ALLOW_SAMPLE_CONTENT === 'true') return

  const problems: string[] = []

  if (IS_SAMPLE) {
    problems.push(
      '고객 후기가 아직 샘플입니다. 실제 인터뷰와 서면 동의를 확보한 뒤 ' +
        'src/content/testimonials.ts 의 IS_SAMPLE 을 false 로 바꿔 주세요. (표시광고법 · PRD §11 L7)',
    )
  }

  const pending = pendingFields()
  if (pending.length > 0) {
    problems.push(
      `사업자 정보가 비어 있습니다: ${pending.join(', ')}. ` +
        'src/content/site.ts 를 채워 주세요. (전자상거래법 · PRD §11 L1)',
    )
  }

  if (problems.length > 0) {
    throw new Error(
      [
        '',
        '━━━ 런칭 준비가 끝나지 않아 빌드를 중단합니다 ━━━',
        ...problems.map((p, i) => `  ${i + 1}. ${p}`),
        '',
        '  시안 공유 목적이라면 ALLOW_SAMPLE_CONTENT=true 로 빌드하세요.',
        '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
        '',
      ].join('\n'),
    )
  }
}

/** 화면에 "샘플" 표시를 띄워야 하는 상태인가. */
export const showSampleMarkers = IS_SAMPLE
