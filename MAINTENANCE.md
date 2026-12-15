# Maintenance

## GitHub Pages 최초 활성화

1. [Settings → Pages](https://github.com/Hecarim-JYP/about_JYP/settings/pages)
2. Build and deployment → Source: Deploy from a branch
3. Branch: main / (root) → Save
4. Actions의 Pages build and deployment 성공 확인
5. https://hecarim-jyp.github.io/about_JYP/ 접속

Pages 설정은 저장소 관리자 권한으로 최초 한 번 실행해야 한다. 이후 main 브랜치의 Markdown 변경이 GitHub Pages의 기본 빌드·배포 흐름에 반영된다. 실제 배포 성공 이전에는 공개 URL이 존재한다고 가정하지 않는다.

## Content workflow

README, projects, career, engineering, activities의 Markdown이 공통 원본이다. 새로운 Markdown 문서는 layout과 title Front Matter를 포함하고 상대 경로로 연결한다. README형 페이지는 명시적 permalink와 source_path를 부여한다. 웹 레이아웃은 _layouts/default.html, CSS와 JS는 assets에서 관리한다.

### Publication review

프로젝트는 역할, 일반적인 기술 스택과 공개 가능한 수행 내용 중심으로 작성한다. 비공개 프로젝트 명칭, 내부 코드, 상세 보안 정책, 운영 지표, 업무 데이터, 고객 정보, 미공개 계획 및 내부 화면은 회사의 명시적 승인 없이 공개하지 않는다. 기술 글은 실제 개발 경험을 근거로 쓰되 시스템과 업무를 특정할 수 없도록 일반화하고, 공개 수준은 Engineering Notes 절의 기준을 따른다. 문서 본문 외에도 메타데이터·경로·링크·커밋 메시지의 공개 범위를 점검한다. 기존 이미지와 과거 자료는 GitHub 원본 보존을 위해 유지하였으나 Pages 빌드에서 제외한다. 공개 저장소에 이미 존재하는 자료는 여전히 공개될 수 있으므로 필요 시 별도 검토한다.

### Verification

- `python3 scripts/check_links.py` 로 Markdown 상대 링크와 permalink 중복을 확인한다.
- `python3 scripts/check_engineering.py` 로 Engineering Notes의 Markdown과 `_data/engineering.json`, `engineering/README.md`가 일치하는지 확인한다.
- 최초 Pages 빌드 이후 홈, 프로젝트, ADR, 모바일 화면 및 테마 전환을 실제 브라우저에서 검증한다.
- Mermaid CDN이 차단되면 다이어그램 원문을 그대로 읽을 수 있다.
- LinkedIn 추천 콘텐츠에는 배포가 확인된 웹 URL과 GitHub 저장소 URL을 각각 등록한다.

## Resume layout
홈 README의 H2는 이력서 섹션으로, H3는 날짜와 상세 내용을 가진 항목으로 렌더링한다. 각 H3 바로 다음 문단에 기간 또는 항목 유형을 적는다. 경력·프로젝트 상세 Markdown은 명시적 경로로 관리한다. Print / PDF는 브라우저 인쇄 기능을 사용한다. 프로필 사진은 본인 제공 및 공개 승인 후 추가한다.

메인 이력서의 경력 항목은 자체 완결형으로 유지하며 상세 경력 페이지 링크를 추가하지 않는다. 프로젝트 수행 경험은 GitHub 저장소로 연결하고 독립적인 기술 글은 Engineering Notes에서 제공하며 메인에는 역할·구현·성과만 요약한다. 섹션 이동은 우측 목차를 사용한다. 모바일에서는 접이식 목차를 사용하며 섹션을 추가하거나 이름을 변경하면 목차 앵커도 함께 수정한다. Skills 표와 Experience의 마지막 Skill Keywords 문단에 있는 기술 이름은 각각 Markdown 인라인 코드로 구분한다. 두 영역은 동일한 칩 스타일을 사용한다.

본문은 좌우 대칭 여백을 사용해 뷰포트 중앙에 배치한다. 1280px 이상에서는 우측 여백에 고정 목차와 홈·테마·인쇄·GitHub 도구를 표시하고, 그 미만에서는 접이식 우측 하단 메뉴로 전환한다. CSS와 JS의 반응형 기준을 함께 유지한다.

## Engineering Notes
`engineering/`의 Markdown이 기술 기록 원문이다. `_data/engineering.json`은 카드 제목, 질문, 요약, 카테고리 및 관련 글 경로를 관리하는 탐색용 메타데이터다. 신규 글을 추가할 때 Markdown 파일과 메타데이터, `engineering/README.md`의 GitHub 목록을 함께 갱신한다. 제목·요약·질문·관련 글은 GitHub용 Markdown과 웹 카드용 메타데이터에 각각 존재하므로 `scripts/check_engineering.py`로 일치 여부를 검사한다. `question`은 본문 첫 문단과 같은 의문문으로 작성한다. 목록의 카드 순서는 `notes` 배열 순서를 따르고, `featured: true`인 글 하나가 맨 앞의 강조 카드로 표시된다. 읽는 순서는 `reading_paths`에서 관리하며 `engineering/README.md`의 Recommended reading과 같은 순서를 유지한다. 본문 마지막의 관련 글 링크 줄은 GitHub 열람용이며, 웹에서는 같은 내용의 카드가 표시되므로 CSS로 숨긴다. `_includes/engineering-index.html`과 `_includes/engineering-article.html`에서 웹 탐색과 본문 읽기 경험을 분리한다. 검색은 브라우저에서만 작동하며 JavaScript가 없어도 전체 글 링크가 제공된다.

글은 실제 개발 기록을 근거로 `상황 → 문제의 본질 → 검토한 대안 → 결정과 이유 → 검증 → 결과와 남은 한계 → 기술 노트` 순서로 쓴다. 기록에 없는 고민이나 성과는 쓰지 않고, 설계만 한 것과 구현한 것을 구분해 적는다. 상황이 다른 사례를 한 글에서 비교할 때는 섹션 순서를 그대로 두고, 섹션 안에서 `### 케이스 N` 소제목으로 나눈다. 공개 수준은 다음 기준을 따른다.

- 문제의 원리, 검토한 대안, 선택 이유는 일반 용어로 서술한다.
- 재현·테스트 환경에서 얻은 수치는 쓸 수 있다.
- 운영에서 발생한 문제는 건수·일시·대상을 빼고 정성적으로만 쓴다.
- 시스템명, 업무 용어, 티켓·문서 번호, 테이블·클래스·파일명, 외부 업체와 제품명은 쓰지 않는다.
- 보안 통제는 원칙만 쓰고 취약했던 경로는 쓰지 않는다.
- 코드 예시는 일반화한 이름으로 다시 작성한다.
- 공개 전에 금지어 검사를 로컬에서 수행한다. 금지어 목록은 그 자체가 내부 정보이므로 이 저장소에 두지 않는다.

## Typography
일반 텍스트는 Pretendard Variable(v1.3.9, jsDelivr dynamic subset), 실제 코드에는 JetBrains Mono(Google Fonts)를 사용한다. `assets/css/site.css`의 `--font-sans`, `--font-mono` 및 공통 타입 토큰을 정본으로 삼고 Engineering Notes에서도 재사용한다. 기술 칩은 인라인 코드로 작성하지만 UI 텍스트 폰트를 적용한다. 외부 CDN이 차단될 경우 시스템 폰트로 표시한다. PDF 출력은 폰트 로딩 완료 또는 최대 1.5초 대기 후 브라우저 인쇄를 호출한다. 폰트 파일은 저장소에 별도로 포함하지 않는다.
