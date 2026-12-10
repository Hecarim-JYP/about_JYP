---
layout: default
title: "LTMS"
---

# LTMS — Laboratory Test Management System

**역할:** 단독 설계 및 개발 · 2026.01부터 · React / Node.js / Express / MariaDB

## Background
분산된 시험 업무와 수기 결재를 통합하여 의뢰, 결과 관리, 성적서 발행의 일관성을 확보하는 것이 목표였다.

## Architecture
```mermaid
flowchart LR
  A[Web Client] --> B[Domain API]
  B --> C[(Domain DB)]
  B --> D[Integration Gateway]
  D --> E[Enterprise Systems]
```
개념적 구성도이며 실제 네트워크 토폴로지는 생략하였다.

## Engineering decisions
- 외부 시스템 연계와 도메인 로직을 분리하여 변경 영향 범위를 줄였다.
- 이기종 데이터 조회는 Application-Level Join과 TTL Cache, Batch Fetch로 구성하였다. 캐시 만료에 따른 신선도와 조회 비용 간 절충이 필요하다.
- Multi-Tenant Architecture를 통해 조직별 데이터 경계를 모델링하고 서버 측 접근 제어를 적용하였다.
- 공통 결재 워크플로우와 출력 로직을 재사용하도록 설계하였다.
- Legacy 데이터 이관은 원본 식별과 검증, 재실행 가능성을 고려하였다.

## Business impact
시험 업무 5개 영역을 통합하고 주요 시험성적서 결재 중앙값 1시간 미만을 기록하였다. 기존 수기 결재의 비교 기준은 정량적으로 확인되지 않아 단축률을 기재하지 않는다.

## Retrospective
외부 의존성의 실패, 데이터 정합성, 공통 기능의 변경 범위를 초기 설계부터 고려해야 한다. 향후 개선은 운영 지표와 사용자 피드백을 기반으로 검증한다.

[관련 ADR](../../engineering/README.md)
