import styles from "./About.module.css";

const TEAM = [
  { name: "Dr. Aria Chen", role: "CEO & Co-Founder", avatar: "A", color: "blue" },
  { name: "Marcus Volkov", role: "CTO & AI Lead", avatar: "M", color: "purple" },
  { name: "Priya Nair", role: "Head of City Systems", avatar: "P", color: "pink" },
  { name: "James Okafor", role: "Security Architect", avatar: "J", color: "blue" },
];

const MILESTONES = [
  { year: "2019", event: "Founded in Singapore with a mission to protect urban life." },
  { year: "2020", event: "Deployed first AI Safety Grid across 3 pilot cities." },
  { year: "2022", event: "Reached 1,000 city milestone. Series B funding of $120M." },
  { year: "2024", event: "Launched Neural Emergency Protocol — global first." },
  { year: "2025", event: "Integrated quantum-resilient encryption into city core." },
];

export default function About() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.tag}>OUR STORY</div>
        <h1 className={styles.title}>
          We believe <span className={styles.grad}>cities should think.</span>
        </h1>
        <p className={styles.sub}>
          HaloVerse was born from a simple conviction: the technology to keep millions of people safe already exists — it just needed to be unified, intelligent, and real-time.
        </p>
      </section>

      {/* MISSION */}
      <section className={styles.missionSection}>
        <div className={styles.missionCard}>
          <div className={styles.missionIcon}>◎</div>
          <h3>Mission</h3>
          <p>To make every city on Earth measurably safer through artificial intelligence and connected infrastructure.</p>
        </div>
        <div className={styles.missionCard}>
          <div className={styles.missionIcon}>◈</div>
          <h3>Vision</h3>
          <p>A world where AI and human intuition work in tandem — eliminating preventable harm before it begins.</p>
        </div>
        <div className={styles.missionCard}>
          <div className={styles.missionIcon}>⬡</div>
          <h3>Values</h3>
          <p>Transparency in AI decisions. Equity in protection. Speed without compromise. Trust through open architecture.</p>
        </div>
      </section>

      {/* TIMELINE */}
      <section className={styles.timelineSection}>
        <div className={styles.sectionLabel}>MILESTONES</div>
        <h2 className={styles.sectionTitle}>Our Journey</h2>
        <div className={styles.timeline}>
          {MILESTONES.map((m, i) => (
            <div key={m.year} className={`${styles.timelineItem} ${i % 2 === 0 ? styles.left : styles.right}`}>
              <div className={styles.timelineCard}>
                <span className={styles.timelineYear}>{m.year}</span>
                <p className={styles.timelineEvent}>{m.event}</p>
              </div>
              <div className={styles.timelineDot} />
            </div>
          ))}
          <div className={styles.timelineLine} />
        </div>
      </section>

      {/* TEAM */}
      <section className={styles.teamSection}>
        <div className={styles.sectionLabel}>THE TEAM</div>
        <h2 className={styles.sectionTitle}>Minds Behind HaloVerse</h2>
        <div className={styles.teamGrid}>
          {TEAM.map((t) => (
            <div key={t.name} className={styles.teamCard}>
              <div className={`${styles.avatar} ${styles[`avatar_${t.color}`]}`}>{t.avatar}</div>
              <h4 className={styles.teamName}>{t.name}</h4>
              <p className={styles.teamRole}>{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
