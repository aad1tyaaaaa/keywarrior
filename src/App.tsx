import { useRef } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Panel } from "./components/Panel";
import { Labels } from "./components/Labels";
import { Final } from "./components/Final";
import styles from "./App.module.css";

const INSIDE = { eyebrow: "Inside", title: <>Seven layers. <br />22 millimetres.</> };
const VIBE_ROW = { eyebrow: "The vibe row", title: <>Four keys for the <br />way <em>you build now.</em></> };
const ACCEPT = {
  eyebrow: "The accept key",
  title: <>The most-<br />pressed key <br /><em>in vibecoding.</em></>,
  body: "Rated for 80 million presses, with a lighter switch and a key light that glows whenever a change is waiting for you.",
};

// Static copy layer; the 3D experience is wired in next.
export function App() {
  const cue = useRef<HTMLSpanElement>(null);
  return (
    <>
      <canvas className={styles.gl} aria-hidden="true" />
      <div className={styles.ui}>
        <div className={styles.veil} />
        <Nav ref={null} active="overview" onGo={() => {}} />
        <Hero ref={null} cueRef={cue} />
        <Panel ref={null} place="inside" {...INSIDE} />
        <Panel ref={null} place="vibe" {...VIBE_ROW} />
        <Labels ref={null} />
        <Panel ref={null} place="key" {...ACCEPT} />
        <Final ref={null} />
      </div>
      <main className={styles.scroll} aria-label="Vibetyper" />
    </>
  );
}
