---
layout: default
title: "Anbu · 안부"
permalink: /projects/Anbu/
source_path: projects/Anbu/README.md
---

# Anbu — 안부

2026.10부터 개발 중인 개인 프로젝트.

## 프로젝트 배경

메시지, 통화 녹음, 사진 등 개인이 간직한 기록을 기반으로 소중한 사람의 기억을 회상하는 대화 서비스를 설계하고 있다. 기록에 근거한 응답을 지향하고 확인되지 않은 기억을 단정적으로 생성하지 않는 것을 원칙으로 삼는다.

## 구현 범위

- React·TypeScript 기반 웹 애플리케이션 및 Spring Boot 기반 API 초기 구성
- OAuth2 소셜 로그인 및 인격 프로필 생성·조회
- 원본 파일 업로드 요청 및 완료 확인 흐름 구현
- Python 기반 카카오톡 대화 파싱과 공통 데이터 형식 정규화
- 가상 샘플을 이용한 파서 테스트 코드 작성

## 설계 방향 및 로드맵

```mermaid
flowchart LR
  A[Web application] --> B[Domain API]
  B --> C[(Domain data)]
  B --> D[Object storage]
  E[Data preprocessing] --> F[Memory retrieval - planned]
  F --> G[Grounded conversation - planned]
  G --> H[Voice interaction - planned]
```

MVP 목표는 실제 기록을 검색하고 이를 근거로 대화하는 RAG 기능이다. 이후 음성 재생, 실시간 음성 및 영상 통화로 확장하는 방향을 설계하고 있다. 이 다이어그램에는 향후 계획이 포함되어 있으며 RAG 및 실시간 통화 구현 완료를 의미하지 않는다.

## 기술

| 영역 | 기술 |
|---|---|
| Web | React, TypeScript, Vite |
| API | Java, Spring Boot, Spring Security, JPA, Flyway |
| Data | MariaDB, AWS S3 |
| Preprocessing | Python |
| AI / Voice (설계·예정) | Spring AI, Amazon Bedrock, Vector Search, FastAPI, WebRTC |

[프로젝트 목록](../README.md)
