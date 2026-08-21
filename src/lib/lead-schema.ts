import { z } from 'zod'

/**
 * 리드 폼 스키마 — PRD §7. 클라이언트와 서버가 같은 규칙을 공유한다.
 * 필드는 5개다. PRD 는 "이 이상 늘리지 않는다" 고 못 박았다.
 */

export const INDUSTRIES = [
  '제조',
  '유통·도소매',
  '건설·시공',
  '요식·프랜차이즈',
  '병원·의료',
  '교육',
  '물류·운수',
  '서비스업',
  '기타',
] as const

/** 숫자·하이픈만, 10~11자리 (PRD §7-4). */
const PHONE_RE = /^\d{2,3}-?\d{3,4}-?\d{4}$/

export const leadSchema = z.object({
  company: z
    .string({ required_error: '회사명을 입력해 주세요.' })
    .trim()
    .min(1, '회사명을 입력해 주세요.')
    .max(40, '회사명은 40자까지 입력하실 수 있습니다.'),
  name: z
    .string({ required_error: '성함을 입력해 주세요.' })
    .trim()
    .min(1, '성함을 입력해 주세요.')
    .max(40, '성함은 40자까지 입력하실 수 있습니다.'),
  phone: z
    .string({ required_error: '연락 받으실 번호를 입력해 주세요.' })
    .trim()
    .min(1, '연락 받으실 번호를 입력해 주세요.')
    .regex(PHONE_RE, '연락처를 다시 확인해 주세요. 예: 010-0000-0000')
    .refine((v) => {
      const digits = v.replace(/\D/g, '')
      return digits.length >= 10 && digits.length <= 11
    }, '연락처는 10~11자리 숫자여야 합니다.'),
  industry: z.enum(INDUSTRIES, { errorMap: () => ({ message: '업종을 선택해 주세요.' }) }),
  pain: z.string().trim().max(1000, '1,000자까지 입력하실 수 있습니다.').optional().default(''),

  /**
   * 개인정보 수집·이용 동의는 필수, 마케팅 수신 동의는 선택.
   * 두 개를 하나로 묶으면 개인정보보호법·정보통신망법 위반이다 (PRD §11 L2/L3).
   */
  agreePrivacy: z.literal(true, {
    errorMap: () => ({ message: '개인정보 수집·이용에 동의해 주셔야 신청이 가능합니다.' }),
  }),
  agreeMarketing: z.boolean().default(false),

  /**
   * 허니팟 (PRD §7-4). 사람에게는 보이지 않으므로 비어 있어야 정상이다.
   *
   * 여기서 막지 않는다 — 스키마가 거절하면 400 응답에 "website" 필드명이
   * 실려 나가고, 봇은 그 필드만 비우면 통과한다는 걸 알게 된다.
   * 값은 통과시키고 라우트가 조용히 버린다.
   */
  website: z.string().optional().default(''),
})

export type LeadInput = z.input<typeof leadSchema>
export type Lead = z.output<typeof leadSchema>

/** 입력 중 자동 하이픈 삽입 (PRD §7-4). 지우는 동작을 방해하지 않는다. */
export function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').slice(0, 11)
  if (d.length < 4) return d
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`
  if (d.length === 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`
}

/** 폼에 표시할 필드 순서. 첫 오류 필드로 포커스를 옮길 때도 이 순서를 쓴다. */
export const FIELD_ORDER = ['company', 'name', 'phone', 'industry', 'pain', 'agreePrivacy'] as const
export type FieldName = (typeof FIELD_ORDER)[number]
