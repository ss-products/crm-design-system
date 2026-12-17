# crm-design-system

Next.js · Tailwind CSS v4 서비스가 함께 쓰는 공통 디자인 시스템입니다. (v1.0.0)

| 폴더 | 내용 |
| --- | --- |
| `packages/ui` | 패키지 `@ss-products/crm-design-system` — 컴포넌트 · 훅 · 유틸 · 토큰(`styles/tokens.css`) · 공통 스타일(`styles/base.css`) |
| `apps/docs` | 문서 사이트 (`pnpm dev` → http://localhost:3100) |

## 서비스에서 쓰기

0. 비공개 패키지라 GitHub Packages 읽기 권한이 필요합니다(classic 토큰, `read:packages`).
   - 서비스 루트 `.npmrc` 에는 저장소 주소만 둡니다: `@ss-products:registry=https://npm.pkg.github.com`
   - 토큰 줄은 사용자 설정 `~/.npmrc` 에 둡니다(pnpm 11 은 프로젝트 `.npmrc` 의 토큰을 읽지 않습니다):
     `//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}` — 값은 `~/.zshrc` 의 환경변수로 넣습니다.

1. 설치: `pnpm add @ss-products/crm-design-system`
2. `next.config.ts`

   ```ts
   transpilePackages: ['@ss-products/crm-design-system'],
   ```

3. `globals.css` — `tailwindcss` 바로 다음에

   ```css
   @import 'tailwindcss';
   @import '@ss-products/crm-design-system/styles/tokens.css';
   @import '@ss-products/crm-design-system/styles/base.css';
   @source '../../node_modules/@ss-products/crm-design-system'; /* globals.css 위치 기준 경로 */
   ```

4. 사용: `import { Button } from '@ss-products/crm-design-system/components/Button';`
5. 파일 업로드 컴포넌트(FileUploader · ImageUploader)는 앱 최상단을 `UploadProvider` 로 감싸 업로드 함수를 넘겨 줍니다.
6. 상단바가 있는 서비스는 `:root { --app-top: <상단바 높이>; }` 를 정합니다.

필요한 환경: `next` 16 이상, `react` 19 이상, `tailwindcss` 4 이상.

## 바꾸고 배포하기

1. `packages/ui` 를 고치고 `apps/docs` 문서를 함께 고칩니다.
2. `pnpm changeset` — 바뀐 내용과 단계(patch: 고침 · minor: 추가 · major: 쓰는 쪽도 고쳐야 하는 변경)를 적습니다.
3. `pnpm version-packages` → 버전 · CHANGELOG 갱신 후 커밋
4. `pnpm release` → GitHub Packages 에 배포 (`GITHUB_PACKAGES_TOKEN` 에 `write:packages` 권한 필요)

## 규칙

- 디자인만 담습니다. 특정 서비스의 데이터 · API · 인증 코드는 넣지 않습니다.
- 색은 blue(메인 blue-500) · rose(주의 · 위험) · amber(경고 · 성공 보조) · ink(회색) 만 씁니다.
- 강조는 `font-semibold` 만 씁니다.
