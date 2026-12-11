---
layout: default
title: "Engineering Notes"
engineering_index: true
description: "소프트웨어 설계의 문제 정의, 대안, 검증 방법과 기술적 고찰."
permalink: /engineering/
source_path: engineering/README.md
---

# Engineering Notes

어떤 기술을 사용했는지보다, 왜 그 기술을 선택해야 하는지에 대한 기록입니다. 소프트웨어 개발 경험을 바탕으로 설계 대안과 Trade-off, 검증 방법을 일반적인 기술 문제의 관점에서 정리합니다. 개념 모델과 가상의 예제는 특정 시스템의 구현이나 실측 결과를 의미하지 않습니다.

| Note | 주제 |
|---|---|
| 001 | [Multi-Tenancy — 데이터 격리의 의미](ADR-001.md) |
| 002 | [Integration Gateway — 연계 책임과 변화의 경계](ADR-002.md) |
| 003 | [Application-Level Join — 조회 비용과 실패 격리](ADR-003.md) |
| 004 | [Optimistic Locking — Lost Update 방지](ADR-004.md) |
| 005 | [Conditional Update — 상태 전이의 원자성](ADR-005.md) |
| 006 | [Access Control — 행위와 데이터 범위](ADR-006.md) |
| 007 | [Reusable Workflow — 공통화와 업무 의미](ADR-007.md) |
| 008 | [Container Deployment — 배포 성공의 기준](ADR-008.md) |
| 009 | [Data Migration — 원본 의미와 재처리](ADR-009.md) |
| 010 | [Conflict Resolution — 사용자 입력 보존](ADR-010.md) |
| 011 | [Transaction Isolation & Lock Ordering — 일관성과 잠금](ADR-011.md) |
| 012 | [Test Effectiveness — 테스트의 검출력](ADR-012.md) |
| 013 | [Single Source of Truth — 정본과 공통 규칙](ADR-013.md) |
| 014 | [Cache Policy — 데이터 신선도와 성능](ADR-014.md) |
| 015 | [Report Generation — 비동기 작업의 경계](ADR-015.md) |
| 016 | [External HTTP Contract — 실제 전송 계약](ADR-016.md) |

## Recommended reading

- [동시성 제어](ADR-004.md) → [충돌 복구 UX](ADR-010.md) → [DB 잠금·격리](ADR-011.md)
- [시스템 연계](ADR-002.md) → [Application-Level Join](ADR-003.md) → [캐시 선택](ADR-014.md) → [HTTP 계약](ADR-016.md)
- [테스트 검출력](ADR-012.md) → [정본과 공통화](ADR-013.md)
- [공통 Workflow](ADR-007.md) → [비동기 작업 설계](ADR-015.md)

[이력서](../README.md)
