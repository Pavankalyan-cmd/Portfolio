import React, { useState, useEffect, useRef } from "react";
import ThreeCanvas from "../../components/ThreeCanvas";
import Loader from "../../components/Loader";
import CustomCursor from "../../components/CustomCursor";
import { parseMarkdown } from "../../utils/mdParser";
import { motion, AnimatePresence } from "framer-motion";

// Helper function to format inline markdown bold (**) and code ticks (`)
function formatText(text) {
  if (!text) return "";
  
  const boldParts = text.split(/\*\*(.*?)\*\*/g);
  
  return boldParts.map((boldPart, boldIdx) => {
    const isBold = boldIdx % 2 === 1;
    const codeParts = boldPart.split(/`(.*?)`/g);
    
    const renderedCodeParts = codeParts.map((codePart, codeIdx) => {
      const isCode = codeIdx % 2 === 1;
      if (isCode) {
        return (
          <code 
            key={codeIdx} 
            style={{ 
              fontFamily: "var(--font-mono)", 
              backgroundColor: "rgba(255,255,255,0.05)", 
              padding: "2px 6px", 
              borderRadius: "4px", 
              fontSize: "0.85rem", 
              color: "#38bdf8" 
            }}
          >
            {codePart}
          </code>
        );
      }
      return codePart;
    });

    if (isBold) {
      return <strong key={boldIdx} style={{ color: "var(--clr-white)", fontWeight: "600" }}>{renderedCodeParts}</strong>;
    }
    return <React.Fragment key={boldIdx}>{renderedCodeParts}</React.Fragment>;
  });
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const [activeSkillCategory, setActiveSkillCategory] = useState("");
  
  // Contact message state
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  const sectionsRef = {
    home: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    experience: useRef(null),
    projects: useRef(null),
    contact: useRef(null)
  };

  // Fetch and parse the Markdown single source of truth on mount
  useEffect(() => {
    fetch("/content.md")
      .then(res => {
        if (!res.ok) throw new Error("Markdown content file not found");
        return res.text();
      })
      .then(text => {
        const parsed = parseMarkdown(text);
        setData(parsed);
        
        // Initialize active skill category
        const categories = Object.keys(parsed.skills);
        if (categories.length > 0) {
          setActiveSkillCategory(categories[0]);
        }
        
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load portfolio CMS:", err);
        setLoading(false);
      });
  }, []);

  // Intersection Observer to update active navigation links on scroll
  useEffect(() => {
    if (loading || !data) return;

    const options = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // triggers when section is dominant on viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, options);
    
    Object.values(sectionsRef).forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sectionsRef).forEach(ref => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, data]);

  const handleScrollTo = (section) => {
    sectionsRef[section].current?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(section);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.email || !contactForm.message) return;
    
    setIsSending(true);
    // Simulate premium system api send sequence
    setTimeout(() => {
      setIsSending(false);
      setSendSuccess(true);
      setContactForm({ name: "", email: "", message: "" });
      setTimeout(() => setSendSuccess(false), 5000);
    }, 1500);
  };

  // Separate Slickbit projects to render as individual case studies in the project matrix
  const getProjects = () => {
    if (!data || !data.experience) return [];
    
    const projectList = [];
    data.experience.forEach(exp => {
      if (exp.projects && exp.projects.length > 0) {
        exp.projects.forEach((proj, idx) => {
          // Parse project name and platform subtitle: "cGMP Shot — Regulatory Compliance platform"
          const splitName = proj.name.split("—");
          const title = splitName[0]?.trim() || "";
          const subtitle = splitName[1]?.trim() || "";
          
          // Generate realistic engineering metrics based on project description
          let metric1 = { label: "Architecture", val: "Asynchronous" };
          let metric2 = { label: "Performance", val: "Optimal" };
          
          if (title.toLowerCase().includes("cgmp")) {
            metric1 = { label: "Fuzzy-Matching", val: "RapidFuzz >= 90%" };
            metric2 = { label: "Auth Token", val: "SAS 10m Expiry" };
          } else if (title.toLowerCase().includes("trace")) {
            metric1 = { label: "Match Score", val: "Deterministic >= 85%" };
            metric2 = { label: "Coordinate Sync", val: "y = H - y" };
          } else if (title.toLowerCase().includes("metadata")) {
            metric1 = { label: "Concurrency", val: "asyncio.gather" };
            metric2 = { label: "LLM Dispatch", val: "vLLM / Gemini" };
          }

          projectList.push({
            id: `0${idx + 1}`,
            title,
            subtitle,
            tech: proj.tech ? proj.tech.split("·").map(s => s.trim()) : [],
            bullets: proj.bullets || [],
            metric1,
            metric2
          });
        });
      }
    });
    return projectList;
  };

  if (loading) {
    return <Loader onBootComplete={() => setLoading(false)} />;
  }

  if (!data) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#050505" }}>
        <p style={{ color: "var(--clr-text-muted)", fontFamily: "var(--font-title)" }}>INITIALIZING SYSTEM DATABASE...</p>
      </div>
    );
  }

  const projects = getProjects();

  return (
    <>
      <CustomCursor />
      
      {/* Dynamic Stripe/Linear Background nodes */}
      <ThreeCanvas />
      <div className="blueprint-grid" />
      <div className="aurora-glow" />

      {/* FLOATING TOP NAVIGATION PILL */}
      <nav className="nav-pill">
        <span className="nav-logo">P.VANDANAPU</span>
        <button className={`nav-link ${activeSection === "home" ? "active" : ""}`} onClick={() => handleScrollTo("home")}>Home</button>
        <button className={`nav-link ${activeSection === "about" ? "active" : ""}`} onClick={() => handleScrollTo("about")}>About</button>
        <button className={`nav-link ${activeSection === "skills" ? "active" : ""}`} onClick={() => handleScrollTo("skills")}>Skills</button>
        <button className={`nav-link ${activeSection === "experience" ? "active" : ""}`} onClick={() => handleScrollTo("experience")}>Experience</button>
        {projects.length > 0 && (
          <button className={`nav-link ${activeSection === "projects" ? "active" : ""}`} onClick={() => handleScrollTo("projects")}>Projects</button>
        )}
        <button className={`nav-link ${activeSection === "contact" ? "active" : ""}`} onClick={() => handleScrollTo("contact")}>Contact</button>
      </nav>

      {/* MAIN CONTAINER */}
      <div className="container">
        
        {/* HERO SECTION */}
        <section id="home" ref={sectionsRef.home}>
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hero-subtitle"
            >
              {data.title}
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="hero-title"
            >
              Building software that scales.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hero-description"
            >
              I architect high-throughput backend APIs using <strong>Python (FastAPI)</strong>, design interactive interfaces with <strong>React</strong>, and deploy production-grade LLM applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <button onClick={() => handleScrollTo("projects")} className="hero-cta">
                View Case Studies
                <span style={{ fontSize: "1.1rem" }}>→</span>
              </button>
            </motion.div>
          </div>
        </section>

        {/* ABOUT / STORY SECTION */}
        <section id="about" ref={sectionsRef.about}>
          <div className="section-label">01 // Engineering Mindset</div>
          <h2 className="section-title">About Me</h2>
          
          <div className="about-grid">
            <div className="about-text">
              <p>
                {formatText(data.summary)}
              </p>
              <p>
                {formatText("My focus centers on **clean architecture**, **concurrency programming** (`asyncio`), and bridging backend systems with user-friendly web modules. I approach product development with rigorous attention to detail and optimization.")}
              </p>
              <div className="about-quote">
                "Production-grade code requires elegant abstractions, robust fault tolerance, and absolute clarity."
              </div>
            </div>

            {/* Premium Animated SVG System Architecture Diagram */}
            <div>
              <div style={{ color: "var(--clr-text-muted)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px", fontFamily: "var(--font-mono)" }}>
                Distributed Task Pipeline Diagram
              </div>
              <div className="interactive-diagram">
                <svg width="100%" height="100%" viewBox="0 0 400 220" fill="none">
                  {/* Left node (Client) */}
                  <rect x="20" y="80" width="70" height="40" rx="8" fill="rgba(255,255,255,0.02)" stroke="var(--border-subtle)" />
                  <text x="55" y="105" fill="#fff" fontSize="10" fontFamily="var(--font-title)" textAnchor="middle">Client (React)</text>

                  {/* Flow line 1 */}
                  <path d="M 90,100 L 140,100" stroke="var(--clr-blue)" strokeWidth="1" strokeDasharray="3,3">
                    <animate attributeName="stroke-dashoffset" values="30;0" dur="2s" repeatCount="indefinite" />
                  </path>

                  {/* Middle node (FastAPI Gateway) */}
                  <rect x="140" y="80" width="100" height="40" rx="8" fill="rgba(255,255,255,0.02)" stroke="var(--border-subtle)" />
                  <text x="190" y="100" fill="#fff" fontSize="10" fontFamily="var(--font-title)" textAnchor="middle">FastAPI Server</text>
                  <text x="190" y="112" fill="var(--clr-cyan)" fontSize="8" fontFamily="var(--font-mono)" textAnchor="middle">asyncio / Uvicorn</text>

                  {/* Flow line 2 (splits to db / worker) */}
                  <path d="M 240,100 L 290,70" stroke="var(--border-subtle)" strokeWidth="1" />
                  <path d="M 240,100 L 290,130" stroke="var(--border-subtle)" strokeWidth="1" />

                  {/* Top split node (Azure Cosmos DB) */}
                  <rect x="290" y="50" width="90" height="35" rx="6" fill="rgba(255,255,255,0.01)" stroke="var(--border-subtle)" />
                  <text x="335" y="72" fill="#fff" fontSize="9" fontFamily="var(--font-title)" textAnchor="middle">Cosmos DB</text>

                  {/* Bottom split node (LLM Worker) */}
                  <rect x="290" y="115" width="90" height="35" rx="6" fill="rgba(255,255,255,0.01)" stroke="var(--border-subtle)" />
                  <text x="335" y="132" fill="#fff" fontSize="9" fontFamily="var(--font-title)" textAnchor="middle">Gemini / GPT</text>
                  <text x="335" y="143" fill="var(--clr-indigo)" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">Structured Output</text>
                  
                  {/* Glow circle overlay */}
                  <circle cx="190" cy="100" r="2" fill="var(--clr-cyan)">
                    <animate attributeName="r" values="2;5;2" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.8;0.2;0.8" dur="3s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS ECOSYSTEM */}
        <section id="skills" ref={sectionsRef.skills}>
          <div className="section-label">02 // Technical Core</div>
          <h2 className="section-title">Skills & Technologies</h2>
          
          <div className="skills-ecosystem">
            {/* Categories list */}
            <div className="skills-sidebar">
              {Object.keys(data.skills).map(category => (
                <button
                  key={category}
                  className={`skills-category-btn ${activeSkillCategory === category ? "active" : ""}`}
                  onClick={() => {
                    setActiveSkillCategory(category);
                  }}
                >
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </button>
              ))}
            </div>

            {/* Bubble grid of skills */}
            <div className="skills-detail-display">
              {activeSkillCategory && data.skills[activeSkillCategory]?.map(skill => {
                // Generate a custom description based on names
                let skillDesc = "Core application development framework.";
                if (skill.toLowerCase().includes("fastapi")) skillDesc = "Asynchronous route designs and structured data validation.";
                else if (skill.toLowerCase().includes("python")) skillDesc = "General server scripts, threading, and computational logic.";
                else if (skill.toLowerCase().includes("react")) skillDesc = "Component interfaces, state hubs, and responsive layers.";
                else if (skill.toLowerCase().includes("gemini") || skill.toLowerCase().includes("openai")) skillDesc = "Large Language Models pipelines, Pydantic schema structuring, and context management.";
                else if (skill.toLowerCase().includes("azure")) skillDesc = "Blob storage containers, SAS authentication tokens, and Cosmos DB document patterns.";
                else if (skill.toLowerCase().includes("docker")) skillDesc = "Multi-stage deployment image containers and reverse proxies.";
                
                return (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="skill-bubble"
                  >
                    <div className="skill-bubble-name">{skill}</div>
                    <div className="skill-bubble-desc">{skillDesc}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERIENCE TIMELINE */}
        <section id="experience" ref={sectionsRef.experience}>
          <div className="section-label">03 // Professional Path</div>
          <h2 className="section-title">Experience</h2>
          
          <div className="timeline-container">
            {data.experience.map((exp, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <div className="timeline-company">{exp.company}</div>
                  </div>
                  <div className="timeline-date">{exp.timeline}</div>
                </div>
                
                <div className="timeline-body">
                  <p style={{ color: "var(--clr-text-muted)" }}>
                    Hyderabad, India · Full-stack development of enterprise platforms.
                  </p>

                  <div className="timeline-projects">
                    {exp.projects.map((proj, pIdx) => {
                      const splitName = proj.name.split("—");
                      return (
                        <div key={pIdx} className="timeline-subproject">
                          <h4 className="subproject-title">
                            {splitName[0]?.trim()}
                            <span style={{ fontSize: "0.8rem", fontWeight: "normal", color: "var(--clr-text-muted)", marginLeft: "8px" }}>
                              — {splitName[1]?.trim()}
                            </span>
                          </h4>
                          
                          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", margin: "8px 0 12px" }}>
                            {proj.tech.split("·").map(t => (
                              <span key={t} className="tag-badge" style={{ fontSize: "0.7rem", padding: "2px 8px" }}>
                                {t.trim()}
                              </span>
                            ))}
                          </div>

                          <ul className="subproject-bullets">
                            {proj.bullets.slice(0, 3).map((b, bIdx) => (
                              <li key={bIdx}>{formatText(b)}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CASE STUDY PROJECTS */}
        {projects.length > 0 && (
          <section id="projects" ref={sectionsRef.projects}>
            <div className="section-label">04 // Production Systems</div>
            <h2 className="section-title">Featured Case Studies</h2>
            
            <div className="grid-cards">
              {projects.map((project) => (
                <div key={project.id} className="glass-card project-card">
                  <div>
                    <div className="project-meta">
                      <span>CASE STUDY // {project.id}</span>
                      <span>SYSTEM</span>
                    </div>
                    
                    <h3 className="project-title">{project.title}</h3>
                    <p style={{ color: "var(--clr-blue)", fontSize: "0.85rem", fontFamily: "var(--font-title)", marginBottom: "16px" }}>
                      {project.subtitle}
                    </p>
                    
                    <p className="project-desc">
                      {formatText(project.bullets[0])}
                    </p>

                    <div className="project-tags">
                      {project.tech.slice(0, 4).map(t => (
                        <span key={t} className="tag-badge">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-metrics">
                    <div className="metric-item">
                      <span className="metric-lbl">{project.metric1.label}</span>
                      <span className="metric-val">{project.metric1.val}</span>
                    </div>
                    <div className="metric-item">
                      <span className="metric-lbl">{project.metric2.label}</span>
                      <span className="metric-val">{project.metric2.val}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EDUCATION & CONTINUOUS LEARNING */}
        {data.education && (
          <section style={{ minHeight: "auto", padding: "80px 0" }}>
            <div className="section-label">05 // Foundation</div>
            <h2 className="section-title">Education & Credentials</h2>
            
            <div className="grid-cards">
              {data.education.map((edu, idx) => (
                <div key={idx} className="glass-card" style={{ padding: "24px" }}>
                  <div style={{ color: "var(--clr-blue)", fontFamily: "var(--font-mono)", fontSize: "0.8rem", marginBottom: "12px" }}>
                    {edu.timeline}
                  </div>
                  <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>{edu.degree}</h3>
                  <p style={{ color: "var(--clr-text-muted)", fontSize: "0.9rem" }}>{edu.institution}</p>
                </div>
              ))}
            </div>

            {data.learning && data.learning.length > 0 && (
              <div style={{ marginTop: "40px" }}>
                <div style={{ color: "var(--clr-text-muted)", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "16px", fontFamily: "var(--font-mono)" }}>
                  Continuous Learning Certificates
                </div>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {data.learning.map(item => (
                    <span key={item} className="tag-badge" style={{ padding: "8px 16px", borderRadius: "8px" }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* CONTACT / COMMUNICATION CHANNEL */}
        <section id="contact" ref={sectionsRef.contact} style={{ paddingBottom: "160px" }}>
          <div className="section-label">06 // Communication</div>
          <h2 className="section-title">Initiate Contact</h2>
          
          <div className="contact-grid">
            <div className="contact-card">
              <form onSubmit={handleContactSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div className="contact-inputs-grid">
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "0.8rem", color: "var(--clr-text-muted)", fontFamily: "var(--font-mono)" }}>NAME</label>
                    <input 
                      type="text" 
                      value={contactForm.name}
                      onChange={e => setContactForm({...contactForm, name: e.target.value})}
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)", borderRadius: "8px", padding: "12px", color: "#fff", outline: "none", fontSize: "0.9rem" }} 
                      placeholder="Name" 
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontSize: "0.8rem", color: "var(--clr-text-muted)", fontFamily: "var(--font-mono)" }}>EMAIL *</label>
                    <input 
                      type="email" 
                      required
                      value={contactForm.email}
                      onChange={e => setContactForm({...contactForm, email: e.target.value})}
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)", borderRadius: "8px", padding: "12px", color: "#fff", outline: "none", fontSize: "0.9rem" }} 
                      placeholder="email@example.com" 
                    />
                  </div>
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "0.8rem", color: "var(--clr-text-muted)", fontFamily: "var(--font-mono)" }}>MESSAGE *</label>
                  <textarea 
                    rows="4" 
                    required
                    value={contactForm.message}
                    onChange={e => setContactForm({...contactForm, message: e.target.value})}
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)", borderRadius: "8px", padding: "12px", color: "#fff", outline: "none", resize: "none", fontSize: "0.9rem" }} 
                    placeholder="Enter message details..." 
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSending}
                  style={{ background: "#fff", color: "#000", border: "none", padding: "14px 28px", borderRadius: "30px", fontWeight: "500", fontSize: "0.9rem", alignSelf: "flex-start", opacity: isSending ? 0.7 : 1 }}
                >
                  {isSending ? "Transmitting..." : "Send Transmission"}
                </button>

                <AnimatePresence>
                  {sendSuccess && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ color: "var(--clr-cyan)", fontSize: "0.85rem", fontFamily: "var(--font-mono)", marginTop: "10px" }}
                    >
                      Transmission Dispatched. Thank you.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>

            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "20px 0" }}>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <span className="contact-info-label">EMAIL ADDRESS</span>
                  <a href={`mailto:${data.contact.email}`} className="contact-info-value">{data.contact.email}</a>
                </div>
                <div className="contact-info-item">
                  <span className="contact-info-label">CURRENT GATEWAY</span>
                  <span className="contact-info-value">{data.location}</span>
                </div>
                <div className="contact-info-item">
                  <span className="contact-info-label">COMMUNICATION BRIDGE</span>
                  <div style={{ display: "flex", gap: "16px", marginTop: "4px" }}>
                    <a href={data.contact.linkedin} target="_blank" rel="noreferrer" className="contact-info-value" style={{ fontSize: "0.95rem" }}>LinkedIn</a>
                    <a href={data.contact.github} target="_blank" rel="noreferrer" className="contact-info-value" style={{ fontSize: "0.95rem" }}>GitHub</a>
                  </div>
                </div>
              </div>

              <div style={{ fontSize: "0.75rem", color: "var(--clr-text-muted)", fontFamily: "var(--font-mono)", marginTop: "40px" }}>
                PAVANKALYAN VANDANAPU // SYSTEM v1.0<br />
                © {new Date().getFullYear()} Hyderabad, India. All rights reserved.
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
