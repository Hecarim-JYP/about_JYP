---
layout: default
title: "전사 계약관리 시스템"
description: "계약 생명주기 관리 및 데이터 정합성을 고려한 시스템 개발"
permalink: /projects/contract-management/
source_path: projects/contract-management/README.md
---

# 전사 계약관리 시스템

**역할:** 시스템 설계 및 개발 총괄 · 2026.07부터  
**기술:** React · Java · Spring Boot · MariaDB · Flyway · Docker · Nginx

## Project overview

계약 생명주기를 관리하는 업무 시스템을 설계하고 개발했다. 요구사항 분석, 데이터 모델링, 애플리케이션 아키텍처, 사용자 화면과 시스템 연계를 담당한다.

## Engineering contributions

| 기술 영역 | 수행 내용 |
|---|---|
| Application Design | 업무 규칙과 데이터 접근의 책임을 구분한 애플리케이션 설계 |
| Concurrency Control | Optimistic Locking 및 Conditional Update 기반 정합성 관리 |
| User Experience | 충돌 이후에도 사용자의 입력을 보존하는 복구 흐름 구현 |
| Data Protection | 데이터 접근 제어 및 변경 추적성을 고려한 설계 |
| System Integration | 기존 엔터프라이즈 시스템과의 연계 |

## Outcome & reflection

계약 업무의 연속적인 관리와 협업을 지원하는 시스템을 구축했다. 동시성 제어는 서버 데이터의 보호뿐 아니라 사용자 입력을 보존하는 경험까지 고려해야 한다는 점을 중요하게 생각한다.

[전체 프로젝트](../README.md)
