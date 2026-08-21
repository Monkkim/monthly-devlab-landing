'use client'

/**
 * 계측 이벤트 — PRD §12-3.
 *
 * 벤더를 고정하지 않는다. window.dataLayer 가 있으면 밀어 넣고(GA4·GTM),
 * 없으면 개발 콘솔에만 찍는다. Amplitude·Mixpanel 어느 쪽을 붙이든
 * 이 파일 한 곳만 고치면 된다.
 */

type EventMap = {
  page_view: Record<string, never>
  cta_click: { position: 'hero' | 'benefit_1' | 'benefit_3' | 'final' | 'sticky' }
  form_start: { first_field: string }
  form_field_error: { field: string }
  form_submit_success: Record<string, never>
  form_submit_error: { reason: string }
  faq_open: { question_id: string }
  scroll_depth: { section: string }
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

export function track<K extends keyof EventMap>(event: K, props?: EventMap[K]): void {
  if (typeof window === 'undefined') return

  const payload = { event, ...(props ?? {}) }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload)
    return
  }

  if (process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.debug('[track]', event, props ?? {})
  }
}
