import { Code2, Cpu, ExternalLink, Github, Mail, MapPin, Phone, Workflow } from 'lucide-react';

export function App() {
  const skills = [
    {
      title: 'AI & LLM',
      items: ['Gemini API Integration', 'Gemini CLI', 'Claude Code CLI', 'RAG', 'Prompt Engineering', 'Structured Output'],
    },
    {
      title: 'Automation & Integration',
      items: ['n8n', 'Google Sheets API', 'Gmail / OAuth2', 'Webhooks', 'REST APIs', 'Scheduled Jobs & Alerting'],
    },
    {
      title: 'Languages & Web',
      items: ['Python', 'TypeScript', 'JavaScript', 'PHP', 'Java', 'SQL', 'React', 'Angular', 'Laravel', 'Bootstrap'],
    },
    {
      title: 'Tools & Support',
      items: ['Git / GitHub', 'Docker', 'PostgreSQL', 'MySQL / MariaDB', 'VS Code', 'TCP/IP & LAN/WAN'],
    },
  ];

  const projects = [
    {
      name: 'Lass & Lad Tutorial Center Management System',
      stack: 'Angular · Laravel · PostgreSQL · Render · Vercel',
      description: 'Full-stack tutorial center platform for K–6 student enrollment, Mon–Sat scheduling with conflict prevention, attendance, payment proof verification, and financial profit tracking.',
      link: 'https://frontend-ten-sooty-98.vercel.app',
    },
    {
      name: 'Google Sheets Sales Dashboard & Automated Email Reports',
      stack: 'React · TypeScript · Vite · Google Sheets API · n8n · Docker',
      description: 'Live sales dashboard with KPI cards, search, status filters, 60-second data refreshes, and a scheduled n8n workflow that sends formatted HTML email reports via Gmail/SMTP.',
      link: 'https://web-one-iota-59.vercel.app/',
    },
    {
      name: 'Career Path Helper — AI Career Guidance Platform',
      stack: 'Python · Gemini API · RAG · PHP · MariaDB',
      description: 'AI career-guidance platform integrating the Google Gemini API with Retrieval-Augmented Generation (RAG) grounded in structured career and course reference records.',
      link: 'https://github.com/yohaneeeE/CaSco',
    },
    {
      name: 'YTR B&B — Campus Events & Registration System',
      stack: 'React · Vite · Google Sheets CSV · Apps Script · Vercel',
      description: 'Campus events calendar, QR-enabled registration, and live accomplished events tracker (registered & first-timer counts) for Youth on the Rock Bustos & Baliwag, with branded HTML confirmation emails and scheduled 7/3/1-day leader reminders.',
      link: 'https://campus-events-beta-five.vercel.app/',
    },
    {
      name: 'DSG Construction Inc. — Corporate Website & Admin Portal',
      stack: 'HTML · CSS · JavaScript · Supabase · Netlify',
      description: 'Modern corporate website for DSG Construction Inc. featuring live visit/project/review stats, project showcase, testimonials, contact flow, and an admin management portal.',
      link: 'https://eloquent-jelly-fe2147.netlify.app/',
    },
  ];

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <a href="#top" className="nav-logo">Christian Amor</a>
          <div className="nav-links">
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main className="container" id="top">
        <section className="hero" style={{ borderTop: 'none' }}>
          <div className="hero-content">
            <span className="hero-badge">Available for AI &amp; Fullstack Roles</span>
            <h1>Christian John M. Amor</h1>
            <h2>AI Engineer &amp; Fullstack Developer</h2>
            <p>
              Fresh B.Sc. IT graduate with freelance client work since 2025 — shipping AI career-guidance platforms on the Gemini API,
              tutorial center management systems, and automated n8n workflows from schema to cloud deployment.
            </p>
            <div className="btn-row">
              <a className="btn primary" href="mailto:amorchristianjohn30@gmail.com">
                <Mail size={16} /> Email Me
              </a>
              <a className="btn" href="https://github.com/yohaneeeE" target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
              <span className="btn">
                <MapPin size={16} /> Bulacan, Philippines
              </span>
            </div>
          </div>
          <img src="/profile.png" alt="Christian John M. Amor" className="profile-img" />
        </section>

        <section id="skills">
          <h2 className="sec-title">Tech Stack</h2>
          <div className="grid-2">
            {skills.map((group) => (
              <div className="card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tags">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2 className="sec-title">Experience</h2>
          <div className="grid-2">
            <div className="card">
              <h3>Freelance Developer — AI &amp; Web Systems</h3>
              <div className="meta">2025 – Present &bull; Remote, Bulacan</div>
              <ul>
                <li>Shipped 3 client systems (school LMS, café POS &amp; inventory, AI career-guidance platform) from schema to deployment.</li>
                <li>Automated reporting with n8n (~300 executions/month), cutting monthly sales reporting from 3 hours to 15 minutes.</li>
                <li>Built Gemini API features with structured JSON output and RAG over client documents (98% schema parse rate).</li>
              </ul>
            </div>

            <div className="card">
              <h3>Xirrus Inc. — Technical Support Intern</h3>
              <div className="meta">January 2026 – April 2026 &bull; San Juan City</div>
              <ul>
                <li>Imaged and configured 25 workstations plus the company website with first-run validation before handover.</li>
                <li>Closed 40+ support tickets across system reports, software, and company materials directly with end users.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects">
          <h2 className="sec-title">Featured Projects</h2>
          <div className="grid-3">
            {projects.map((p) => (
              <div className="card" key={p.name}>
                <h3>{p.name}</h3>
                <div className="meta">{p.stack}</div>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px' }}>{p.description}</p>
                <a className="btn" href={p.link} target="_blank" rel="noreferrer">
                  <ExternalLink size={15} /> View Project
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="education">
          <h2 className="sec-title">Education &amp; Leadership</h2>
          <div className="card">
            <h3>B.Sc. Information Technology — Bulacan State University (Bustos Campus)</h3>
            <div className="meta">2026 &bull; Organization President &bull; Youth on the Rock</div>
            <ul>
              <li>Certificate of Internship — Xirrus Inc. (2026)</li>
              <li>ACCICS Seminar — IT Department (2025) &bull; Lead Up Seminars (2024 – 2026)</li>
            </ul>
          </div>
        </section>

        <section id="contact">
          <h2 className="sec-title">Get in Touch</h2>
          <div className="card">
            <div className="btn-row">
              <a className="btn primary" href="mailto:amorchristianjohn30@gmail.com">
                <Mail size={16} /> amorchristianjohn30@gmail.com
              </a>
              <span className="btn">
                <Phone size={16} /> +63 950-964-3722
              </span>
              <a className="btn" href="https://github.com/yohaneeeE" target="_blank" rel="noreferrer">
                <Code2 size={16} /> github.com/yohaneeeE
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <Workflow size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
          Built by Christian John M. Amor &bull; Deployed on Vercel
        </div>
      </footer>
    </>
  );
}

export default App;
