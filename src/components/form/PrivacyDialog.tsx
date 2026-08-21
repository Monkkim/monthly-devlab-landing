'use client'

import { useEffect, useRef } from 'react'

/**
 * 개인정보 수집·이용 안내 모달 (PRD §7-2).
 *
 * 네이티브 <dialog> 의 showModal() 을 쓴다. 포커스 트랩 · ESC 닫기 ·
 * 배경 비활성화가 브라우저 기본 동작으로 따라온다.
 */
export function PrivacyDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // 배경(dialog 자체)을 눌렀을 때만 닫는다. 내용 클릭은 통과시킨다.
        if (e.target === ref.current) onClose()
      }}
      aria-labelledby="privacy-dialog-title"
      className="m-auto w-[min(560px,calc(100vw-32px))] rounded-[18px] border border-hairline bg-white p-0 text-ink backdrop:bg-black/40"
    >
      <div className="p-6 md:p-8">
        <h2 id="privacy-dialog-title" className="text-[21px] font-bold">
          개인정보 수집·이용 안내
        </h2>

        <dl className="mt-5 space-y-4 text-[15px] leading-relaxed">
          <div>
            <dt className="font-semibold">수집 항목</dt>
            <dd className="text-ink-80">회사명, 성함, 연락처, 업종, 문의 내용</dd>
          </div>
          <div>
            <dt className="font-semibold">이용 목적</dt>
            <dd className="text-ink-80">상담 요청에 대한 회신 및 서비스 안내</dd>
          </div>
          <div>
            <dt className="font-semibold">보유 기간</dt>
            <dd className="text-ink-80">상담 종료 후 1년 (동의 철회 시 즉시 파기)</dd>
          </div>
        </dl>

        <p className="mt-5 text-[14px] text-ink-48">
          동의를 거부하실 수 있으나, 이 경우 상담 신청 접수가 불가능합니다.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 min-h-[48px] w-full rounded-full bg-primary px-6 text-[17px] font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-[#0058b0] active:scale-95"
        >
          확인
        </button>
      </div>
    </dialog>
  )
}
