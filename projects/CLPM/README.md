---
layout: default
title: "CLPM"
---

# CLPM — Contract Management System

**역할:** 시스템 설계 및 개발 · 2026.07부터 · React / Java / Spring Boot / MariaDB

## Background
계약 검토, 배정, 승인, 체결 및 보관을 하나의 업무 흐름으로 관리하기 위해 구축하였다.

## Architecture
```mermaid
flowchart TD
  A[React Client] --> B[Controller]
  B --> C[Service]
  C --> D[Repository]
  D --> E[(Database)]
  C --> F[Enterprise Integration]
```
개념적 계층 구조이며 내부 API 및 인프라 정보는 생략하였다.

## Engineering decisions
- Controller, Service, Repository의 책임을 분리하였다.
- 일반 정보 수정은 Optimistic Locking으로 오래된 데이터의 덮어쓰기를 방지하고, 상태 전이는 Conditional Update로 원자적으로 검증하였다.
- 충돌 발생 시 최신 데이터 확인 및 변경사항 병합 흐름을 제공하였다.
- 역할, 데이터 범위, 개별 접근 부여를 분리하여 업무 협업과 접근 통제를 함께 고려하였다.
- 업무 변경과 감사 이력의 정합성을 트랜잭션으로 관리하였다.
- Flyway와 자동화 테스트를 활용하여 변경 관리 및 회귀 검증 체계를 구축하였다.

## Business impact
계약 생명주기를 통합 관리하고 ERP 및 그룹웨어 연계를 통해 기준정보와 결재 업무를 연결하였다. 운영 이후 절감 공수 및 사용자 규모는 확인된 수치가 없어 기재하지 않는다.

## Retrospective
동시성 제어는 전체 사용자 수보다 동일 자원에 대한 경합 및 업무 상태 전이의 불변조건을 기준으로 선택해야 한다.

[관련 ADR](../../engineering/README.md)
