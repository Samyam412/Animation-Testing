import Link from "next/link";
import { animationConfig } from "@/config/animations";

export default function Home() {
  const animationRoutes = animationConfig.animationRoutes;

  return (
    <main className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Animation testing playground
        </h1>
        <p className="text-foreground/70">
          Pick an animation route below to preview and iterate quickly.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {animationRoutes.map((route) => (
          <Link
            key={route.slug}
            href={`/animation/${route.slug}`}
            className="group rounded-xl border border-foreground/10 bg-foreground/3 p-4 transition hover:bg-foreground/6"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="font-medium">{route.name}</div>
                <div className="text-sm text-foreground/60">
                  /animation/{route.slug}
                </div>
              </div>
              <div className="text-sm text-foreground/60 transition group-hover:text-foreground/80">
                Open →
              </div>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
