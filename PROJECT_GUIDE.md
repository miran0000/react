# 프로젝트 파일 안내서

이 프로젝트는 **React**로 화면을 만들고 **Vite**로 개발 서버를 실행하고 빌드하는 웹 앱입니다. 아래는 직접 살펴보거나 수정하게 될 주요 파일과 폴더의 역할입니다.

## 폴더와 파일 구조

```text
react/
├── public/                 브라우저에서 그대로 제공하는 정적 파일
│   ├── favicon.svg         브라우저 탭에 표시되는 커피 아이콘
│   └── icons.svg           기본 템플릿에서 남아 있는 SVG 아이콘 모음
├── src/                    React 앱의 소스 코드
│   ├── assets/             앱 코드에서 불러오는 이미지와 로고
│   │   ├── hero.png        기본 템플릿에서 남아 있는 이미지
│   │   ├── react.svg       기본 템플릿의 React 로고
│   │   └── vite.svg        기본 템플릿의 Vite 로고
│   ├── animations/
│   │   └── reveal.js       스크롤 등장 애니메이션 프리셋
│   ├── components/         여러 섹션에서 재사용하는 작은 UI 컴포넌트
│   │   ├── BrandLogo.jsx
│   │   ├── Eyebrow.jsx
│   │   ├── FranchiseStep.jsx
│   │   ├── MenuCard.jsx
│   │   └── PromiseCard.jsx
│   ├── data/
│   │   └── homePage.js     히어로 슬라이드, 메뉴, 약속, 가맹 절차 데이터
│   ├── sections/           페이지를 구성하는 큰 화면 영역
│   │   ├── FranchiseSection.jsx
│   │   ├── HeroSection.jsx  Swiper 풀스크린 메인 슬라이드
│   │   ├── MenuSection.jsx
│   │   ├── PromiseSection.jsx
│   │   ├── SiteFooter.jsx
│   │   ├── SiteHeader.jsx
│   │   └── StorySection.jsx
│   ├── App.jsx             페이지 섹션을 조합하는 앱의 최상위 컴포넌트
│   ├── App.css             카페 페이지의 레이아웃과 스타일
│   ├── index.css           앱 전체에 적용되는 기본 스타일
│   └── main.jsx            React 앱을 시작하고 화면에 연결하는 진입점
├── .gitignore              Git에 올리지 않을 파일과 폴더 목록
├── .oxlintrc.json          Oxlint 코드 검사 규칙
├── index.html              웹 페이지의 기본 HTML
├── package.json            프로젝트 정보, 명령어, 의존성 목록
├── package-lock.json       설치된 의존성 버전을 고정하는 잠금 파일
├── README.md               Vite가 만든 기본 프로젝트 안내
├── vite.config.js          Vite 설정과 React 플러그인 설정
├── node_modules/           설치된 패키지 파일 (직접 수정하지 않음)
└── dist/                   빌드 결과물 (빌드할 때 생성됨)
```

`node_modules/`와 `dist/`는 생성되는 폴더라서 처음부터 없을 수 있습니다. 둘 다 `.gitignore`에서 Git에 포함하지 않도록 설정되어 있습니다.

## 앱이 화면에 표시되는 순서

1. 브라우저가 `index.html`을 엽니다. 이 파일의 `<div id="root"></div>`가 React 화면을 담는 자리입니다.
2. `index.html`이 `src/main.jsx`를 불러옵니다.
3. `src/main.jsx`가 전역 스타일인 `src/index.css`와 `src/App.jsx`를 불러온 뒤, `<App />`을 `root` 자리에 표시합니다.
4. `src/App.jsx`가 `src/sections/`의 화면 영역들을 조합하고, 각 영역이 `src/components/`의 재사용 UI를 사용합니다. `src/App.css`가 페이지의 모양을 정합니다.

간단히 말하면, **큰 화면 영역은 `src/sections/`**, **반복되는 UI는 `src/components/`**, **표시할 문구와 메뉴 데이터는 `src/data/homePage.js`**, **화면 모양은 CSS 파일**에서 수정합니다.

## 주요 파일 설명

### `src/App.jsx`

앱의 최상위 컴포넌트 파일입니다. 화면을 직접 모두 작성하는 대신 `src/sections/`의 섹션 컴포넌트를 페이지 순서대로 조합합니다.

- `function App()`이 화면을 만드는 컴포넌트입니다.
- `return (...)` 안의 JSX가 화면에 표시됩니다. JSX에서는 HTML과 비슷한 문법으로 화면을 작성합니다.
- `SiteHeader`, `HeroSection`, `PromiseSection`, `MenuSection`, `StorySection`, `FranchiseSection`, `SiteFooter`를 조합해 한 페이지를 만듭니다.
- 모바일 메뉴 상태는 `src/sections/SiteHeader.jsx`에서 관리합니다. 페이지 전체가 메뉴를 열고 닫을 때 다시 렌더링되지 않습니다.
- `HeroSection`은 Swiper를 사용해 화면 높이의 슬라이드 4개를 무한 반복합니다. 자동 재생, 일시정지, 이전/다음 버튼, 페이지 점, 키보드 조작을 지원합니다.
- Motion for React(`motion` 패키지)는 히어로 텍스트 등장, 섹션 스크롤 등장, 카드 호버/탭 반응에 사용합니다. `MotionConfig`가 운영체제의 동작 줄이기 설정을 따릅니다.
- 히어로·메뉴·약속·가맹 절차 데이터는 `src/data/homePage.js`에 있습니다.
- 카페 사진은 현재 Unsplash 이미지 주소를 사용하고, 페이지 스타일은 `App.css`에서 가져옵니다.

