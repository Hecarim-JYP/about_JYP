---
layout: default
title: "Engineering Notes"
engineering_index: true
description: "소프트웨어를 설계하고 개발하며 마주한 문제와 기술적 의사결정, 검증과 회고."
permalink: /engineering/
source_path: engineering/README.md
---

# Engineering Notes

LTMS와 CLPM을 개발하며 마주한 기술적 문제와 설계 의사결정을 정리했다. 결정의 배경, 검토한 대안, 선택의 이유, 검증 결과와 남은 한계를 중심으로 설명한다.

구현 완료, 대안 기각, 설계 채택 후 보류를 구분한다. 검증 결과는 해당 개선 시점을 기준으로 설명하며, 정량적 성과는 확인된 범위에서만 제시한다.

| ADR | 주제 | 대상 | 상태 |
|---|---|---|---|
| 001 | [Multi-Tenancy — 공유 데이터 계층의 조직 경계](ADR-001.md) | LTMS · CLPM | 구현 / 후속 정비 |
| 002 | [Integration Gateway — 외부 시스템과 도메인 경계](ADR-002.md) | LTMS | 구현 |
| 003 | [Application-Level Join — 캐시와 실패 격리](ADR-003.md) | LTMS | 구현 / 개선 |
| 004 | [Optimistic Locking — 문서 단위 Lost Update 방지](ADR-004.md) | LTMS · CLPM | 구현 / 2026.09–10 |
| 005 | [Conditional Update — 업무 상태의 경쟁 조건](ADR-005.md) | CLPM | 구현 / 2026.10–11 |
| 006 | [Access Control — 역할·범위·개별 접근의 분리](ADR-006.md) | CLPM · LTMS | 구현 / 정책 발전 |
| 007 | [Reusable Workflow — 결재의 업무 의미와 공통화](ADR-007.md) | LTMS | 구현 / 2026.06–12 |
| 008 | [Container Deployment — 배포와 실행 상태의 재현성](ADR-008.md) | CLPM · LTMS | 구현 / 운영 절차 정비 |
| 009 | [Data Migration — 원본 추적과 재실행 범위](ADR-009.md) | LTMS | 구현 / 개선 |
| 010 | [Conflict Resolution — 충돌 이후의 사용자 입력 보존](ADR-010.md) | CLPM · LTMS 비교 | 구현 / 2026.09–10 |
| 011 | [Transaction Isolation & Lock Ordering — 복합 불변조건의 보호](ADR-011.md) | CLPM | 구현 / 2026.10–11 |
| 012 | [Test Effectiveness — 테스트가 정말 결함을 잡는가](ADR-012.md) | CLPM · LTMS | 검증 관행 / 2026.08–11 |
| 013 | [Single Source of Truth — 상태·출력·공통 규칙의 일관성](ADR-013.md) | LTMS · CLPM | 구현 / 지속 개선 |
| 014 | [Cache Policy — 신선도와 즉시성의 우선순위](ADR-014.md) | LTMS · CLPM | 구현 / 대안 기각 |
| 015 | [Report Generation — 브라우저 생명주기와 후속 작업 분리](ADR-015.md) | LTMS | 설계 채택 / 착수 보류 |
| 016 | [External HTTP Contract — Mock 밖의 실제 연동 검증](ADR-016.md) | CLPM | 구현 / 2026.11 |

## Recommended reading

- [동시성 제어](ADR-004.md) → [충돌 복구 UX](ADR-010.md) → [DB 잠금·격리](ADR-011.md)
- [시스템 연계](ADR-002.md) → [Application-Level Join](ADR-003.md) → [캐시 선택](ADR-014.md) → [HTTP 계약](ADR-016.md)
- [테스트 검출력](ADR-012.md) → [정본과 공통화](ADR-013.md)
- [공통 결재](ADR-007.md) → [후속 PDF 생성 설계](ADR-015.md)

[프로젝트 사례](../projects/README.md) · [이력서](../README.md)
