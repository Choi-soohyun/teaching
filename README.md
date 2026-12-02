# teaching

동영상 강의 · 전자책 · 라이브 미팅을 판매하는 1인 디지털 상품 사이트.

- 기획서: [`docs/최종기획서.md`](docs/최종기획서.md)
- 개발 규칙: [`CLAUDE.md`](CLAUDE.md)

## 시작하기

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev                  # http://localhost:3000
```

## 주요 명령

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` / `npm run typecheck` | 린트 / 타입 검사 |
| `npm run db:generate` | 스키마 변경 → 마이그레이션 SQL 생성 |
| `npm run db:migrate` | Supabase에 마이그레이션 적용 |

## 진행 상황

- [x] 1단계: 프로젝트 셋업, 디자인 토큰, SEO 기본기(메타·sitemap·robots·llms.txt·JSON-LD), DB 스키마, 공개 페이지
- [ ] 2단계: 토스페이먼츠 결제 + 웹훅 → 수강권 발급
- [ ] 3단계: Supabase Auth 로그인, Vimeo 플레이어, 전자책 다운로드, Zoom 라이브
- [ ] 4단계: 게시판 (칼럼 관리, 커뮤니티, 과제 제출·피드백)
- [ ] 5단계: 이메일·알림톡, 쿠폰, 후기, IndexNow
- [ ] 6단계: 부하 테스트(k6), 보안 점검, 검색엔진 등록
