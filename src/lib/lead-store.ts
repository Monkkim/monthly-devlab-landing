import { appendFile, mkdir } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

/**
 * 리드 저장.
 *
 * 로컬에서는 프로젝트 안의 .leads/leads.jsonl 에 쌓는다.
 * Vercel 같은 서버리스에서는 파일시스템이 읽기 전용이라 이 쓰기가 실패한다.
 * 그때는 /tmp 로 떨어지지만 인스턴스가 사라지면 같이 사라진다 —
 * 즉 서버리스에서 파일은 저장소가 아니라 흔적일 뿐이다.
 *
 * 실제 트래픽을 받기 전에 반드시 내구성 있는 저장소를 붙여야 한다
 * (PRD §10 — 저장소·알림 채널은 구현 착수 시점에 프로비저닝하여 확정).
 * 그때까지는 웹훅(SLACK_WEBHOOK_URL 등)이 유일하게 믿을 수 있는 경로다.
 */

export type LeadRecord = Record<string, unknown>
export type Sink = 'file' | 'tmp' | 'none'

const READONLY_FS = new Set(['EROFS', 'EACCES', 'EPERM'])

function isReadOnlyError(err: unknown): boolean {
  return typeof err === 'object' && err !== null && READONLY_FS.has(String((err as { code?: string }).code))
}

async function write(file: string, record: LeadRecord): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true })
  await appendFile(file, JSON.stringify(record) + '\n', 'utf8')
}

/**
 * 저장을 시도하고 어디에 남았는지 알려준다.
 * 저장에 실패해도 예외를 던지지 않는다 — 파일이 유일한 경로가 아니기 때문에
 * (로그와 웹훅이 남아 있다) 고객에게 실패를 알릴 이유가 없다.
 */
export async function persistLead(record: LeadRecord): Promise<Sink> {
  const primary = path.resolve(process.cwd(), process.env.LEADS_FILE ?? '.leads/leads.jsonl')

  try {
    await write(primary, record)
    return 'file'
  } catch (err) {
    if (!isReadOnlyError(err)) {
      console.error('[lead] 파일 저장 실패:', err)
    }
  }

  try {
    await write(path.join(os.tmpdir(), 'leads.jsonl'), record)
    return 'tmp'
  } catch {
    return 'none'
  }
}
