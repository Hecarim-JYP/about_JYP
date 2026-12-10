---
layout: default
title: "LTMS · 통합 시험관리"
description: "시험 업무의 전산화와 시스템 통합, 재사용 가능한 엔터프라이즈 설계"
permalink: /projects/LTMS/
source_path: projects/LTMS/README.md
---

# LTMS — Laboratory Test Management System

**역할:** 단독 설계 및 개발 · 2026.01부터  
**기술:** React · Node.js · Express · MariaDB · MSSQL 연계 · Docker · Nginx

## 01. Executive summary

분산된 시험 업무를 하나의 시스템으로 통합하고 의뢰, 시험 결과 관리, 전자결재, 성적서 발행 및 통보를 연결했다. 기획·요구사항 분석부터 개발, 데이터 이관, 배포 및 운영까지 수행했다.

## 02. Business problem

기존 업무는 엑셀·수기 문서와 별도 시스템에 분산되어 있었다. 시험 이력 조회, 문서 재작성, 결재 및 결과 통보가 개별 절차로 이루어져 데이터 일관성과 업무 추적성을 확보하기 어려웠다. 업무별 차이를 보존하면서 공통 기능을 재사용할 수 있는 구조가 필요했다.

## 03. System architecture

```mermaid
flowchart LR
  A[React client] --> B[Domain API]
  B --> C[(Domain database)]
  B --> D[Integration gateway]
  D --> E[Enterprise systems]
  B --> F[Report rendering]
```

공개용 개념도이며 실제 네트워크 토폴로지와 보안 설정은 생략했다. Domain API는 Controller–Service–Repository로 책임을 나누고 외부 시스템 연계는 별도 Gateway로 분리했다.

## 04. Technical decisions

### 외부 연계와 이기종 데이터 조회
도메인 DB와 외부 기준정보 DB가 분리된 환경에서 조회 결과를 Application-Level Join으로 결합했다. 건별 외부 요청 대신 ID 단위 TTL Cache와 미스 배치 조회를 적용했다. 동시 캐시 미스는 중복 요청을 합치고, 외부 정보 보강 실패 시 가능한 조회 결과를 유지하는 방향으로 설계했다.

**Trade-off:** 데이터 복제는 동기화 부담이 있고, 실시간 건별 조회는 지연과 호출 수를 증가시킨다. 캐시는 기준정보 신선도와 호출 비용 사이의 절충이며, 외부 조회 실패와 정상적인 데이터 부재를 구분해야 한다.

관련 문서: [Gateway](../../engineering/ADR-002.md) · [Application-Level Join](../../engineering/ADR-003.md)

### 멀티테넌시와 접근 제어
공통 시스템에서 계열사별 데이터를 논리적으로 격리했다. 서버가 인증된 주체의 접근 범위를 판정하고 데이터 접근 계층에서 범위를 적용하도록 구성했다. Shared Database 방식의 운영 편의와 격리 책임을 함께 고려했다.

관련 문서: [Multi-Tenancy](../../engineering/ADR-001.md)

### 공통 전자결재와 문서 출력
업무별 결재 정책이 달라도 동일한 결재 워크플로우를 사용할 수 있도록 업무 문서와 결재 흐름을 분리했다. 미리보기, 인쇄, PDF, 메일 첨부는 공통 렌더링 원본을 사용하는 방식으로 변경 범위를 축소했다.

**Trade-off:** 공통화는 중복을 줄이지만 문서별 특수 정책을 무리하게 통합하면 결합도가 증가한다. 업무별 어댑터와 공통 엔진의 책임을 구분했다.

관련 문서: [Reusable Workflow](../../engineering/ADR-007.md)

### Legacy 데이터 전환
스테이징, 원본 식별자 추적, 값 정규화 및 재실행 가능한 이관 절차를 고려했다. 데이터 재처리는 이관 데이터에 한정하고 기존 운영 데이터와 분리하는 것이 핵심이었다.

관련 문서: [Data Migration](../../engineering/ADR-009.md)

## 05. Troubleshooting & lessons

| 문제 | 접근 방법 | 학습 |
|---|---|---|
| 기준정보 조회의 외부 호출 증가 | 캐시·배치 및 중복 요청 제어 | 외부 의존성을 고려한 성능 설계 |
| 검색 상태 유실 | URL 기반 검색 조건 관리 | 새로고침·뒤로가기·공유 가능한 상태 설계 |
| 보고서 출력 경로별 중복 | 공통 렌더링 원본 | 수정 영향 범위와 일관성 관리 |
| 이관 데이터 재처리 | 원본 추적 및 범위 제한 | 반복 가능한 마이그레이션과 운영 데이터 보호 |

## 06. Business impact

- 5개 시험 업무 영역을 통합하고 의뢰부터 결과 통보까지 업무 흐름을 전산화했다.
- 주요 시험성적서 결재 소요시간 중앙값은 1시간 미만을 기록했다. 기존 수기 결재의 비교 기준은 확인되지 않아 단축률을 산출하지 않았다.
- 분산된 시험 이력의 통합 관리와 현업 의견 기반 지속 개선 체계를 구축했다.

세부 운영 데이터, 내부 화면, 코드 및 상세 스키마는 공개하지 않는다.

## 07. Retrospective

업무 시스템은 기능의 완성도뿐 아니라 장애 시나리오, 데이터 정합성 및 유지보수 가능성을 함께 고려해야 한다. 향후 개선 효과는 사용자 피드백과 비교 가능한 운영 지표를 바탕으로 검증한다.

## 08. 설계 의사결정과 후속 개선

- [문서 단위 Optimistic Locking](../../engineering/ADR-004.md) — 실제 변경 이력을 검토해 동시 편집 방어 범위를 확대했다.
- [Single Source of Truth](../../engineering/ADR-013.md) — 검색 상태, 공통 화면, 출력 원본의 일관성 확보.
- [Cache Policy](../../engineering/ADR-014.md) — 표시용 데이터 캐시와 즉시성이 필요한 데이터의 설계 기준 분리.
- [후속 보고서 생성 설계](../../engineering/ADR-015.md) — 설계 채택 후 착수 보류된 구조 개선안.

[전체 프로젝트](../README.md) · [Engineering ADR](../../engineering/README.md)
