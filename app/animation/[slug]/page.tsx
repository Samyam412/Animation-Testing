import Link from "next/link";
import { notFound } from "next/navigation";
import { animationConfig } from "@/config/animations";
import { AnimationDemo } from "../_components/animation-demo";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const route = animationConfig.animationRoutes.find((r) => r.slug === slug);
  if (!route) notFound();

  return (
    <main className="space-y-6">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-foreground/70 transition hover:text-foreground"
      >
        ← Back
      </Link>

      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Animation: <span className="font-mono">{route.slug}</span>
        </h1>
        <p className="text-foreground/70">{route.name}</p>
      </header>

      <section className="rounded-xl border border-foreground/10 bg-foreground/3 p-6">
        <div className="text-sm text-foreground/70">Canvas / demo area</div>
        <div className="mt-4">
          <AnimationDemo slug={slug} />
        </div>
      </section>
    </main>
  );
}
