import type { Lead } from './lead-schema'

/**
 * 리드 알림 — 환경변수가 있으면 보내고, 없으면 아무것도 하지 않는다.
 *
 * PRD §10 은 알림 채널 벤더를 지정하지 않았다. 채널이 확정되면
 * 이 파일에 함수 하나를 더하면 되고, 그때까지 폼은 그대로 동작한다.
 */

function summarize(lead: Lead): string {
  return [
    '새 상담 신청이 들어왔습니다.',
    `회사명: ${lead.company}`,
    `성함: ${lead.name}`,
    `연락처: ${lead.phone}`,
    `업종: ${lead.industry}`,
    lead.pain ? `불편한 업무: ${lead.pain}` : '불편한 업무: (미기재)',
    `마케팅 수신 동의: ${lead.agreeMarketing ? '동의' : '미동의'}`,
  ].join('\n')
}

async function post(url: string, body: unknown): Promise<void> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(5000),
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
}

/**
 * 알림 실패가 폼 제출 실패가 되어서는 안 된다.
 * 고객은 이미 신청을 마쳤고, 리드는 파일에 저장돼 있다.
 */
export async function notifyLead(lead: Lead): Promise<void> {
  const text = summarize(lead)
  const targets: Promise<void>[] = []

  if (process.env.SLACK_WEBHOOK_URL) {
    targets.push(post(process.env.SLACK_WEBHOOK_URL, { text }))
  }
  if (process.env.DISCORD_WEBHOOK_URL) {
    targets.push(post(process.env.DISCORD_WEBHOOK_URL, { content: text }))
  }
  if (targets.length === 0) return

  const results = await Promise.allSettled(targets)
  for (const r of results) {
    if (r.status === 'rejected') {
      console.error('[lead] 알림 전송 실패 (리드는 저장됨):', r.reason)
    }
  }
}
