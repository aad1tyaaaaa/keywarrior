import type { Ref } from "react";
import { Button } from "./Button";
import styles from "./Final.module.css";

export function Final({ ref }: { ref: Ref<HTMLElement> }) {
  return (
    <section ref={ref} className={styles.final}>
      <h2 className={styles.title}>
        Type, only when <br />
        it matters.
      </h2>
      <p className={styles.closer}>Vibetyper for Mac. In Beige and Signal Red.</p>
      <div className={styles.buttons}>
        <Button>Pre-order · $149</Button>
        <Button ghost>Compare models</Button>
      </div>
      <small className={styles.footnote}>© 2026 Vibetyper</small>
    </section>
  );
}
