"use client";

import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Download,
  Code2, BrainCircuit, Database, Globe2, Sparkles,
  ExternalLink, Menu, X, Layers3, Terminal, Cpu
} from "lucide-react";
import { useState } from "react";

const projects = [
  { number: "01", name: "DineDesk", type: "Full Stack · Restaurant Operations", description: "A restaurant platform bringing online ordering, table reservations, kitchen display, floor-plan management, staff scheduling, and sales analytics into one application.", stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Firebase"], repo: "https://github.com/Coder-Manasa/dinedesk", demo: "https://dinedesk-six.vercel.app", status: "Live demo" },
  { number: "02", name: "MarketHub", type: "Full Stack · Multi-vendor Marketplace", description: "A multi-vendor marketplace project with a web storefront and a separately structured backend API.", stack: ["Next.js", "TypeScript", "NestJS", "REST APIs"], repo: "https://github.com/Coder-Manasa/markethub-multivendor-marketplace", demo: "https://markethub-multivendor-marketplace-git-main-vibe-check8.vercel.app", demoLabel: "Frontend preview", status: "Frontend preview" },
  { number: "03", name: "DocuMind AI", type: "AI · RAG · Full Stack", description: "A document intelligence application that lets users ask questions about uploaded documents and receive context-grounded answers with citations.", stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "pgvector"], repo: "https://github.com/Coder-Manasa/DocuMind_AI", demo: "https://docu-mind-ai-five-sage.vercel.app/", status: "Live demo" },
  { number: "04", name: "AutoCompanion AI", type: "AI · Mobile · Travel", description: "An AI-powered trip planner and smart vehicle assistant with travel support and vehicle-document management.", stack: ["Flutter", "Firebase", "Supabase", "Python", "Google Maps"], repo: "https://github.com/Coder-Manasa/Autocompanion-AI-based-Trip-planner-and-Smart-vehicle-assistant_", demo: "https://autocompanion-29d60.web.app/", status: "Live demo" },
  { number: "05", name: "RoadGuard AI", type: "Computer Vision · Traffic Safety", description: "A traffic violation detection and enforcement console with media scanning, verification workflows, violation rules, and analytics.", stack: ["React", "TypeScript", "Vite", "Express", "Computer Vision"], repo: "https://github.com/Coder-Manasa/RoadGaurd-AI", demo: "https://traffic-violations-detection.vercel.app/", status: "Live demo" },
  { number: "06", name: "EventFlow – Microservices", type: "Backend · Event-Driven Systems", description: "An event-driven microservices application built around service communication, persistent data, and asynchronous event handling.", stack: ["TypeScript", "Node.js", "NATS", "PostgreSQL", "Prisma"], repo: "https://github.com/Coder-Manasa/microservices-assignment", demo: "https://microservices-assignment.vercel.app/", status: "Live demo" },
  { number: "07", name: "Canopy Studio", type: "Frontend · 2D/3D Product Configurator", description: "An interactive product configurator combining a 2D artwork editor, 3D preview, configurable panels, and PDF export.", stack: ["React", "TypeScript", "Fabric.js", "Three.js", "Vite"], repo: "https://github.com/Coder-Manasa/canopy-studio", demo: "https://canopy-studio-rj6u.vercel.app/", status: "Live demo" },
  { number: "08", name: "Bangalore Pincode Explorer", type: "Full Stack · Data Lookup", description: "A responsive postal-information explorer for searching Bengaluru post offices by six-digit pincode or area, with delivery details and search summaries.", stack: ["React", "Vite", "Node.js", "Express", "India Post API"], repo: "https://github.com/Coder-Manasa/bangalore-pincode-explorer", demo: "https://bangalore-pincode-explorer-git-main-vibe-check8.vercel.app", status: "Live demo" },
  { number: "09", name: "MediTrack", type: "Full Stack · Patient Management", description: "A patient-admission dashboard supporting patient records, discharge workflows, search, filters, validation, and CSV export.", stack: ["React", "Vite", "Python", "FastAPI", "SQLite"], repo: "https://github.com/Coder-Manasa/MediTrack", demo: "https://frontend-3kmioe4y6-vibe-check8.vercel.app", demoLabel: "Frontend preview", status: "Frontend preview" },
  { number: "10", name: "EduManage", type: "Full Stack · Education Management", description: "A role-based education management platform for administrators, teachers, and students, covering student records, faculty, courses, attendance, examinations, and fees.", stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma"], repo: "https://github.com/Coder-Manasa/EduManage", status: "Source code" },
  { number: "11", name: "Interview Question Generator", type: "Android · Learning Application", description: "An Android interview-preparation app with 70+ questions across six categories, difficulty filters, detailed answers, tags, and question navigation.", stack: ["Java", "Kotlin", "Android", "XML"], repo: "https://github.com/Coder-Manasa/InterviewQuestionGenerator", status: "Source code" },
  { number: "12", name: "Traffic Sign Detection", type: "Computer Vision · Deep Learning", description: "A computer-vision project focused on detecting and recognizing traffic signs using an object-detection workflow.", stack: ["Python", "PyTorch", "SSD", "Computer Vision"], repo: "https://github.com/Coder-Manasa/Traffic-sign-detection", status: "Source code" },
  { number: "13", name: "RAG Audit Lab", type: "Research · LLM Evaluation · RAG", description: "An evaluation workbench for studying how domain-specific RAG systems respond to noisy, contradictory, stale, and misleading context. Research experiments are ongoing; results are not yet complete.", stack: ["Python", "TypeScript", "LLMs", "RAG", "Evaluation"], repo: "https://github.com/Coder-Manasa/rag-noise-audit-lab", status: "Ongoing research" },
];

const skillGroups = [
  { icon: Code2, title: "Programming Languages", items: ["Python", "SQL", "Java", "TypeScript"] },
  { icon: Globe2, title: "Frameworks", items: ["React", "Next.js", "Node.js", "Express.js", "FastAPI", "Flutter"] },
  { icon: Database, title: "Databases & Storage", items: ["PostgreSQL", "SQLite", "Supabase", "Firebase"] },
  { icon: BrainCircuit, title: "AI & Machine Learning", items: ["LLMs", "RAG", "Gemini API", "PyTorch", "OpenCV"] },
  { icon: Layers3, title: "Core Concepts", items: ["Object-Oriented Programming", "REST APIs", "Microservices", "Database Management"] },
  { icon: Terminal, title: "Development Tools", items: ["Git", "GitHub", "VS Code", "Postman"] },
];

const nav = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <a href="#home" className="brand" aria-label="Manasa home">MK<span>.</span></a>
        <nav className="desktop-nav">
          {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      {menuOpen && <nav className="mobile-nav">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}

      <section id="home" className="hero section-wrap">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="eyebrow"><span className="status-dot" /> OPEN TO SOFTWARE & AI OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I&apos;M MANASA K M</p>
          <h1>Building digital<br /><span className="gradient-text">things that matter.</span></h1>
          <p className="hero-copy">
            BCA graduate and aspiring <strong>Software Engineer</strong> with a passion for
            full-stack development, AI-powered applications, and turning ideas into useful products.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="/manasa-portfolio.pdf" download><Download size={16} /> Download portfolio</a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/Coder-Manasa" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/in/manasa-km-3432b1329/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href="mailto:manasakm549@gmail.com"><Mail size={17} /> Email</a>
          </div>
        </motion.div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="code-card">
            <div className="code-top"><span /><span /><span /><small>developer.ts</small></div>
            <div className="code-body">
              <p><i>const</i> <b>developer</b> = {"{"}</p>
              <p className="indent"><em>name</em>: <strong>&quot;Manasa&quot;</strong>,</p>
              <p className="indent"><em>focus</em>: <strong>&quot;Software + AI&quot;</strong>,</p>
              <p className="indent"><em>mindset</em>: <strong>&quot;Build &amp; learn&quot;</strong>,</p>
              <p className="indent"><em>status</em>: <strong className="green">&quot;creating&quot;</strong></p>
              <p>{"}"}</p>
              <p className="cursor-line"><span /> </p>
            </div>
          </div>
          <div className="floating-chip chip-one"><BrainCircuit size={16} /> AI &amp; ML</div>
          <div className="floating-chip chip-two"><Layers3 size={16} /> Full Stack</div>
          <div className="floating-chip chip-three"><Cpu size={16} /> Problem Solver</div>
        </motion.div>
        <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section id="about" className="section-wrap section-block">
        <div className="section-label">01 / ABOUT</div>
        <div className="about-grid">
          <div><h2>Curious by nature.<br /><span className="muted-heading">Builder by choice.</span></h2></div>
          <div className="about-copy">
            <p>I&apos;m a BCA graduate from JSS Science and Technology University, interested in building technology that solves real-world problems.</p>
            <p>My experience comes from developing end-to-end projects across web, mobile, backend, and AI. I enjoy learning unfamiliar tools, connecting different parts of a system, and improving a product until it feels complete.</p>
            <div className="education-card">
              <div className="education-icon"><Sparkles size={18} /></div>
              <div><strong>Bachelor of Computer Applications (BCA)</strong><span>JSS Science and Technology University · 2026</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-wrap section-block">
        <div className="section-label">02 / TOOLKIT</div>
        <div className="section-heading"><h2>Skills &amp; technologies</h2><p>Technologies I use across my software and AI projects.</p></div>
        <div className="skills-grid">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            return <motion.div className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}>
              <div className="skill-icon"><Icon size={19} /></div>
              <h3>{group.title}</h3>
              <div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </motion.div>;
          })}
        </div>
      </section>

      <section id="projects" className="section-wrap section-block">
        <div className="section-label">03 / SELECTED WORK</div>
        <div className="section-heading projects-heading"><div><h2>Projects with purpose.</h2><p>Explore live demos and source code across my projects.</p></div><a href="https://github.com/Coder-Manasa" target="_blank" rel="noreferrer" className="text-link">View GitHub <ArrowUpRight size={16} /></a></div>
        <div className="projects-grid">
          {projects.map((project, i) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * .08 }}>
            <div className="project-top"><span>{project.number} / {String(projects.length).padStart(2, "0")}</span><span className="project-status">{project.status}</span></div>
            <div className="project-symbol">{i % 6 === 0 ? <BrainCircuit /> : i % 6 === 1 ? <Layers3 /> : i % 6 === 2 ? <Globe2 /> : i % 6 === 3 ? <Database /> : i % 6 === 4 ? <Sparkles /> : <Cpu />}</div>
            <p className="project-type">{project.type}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
            <div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
            <div className="project-actions">
              <a className="project-link" href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ExternalLink size={14} /></a>
              {project.demo && <a className="project-demo" href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel || "Live demo"} <ArrowUpRight size={15} /></a>}
            </div>
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap section-block journey">
        <div className="section-label">04 / WHAT DRIVES ME</div>
        <h2>Always learning.<br /><span className="muted-heading">Always building.</span></h2>
        <div className="journey-points">
          <div><span>01</span><strong>Learn quickly</strong><p>I enjoy exploring new technologies and applying them in practical projects.</p></div>
          <div><span>02</span><strong>Think end-to-end</strong><p>I like understanding how interfaces, APIs, data, and users connect.</p></div>
          <div><span>03</span><strong>Build with purpose</strong><p>I aim to create reliable, useful experiences rather than technology for its own sake.</p></div>
        </div>
      </section>

      <section id="contact" className="section-wrap contact-section">
        <div className="section-label">05 / CONTACT</div>
        <div className="contact-panel">
          <div className="contact-glow" />
          <p className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</p>
          <h2>Have an idea?<br /><span className="gradient-text">Let&apos;s build it.</span></h2>
          <p className="contact-copy">I&apos;m interested in Software Engineering, Full Stack Development, and AI-focused opportunities. I&apos;d love to connect.</p>
          <a className="button button-primary" href="mailto:manasakm549@gmail.com">Get in touch <ArrowUpRight size={17} /></a>
          <div className="contact-links">
            <a href="mailto:manasakm549@gmail.com"><Mail size={16} /> manasakm549@gmail.com</a>
            <a href="https://www.linkedin.com/in/manasa-km-3432b1329/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            <a href="https://github.com/Coder-Manasa" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap"><a href="#home" className="brand">MK<span>.</span></a><p>Designed &amp; built by Manasa K M · 2026</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
