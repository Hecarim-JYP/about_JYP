---
layout: default
title: "Maintenance"
---

# Maintenance

## GitHub Pages
Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save. 사이트 주소는 https://hecarim-jyp.github.io/about_JYP/ 이다. 실제 활성화 및 배포 성공 후 LinkedIn에 연결한다.

## Content workflow
README 및 projects, career, engineering, activities의 Markdown이 공통 원본이다. 새 문서에는 layout: default와 title Front Matter를 추가하고 상대 경로로 연결한다. GitHub에서는 Markdown을, Pages에서는 Jekyll이 렌더링한 웹 문서를 읽는다.

## Publication review
내부 코드, 상세 보안 정책, 업무 데이터, 고객 정보, 스크린샷은 공개 승인 없이 추가하지 않는다. 운영 수치는 공개 가능 여부와 측정 기준을 확인한다. 기존 이미지와 과거 자료는 원본 보존을 위해 유지하였으나 공개 범위는 별도로 검토한다.

## Verification
Pages 배포 후 홈, 프로젝트 링크, ADR 링크, 모바일 화면, Mermaid 렌더링을 확인한다. CDN이 차단된 환경에서는 Mermaid 원문을 GitHub에서 확인할 수 있다.
