import Link from "next/link";
import { notFound } from "next/navigation";
import { animationConfig } from "@/config/animations";
import { AnimationDemo } from "../_components/animation-demo";

import styles from "./index.module.css";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const route = animationConfig.animationRoutes.find((r) => r.slug === slug);
  if (!route) notFound();

  return (
    <main className={styles.container}>
      <Link href="/" className={styles.backButton}>
        ← Back
      </Link>

      <header className={styles.header}>
        <h1 className={styles.headerTitle}>
          Animation: <span className={styles.slug}>{route.slug}</span>
        </h1>
        <p className={styles.headerDescription}>{route.name}</p>
      </header>

      <section className={styles.demoArea}>
        <AnimationDemo slug={slug} />
      </section>
    </main>
  );
}
