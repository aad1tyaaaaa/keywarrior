import type { Ref } from "react";
import styles from "./Labels.module.css";

// [data-layer | data-part, title, note]; labels.ts positions them on the model
const LAYERS = [
  ["caps", "Keycaps", "Two-tone PBT · red and green vibe keys"],
  ["switch", "Mechanical switches", "Low-profile linear · hot-swap"],
  ["plate", "Plate", "Painted steel · holds every switch"],
  ["foam", "Dampening foam", "Latex and IXPE · a deeper, quieter sound"],
  ["pcb", "Logic board", "Hot-swap · per-key light · agent bridge"],
  ["battery", "Battery", "2,980 mAh · three months a charge"],
  ["base", "Unibody case", "Moulded from recycled ABS, in beige"],
];
const PARTS = [
  ["cap", "Accept key", "Green PBT · etched ✓"],
  ["switch", "Linear switch", "Pre-lubed · 3.2 mm travel"],
  ["spring", "Spring", "A lighter 45 g press"],
  ["pad", "Key light", "Glows when a diff is waiting"],
];

function Box({ title, note }: { title: string; note: string }) {
  return (
    <div className={styles.box}>
      <b>{title}</b>
      <span>{note}</span>
    </div>
  );
}

export function Labels({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={styles.labels}>
      {LAYERS.map(([id, title, note]) => (
        <div key={id} className={`${styles.label} ${styles.left}`} data-layer={id}>
          <Box title={title} note={note} />
        </div>
      ))}
      {PARTS.map(([id, title, note]) => (
        <div key={id} className={`${styles.label} ${styles.right}`} data-part={id}>
          <Box title={title} note={note} />
        </div>
      ))}
    </div>
  );
}
