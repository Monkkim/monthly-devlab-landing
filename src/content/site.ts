/**
 * 사업자 정보 · 연락처 단일 출처.
 *
 * PRD §16-2 "데이터 값을 채워야 할 곳" 과 1:1 대응한다.
 * PENDING 이 하나라도 남아 있으면 프로덕션 빌드가 실패한다 (lib/launch-guard.ts).
 * 전자상거래법상 사업자 정보 표기는 필수다 (PRD §11 L1).
 */

/** 대표가 실제 값을 채워야 하는 자리 표시자. */
export const PENDING = '[미정]' as const

export const site = {
  /** PRD §16-1 C6 — 브랜드 확정 시 이 값만 바꾸면 페이지 전역이 따라 바뀐다. */
  brand: '월간개발실',
  tagline: '중소기업 전용 개발 구독',

  /** 폼 전송 실패 시 안내할 번호 (PRD §7-3). 푸터 · 헤더에도 쓰인다. */
  phone: PENDING,
  email: PENDING,

  business: {
    name: PENDING,
    ceo: PENDING,
    regNo: PENDING,
    address: PENDING,
  },

  /** 미확보 자산 — PRD §13. 본문 확보 전까지 "준비 중" 으로 표시된다. */
  legal: {
    terms: null as string | null,
    privacy: null as string | null,
  },

  copyrightYear: 2026,
} as const

/** 전화번호가 실제로 입력됐을 때만 돌려준다. 미입력이면 null. */
export function phoneOrNull(): string | null {
  return site.phone === PENDING ? null : site.phone
}

/** 아직 채워지지 않은 필드 경로 목록. 런치 가드와 개발용 배너가 쓴다. */
export function pendingFields(): string[] {
  const found: string[] = []
  const walk = (value: unknown, path: string) => {
    if (value === PENDING) {
      found.push(path)
      return
    }
    if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) {
        walk(child, path ? `${path}.${key}` : key)
      }
    }
  }
  walk(site, '')
  return found
}
