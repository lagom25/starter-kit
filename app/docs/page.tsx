import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Code2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "문서" };

const DOC_SECTIONS = [
  {
    icon: Zap,
    title: "시작하기",
    description: "스타터킷을 빠르게 설치하고 첫 번째 페이지를 만들어보세요.",
  },
  {
    icon: BookOpen,
    title: "컴포넌트 가이드",
    description: "shadcn/ui와 Tailwind CSS v4를 활용한 컴포넌트 사용법을 알아보세요.",
  },
  {
    icon: Code2,
    title: "API 레퍼런스",
    description: "Next.js 16 App Router 주요 API와 파일 컨벤션을 정리했습니다.",
  },
] as const;

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
          <Link href="/">
            <ArrowLeft className="mr-2 size-4" />
            홈으로 돌아가기
          </Link>
        </Button>
        <Badge variant="secondary" className="mb-4">문서</Badge>
        <h1 className="text-4xl font-bold tracking-tight">StarterKit 문서</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Next.js 16 + TypeScript + Tailwind CSS v4 + shadcn/ui 기반 스타터킷 사용 가이드입니다.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {DOC_SECTIONS.map(({ icon: Icon, title, description }) => (
          <Card key={title} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <Icon className="mb-2 size-6 text-primary" />
              <CardTitle className="text-base">{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-12 rounded-xl border bg-muted/40 p-6">
        <h2 className="mb-2 text-lg font-semibold">빠른 시작</h2>
        <pre className="overflow-x-auto rounded-md bg-background p-4 text-sm">
          <code>{`git clone https://github.com/example/starterkit
cd starterkit
npm install
npm run dev`}</code>
        </pre>
      </div>

      <div className="mt-8 flex justify-center">
        <Button asChild>
          <Link href="/#features">기능 살펴보기</Link>
        </Button>
      </div>
    </div>
  );
}
