/**
 * 샘플 콘텐츠 표시.
 *
 * PRD §6 S4 는 예시 후기를 그대로 게시하는 것을 금지한다. 화면에서
 * 샘플임을 못 박아 두고, 프로덕션 빌드는 lib/launch-guard.ts 가 막는다.
 */
export function SampleBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-danger/30 bg-danger/5 px-2.5 py-1 text-[11px] font-semibold text-danger">
      샘플 · 실제 고객 인터뷰 전
    </span>
  )
}
