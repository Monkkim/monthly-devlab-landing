/**
 * IP 단위 슬라이딩 윈도우 제한 (PRD §7-4 스팸 방지).
 *
 * 캡차는 쓰지 않는다 — 이 타깃(50대 중소기업 대표)의 이탈률을 크게 높인다는
 * 판단이 PRD 에 명시돼 있다. 대신 허니팟 + 이 제한으로 막는다.
 *
 * 인스턴스 메모리에만 산다. 서버리스에서 여러 인스턴스로 갈리면 한도가
 * 인스턴스마다 따로 적용된다. v1 리드폼 수준에서는 충분하고, 트래픽이
 * 늘면 Upstash 같은 공유 저장소로 이 파일만 갈아끼우면 된다.
 */

const WINDOW_MS = 10 * 60 * 1000
const MAX_HITS = 5

const hits = new Map<string, number[]>()

export function checkRateLimit(key: string): { ok: boolean; retryAfterSec: number } {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS)

  if (recent.length >= MAX_HITS) {
    const oldest = recent[0]
    return { ok: false, retryAfterSec: Math.ceil((WINDOW_MS - (now - oldest)) / 1000) }
  }

  recent.push(now)
  hits.set(key, recent)

  // 오래된 키를 흘려보낸다. 요청량이 적어 이 정도 청소로 충분하다.
  if (hits.size > 1000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k)
    }
  }

  return { ok: true, retryAfterSec: 0 }
}
