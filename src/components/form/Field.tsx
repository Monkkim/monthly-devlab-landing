import type { ReactNode } from 'react'

/**
 * 라벨 + 입력 + 오류 메시지 한 벌.
 *
 * PRD §10 접근성 · §7-4 검증 규칙을 여기서 한 번에 지킨다.
 *  · 모든 필드에 label 을 htmlFor 로 연결
 *  · 오류는 필드 바로 아래 빨간 텍스트
 *  · aria-invalid / aria-describedby 로 스크린리더에도 같은 정보를 준다
 */
export function Field({
  id,
  label,
  required = false,
  error,
  hint,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: (props: {
    id: string
    'aria-invalid': boolean
    'aria-describedby': string | undefined
    className: string
  }) => ReactNode
}) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ')

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-danger" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {children({
        id,
        'aria-invalid': Boolean(error),
        'aria-describedby': describedBy || undefined,
        className: `w-full rounded-[11px] border bg-white px-4 py-3 text-ink transition-colors duration-200 placeholder:text-ink-48/70 focus:border-primary ${
          error ? 'border-danger' : 'border-hairline'
        }`,
      })}

      {hint ? (
        <p id={hintId} className="mt-1.5 text-[13px] text-ink-48">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-[14px] text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
