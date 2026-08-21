'use client'

import { useRef, useState } from 'react'
import { Field } from './Field'
import { PrivacyDialog } from './PrivacyDialog'
import { CTA_LABEL } from '@/content/copy'
import { phoneOrNull } from '@/content/site'
import { FIELD_ORDER, INDUSTRIES, formatPhone, leadSchema } from '@/lib/lead-schema'
import { track } from '@/lib/analytics'

type Status = 'idle' | 'submitting' | 'success' | 'error'
type Errors = Partial<Record<string, string>>

const EMPTY = {
  company: '',
  name: '',
  phone: '',
  industry: '',
  pain: '',
  agreePrivacy: false,
  agreeMarketing: false,
  website: '',
}

export function LeadForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [formError, setFormError] = useState('')
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const formRef = useRef<HTMLFormElement>(null)
  const started = useRef(false)

  const set = (key: keyof typeof EMPTY, value: string | boolean) => {
    // 첫 입력 시점에 한 번만 (PRD §12-3 form_start)
    if (!started.current && typeof value === 'string' && value.length > 0) {
      started.current = true
      track('form_start', { first_field: key })
    }
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  /** 첫 오류 필드로 포커스를 옮긴다 (PRD §7-4). */
  const focusFirstError = (found: Errors) => {
    const first = FIELD_ORDER.find((f) => found[f])
    if (!first) return
    formRef.current
      ?.querySelector<HTMLElement>(`#lead-${first}`)
      ?.focus({ preventScroll: false })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'submitting') return

    setFormError('')

    const parsed = leadSchema.safeParse(values)
    if (!parsed.success) {
      const found: Errors = {}
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0])
        if (!found[key]) {
          found[key] = issue.message
          track('form_field_error', { field: key })
        }
      }
      setErrors(found)
      focusFirstError(found)
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as {
          fieldErrors?: Errors
          message?: string
        }
        if (body.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
          setErrors(body.fieldErrors)
          focusFirstError(body.fieldErrors)
          setStatus('idle')
          track('form_submit_error', { reason: 'validation' })
          return
        }
        throw new Error(body.message ?? `${res.status}`)
      }

      setStatus('success')
      track('form_submit_success')
    } catch (err) {
      setStatus('error')
      // 전화번호가 아직 없으면 "[미정]으로 전화 주세요" 같은 문장이 나가면 안 된다.
      const phone = phoneOrNull()
      setFormError(
        phone
          ? `전송에 실패했습니다. 잠시 후 다시 시도해 주시거나, ${phone}으로 전화 주시면 바로 도와드리겠습니다.`
          : '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
      )
      track('form_submit_error', { reason: err instanceof Error ? err.message : 'unknown' })
    }
  }

  /* 성공 시 폼 영역을 통째로 성공 메시지로 교체한다 (PRD §7-3). */
  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[18px] border border-hairline bg-white p-8 text-ink"
      >
        <div className="check-pop mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
            <path
              d="M5 13l4 4L19 7"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="text-[24px] font-bold">신청이 접수되었습니다.</h3>
        <p className="mt-3 text-ink-80">
          영업일 기준 1일 이내에 적어 주신 번호로 연락드리겠습니다.
          {phoneOrNull() ? (
            <>
              <br />
              급하시면 {phoneOrNull()}으로 바로 전화 주셔도 됩니다.
            </>
          ) : null}
        </p>
      </div>
    )
  }

  const submitting = status === 'submitting'

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[18px] border border-hairline bg-white p-6 text-ink md:p-8"
    >
      {formError ? (
        <div
          role="alert"
          className="mb-5 rounded-[11px] border border-danger/30 bg-danger/5 p-4 text-[15px] text-danger"
        >
          {formError}
        </div>
      ) : null}

      <div className="space-y-5">
        <Field id="lead-company" label="회사명" required error={errors.company}>
          {(p) => (
            <input
              {...p}
              type="text"
              autoComplete="organization"
              placeholder="(주)월간상사"
              value={values.company}
              onChange={(e) => set('company', e.target.value)}
            />
          )}
        </Field>

        <Field id="lead-name" label="성함" required error={errors.name}>
          {(p) => (
            <input
              {...p}
              type="text"
              autoComplete="name"
              placeholder="김정호"
              value={values.name}
              onChange={(e) => set('name', e.target.value)}
            />
          )}
        </Field>

        <Field id="lead-phone" label="연락 받으실 번호" required error={errors.phone}>
          {(p) => (
            <input
              {...p}
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="010-0000-0000"
              value={values.phone}
              onChange={(e) => set('phone', formatPhone(e.target.value))}
            />
          )}
        </Field>

        <Field id="lead-industry" label="업종" required error={errors.industry}>
          {(p) => (
            <select
              {...p}
              className={`${p.className} appearance-none bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10`}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%237a7a7a' stroke-width='1.6' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")",
              }}
              value={values.industry}
              onChange={(e) => set('industry', e.target.value)}
            >
              <option value="">선택해 주세요</option>
              {INDUSTRIES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field
          id="lead-pain"
          label="지금 가장 불편한 업무가 있다면 (선택)"
          error={errors.pain}
        >
          {(p) => (
            <textarea
              {...p}
              rows={3}
              placeholder="예: 재고를 아직 엑셀로 관리합니다"
              value={values.pain}
              onChange={(e) => set('pain', e.target.value)}
              className={`${p.className} resize-y`}
            />
          )}
        </Field>
      </div>

      {/* 허니팟 — 사람은 볼 수 없다. 채워져 오면 봇으로 본다. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="lead-website">홈페이지 (입력하지 마세요)</label>
        <input
          id="lead-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set('website', e.target.value)}
        />
      </div>

      {/* 필수 동의와 선택 동의는 반드시 별개의 체크박스다 (PRD §11 L2/L3). */}
      <div className="mt-6 space-y-3 border-t border-hairline pt-6">
        <div>
          <div className="flex items-start gap-2.5">
            <input
              id="lead-agreePrivacy"
              type="checkbox"
              checked={values.agreePrivacy}
              onChange={(e) => set('agreePrivacy', e.target.checked)}
              aria-invalid={Boolean(errors.agreePrivacy)}
              aria-describedby={errors.agreePrivacy ? 'lead-agreePrivacy-error' : undefined}
              className="mt-1 h-[18px] w-[18px] shrink-0 accent-[var(--color-primary)]"
            />
            <label htmlFor="lead-agreePrivacy" className="text-[15px] leading-relaxed">
              <span className="font-semibold">(필수)</span> 개인정보 수집·이용에 동의합니다.{' '}
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-primary underline underline-offset-2"
              >
                자세히 보기
              </button>
            </label>
          </div>
          {errors.agreePrivacy ? (
            <p id="lead-agreePrivacy-error" role="alert" className="mt-1.5 text-[14px] text-danger">
              {errors.agreePrivacy}
            </p>
          ) : null}
        </div>

        <div className="flex items-start gap-2.5">
          <input
            id="lead-agreeMarketing"
            type="checkbox"
            checked={values.agreeMarketing}
            onChange={(e) => set('agreeMarketing', e.target.checked)}
            className="mt-1 h-[18px] w-[18px] shrink-0 accent-[var(--color-primary)]"
          />
          <label htmlFor="lead-agreeMarketing" className="text-[15px] leading-relaxed">
            <span className="font-semibold">(선택)</span> 서비스 소식과 사례를 받아보겠습니다.
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={!values.agreePrivacy || submitting}
        className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-[17px] font-semibold text-white transition-[transform,background-color,box-shadow] duration-200 hover:bg-[#0058b0] hover:shadow-[0_6px_20px_rgba(0,102,204,0.28)] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#c9c9cd] disabled:shadow-none disabled:hover:bg-[#c9c9cd] disabled:active:scale-100"
      >
        {submitting ? (
          <>
            <svg viewBox="0 0 24 24" className="h-5 w-5 animate-spin" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.3" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
            신청 중...
          </>
        ) : (
          CTA_LABEL
        )}
      </button>

      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </form>
  )
}
