---
layout: default
title: "박진영 | Software Engineer"
description: "박진영의 실무 경력, 프로젝트, 시스템 설계 및 기술 기록."
permalink: /
source_path: README.md
home: true
---

# 박진영 · Jin Young Park

**Software Engineer**  
Full-Stack Development · Software Architecture · Digital Transformation

[LinkedIn](https://www.linkedin.com/in/jin-young-park-317853454/) · [GitHub](https://github.com/Hecarim-JYP) · [Blog](https://blog.naver.com/zerg_dark)

[웹 이력서](https://hecarim-jyp.github.io/about_JYP/)

## Highlights

- **3년 이상** — 소프트웨어 개발 실무 경험
- **2개** — 엔터프라이즈 시스템 자체 구축
- **5개 영역** — 시험 업무 통합

## Introduce

업무에서 마주하는 문제를 소프트웨어로 해결하는 개발자 박진영입니다. 미용산업 CRM과 국방의료정보체계 개발을 거쳐 현재 코스메카코리아 IT전략팀에서 사내 시스템의 요구사항 분석, 설계, 개발, 배포 및 운영을 담당하고 있습니다.

React와 Java/Spring Boot, Node.js를 기반으로 업무 시스템을 구축하며, 데이터 모델링, 시스템 연계, 동시성 제어와 같은 설계 문제에도 관심을 두고 있습니다. 현업과 직접 소통하며 업무 흐름을 이해하고, 사용성과 유지보수성을 함께 고려하는 개발을 지향합니다.

기술 학습과 프로젝트 회고는 Growth-Log에 꾸준히 기록하고 있습니다.

_Last updated · 2026.12.10_

## Experience

### 코스메카코리아 (COSMECCA KOREA)

2025.09 – 현재

**IT전략팀 · Software Engineer**

- 제조업 업무 시스템의 요구사항 분석, 아키텍처 설계, Full-Stack 개발 및 운영
- 통합 시험관리 시스템(LTMS)과 전사 계약관리 시스템(CLPM) 구축
- ERP·그룹웨어 연계, 데이터 마이그레이션 및 업무 프로세스 개선

**기술** — React · Node.js · Express · Java · Spring Boot · MariaDB · Docker · Nginx

[상세 경력](career/cosmecca-korea.md)

### 와이즈테크놀로지

2024.04 – 2025.04

**Software Engineer**

- 국방의료정보체계 성능개선 프로젝트 참여
- 신체검사 업무의 데이터 모델링, API 및 화면 개발
- 판정, 결과 조회, 통계 및 예약 관리 기능 개발

**기술** — Java · Spring · MyBatis · Oracle · WebSquare

[상세 경력](career/wise-technology.md)

### 예스오예스

2022.11 – 2024.01

**개발팀 · Software Engineer**

- 미용산업 특화 상용 CRM의 신규 기능 개발 및 운영
- 고객사 요구사항 대응, 오류 개선 및 타사 데이터 이관
- YouTube API 기반 콘텐츠 기능과 사용자 만족도 설문 기능 설계 및 개발

**기술** — Classic ASP · JavaScript · jQuery · MSSQL · IIS

[상세 경력](career/yesoyes.md)

## Projects

공개용 사례는 실제 업무 경험을 바탕으로 재구성했으며, 회사 내부 코드와 운영 환경 정보는 포함하지 않습니다.

### LTMS — 통합 시험관리 시스템

2026.01 – 현재

**코스메카코리아 · 단독 설계 및 개발**

- 시험 의뢰, 결과 관리, 전자결재 및 성적서 발행의 전산화
- 외부 시스템 연계를 분리하고 Application-Level Join, TTL Cache, Batch Fetch를 적용
- Multi-Tenancy, 공통 결재 워크플로우 및 문서 출력 구조 설계
- 기존 시험 데이터 이관과 정합성 검증

**성과** — 시험 업무 5개 영역 통합. 주요 시험성적서 결재 소요시간 중앙값 1시간 미만.

**기술** — React · Node.js · Express · MariaDB · MSSQL

[상세 포트폴리오 및 Architecture](projects/LTMS/README.md)

### CLPM — 전사 계약관리 시스템

2026.07 – 현재

**코스메카코리아 · 시스템 설계 및 개발**

- 계약 검토 요청, 담당자 배정, 승인, 체결 및 보관의 업무 흐름 통합
- Optimistic Locking, Conditional Update 및 필드 단위 Conflict Resolution 구현
- 역할, 데이터 범위 및 개별 접근 권한을 분리하고 감사 이력 정합성 확보
- ERP 기준정보 및 그룹웨어 결재 연계

**기술** — React · Java · Spring Boot · MariaDB · Flyway

[상세 포트폴리오 및 Architecture](projects/CLPM/README.md)

### DEMIS — 국방의료정보체계 성능개선

2024.04 – 2025.04

**와이즈테크놀로지 · 신체검사 업무 기능 개발**

- 신체검사 판정, 결과 조회 및 통계, 예약 일정 관리
- DB 설계와 API, 사용자 화면 개발

**기술** — Java · Spring · MyBatis · Oracle · WebSquare

[상세 포트폴리오](projects/DEMIS/README.md)

### 미용산업 특화 CRM

2022.11 – 2024.01

**예스오예스 · 신규 기능 개발 및 운영**

- 고객사 요구사항 기반 CRM 개선 및 신규 기능 구현
- 타사 Excel 기반 고객 데이터 이관
- YouTube API 콘텐츠 제공 및 사용자 만족도 설문 기능 구현

**기술** — Classic ASP · JavaScript · MSSQL · IIS

[상세 포트폴리오](projects/CRM/README.md)

## Skills

| 분야 | 기술 |
|---|---|
| Languages | Java, JavaScript, SQL |
| Frontend | React, HTML, CSS, Vite |
| Backend | Spring Boot, Node.js, Express, MyBatis |
| Database | MariaDB, MySQL, MSSQL, Oracle, Flyway |
| Infrastructure | Docker, Nginx, Linux, Git, GitHub |
| Engineering | System Design, REST API, RBAC, Concurrency Control, Caching, Testing |
| Previous experience | Classic ASP, jQuery, WebSquare, IIS |

## Engineering notes

실무 프로젝트에서 경험한 기술적 의사결정을 문제, 대안, 선택 근거 및 Trade-off 중심으로 정리하고 있습니다.

- [Application-Level Join](engineering/ADR-003.md)
- [Optimistic Locking](engineering/ADR-004.md)
- [Conditional Update](engineering/ADR-005.md)
- [Field-level Conflict Resolution](engineering/ADR-010.md)

- [Transaction Isolation & Lock Ordering](engineering/ADR-011.md)
- [Test Effectiveness](engineering/ADR-012.md)
- [Cache Policy](engineering/ADR-014.md)

[전체 ADR 16개 보기](engineering/README.md)

## Personal projects

### Credit Island — 학점 아일랜드

2026.11

**100분 해커톤 · 2인 팀 · 웹 개발**

컴퓨터과학 전공 학습을 위한 웹 퀴즈 배틀 RPG. 8개 전공 과목, 퀴즈 자동 생성, 맵 탐험, 성장 시스템을 구현한 팀 프로젝트입니다.

**수상** — 휴먼인기상

**기술** — JavaScript · HTML · CSS · Canvas API · LocalStorage

[상세 포트폴리오](projects/Credit-Island/README.md) · [소스코드](https://github.com/Hecarim-JYP/Credit_Island) · [회고](https://m.blog.naver.com/zerg_dark/224470940908)

## Articles & activities

### Growth-Log

지속 활동

기술 학습, 프로젝트 경험 및 문제 해결 과정을 기록하고 공유하는 개발 스터디 활동입니다.

[블로그](https://blog.naver.com/zerg_dark)

### GDG Seoul DevFest Seoul 2026

2026.12

Builder Session 참여. AI 기반 개발 워크플로우, Agent 및 제품 개발 사례에 대한 학습과 회고.

### 해커톤 휴먼인기상

2026.11

100분 자유주제 해커톤에서 학점 아일랜드(Credit Island)를 공동 개발하여 수상했습니다.

[활동 상세](activities/README.md)

## Education & certification

### 한국방송통신대학교

2024.09 – 현재

컴퓨터과학과 재학 · 2028년 졸업 예정

### SQLD (SQL Developer)

자격증
