import { useState, useEffect } from "react";
import styles from "./Home.module.css";

const ALERTS = [
  { id: 1, type: "critical", icon: "⚠", title: "Sector 7 Breach Detected", time: "2s ago" },
  { id: 2, type: "warning", icon: "◈", title: "AI Anomaly in Grid Node #42", time: "14s ago" },
  { id: 3, type: "info", icon: "◉", title: "Smart Grid Rebalanced — Zone A", time: "1m ago" },
];

const STATS = [
  { label: "Cities Protected", value: "2,847", suffix: "", icon: "🏙" },
  { label: "Threats Neutralized", value: "99.97", suffix: "%", icon: "🛡" },
  { label: "AI Uptime", value: "100", suffix: "%", icon: "⚡" },
  { label: "Response Time", value: "<0.3", suffix: "ms", icon: "⚙" },
];

function CountUp({ target, suffix }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const num = parseFloat(target.replace(/[^0-9.]/g, ""));
    let start = 0;
    const step = num / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= num) { setVal(num); clearInterval(timer); }
      else setVal(start);
    }, 20);
    return () => clearInterval(timer);
  }, [target]);
  const display = target.startsWith("<") ? target : (Number.isInteger(parseFloat(target.replace(/[^0-9.]/g,""))) ? Math.round(val).toLocaleString() : val.toFixed(2));
  return <>{display}{suffix}</>;
}

export default function Home({ setActivePage }) {
  const [activeAlert, setActiveAlert] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveAlert(p => (p + 1) % ALERTS.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            AI-Powered Safety Platform — v4.2
          </div>
          <h1 className={styles.heroTitle}>
            The Future of<br />
            <span className={styles.gradientText}>Smart City</span><br />
            Safety Is Here
          </h1>
          <p className={styles.heroDesc}>
            HaloVerse merges artificial intelligence, real-time monitoring, and emergency response into one unified neural operating system for modern cities.
          </p>
          <div className={styles.heroCtas}>
            <button className={styles.btnPrimary} onClick={() => setActivePage("services")}>
              Explore Platform
              <span className={styles.btnArrow}>→</span>
            </button>
            <button className={styles.btnGhost} onClick={() => setActivePage("about")}>
              Watch Demo
            </button>
          </div>
        </div>

        {/* Dashboard widget */}
        <div className={styles.dashWidget}>
          <div className={styles.widgetHeader}>
            <span className={styles.widgetTitle}>⬡ CITY NEURAL CORE</span>
            <span className={styles.liveTag}><span className={styles.liveDot} />LIVE</span>
          </div>

          <div className={styles.radarWrap}>
            <div className={styles.radarRing} style={{ "--s": "180px", "--op": "0.15" }} />
            <div className={styles.radarRing} style={{ "--s": "130px", "--op": "0.25" }} />
            <div className={styles.radarRing} style={{ "--s": "80px", "--op": "0.4" }} />
            <div className={styles.radarCore} />
            <div className={styles.radarSweep} />
            {[0,1,2,3,4].map(i => (
              <div key={i} className={styles.radarBlip} style={{ "--angle": `${i * 72}deg`, "--r": `${45 + (i % 3) * 25}px` }} />
            ))}
          </div>

          <div className={styles.alertStack}>
            {ALERTS.map((a, i) => (
              <div key={a.id} className={`${styles.alertItem} ${styles[a.type]} ${i === activeAlert ? styles.alertActive : ""}`}>
                <span className={styles.alertIcon}>{a.icon}</span>
                <div>
                  <div className={styles.alertTitle}>{a.title}</div>
                  <div className={styles.alertTime}>{a.time}</div>
                </div>
                <span className={styles.alertBadge}>{a.type.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className={styles.statsSection}>
        {STATS.map((s) => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statIcon}>{s.icon}</div>
            <div className={styles.statValue}>
              <CountUp target={s.value} suffix={s.suffix} />
            </div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* FEATURES PREVIEW */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionLabel}>CORE CAPABILITIES</div>
        <h2 className={styles.sectionTitle}>Built for the <span className={styles.gradientText}>Cities of Tomorrow</span></h2>

        <div className={styles.featureGrid}>
          {[
            {
              icon: "🛡",
              title: "AI Safety Shield",
              desc: "Autonomous threat detection using neural networks trained on 10B+ safety events. Responds in milliseconds, not minutes.",
              color: "blue",
              tags: ["Neural Net", "Zero-Day", "24/7 Active"],
            },
            {
              icon: "🏙",
              title: "Smart City Dashboard",
              desc: "Unified control layer for traffic, energy, utilities, and infrastructure—visualized in a single command interface.",
              color: "purple",
              tags: ["IoT Grid", "Real-time", "Edge AI"],
            },
            {
              icon: "🚨",
              title: "Emergency Alerts",
              desc: "Multi-channel emergency broadcasting with geo-fencing, priority routing, and AI-predicted incident escalation.",
              color: "pink",
              tags: ["Geo-fence", "Push / SMS", "Escalation AI"],
            },
          ].map((f) => (
            <div key={f.title} className={`${styles.featureCard} ${styles[`card_${f.color}`]}`}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
              <div className={styles.featureTags}>
                {f.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className={styles.ctaBand}>
        <div className={styles.ctaBandInner}>
          <h2 className={styles.ctaBandTitle}>Ready to upgrade your city's intelligence?</h2>
          <p className={styles.ctaBandSub}>Join 2,847 cities already running on HaloVerse.</p>
          <button className={styles.btnPrimary} onClick={() => setActivePage("contact")}>
            Request a Demo <span className={styles.btnArrow}>→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
