import { useState } from "react";
import styles from "./Contact.module.css";

const INFO = [
  { icon: "◎", label: "Global HQ", value: "Marina Bay, Singapore 018989" },
  { icon: "◈", label: "Email", value: "contact@haloverse.ai" },
  { icon: "⬡", label: "Emergency Line", value: "+1 (888) HALO-911" },
  { icon: "◉", label: "Response SLA", value: "Under 2 business hours" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", city: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.tag}>GET IN TOUCH</div>
        <h1 className={styles.title}>
          Let's build a <span className={styles.grad}>safer city</span> together.
        </h1>
        <p className={styles.sub}>Whether you're a city official, CTO, or curious mind — we'd love to connect.</p>
      </section>

      <section className={styles.contactSection}>
        {/* FORM */}
        <div className={styles.formCard}>
          {!sent ? (
            <>
              <h2 className={styles.formTitle}>Request a Demo</h2>
              <p className={styles.formSub}>Fill in your details and our team will reach out within 2 hours.</p>

              <div className={styles.fieldGroup}>
                <div className={styles.field}>
                  <label className={styles.label}>Full Name</label>
                  <input
                    className={styles.input}
                    name="name"
                    placeholder="Dr. Jane Smith"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Work Email</label>
                  <input
                    className={styles.input}
                    name="email"
                    type="email"
                    placeholder="jane@city.gov"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>City / Organization</label>
                <input
                  className={styles.input}
                  name="city"
                  placeholder="City of Singapore / Acme Corp"
                  value={form.city}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Message</label>
                <textarea
                  className={styles.textarea}
                  name="message"
                  placeholder="Tell us about your city's needs..."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <button className={styles.submitBtn} onClick={handleSubmit}>
                Send Message <span className={styles.btnArrow}>→</span>
              </button>
            </>
          ) : (
            <div className={styles.successState}>
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successTitle}>Message Received</h3>
              <p className={styles.successMsg}>
                Thanks, <strong>{form.name}</strong>! Our team will reach out to <strong>{form.email}</strong> within 2 hours.
              </p>
              <button className={styles.resetBtn} onClick={() => { setForm({ name:"", email:"", city:"", message:"" }); setSent(false); }}>
                Send Another
              </button>
            </div>
          )}
        </div>

        {/* INFO */}
        <div className={styles.infoPanel}>
          <div className={styles.infoCards}>
            {INFO.map(i => (
              <div key={i.label} className={styles.infoCard}>
                <span className={styles.infoIcon}>{i.icon}</span>
                <div>
                  <div className={styles.infoLabel}>{i.label}</div>
                  <div className={styles.infoValue}>{i.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.emergencyBox}>
            <div className={styles.emergencyHeader}>
              <span className={styles.emergencyDot} />
              <span className={styles.emergencyTitle}>LIVE COMMAND CENTER</span>
            </div>
            <p className={styles.emergencyDesc}>For urgent city incidents, use our 24/7 direct emergency hotline. Operators are always standing by.</p>
            <button className={styles.emergencyBtn}>⚡ Emergency Contact</button>
          </div>

          <div className={styles.offices}>
            <div className={styles.officeTitle}>Global Offices</div>
            <div className={styles.officeList}>
              {["Singapore · HQ", "New York · Americas", "London · EMEA", "Tokyo · APAC", "Dubai · MENA"].map(o => (
                <span key={o} className={styles.officeTag}>{o}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
