import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PlayCircle,
  CheckCircle2
} from "lucide-react";
import "./Home.css";

/* Animations */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

/* Counter */
const Counter = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = Number(value);
    const duration = 2000;
    const step = Math.max(1, Math.floor(duration / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, step);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}</span>;
};

const Home = () => {
  /* Mouse spotlight */
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.querySelectorAll(".bento-item").forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="landing-wrapper">
      <div className="bg-mesh"></div>

      {/* HERO */}
      <main className="hero">
        <motion.div
          className="hero-left"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div className="badge-container" variants={itemVariants}>
            <span className="version-badge">● V2.0 is live</span>
            <span className="intelligence-badge">
              <CheckCircle2 size={14} /> Intelligence at scale
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants}>
            Take absolute <span className="highlight">control</span><br />
            of wealth
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-desc">
            Track expenses, optimize budgets, and grow your wealth
            with a single powerful dashboard.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-buttons">
            <button className="btn-primary-large">Start Free</button>
            <button className="btn-demo">
              <PlayCircle size={18} /> View Demo
            </button>
          </motion.div>
        </motion.div>

        <div className="hero-right">
          <div className="ring-container">
            <div className="ring ring-outer"></div>
            <div className="ring ring-inner"></div>

            <motion.div
              className="mockup-container"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="phone-body">
                <div className="phone-screen">
                  <div className="chart-donut"></div>
                  <div className="line-bar-animated"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* FEATURES */}
      <section className="features-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="subtitle">Platform Features</span>
          <h2>
            Everything you need to<br />
            <span>manage money</span>
          </h2>
        </motion.div>

        <div className="features-grid">
          {[
            { title: "Real-time Tracking", desc: "Instant expense updates." },
            { title: "Smart Budgets", desc: "AI-powered insights." },
            { title: "Secure by Design", desc: "Your data stays protected." }
          ].map((f, i) => (
            <motion.div
              key={i}
              className="feature-card"
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="feature-icon">0{i + 1}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DASHBOARD PREVIEW */}
      <section className="dashboard-preview">
        <div className="bento-grid">
          <div className="bento-item main-chart">
            <span className="widget-label">Live Cashflow</span>
            <div className="chart-placeholder">
              {[60, 80, 40, 90, 70, 50, 85].map((h, i) => (
                <motion.div
                  key={i}
                  className="bar"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ duration: 1.2, delay: i * 0.1 }}
                />
              ))}
            </div>
          </div>

          <div className="bento-col">
            <div className="bento-item mini-card">
              <span className="widget-label">Savings Goal</span>
              <div className="stat-value">
                <Counter value={84} />%
              </div>
              <div className="progress-bar">
                <motion.div
                  className="fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: "84%" }}
                  transition={{ duration: 2 }}
                />
              </div>
            </div>

            <div className="bento-item mini-card accent">
              <span className="widget-label">System Status</span>
              <div className="secure-badge">Verified</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-banner">
      <div className="cta-content">
        <h1>Ready to take control?</h1>
        <p>Join thousands managing expenses smarter.</p>
        <button className="cta-btn">Get Started</button>
      </div>
</div>
    </div>
  );
};

export default Home;
