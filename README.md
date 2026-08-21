# 월간개발실 랜딩페이지

중소기업 대상 개발 대행 리테이너 구독 서비스의 리드 수집용 단일 랜딩페이지.
[`PRD.md`](./PRD.md) 의 요구사항을 구현한 것이다.

## 실행

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

폼을 제출하면 `.leads/leads.jsonl` 에 쌓이고 서버 콘솔에 찍힌다.
`.env.example` 을 `.env.local` 로 복사하면 Slack·Discord 웹훅 알림을 붙일 수 있다.

## 구조

```
src/
├── app/          layout(메타·JSON-LD·런치 가드) · page(섹션 조립) · api/lead
├── components/   layout · sections(S1~S7) · ui · form
├── content/      카피·FAQ·후기·사업자 정보  ← 문구 수정은 전부 여기서
└── lib/          검증 스키마 · 계측 · 웹훅 · 저장 · 속도 제한 · 런치 가드
```

카피와 컴포넌트를 분리해 두었다. 문구 수정, `[미정]` 채우기, A/B 테스트는
`src/content/` 안에서만 일어나야 한다.

## 런칭 전 반드시 채워야 할 것

프로덕션 빌드는 아래가 남아 있으면 **의도적으로 실패한다**
([`src/lib/launch-guard.ts`](./src/lib/launch-guard.ts)).
법적 요건을 사람 기억이 아니라 빌드가 지키게 한 것이다.

| 대상 | 내용 | 근거 |
|---|---|---|
| `src/content/site.ts` | 상호·대표·사업자등록번호·주소·연락처 | 전자상거래법 (PRD §11 L1) |
| `src/content/testimonials.ts` | 실제 고객 인터뷰 3건 + 서면 동의 → `IS_SAMPLE = false` | 표시광고법 (PRD §11 L7) |

현재 담긴 후기는 PRD의 톤 참고용 **예시문이며 실제 고객 후기가 아니다.**
화면에도 샘플 배지가 붙는다.

시안 공유용으로만 우회할 수 있다. 이 경우 검색 색인도 함께 차단된다.

```bash
ALLOW_SAMPLE_CONTENT=true pnpm build
```

그 밖에 채워야 할 자산: 화면 목업 4종, 실제 OG 이미지, 이용약관·개인정보처리방침 본문.

## 리드 저장에 관한 주의

기본 저장은 로컬 파일이다. Vercel 같은 서버리스에서는 파일시스템이 읽기 전용이라
리드가 런타임 로그에만 남는다. **실제 트래픽을 받기 전에 웹훅이나 데이터베이스를
반드시 연결해야 한다.** 그 상태를 감지하면 서버 로그에 경고가 찍힌다.

## 기술

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Zod · Pretendard

아코디언과 모달은 네이티브 `<details>` / `<dialog>` 로 구현했다 — 키보드 조작과
스크린리더 대응이 기본으로 따라온다.
