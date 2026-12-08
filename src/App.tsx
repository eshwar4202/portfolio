import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';

type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  details: string[];
};

type Experience = {
  period: string;
  company: string;
  role: string;
  description: string;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'Redis-inspired in-memory key-value store',
    type: 'Systems · Rust',
    description: 'A database implementation built to understand storage, networking, and concurrency at a lower level.',
    details: ['TCP socket communication', 'Concurrent client support', 'Hash indexing and sorted structures', 'Serialization, TTL, and thread pools'],
  },
  {
    number: '02',
    title: 'Quantum-enhanced deepfake detection',
    type: 'Machine learning · Research',
    description: 'A video forgery detection pipeline combining spatial feature extraction with temporal modelling.',
    details: ['CNN and transformer representations', 'Frame extraction and feature fusion', 'Quantum-inspired encoding', 'Temporal classification'],
  },
  {
    number: '03',
    title: 'IoT security through blockchain',
    type: 'Embedded · Security',
    description: 'A secure IoT pipeline connecting edge devices, cloud ingestion, and decentralised verification.',
    details: ['ESP32 and Raspberry Pi', 'MQTT and edge anomaly detection', 'Merkle tree data integrity', 'AWS Lambda, Kinesis, S3, and Solana'],
  },
  {
    number: '04',
    title: 'Terminal shell',
    type: 'Systems · Rust',
    description: 'A Unix-like shell focused on process management, command parsing, and a more useful command-line workflow.',
    details: ['Linux process management', 'Modular command parsing', 'Intelligent autocompletion', 'Inline AI-assisted queries'],
  },
];

const experience: Experience[] = [
  {
    period: 'Research internship',
    company: 'SONY SSUP',
    role: 'Research Intern',
    description: 'Built an agentic workflow around ontology graphs to monitor, manage, formulate, and analyse a greenhouse environment. Optimised and fine-tuned small language models for Sony’s Spresense board and used Protégé to author the ontology.',
  },
  {
    period: 'Industry experience',
    company: 'TATA Technologies',
    role: 'Graduate Engineer Trainee',
    description: 'Performed data analysis for a proof of concept comparing Sustainable Aviation Fuel and Jet A fuel using Skywise. Also contributed to an aircraft-engine Remaining Useful Life forecasting proof of concept for Air India.',
  },
  {
    period: 'Internship',
    company: 'AIMO',
    role: 'Web Development Intern',
    description: 'Developed a website using Next.js and built a content pipeline to scrape, clean, and integrate data from a headless CMS.',
  },
  {
    period: 'Internship',
    company: 'Chennai Port Authority',
    role: 'Computer Networking Testing & Management Intern',
    description: 'Tested, monitored, troubleshot, and configured enterprise network infrastructure to support reliable production systems.',
  },
];

const skillGroups = [
  { title: 'Languages', items: 'C · C++ · Rust · Python · JavaScript · TypeScript · SQL · Bash' },
  { title: 'AI / ML', items: 'PyTorch · CNNs · Vision Transformers · Diffusion Models · OpenCV · Time-series forecasting' },
  { title: 'Embedded', items: 'ESP32 · STM32 · Raspberry Pi · Embedded C · UART · SPI · I2C · MQTT · FreeRTOS · Zephyr RTOS' },
  { title: 'Data & knowledge', items: 'GraphDB · SPARQL · RDF · Ontologies · LangChain · Pandas · NumPy' },
  { title: 'Cloud & tools', items: 'AWS · ELB · SageMaker · KMS · Google Cloud · Firebase · Git · Linux' },
  { title: 'Security', items: 'Blockchain fundamentals · AES encryption' },
];

