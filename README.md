# crm-design-system

Next.js · Tailwind CSS v4 서비스가 함께 쓰는 공통 디자인 시스템입니다. (v1.0.0)

| 폴더 | 내용 |
| --- | --- |
| `packages/ui` | 패키지 `@ss-products/crm-design-system` — 컴포넌트 · 훅 · 유틸 · 토큰(`styles/tokens.css`) · 공통 스타일(`styles/base.css`) |
| `apps/docs` | 문서 사이트 (`pnpm dev` → http://localhost:3100) |

## 서비스에서 쓰기

공개 GitHub 저장소에서 버전 태그로 바로 설치합니다. 토큰 · 별도 레지스트리가 필요 없습니다.

1. 설치 (버전은 태그 이름)

   ```bash
   pnpm add "github:ss-products/crm-design-system#v1.0.0&path:packages/ui"
   ```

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

### 새 버전으로 올리기 (쓰는 서비스)

`package.json` 의 `#v1.0.0` 을 새 태그(예: `#v1.1.0`)로 바꾸고 `pnpm install` 합니다.

## 바꾸고 새 버전 내기

1. `packages/ui` 를 고치고 `apps/docs` 문서를 함께 고칩니다.
2. `pnpm changeset` — 바뀐 내용과 단계(patch: 고침 · minor: 추가 · major: 쓰는 쪽도 고쳐야 하는 변경)를 적습니다.
3. `pnpm version-packages` → 버전 · CHANGELOG 갱신 후 커밋 · push
4. `pnpm release` → 버전 태그(`v1.1.0` 등)를 만들어 GitHub 에 올립니다. 쓰는 서비스는 이 태그로 설치합니다.

## 규칙

- 디자인만 담습니다. 특정 서비스의 데이터 · API · 인증 코드는 넣지 않습니다.
- 색은 blue(메인 blue-500) · rose(주의 · 위험) · amber(경고 · 성공 보조) · ink(회색) 만 씁니다.
- 강조는 `font-semibold` 만 씁니다.
