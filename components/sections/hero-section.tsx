import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center gap-6 py-32 text-center">
      <Badge variant="secondary">Next.js 16 · React 19 · Tailwind v4</Badge>
      <h1 className="max-w-2xl text-5xl font-bold tracking-tight">{SITE_CONFIG.name}</h1>
      <p className="max-w-xl text-lg text-muted-foreground">{SITE_CONFIG.description}</p>
      <div className="flex gap-4">
        <Button asChild size="lg">
          <Link href="/#features">시작하기</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
        </Button>
      </div>
    </section>
  );
}
