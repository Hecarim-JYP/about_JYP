---
layout: default
title: "CLPM · 전사 계약관리"
description: "계약 생명주기와 데이터 정합성을 위한 동시성 제어 및 접근 제어 설계"
permalink: /projects/CLPM/
source_path: projects/CLPM/README.md
---

# CLPM — Contract Management System

**역할:** 시스템 설계 및 개발 · 2026.07부터  
**기술:** React · Java · Spring Boot · MariaDB · Flyway · Docker · Nginx

## 01. Executive summary

계약 검토 요청, 담당자 배정, 의견, 승인, 체결 및 보관을 연결하는 사내 계약관리 시스템이다. 요구사항을 분석하고 데이터 모델, 애플리케이션 아키텍처, 업무 흐름 및 외부 시스템 연계를 설계·구현했다.

## 02. Business problem

계약 요청 경로와 검토 이력이 분산되어 진행 현황 확인 및 담당자 인수인계가 어려웠다. 민감한 계약 문서를 보호하면서 다양한 조직과 담당자가 협업할 수 있어야 했고, 동시 수정 및 중복 상태 전이로 인한 정합성 문제도 예방해야 했다.

## 03. System architecture

```mermaid
flowchart TD
  A[React client] --> B[Controller]
  B --> C[Service]
  C --> D[Repository]
  D --> E[(Database)]
  C --> F[Enterprise integration]
```

공개용 개념도이다. Controller는 요청 계약과 검증, Service는 업무 규칙과 트랜잭션, Repository는 데이터 접근을 담당한다. 상세 권한 정책과 내부 API는 공개 범위에서 제외했다.

## 04. Technical decisions

### Optimistic Locking — Lost Update 예방
문서 수정 시 조회한 버전과 저장 시점 버전을 비교해 오래된 데이터가 최신 변경사항을 덮어쓰지 않도록 했다. 같은 데이터를 조회한 두 사용자가 각각 저장하면 먼저 성공한 변경은 유지하고 뒤의 요청은 충돌로 처리한다.

**Trade-off:** 일반 문서 편집에서 사전 장기 잠금을 피할 수 있지만 버전 관리와 충돌 처리 UI가 필요하다. 전체 접속자 수가 아니라 동일 자원에 대한 경합 가능성이 판단 기준이며, 실제 경합률을 측정해 선택했다는 의미는 아니다.

관련 문서: [Optimistic Locking](../../engineering/ADR-004.md)

### Conditional Update — 상태 전이 경쟁 방지
담당자 배정이나 승인처럼 현재 업무 상태에 의존하는 변경은 사전 조회와 별개로 저장 조건 자체에서 상태를 확인하도록 설계했다. 하나의 원자적 변경으로 유효한 상태 전이만 허용한다. 동일 상태에서의 수정 충돌을 막는 버전 비교와는 목적이 다르다.

관련 문서: [Conditional Update](../../engineering/ADR-005.md)

### Field-level Conflict Resolution
충돌을 단순히 오류로 표시하고 끝내지 않고 최신 값과 사용자 입력을 다시 비교하는 흐름을 제공했다. 사용자가 수정하지 않은 필드는 최신 값으로 갱신하고, 사용자만 변경한 필드는 유지하며, 양쪽 변경이 겹친 필드는 확인 후 선택하도록 구성했다.

관련 문서: [Conflict Resolution](../../engineering/ADR-010.md)

### 접근 제어와 감사 이력
역할별 행위 권한, 데이터 접근 범위, 개별 협업 권한을 분리하여 권한 조합 증가에 대응했다. 업무 변경과 감사 이력은 트랜잭션 내에서 정합성을 유지하도록 구성했다. 복합적인 정합성 검증이 필요한 일부 작업에는 짧은 트랜잭션의 행 잠금도 선택적으로 적용했다.

관련 문서: [Access Control](../../engineering/ADR-006.md)

## 05. Troubleshooting & lessons

| 문제 | 접근 방법 | 학습 |
|---|---|---|
| 동일 버전 문서의 동시 수정 | 버전 비교 및 충돌 응답 | Lost Update와 사용자 입력 보호 |
| 동일 업무 상태에 대한 중복 처리 | 조건부 상태 변경 | 상태 검증과 갱신의 원자성 |
| 충돌 이후 오래된 버전으로 반복 실패 | 최신 데이터 재조회·필드 병합 | 서버 정합성과 사용자 경험을 함께 설계 |
| 다양한 부서와 역할의 협업 | 행위·범위·개별 권한 분리 | 권한의 조합 폭증을 줄이는 모델 |

## 06. Business impact

- 계약 검토·승인·체결·보관을 연속된 업무 흐름으로 관리하는 체계를 구축했다.
- ERP 기준정보 연계와 그룹웨어 결재 연동을 통해 기존 업무 시스템과 연결했다.
- 변경 이력, 권한 관리 및 충돌 방지를 통해 계약 데이터의 추적성과 정합성을 고려했다.

운영 배포 이력과 별개로 실제 사용자 규모, 절감 공수 및 결재 기간 개선률은 확인하지 못했으므로 수치화하지 않는다.

## 07. Retrospective

동시성 제어는 모든 기능에 동일한 방식을 적용하는 것이 아니라 비즈니스 불변조건에 맞게 선택해야 한다. 충돌 이후의 복구 경험과 외부 연계 실패 처리도 데이터 무결성의 일부로 고려한다.

## 08. 설계 의사결정과 후속 개선

- [Transaction Isolation & Lock Ordering](../../engineering/ADR-011.md) — 실제 DB 경합 검증으로 복합 상태 변경의 잠금 및 격리 정책 정비.
- [Test Effectiveness](../../engineering/ADR-012.md) — 단위 테스트의 통과와 실제 결함 검출력의 차이를 확인하고 회귀 검증 강화.
- [External HTTP Contract](../../engineering/ADR-016.md) — 실제 HTTP 전송 방식의 차이를 재현해 연동 경계를 보완.

[전체 프로젝트](../README.md) · [Engineering ADR](../../engineering/README.md)
