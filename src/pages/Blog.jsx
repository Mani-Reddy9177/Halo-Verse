import { useState } from "react";
import styles from "./Blog.module.css";

const POSTS = [
  {
    id: 1, category: "AI Safety", date: "May 12, 2025",
    title: "How Neural Networks Are Redefining Urban Threat Detection",
    excerpt: "From predictive anomaly scoring to autonomous quarantine protocols, AI is no longer reactive — it's anticipatory.",
    readTime: "7 min", color: "blue", featured: true,
  },
  {
    id: 2, category: "Smart Cities", date: "Apr 28, 2025",
    title: "The Digital Twin Revolution: Simulating Cities Before Disaster Strikes",
    excerpt: "Virtual city replicas now run millions of simulations daily, helping operators prepare for scenarios that haven't happened yet.",
    readTime: "5 min", color: "purple",
  },
  {
    id: 3, category: "Emergency Response", date: "Apr 10, 2025",
    title: "Sub-200ms: The Engineering Behind Instant Emergency Alerts",
    excerpt: "Our deep-dive into the distributed systems, edge AI, and geo-fencing tech powering HaloVerse's fastest-ever alert pipeline.",
    readTime: "9 min", color: "pink",
  },
  {
    id: 4, category: "AI Safety", date: "Mar 22, 2025",
    title: "Zero-Trust Architecture in City-Scale IoT Deployments",
    excerpt: "Why the traditional perimeter-security model fails at scale, and how zero-trust is becoming the new urban standard.",
    readTime: "6 min", color: "blue",
  },
  {
    id: 5, category: "Smart Cities", date: "Mar 8, 2025",
    title: "Energy Grid AI: How HaloVerse Saved Singapore 31% on Peak Load",
    excerpt: "A case study in intelligent load-balancing, renewable forecasting, and real-time grid response.",
    readTime: "8 min", color: "purple",
  },
  {
    id: 6, category: "Emergency Response", date: "Feb 19, 2025",
    title: "Multilingual Alert Systems: Reaching Every Resident in a Crisis",
    excerpt: "Language-adaptive AI now broadcasts emergency messages in 47 languages in under 300 milliseconds.",
    readTime: "4 min", color: "pink",
  },
];

const CATS = ["All", "AI Safety", "Smart Cities", "Emergency Response"];

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? POSTS : POSTS.filter(p => p.category === filter);
  const featured = filtered.find(p => p.featured) || filtered[0];
  const rest = filtered.filter(p => p.id !== featured?.id);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.tag}>INTEL & INSIGHTS</div>
        <h1 className={styles.title}>
          The HaloVerse <span className={styles.grad}>Signal</span>
        </h1>
        <p className={styles.sub}>Research, case studies, and deep-dives from the frontier of urban AI.</p>
      </section>

      {/* FILTER */}
      <div className={styles.filterRow}>
        {CATS.map(c => (
          <button
            key={c}
            className={`${styles.filterBtn} ${filter === c ? styles.filterActive : ""}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* FEATURED */}
      {featured && (
        <div className={styles.featured}>
          <div className={styles.featuredInner}>
            <div className={styles.featuredMeta}>
              <span className={`${styles.catBadge} ${styles[`cat_${featured.color}`]}`}>{featured.category}</span>
              <span className={styles.postDate}>{featured.date}</span>
              <span className={styles.readTime}>· {featured.readTime} read</span>
            </div>
            <h2 className={styles.featuredTitle}>{featured.title}</h2>
            <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
            <button className={styles.readBtn}>Read Article →</button>
          </div>
          <div className={`${styles.featuredViz} ${styles[`viz_${featured.color}`]}`}>
            <div className={styles.vizPulse} />
            <span className={styles.vizIcon}>
              {featured.color === "blue" ? "🛡" : featured.color === "purple" ? "🏙" : "🚨"}
            </span>
          </div>
        </div>
      )}

      {/* POST GRID */}
      <div className={styles.grid}>
        {rest.map(p => (
          <article key={p.id} className={styles.postCard}>
            <div className={`${styles.postGlow} ${styles[`glow_${p.color}`]}`} />
            <div className={styles.postMeta}>
              <span className={`${styles.catBadge} ${styles[`cat_${p.color}`]}`}>{p.category}</span>
              <span className={styles.postDate}>{p.date}</span>
            </div>
            <h3 className={styles.postTitle}>{p.title}</h3>
            <p className={styles.postExcerpt}>{p.excerpt}</p>
            <div className={styles.postFooter}>
              <span className={styles.readTime}>{p.readTime} read</span>
              <button className={styles.postLink}>Read →</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
