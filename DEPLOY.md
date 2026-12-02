# 배포 가이드 — www.public-id.co.kr

Next.js(App Router) 사이트를 Vercel에 배포한다. 대부분의 페이지는 빌드 때 정적으로 만들어지고, 블로그·게시판·안전신고·관리자 등 일부는 요청 때마다 서버에서 렌더한다(`force-dynamic`). 사이트맵은 1시간 ISR이다(관리자 글 등록·삭제 때 바로 갱신).

## 도메인 현황

| 항목 | 값 |
|---|---|
| 소유자(등록인) | 주식회사 퍼블릭아이디 |
| 등록기관 | 후이즈 / Whois Corp. — https://whois.co.kr (2026-06 확인) |
| 만료일 | 2028-08-16 (2026-06 확인) |
| 현재 네임서버 | `ns1.vercel-dns.com`, `ns2.vercel-dns.com` (Vercel DNS, 2026-09 확인) |
| 기준 주소 | `https://www.public-id.co.kr` — apex(`public-id.co.kr`)는 www로 308 이동 |
| 메일 | public-id@naver.com (도메인 메일 없음) |

DNS 레코드는 Vercel 프로젝트의 **Settings → Domains**에서 관리한다. 네임서버 자체를 바꿀 때만 후이즈(등록기관)에서 작업한다.

## 배포

1. `npm run build`로 빌드가 통과하는지 확인한다(빌드가 깨진 채 push 금지).
2. `git push` — `master`에 push 하면 Vercel이 프로덕션을 자동으로 다시 배포한다. `npx vercel --prod` 수동 배포는 필요 없다.
3. 배포 뒤 실제 브라우저로 데스크톱·모바일 2벌을 확인한다(방법은 `AGENTS.md`의 '배포 검증').

- 환경변수는 Vercel 프로젝트 설정에만 둔다. `.env*`는 커밋하지 않는다.
- 프로덕션 배포가 성공하면 `.github/workflows/indexnow.yml`이 바뀐 공개 URL을 IndexNow로 자동 제출한다.
- 빌드 건너뛰기(2026-12-02, Vercel 12-08 빌드 사용량 과금 대비): `vercel.json`의 `ignoreCommand`가 `src`·`public`·`package*.json`·`next.config.ts`·`tsconfig.json`·`postcss.config.mjs`·`vercel.json`이 안 바뀐 커밋은 빌드하지 않는다(문서·스크립트·`.github`만 바뀐 push). 소식·블로그·videos 데이터는 `src/content`라 항상 빌드된다. 사이트에 영향 없는 커밋이라도 꼭 다시 배포해야 하면 커밋 메시지에 `[build]`를 넣는다. 빌드 경로에 새 최상위 폴더를 쓰게 되면 그 폴더를 `ignoreCommand` 목록에 더한다.
- 제안서 내려받기·상담 요청 기록(2026-12-03): `/products#contents`의 PDF 클릭은 Vercel Analytics 커스텀 이벤트 `proposal_download`, 카드의 '이 제안서로 상담 요청' 클릭은 `proposal_consult`로 남는다(속성 `code`=C00~C07 · `ref`=유입 호스트 · `utm`=첫 방문 꼬리표 source/medium/campaign, 없으면 "(none)"). 입력 칸·쿠키는 새로 만들지 않았다.
- 읽는 법: Vercel 대시보드 → public-id-web → Analytics → Events 에서 이벤트 이름을 고르고 속성(code·utm·ref)으로 나눠 본다. 상담으로 이어졌는지는 `/contact?msg=`가 문의 내용에 `[C01 어린이 교통안전 제안서]`를 미리 채우므로 leads 표·회사 메일 본문의 그 머리말로 센다. 시험 클릭은 utm이 `audit-test/check`인 것(2026-12-03)이다.
- 이벤트 속성은 대시보드에서만 본다(스크립트로 읽는 공식 경로는 확인 못 함 — 추정). 파일별 횟수를 스크립트로 세고 싶으면 `/api` 기록 표를 새로 만들어야 하므로 대표 판단 사안.
- 볼트 없이 이 저장소만 받은 환경(클라우드 세션)에서는 `master`에 직접 push 하지 말고 브랜치+PR로 낸다.

## 로컬 명령어

```bash
npm run dev    # 개발 서버 http://localhost:3000
npm run build  # 프로덕션 빌드 검증
npm start      # 빌드 결과 로컬 실행
npm run lint   # eslint
```
