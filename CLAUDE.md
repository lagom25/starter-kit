# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 개발 명령어

### 프론트엔드 (루트 디렉토리)

```bash
npm run dev      # 개발 서버 실행 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
```

### 백엔드 (backend/ 디렉토리)

```bash
cd backend
npm run dev      # tsx watch로 개발 서버 실행 (http://localhost:4000)
npm run build    # TypeScript 컴파일
npm run start    # 컴파일된 서버 실행
npm run typecheck # 타입 체크 (tsc --noEmit)
```

> 테스트 설정 없음 (Jest/Vitest/Playwright 미구성)

## 아키텍처

### 전체 구조

모노레포 구조로 프론트엔드(Next.js 16)와 백엔드(Express.js)가 분리되어 있다.

- 프론트엔드: 루트 디렉토리, 포트 3000
- 백엔드: `backend/` 디렉토리, 포트 4000

### 프론트엔드 구조

```
app/              # Next.js App Router 페이지
components/
  layout/         # Header, Footer, ThemeToggle
  sections/       # 페이지 섹션 (Hero, Features, CTA)
  ui/             # shadcn/ui 컴포넌트 (수동 수정 금지)
hooks/            # 커스텀 훅 (use-mounted.ts 등)
lib/
  constants.ts    # 사이트 전반 상수
  utils.ts        # cn() 유틸리티 (clsx + tailwind-merge)
providers/        # React 컨텍스트 프로바이더 (ThemeProvider)
```

경로 별칭 `@/*`는 프로젝트 루트에 매핑된다 (`tsconfig.json`).

### 백엔드 구조 (backend/src/)

레이어드 아키텍처 적용:

```
config/env.ts       # Zod 스키마 기반 환경변수 검증
routes/             # Express 라우터
middleware/         # errorHandler, notFound 미들웨어
types/              # 공유 타입 정의
```

현재 구현된 엔드포인트: `GET /api/v1/health`

### 핵심 기술 결정

- **Tailwind CSS v4**: PostCSS 기반, `tailwind.config.*` 파일 없음 (CSS에서 직접 설정)
- **shadcn/ui**: `components.json`에 radix-nova 스타일 적용. 컴포넌트 추가 시 `npx shadcn add <component>` 사용
- **next-themes**: 클래스 기반 다크/라이트 모드. `useMounted()` 훅으로 하이드레이션 불일치 방지
- **백엔드 환경변수**: `backend/.env`에 정의 (`.env.example` 참조); `NODE_ENV`, `PORT`, `CORS_ORIGIN`

### 컴포넌트 작성 규칙

- 클라이언트 상태/훅 사용 시 파일 상단에 `"use client"` 선언
- 전역 상태 라이브러리 없음 — 필요 시 Zustand 추가 고려
- `lib/utils.ts`의 `cn()` 함수로 조건부 클래스 병합
