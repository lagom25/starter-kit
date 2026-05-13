import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="bg-primary py-24 text-center text-primary-foreground">
      <h2 className="mb-4 text-3xl font-bold">지금 바로 시작하세요</h2>
      <p className="mb-8 text-primary-foreground/80">설정 없이 바로 개발을 시작할 수 있습니다.</p>
      <Button asChild variant="secondary" size="lg">
        <Link href="/#features">기능 살펴보기</Link>
      </Button>
    </section>
  );
}
