import { NextResponse } from 'next/server'
import { leadSchema } from '@/lib/lead-schema'
import { persistLead } from '@/lib/lead-store'
import { checkRateLimit } from '@/lib/rate-limit'
import { notifyLead } from '@/lib/notify'

/**
 * 리드 수신 (PRD §7).
 *
 * 저장소 벤더는 PRD 가 지정하지 않았다 (§10). v1 은 파일에 append 하고
 * 환경변수가 있으면 웹훅으로 알린다. 실제 저장소가 정해지면 4번 단계만
 * 바꾸면 되고, 검증·스팸 방지·응답 계약은 그대로 남는다.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for')
  if (fwd) return fwd.split(',')[0].trim()
  return req.headers.get('x-real-ip') ?? 'unknown'
}

export async function POST(req: Request) {
  const ip = clientIp(req)

  // 1. 속도 제한
  const limit = checkRateLimit(ip)
  if (!limit.ok) {
    return NextResponse.json(
      { message: '요청이 너무 잦습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 429, headers: { 'retry-after': String(limit.retryAfterSec) } },
    )
  }

  // 2. 검증
  let raw: unknown
  try {
    raw = await req.json()
  } catch {
    return NextResponse.json({ message: '잘못된 요청입니다.' }, { status: 400 })
  }

  const parsed = leadSchema.safeParse(raw)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0])
      if (!fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return NextResponse.json(
      { message: '입력을 다시 확인해 주세요.', fieldErrors },
      { status: 400 },
    )
  }

  const lead = parsed.data

  // 3. 허니팟에 걸린 봇. 200 을 돌려주되 저장하지 않는다 —
  //    실패를 알려주면 봇이 우회 방법을 찾는다.
  if (lead.website) {
    console.warn(`[lead] 허니팟 차단 (ip=${ip})`)
    return NextResponse.json({ ok: true })
  }

  // 4. 저장
  const record = {
    receivedAt: new Date().toISOString(),
    company: lead.company,
    name: lead.name,
    phone: lead.phone,
    industry: lead.industry,
    pain: lead.pain,
    agreeMarketing: lead.agreeMarketing,
    ip,
    userAgent: req.headers.get('user-agent') ?? '',
  }

  const sink = await persistLead(record)

  // 로그는 어떤 환경에서도 남는다. 파일 저장이 안 되는 서버리스에서는
  // 이 줄이 리드를 되찾을 수 있는 마지막 수단이므로 전체를 찍는다.
  console.log(
    `[lead] 새 상담 신청 (저장=${sink}) — ${lead.company} / ${lead.name} / ${lead.phone} / ${lead.industry}` +
      (lead.pain ? ` / ${lead.pain}` : ''),
  )

  if (sink !== 'file' && !process.env.SLACK_WEBHOOK_URL && !process.env.DISCORD_WEBHOOK_URL) {
    console.warn(
      '[lead] ⚠ 내구성 있는 저장소가 없습니다. 이 리드는 런타임 로그에만 남습니다. ' +
        '실제 트래픽을 받기 전에 웹훅이나 데이터베이스를 연결하세요.',
    )
  }

  // 5. 알림. 실패해도 신청은 이미 성공이다.
  await notifyLead(lead)

  return NextResponse.json({ ok: true })
}
