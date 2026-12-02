@AGENTS.md

# 프로젝트: 1인 디지털 상품 판매 사이트

판매자 본인의 상품(동영상 강의 / 전자책 / 라이브 미팅)만 판매한다. 멀티 판매자 플랫폼이 아니다.
기획 전체는 `docs/최종기획서.md` 참고.

## 스택
- Next.js 16 (App Router, `src/`), TypeScript, Tailwind CSS v4, 폰트 Pretendard (npm 패키지, dynamic subset)
- DB: Supabase PostgreSQL + Drizzle ORM (`src/db/schema.ts`, 마이그레이션 `drizzle/`)
- 인증: Supabase Auth (카카오·구글·이메일 OTP/매직링크. 네이버는 런칭 후 추가 예정) / 결제: 토스페이먼츠 / 영상: Vimeo / 파일: Cloudflare R2 / 라이브: Zoom
- 명령: `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm run db:generate`

## 폴더 규칙
- `src/config/site.ts`: 브랜드·저자·사업자 정보. 하드코딩 금지, 여기서만 읽는다.
- `src/lib/data/`: 데이터 접근 계층. 페이지는 여기 함수만 쓴다 (지금은 샘플 데이터, 이후 DB 조회로 내부만 교체).
- `src/lib/seo/`: `buildMetadata()`(메타), `jsonld.ts`(스키마 빌더). `src/components/JsonLd.tsx`로 출력.
- `src/components/ui.tsx`: 버튼·컨테이너 등 공용 UI.

## 디자인 (토스 스타일 미감, 토스 로고·명칭·자산 사용 금지)
- 색은 `src/app/globals.css`의 `@theme` 토큰만 쓴다 (`bg-primary`, `text-ink-3`, `bg-surface` …). 임의 hex 금지.
- 흰 배경, 섹션 구분은 `bg-surface` 면, 카드 radius 20, 버튼 radius 16·높이 56, 그림자 거의 없음.
- 텍스트 대비 WCAG AA(4.5:1). 회색 배경 위 작은 글씨는 `text-ink-3` 이상 진하게.
- 모바일(390) 우선. 아이콘은 인라인 SVG(`aria-hidden`), 이모지 금지.

## SEO / AEO / GEO 필수 규칙 (모든 공개 페이지)
1. 메타데이터는 반드시 `buildMetadata()`로 만든다 (canonical 포함). 회원·결제·관리자 페이지는 `noindex: true` + `robots.ts`의 PRIVATE_PATHS에 경로 추가.
2. 페이지당 H1 하나. 소제목은 질문형을 우선한다.
3. 상세 페이지는 해당 JSON-LD(Course/Book/EducationEvent/BlogPosting) + `Breadcrumbs` + FAQ가 있으면 `FaqSection`.
4. JSON-LD에는 화면에 실제로 보이는 정보만 넣는다. 가짜 후기·평점·수치 금지 (후기 0개면 AggregateRating 생략).
5. 칼럼은 `answer`(결론 한두 문장) + `keyPoints`를 본문 위에 노출하고, 출처·작성일·수정일을 표시한다.
6. 새 공개 경로를 만들면 `src/app/sitemap.ts`, `src/app/llms.txt/route.ts`에 반영됐는지 확인한다.
7. 무거운 임베드(Vimeo 등)는 클릭 후 로드해서 Core Web Vitals를 지킨다.

## 보안·권한
- 유료 콘텐츠 접근은 `entitlements` 테이블만으로 판단한다 (만료·환불 revoked 확인).
- 과제 제출물은 본인 + 관리자만 열람 (Supabase RLS로 강제).
- 유료 Vimeo 플레이어는 서버에서 수강권 확인 후에만 렌더링한다.
- JSON-LD 출력은 `JsonLd` 컴포넌트만 사용 (`<` 이스케이프).

## 법적 요구사항 (국내 전자상거래)
- 푸터 사업자 정보, 결제 전 디지털콘텐츠 청약철회 제한 고지·동의(`orders.withdrawal_notice_agreed_at`에 기록).
