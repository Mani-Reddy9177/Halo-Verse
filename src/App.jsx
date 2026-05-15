import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import styles from "./App.module.css";

export default function App() {
  const [activePage, setActivePage] = useState("home");

  const renderPage = () => {
    switch (activePage) {
      case "home": return <Home setActivePage={setActivePage} />;
      case "about": return <About />;
      case "services": return <Services />;
      case "blog": return <Blog />;
      case "contact": return <Contact />;
      default: return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className={styles.app}>
      <div className={styles.bgGrid} />
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className={styles.main}>{renderPage()}</main>
    </div>
  );
}
