# VISUAL MOUNTAIN

기존 포트폴리오를 Next.js App Router + TypeScript + Sanity Studio로 전환한 로컬 프로젝트입니다. 기존 `index.html`은 원본으로 보존했습니다. 실제 앱의 진입점은 `app/page.tsx`입니다.

## 실행

Node.js 22.12 이상을 설치한 뒤 이 디렉터리에서 실행하세요.

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

- 포트폴리오: http://localhost:3000
- 관리자: http://localhost:3000/studio
- 코드 저장 시 Next.js Fast Refresh가 화면을 갱신합니다.
- `npm run typecheck`: TypeScript 검사
- `npm run build` 및 `npm start`: 프로덕션 빌드·실행

Sanity 프로젝트 ID가 비어 있으면 기존 4개 프로젝트 예시가 표시되고 Studio는 연결 안내를 표시합니다. Sanity를 연결하면 CMS 데이터만 표시합니다. 빈 CMS에는 프로젝트를 먼저 등록해야 합니다. 네트워크 오류를 예시 데이터로 숨기지 않습니다.

## Sanity 연결

1. https://www.sanity.io/manage 에서 프로젝트와 `production` dataset을 만드세요. 이 구성은 공개 포트폴리오용 **public dataset**을 기준으로 합니다. 업로드한 미디어는 공개 CDN URL로 제공되므로 비공개 원본은 업로드하지 마세요.
2. `.env.local`의 `NEXT_PUBLIC_SANITY_PROJECT_ID`와 `NEXT_PUBLIC_SANITY_DATASET`을 입력하세요.
3. Sanity 프로젝트의 API → CORS origins에 `http://localhost:3000`과 실제 사이트 origin을 추가하고 **Allow credentials**를 활성화하세요. `127.0.0.1` 주소로 접속한다면 해당 origin도 추가하세요.
4. API → Tokens에서 **Viewer** 토큰을 생성해 `SANITY_API_READ_TOKEN`에 입력하세요. 이 값은 서버에서만 사용합니다. `NEXT_PUBLIC_` 접두사를 붙이거나 Git에 커밋하지 마세요. 초안 미리보기에는 이 토큰이 필요합니다.
5. 개발 서버를 재시작하고 `/studio`에서 Sanity 계정으로 로그인하세요. 프로젝트 멤버 권한에 따라 편집할 수 있습니다.

## 영상·이미지 관리

Studio → 프로젝트 → 새 문서를 만들고 제목, 분류, 클라이언트, 설명, 순서를 입력하세요. 커버 이미지와 대체 텍스트를 등록하고 이미지 갤러리를 구성할 수 있습니다. 현재 로고는 `public/assets/visual-mountain-logo.png` 원본을 그대로 사용하여 메탈릭 그라데이션을 보존했습니다.

- 영상 연결 방식 **영상 업로드**: MP4/WebM을 업로드하거나 기존 파일을 교체하세요. MP4(H.264)를 권장합니다.
- **외부 영상 파일 URL**: 직접 재생 가능한 HTTPS MP4/WebM 주소를 입력하세요. YouTube/Vimeo의 페이지 주소는 재생 소스로 지원하지 않습니다.
- 상세창에서 영상 컨트롤과 이미지 갤러리가 표시됩니다. 브라우저 자동재생 제한을 피하도록 사용자가 재생을 시작합니다.
- 실제 재생 가능 여부는 영상 코덱과 외부 호스트 설정에 영향을 받습니다.
- **Publish**를 누르면 Sanity Live를 통해 열린 공개 페이지도 갱신됩니다. 기존 상세창을 열어 둔 경우에도 교체된 콘텐츠를 반영합니다.

## 초안 실시간 미리보기

Studio의 **Presentation** 탭을 여세요. 인증된 미리보기 경로가 Draft Mode를 활성화하고, 저장되는 초안을 실제 포트폴리오 레이아웃에서 보여줍니다. 텍스트 클릭 편집과 실시간 콘텐츠 갱신을 지원합니다. 미리보기 하단의 **미리보기 종료**로 게시된 버전으로 돌아갈 수 있습니다. 공개 사이트에는 게시한 콘텐츠만 표시됩니다. SanityLive/VisualEditing은 Studio 경로에 렌더링되지 않습니다.

## 디자인과 배포

기존 밝은 히어로, 메탈릭 로고, 어두운 프로젝트 그리드, 세리프 타이포그래피, 모바일 메뉴, 카테고리 필터를 유지했습니다. 상세창은 키보드 Escape, 포커스 제한과 복귀를 지원하는 네이티브 dialog로 전환했습니다. Contact: `2lighthee@gmail.com` (`components/StudioSections.tsx`).

Next.js 서버를 지원하는 호스팅에 배포하고 동일한 환경 변수를 설정하세요. Studio와 Draft Mode가 서버 기능을 사용하므로 단순 HTML 정적 호스팅은 지원하지 않습니다. 호스팅 후 Sanity CORS에 배포 origin을 추가하세요.

통합 방식은 [Sanity Next.js 공식 가이드](https://www.sanity.io/docs/nextjs/visual-editing-with-next-js-app-router), 실행 방식은 [Next.js 공식 가이드](https://nextjs.org/docs/app/getting-started/installation)를 참고했습니다.
