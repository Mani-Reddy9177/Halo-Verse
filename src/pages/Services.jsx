import { useState } from "react";
import styles from "./Services.module.css";

const SERVICES = [
  {
    id: "ai-safety",
    icon: "🛡",
    title: "AI Safety Shield",
    tagline: "Autonomous threat intelligence, 24/7.",
    color: "blue",
    features: [
      "Neural network anomaly detection across 200+ vectors",
      "Self-healing firewall with zero-trust architecture",
      "Real-time behavioral analysis of all city endpoints",
      "AI-generated incident reports with root-cause mapping",
      "Quantum-resilient encryption layer",
      "Automated MITRE ATT&CK framework responses",
    ],
    stats: [{ label: "Threats/day blocked", val: "4.2M+" }, { label: "Detection accuracy", val: "99.97%" }, { label: "MTTR", val: "<0.3ms" }],
  },
  {
    id: "smart-city",
    icon: "🏙",
    title: "Smart City Dashboard",
    tagline: "One interface. Every city system.",
    color: "purple",
    features: [
      "Live IoT sensor aggregation (traffic, air, energy, water)",
      "Predictive traffic flow optimization using AI models",
      "Energy grid balancing with renewable integration",
      "Cross-department incident correlation engine",
      "Mobile command center for field operators",
      "Digital twin simulation for scenario planning",
    ],
    stats: [{ label: "IoT nodes connected", val: "12M+" }, { label: "Energy saved", val: "31%" }, { label: "Traffic flow improved", val: "+44%" }],
  },
  {
    id: "emergency",
    icon: "🚨",
    title: "Emergency Alerts",
    tagline: "Seconds save lives. We give you milliseconds.",
    color: "pink",
    features: [
      "Multi-channel broadcast (SMS, push, siren, digital signage)",
      "Geo-fenced targeting down to 50m radius",
      "AI escalation engine predicting incident spread",
      "Language-adaptive multilingual alert generation",
      "Integrated first-responder dispatch coordination",
      "Post-incident AI debrief and performance scoring",
    ],
    stats: [{ label: "Alert delivery time", val: "<200ms" }, { label: "Coverage reach", val: "99.9%" }, { label: "Lives impacted", val: "50M+" }],
  },
];

export default function Services() {
  const [active, setActive] = useState("ai-safety");
  const current = SERVICES.find(s => s.id === active);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.tag}>PLATFORM SERVICES</div>
        <h1 className={styles.title}>
          Three pillars of a <span className={styles.grad}>safer city.</span>
        </h1>
      </section>

      <section className={styles.serviceSection}>
        {/* Tabs */}
        <div className={styles.tabs}>
          {SERVICES.map(s => (
            <button
              key={s.id}
              className={`${styles.tab} ${active === s.id ? styles.tabActive : ""} ${styles[`tab_${s.color}`]}`}
              onClick={() => setActive(s.id)}
            >
              <span className={styles.tabIcon}>{s.icon}</span>
              <span className={styles.tabTitle}>{s.title}</span>
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <div className={`${styles.panel} ${styles[`panel_${current.color}`]}`} key={current.id}>
          <div className={styles.panelLeft}>
            <div className={styles.panelIcon}>{current.icon}</div>
            <h2 className={styles.panelTitle}>{current.title}</h2>
            <p className={styles.panelTagline}>{current.tagline}</p>

            <div className={styles.statsRow}>
              {current.stats.map(st => (
                <div key={st.label} className={styles.statChip}>
                  <span className={styles.statVal}>{st.val}</span>
                  <span className={styles.statLab}>{st.label}</span>
                </div>
              ))}
            </div>

            <button className={styles.learnBtn}>
              Explore {current.title} <span>→</span>
            </button>
          </div>

          <div className={styles.panelRight}>
            <div className={styles.featureList}>
              {current.features.map((f, i) => (
                <div key={i} className={styles.featureRow}>
                  <span className={styles.featureCheck}>✓</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING HINT */}
      <section className={styles.pricingSection}>
        <div className={styles.sectionLabel}>PLANS</div>
        <h2 className={styles.sectionTitle}>Simple city-scale pricing</h2>
        <div className={styles.pricingGrid}>
          {[
            { tier: "Core", price: "$9K", period: "/mo", desc: "Up to 500K population. AI Safety + Alerts.", highlight: false },
            { tier: "Metro", price: "$29K", period: "/mo", desc: "Up to 5M population. All 3 pillars + SLA.", highlight: true },
            { tier: "Megacity", price: "Custom", period: "", desc: "Unlimited scale. Dedicated AI cluster + support.", highlight: false },
          ].map(p => (
            <div key={p.tier} className={`${styles.pricingCard} ${p.highlight ? styles.pricingHighlight : ""}`}>
              {p.highlight && <div className={styles.popularBadge}>MOST POPULAR</div>}
              <h3 className={styles.pricingTier}>{p.tier}</h3>
              <div className={styles.pricingPrice}>
                {p.price}<span className={styles.pricingPeriod}>{p.period}</span>
              </div>
              <p className={styles.pricingDesc}>{p.desc}</p>
              <button className={p.highlight ? styles.btnPrimary : styles.btnGhost}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