function App() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const copyEmail = async () => {
    await navigator.clipboard?.writeText('eshwar4202@gmail.com');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="portfolio">
      <header className="site-header">
        <button className="wordmark" onClick={() => scrollTo('top')} aria-label="Back to top">
          <span>D</span> Sathishwaran
        </button>
        <nav className={mobileMenuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
          <button onClick={() => scrollTo('work')}>Work</button>
          <button onClick={() => scrollTo('experience')}>Experience</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <a href="/Resume-4.pdf" download>Resume <Download size={14} /></a>
        </nav>
        <button className="menu-button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle navigation">
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main id="top">
        <section className="hero section-container">
          <div className="hero-main">
            <p className="overline">Computer Science Engineer</p>
            <p className="text-4xl font-bold">D Sathishwaran</p>
            <p className="hero-summary">I work on software projects, research problems, and the systems that connect them.</p>
            <div className="hero-links">
              <button className="text-link text-link-primary" onClick={() => scrollTo('work')}>View selected work <ArrowUpRight size={16} /></button>
              <a className="text-link" href="mailto:eshwar4202@gmail.com">Get in touch <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <aside className="hero-aside">
            <p className="aside-label">Profile</p>
            <dl className="profile-list">
              <div><dt>Based in</dt><dd>Chennai, India</dd></div>
              <div><dt>Education</dt><dd>B.Tech. Computer Science<br />Amrita Vishwa Vidyapeetham</dd></div>
              <div><dt>Links</dt><dd className="inline-links"><a href="https://github.com/eshwar4202" target="_blank" rel="noreferrer">GitHub</a><a href="https://linkedin.com/in/sathishwaran-d-747114264" target="_blank" rel="noreferrer">LinkedIn</a></dd></div>
            </dl>
          </aside>
        </section>

        <section className="work section-container" id="work">
          <div className="section-intro">
            <p className="overline">Selected work</p>
            <p className="section-note">A few projects across systems, machine learning, embedded development, and security.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => {
              const isOpen = activeProject === index;
              return (
                <article className={isOpen ? 'project is-open' : 'project'} key={project.title}>
                  <button className="project-heading" onClick={() => setActiveProject(isOpen ? null : index)} aria-expanded={isOpen}>
                    <span className="project-number">{project.number}</span>
                    <span className="project-title">{project.title}</span>
                    <span className="project-type">{project.type}</span>
                    <ChevronDown className="project-chevron" size={18} />
                  </button>
                  <div className="project-content">
                    <p>{project.description}</p>
                    <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="experience section-container" id="experience">
          <div className="section-intro">
            <p className="overline">Experience</p>
            <p className="section-note">Internships and industry work.</p>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item" key={`${item.company}-${item.role}`}>
                <p className="experience-period">{item.period}</p>
                <div className="experience-company"><h3>{item.company}</h3><p>{item.role}</p></div>
                <p className="experience-description">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about section-container" id="about">
          <div className="section-intro"><p className="overline">About</p></div>
          <div className="about-copy">
            <h2>A straightforward<br /><i>approach to building.</i></h2>
            <p>I am a Computer Science Engineering graduate from Amrita Vishwa Vidyapeetham. My academic and project work has taken me through software development, networking, machine learning, embedded systems, and data-driven applications.</p>
            <p>I prefer understanding the constraints first, then building and testing a solution carefully. I am open to software, systems, and applied research opportunities.</p>
            <div className="about-links"><a href="https://github.com/eshwar4202" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a><a href="https://linkedin.com/in/sathishwaran-d-747114264" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a></div>
          </div>
        </section>

        <section className="skills section-container">
          <div className="section-intro"><p className="overline">Skills</p><p className="section-note">Tools and topics I have worked with.</p></div>
          <div className="skills-list">
            {skillGroups.map((group) => <div className="skill-row" key={group.title}><h3>{group.title}</h3><p>{group.items}</p></div>)}
          </div>
        </section>

        <section className="contact section-container" id="contact">
          <div className="contact-inner">
            <div><p className="overline">Contact</p><h2>Let&apos;s talk about<br /><i>the work.</i></h2></div>
            <div className="contact-details"><p>For opportunities, collaborations, or a conversation about a project.</p><a className="email-link" href="mailto:eshwar4202@gmail.com">eshwar4202@gmail.com <ArrowUpRight size={16} /></a><button className="copy-link" onClick={copyEmail}>{copied ? <><Check size={14} /> Copied</> : <><Mail size={14} /> Copy email</>}</button></div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-container"><span>© 2026 D Sathishwaran</span><span>Chennai, India</span><span><a href="/Resume-4.pdf" download>Resume <Download size={13} /></a></span></footer>
    </div>
  );
}

export default App;
