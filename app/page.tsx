import Link from "next/link";
import { animationConfig } from "@/config/animations";
import styles from "./page.module.css";

export default function Home() {
  const animationRoutes = animationConfig.animationRoutes;

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Animation testing playground</h1>
        <p className={styles.description}>
          Pick an animation route below to preview and iterate quickly.
        </p>
      </header>

      <section className={styles.grid}>
        {animationRoutes.map((route) => (
          <Link
            key={route.slug}
            href={`/animation/${route.slug}`}
            className={styles.card}
          >
            <div className={styles.cardText}>
              <div className={styles.cardName}>{route.name}</div>
              <div className={styles.cardPath}>/animation/{route.slug}</div>
            </div>
            <span className={styles.cardArrow}>Open →</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
