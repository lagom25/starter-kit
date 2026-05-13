# /new-api

새 RESTful API 리소스를 레이어드 아키텍처에 맞게 스캐폴딩한다.

## 사용법

```
/new-api <resource>
```

예시: `/new-api user`, `/new-api post`, `/new-api product`

---

## 실행 절차

`$ARGUMENTS`를 리소스명으로 사용한다.
- 소문자 camelCase → `<resource>` (예: `user`, `blogPost`)
- PascalCase → `<Resource>` (예: `User`, `BlogPost`)

아래 4개 파일을 순서대로 **실제로 생성**한다. 설명만 출력하지 말고 Write 툴로 파일을 만들어라.

---

### 파일 1: `backend/src/types/<resource>.types.ts`

Zod 스키마 + TypeScript 타입 정의.

```typescript
import { z } from "zod";

// Create DTO 스키마
export const create<Resource>Schema = z.object({
  // TODO: 도메인에 맞는 필드로 교체
  name: z.string().min(1, "이름은 필수입니다"),
});

// Update DTO 스키마 (모든 필드 선택적)
export const update<Resource>Schema = create<Resource>Schema.partial();

export type Create<Resource>Dto = z.infer<typeof create<Resource>Schema>;
export type Update<Resource>Dto = z.infer<typeof update<Resource>Schema>;

// 도메인 엔티티 타입
export interface <Resource> {
  id: string;
  // TODO: 실제 필드로 교체
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

### 파일 2: `backend/src/services/<resource>.service.ts`

비즈니스 로직 레이어. DB 연동 전까지 인메모리 Map으로 동작.

```typescript
import { randomUUID } from "crypto";
import type {
  <Resource>,
  Create<Resource>Dto,
  Update<Resource>Dto,
} from "../types/<resource>.types";

// 임시 인메모리 저장소 — DB 연동 시 Repository 레이어로 교체
const store = new Map<string, <Resource>>();

export const <resource>Service = {
  async findAll(): Promise<<Resource>[]> {
    return Array.from(store.values());
  },

  async findById(id: string): Promise<<Resource> | null> {
    return store.get(id) ?? null;
  },

  async create(dto: Create<Resource>Dto): Promise<<Resource>> {
    const now = new Date();
    const item: <Resource> = {
      id: randomUUID(),
      ...dto,
      createdAt: now,
      updatedAt: now,
    };
    store.set(item.id, item);
    return item;
  },

  async update(id: string, dto: Update<Resource>Dto): Promise<<Resource> | null> {
    const existing = store.get(id);
    if (!existing) return null;
    const updated: <Resource> = { ...existing, ...dto, updatedAt: new Date() };
    store.set(id, updated);
    return updated;
  },

  async remove(id: string): Promise<boolean> {
    return store.delete(id);
  },
};
```

---

### 파일 3: `backend/src/handlers/<resource>.handler.ts`

Express 요청/응답 처리 레이어. Zod 검증 + 에러 핸들링 포함.

```typescript
import type { Request, Response, NextFunction } from "express";
import { <resource>Service } from "../services/<resource>.service";
import {
  create<Resource>Schema,
  update<Resource>Schema,
} from "../types/<resource>.types";
import type { ApiResponse } from "../types";

export const <resource>Handler = {
  async getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await <resource>Service.findAll();
      const response: ApiResponse<typeof data> = { success: true, data };
      res.json(response);
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await <resource>Service.findById(req.params.id);
      if (!data) {
        res.status(404).json({ success: false, error: "<Resource>를 찾을 수 없습니다" });
        return;
      }
      const response: ApiResponse<typeof data> = { success: true, data };
      res.json(response);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const parsed = create<Resource>Schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ success: false, error: parsed.error.flatten().fieldErrors });
        return;
      }
      const data = await <resource>Service.create(parsed.data);
      const response: ApiResponse<typeof data> = { success: true, data };
      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const parsed = update<Resource>Schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ success: false, error: parsed.error.flatten().fieldErrors });
        return;
      }
      const data = await <resource>Service.update(req.params.id, parsed.data);
      if (!data) {
        res.status(404).json({ success: false, error: "<Resource>를 찾을 수 없습니다" });
        return;
      }
      const response: ApiResponse<typeof data> = { success: true, data };
      res.json(response);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const deleted = await <resource>Service.remove(req.params.id);
      if (!deleted) {
        res.status(404).json({ success: false, error: "<Resource>를 찾을 수 없습니다" });
        return;
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
```

---

### 파일 4: `backend/src/routes/<resource>.ts`

Express Router — 핸들러 연결.

```typescript
import { Router } from "express";
import { <resource>Handler } from "../handlers/<resource>.handler";

const router = Router();

router.get("/", <resource>Handler.getAll);
router.get("/:id", <resource>Handler.getOne);
router.post("/", <resource>Handler.create);
router.patch("/:id", <resource>Handler.update);
router.delete("/:id", <resource>Handler.remove);

export default router;
```

---

## 생성 완료 후 안내

파일 4개 생성 후, 아래 내용을 사용자에게 안내한다:

**`backend/src/routes/index.ts`에 라우터를 직접 등록해야 합니다:**

```typescript
import <resource>Router from "./<resource>";

router.use("/<resource>s", <resource>Router);
```

등록 후 사용 가능한 엔드포인트:

| Method | 경로 | 설명 |
|--------|------|------|
| GET | `/api/v1/<resource>s` | 전체 목록 조회 |
| GET | `/api/v1/<resource>s/:id` | 단건 조회 |
| POST | `/api/v1/<resource>s` | 생성 |
| PATCH | `/api/v1/<resource>s/:id` | 수정 |
| DELETE | `/api/v1/<resource>s/:id` | 삭제 |

---

## 코딩 규칙

- `any` 타입 사용 금지 — Zod infer 또는 명시적 타입만 허용
- 코드 주석은 한국어로 작성
- 들여쓰기 2칸
- 인메모리 저장소는 임시 — DB 연동 시 service 내부만 교체하면 됨
- 에러는 반드시 `next(err)`로 전달
