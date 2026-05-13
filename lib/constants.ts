export const SITE_CONFIG = {
  name: "StarterKit",
  description: "Next.js 16 App Router 기반 모던 웹 스타터킷",
  url: "https://example.com",
} as const;

export const NAV_LINKS = [
  { label: "기능", href: "/#features" },
  { label: "문서", href: "/docs" },
] as const;

export const FEATURES = [
  { icon: "Zap",      title: "초고속 성능",        description: "Turbopack 기반 빌드로 HMR이 즉각 반응합니다." },
  { icon: "Shield",   title: "타입 안전성",         description: "TypeScript 전면 적용으로 런타임 오류를 사전에 차단합니다." },
  { icon: "Palette",  title: "다크/라이트 모드",    description: "next-themes로 시스템 설정을 따르거나 직접 전환합니다." },
  { icon: "Layers",   title: "shadcn/ui 컴포넌트",  description: "radix-nova 스타일의 접근성 높은 컴포넌트가 포함됩니다." },
  { icon: "Code2",    title: "App Router 패턴",     description: "서버/클라이언트 컴포넌트 경계를 명확히 보여줍니다." },
  { icon: "Sparkles", title: "즉시 배포 가능",      description: "Vercel 원클릭 배포로 프로덕션을 시작하세요." },
] as const;