페이지의 구성 순서를 바꾸려면 이 파일을, 페이지 내용을 바꾸려면 해당 섹션이나 데이터 파일을 살펴보세요.

### `src/main.jsx`

앱의 시작점입니다. `createRoot(...)`가 HTML의 `root` 요소와 React를 연결하고, `<App />`을 그 안에 표시합니다. `<StrictMode>`는 개발 중 잠재적인 문제를 찾는 데 도움을 주는 React 기능입니다. 보통 앱의 시작 방식을 바꿀 때가 아니면 자주 수정하지 않습니다.

### `src/App.css`

`src/sections/`와 `src/components/`의 화면 요소에 적용되는 스타일입니다. 색상과 간격, 메뉴 카드, 반응형 화면 크기별 배치 등이 들어 있습니다.

### `src/index.css`

앱 전체의 기본 스타일입니다. 글꼴, 색상 변수, 페이지 여백, 기본 제목 스타일처럼 여러 화면에서 공통으로 사용할 내용을 둡니다.

### `index.html`

브라우저가 처음 여는 HTML 파일입니다. 페이지 제목, 탭 아이콘, 화면 크기 설정이 있고, React 앱이 들어갈 `root` 요소와 `src/main.jsx`를 연결합니다. React를 사용해도 이 파일은 앱의 바깥 틀 역할을 합니다.

### `public/`

빌드 도구가 파일 내용을 변환하지 않고 URL 경로로 그대로 제공하는 정적 파일을 둡니다. 예를 들어 `public/favicon.svg`는 `/favicon.svg` 경로로 사용할 수 있습니다. 이 프로젝트의 탭 아이콘은 `index.html`에서 연결되어 있습니다. `icons.svg`는 기본 템플릿에서 남아 있으며 현재 페이지에서는 사용하지 않습니다.

### `src/assets/`

앱 코드에서 `import`해서 사용하는 이미지나 로고를 둡니다. 현재 폴더 안의 `hero.png`, `react.svg`, `vite.svg`는 기본 템플릿에서 남아 있는 파일이며 카페 페이지에서는 사용하지 않습니다. 앱에 직접 보관할 이미지를 추가하면 이곳에 두고 해당 섹션 컴포넌트에서 import할 수 있습니다. 현재 카페 사진은 Unsplash 주소를 사용합니다.

### `package.json`

프로젝트의 이름과 실행 명령어, React·Vite·Swiper 같은 패키지 목록을 관리합니다.

현재 사용할 수 있는 명령어:

| 명령어 | 역할 |
| --- | --- |
| `npm.cmd run dev` | 개발 서버를 실행합니다. 코드 수정 사항이 브라우저에 빠르게 반영됩니다. |
| `npm.cmd run build` | 배포할 수 있는 파일을 `dist/`에 만듭니다. |
| `npm.cmd run preview` | 빌드된 `dist/` 결과를 로컬에서 미리 확인합니다. |
| `npm.cmd run lint` | Oxlint로 코드의 기본 규칙을 검사합니다. |

Windows PowerShell에서 `npm` 실행이 정책 오류로 막히면 위처럼 `npm.cmd`를 사용하세요.

### `package-lock.json`

`npm install`이 설치한 패키지 버전을 기록합니다. 다른 환경에서도 같은 의존성을 설치하는 데 필요하므로 보통 직접 편집하지 않습니다. 패키지를 추가하거나 제거할 때 npm이 갱신합니다.

### `vite.config.js`

Vite의 설정 파일입니다. 현재 React 플러그인을 활성화합니다. 별도 설정이 필요하지 않다면 자주 수정하지 않아도 됩니다.

### `.gitignore`

Git이 추적하지 않을 파일과 폴더를 지정합니다. 의존성 폴더(`node_modules/`), 빌드 결과(`dist/`), 로그 파일 등이 포함되어 있습니다.

### `.oxlintrc.json`

Oxlint의 코드 검사 규칙을 설정합니다. 현재 React의 Hook 사용 규칙처럼 지켜야 하는 규칙과 권장 사항을 지정합니다.

### `README.md`

Vite가 생성한 기본 소개 문서입니다. 이 안내서는 프로젝트 파일을 처음 살펴볼 때 참고할 수 있도록 별도 파일로 제공됩니다.

## 처음 실행하기

터미널에서 프로젝트 폴더(`react`)로 이동한 뒤 다음 명령어를 실행합니다.

```powershell
npm.cmd run dev
```

터미널에 표시되는 로컬 주소를 브라우저에서 열면 앱을 볼 수 있습니다. 화면을 수정할 때는 우선 `src/App.jsx`와 `src/App.css`를 살펴보세요.
