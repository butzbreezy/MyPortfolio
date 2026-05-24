import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  DatabaseZap,
  Globe,
  Layers3,
  Mail,
  MoonStar,
  Send,
  ServerCog,
  Sparkles,
  SunMedium,
  TerminalSquare,
  Wrench,
} from 'lucide-react'
import { motion } from 'framer-motion'
import heroImg from './assets/profile.jpg'
import acquaImg from './assets/water.png'
import salbaImg from './assets/Salba.png'
import './App.css'

type Theme = 'light' | 'dark'

type SkillGroup = {
  title: string
  icon: typeof Code2
  items: string[]
}

type Project = {
  title: string
  description: string
  tech: string[]
  github: string
  demo: string
  palette: string
  image?: string
}

type Experience = {
  role: string
  company: string
  period: string
  details: string
  bullets: string[]
}

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const skills: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind'],
  },
  {
    title: 'Backend',
    icon: ServerCog,
    items: ['Node.js', 'Express.js', 'PHP'],
  },
  {
    title: 'Database',
    icon: DatabaseZap,
    items: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    items: ['Git', 'GitHub', 'VS Code', 'Figma'],
  },
]

const projects: Project[] = [
  {
    title: 'Acqua Amore Water Delivery System',
    description:
      'Developed a full-stack Water Delivery System using React, Node.js, Express, and MongoDB to manage customer orders, delivery tracking, authentication, and administrative operations through a responsive web application.',
    tech: ['React', 'Tailwind', 'Node.js'],
    github: 'https://github.com/butzbreezy/Water-Delivery-System',
    demo: '',
    palette: 'from-[#0ea5e9] via-[#075985] to-[#0f172a]',
    image: acquaImg,
  },
  {
    title: 'Salba CDRRMO Rescue Operations App',
    description:
      'Developed a rescue and emergency response application for CDRRMO that streamlines incident reporting, responder coordination, and real-time emergency management using modern web and mobile technologies.',
    tech: ['JavaScript', 'Phyton', 'MongoDB'],
    github: 'https://github.com/butzbreezy/SALBA-CDRRMO-RESCUE-APP',
    demo: '',
    palette: 'from-[#0f172a] via-[#0c4a6e] to-[#38bdf8]',
    image: salbaImg,
  },
 
]

const experiences: Experience[] = [
  {
    role: 'Software Development Intern',
    company: 'NovaTech Labs',
    period: '2025 - 2026',
    details:
      'Contributed to internal web tools and customer-facing interfaces with a focus on usability, performance, and code quality.',
    bullets: [
      'Built reusable interface components for dashboards and admin panels.',
      'Worked with backend endpoints to connect forms, analytics, and user workflows.',
      'Collaborated with designers to translate Figma concepts into responsive interfaces.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Independent Projects',
    period: '2024 - Present',
    details:
      'Designed and delivered landing pages and portfolio websites for small businesses and student projects.',
    bullets: [
      'Delivered responsive websites with clean typography and polished motion.',
      'Implemented contact flows, content sections, and performance-friendly UI patterns.',
      'Maintained a consistent focus on accessibility and maintainability.',
    ],
  },
]

// featuredHighlights removed for a cleaner, professional presentation

const certificateItems = ['Responsive Web Design', 'JavaScript Fundamentals', 'Git & Version Control']

function ProjectPreview({ palette, image }: { palette: string; image?: string }) {
  return (
    <div
      className={`project-shot ${image ? '' : `bg-gradient-to-br ${palette}`}`}
      style={
        image
          ? {
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <div className="project-window">
        <div className="project-window-bar">
          <span className="window-dot bg-[#ff5f56]" />
          <span className="window-dot bg-[#ffbd2e]" />
          <span className="window-dot bg-[#27c93f]" />
          {/* 'Live UI Preview' label removed for a cleaner look */}
        </div>

        <div className="grid h-[calc(100%-3.25rem)] gap-3 p-4 sm:grid-cols-[1.25fr_0.85fr]">
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-[0.7rem] uppercase tracking-[0.28em] text-white/50">
                  Dashboard
                </div>
                <div className="mt-1 text-xl font-bold text-white">Analytics in motion</div>
              </div>
              <div className="rounded-full border border-white/10 px-3 py-1 text-[0.68rem] text-white/70">
                98% uptime
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/8 p-3">
                <div className="text-[0.68rem] text-white/55">Users</div>
                <div className="mt-2 text-2xl font-bold text-white">12.8k</div>
              </div>
              <div className="rounded-2xl bg-white/8 p-3">
                <div className="text-[0.68rem] text-white/55">Revenue</div>
                <div className="mt-2 text-2xl font-bold text-white">$41k</div>
              </div>
              <div className="rounded-2xl bg-white/8 p-3">
                <div className="text-[0.68rem] text-white/55">Growth</div>
                <div className="mt-2 text-2xl font-bold text-white">+24%</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-sm">
            <div className="text-[0.7rem] uppercase tracking-[0.28em] text-white/50">Workflow</div>
            <div className="mt-4 space-y-3">
              {['Design', 'Build', 'Test', 'Deploy'].map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white/80">
                    {index + 1}
                  </span>
                  <div>
                    <div className="font-semibold text-white">{step}</div>
                    <div className="text-sm text-white/55">Iterative, high-impact delivery</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionHeading({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return (
    <div className="max-w-3xl space-y-4">
      <span className="section-kicker">{kicker}</span>
      <h2 className="section-title text-balance">{title}</h2>
      <p className="section-copy">{copy}</p>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('portfolio-theme') as Theme | null
    const preferredTheme: Theme =
      storedTheme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

    setTheme(preferredTheme)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const handleThemeToggle = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(
      `Name: ${form.name || 'Not provided'}\nEmail: ${form.email || 'Not provided'}\n\n${form.message}`,
    )

    window.location.href = `mailto:sagayocbutch@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <div className="relative overflow-x-hidden">
      <div className="floating-orb orb-one left-[8%] top-24 h-56 w-56" />
      <div className="floating-orb orb-two right-[6%] top-40 h-72 w-72" />
      <div className="floating-orb orb-three bottom-[18%] left-[42%] h-44 w-44" />

      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color:var(--bg-elevated)] backdrop-blur-2xl">
        <div className="section-shell flex items-center justify-between gap-4 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div>
              
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className="nav-link text-sm">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="theme-toggle"
              onClick={handleThemeToggle}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
            </button>
            <a href="#contact" className="secondary-button hidden sm:inline-flex">
              Contact Me
            </a>
          </div>
        </div>
      </header>

      <main className="pb-16 pt-8 sm:pt-12">
        <section id="home" className="section-shell">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="grid gap-8 rounded-[2rem] border border-[var(--border)] bg-[color:var(--bg-elevated)] p-6 shadow-[var(--shadow)] backdrop-blur-2xl md:grid-cols-[1.15fr_0.85fr] md:p-10 lg:p-12"
          >
            <div className="space-y-8">
              <div className="space-y-5">
                <span className="section-kicker">
                  <Sparkles size={14} /> Available for select freelance work
                </span>
                <div className="space-y-4">
                  <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-[var(--text)] sm:text-5xl lg:text-7xl">
                    <span className="block">Armando B. Sagayoc Jr.</span>
                    <span className="block text-[0.78em] text-[var(--muted-strong)] sm:text-[0.72em] lg:text-[0.68em]">
                      Web Developer / Software Developer
                    </span>
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
                    I create polished, responsive interfaces and dependable web systems with a
                    strong focus on performance, clarity, and user experience.
                  </p>
                  <p className="typing-line max-w-fit text-sm font-semibold uppercase tracking-[0.34em] text-[var(--accent-strong)]">
                    responsive interfaces with futuristic detail
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="#projects" className="primary-button">
                  View Projects <ArrowRight size={18} />
                </a>
                <a href="#contact" className="secondary-button">
                  Contact Me <Send size={18} />
                </a>
              </div>

              {/* Suggestion cards removed for a cleaner layout */}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
              className="hero-grid relative rounded-[1.75rem] border border-[var(--border)] p-5"
            >
              <div className="glass-card overflow-hidden rounded-[1.75rem] p-4">
                <div className="overflow-hidden rounded-[1.5rem] border border-[var(--border-strong)] bg-[color:var(--surface-strong)]">
                  <img
                    src={heroImg}
                    alt="Portrait of Armando B. Sagayoc Jr."
                    className="h-[22rem] w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="glass-card rounded-2xl p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--muted)]">
                    Focus
                  </div>
                  <div className="mt-2 text-xl font-bold text-[var(--text)]">UI craft + logic</div>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    From pixel-perfect components to clean API integrations.
                  </p>
                </div>
                <div className="glass-card rounded-2xl p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--muted)]">
                    Stack
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xl font-bold text-[var(--text)]">
                    <TerminalSquare size={20} className="text-[var(--accent-strong)]" /> React + Node
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    Built for modern workflows, smooth motion, and scalable structure.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section id="about" className="section-shell mt-8 sm:mt-12">
          <div className="grid gap-6 rounded-[2rem] border border-[var(--border)] bg-[color:var(--bg-elevated)] p-6 shadow-[var(--shadow)] backdrop-blur-2xl lg:grid-cols-[1fr_0.9fr] lg:p-10">
            <SectionHeading
              kicker="About Me"
              title="A developer who cares about the full user journey."
              copy="I enjoy building responsive, user-friendly applications that feel fast, intentional, and easy to use. My workflow blends clean design thinking with reliable engineering, so the final product feels modern from the first interaction to the last."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-card rounded-[1.5rem] p-5">
                <div className="flex items-center gap-3 text-[var(--accent-strong)]">
                  <BadgeCheck size={18} /> <span className="font-bold">Skills & experience</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Experienced with frontend interfaces, backend integration, and database-driven
                  workflows. I like building components that are reusable, maintainable, and easy
                  to extend.
                </p>
              </div>
              <div className="glass-card rounded-[1.5rem] p-5">
                <div className="flex items-center gap-3 text-[var(--accent-strong)]">
                  <Layers3 size={18} /> <span className="font-bold">Career goals</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  I want to grow into a developer who ships polished products, contributes to
                  strong engineering teams, and keeps leveling up in modern web architecture.
                </p>
              </div>
              <div className="glass-card rounded-[1.5rem] p-5 sm:col-span-2">
                <div className="flex items-center gap-3 text-[var(--accent-strong)]">
                  <Globe size={18} /> <span className="font-bold">What I build best</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Responsive landing pages, developer dashboards, portfolio sites, and CRUD-based
                  web apps with polished interactions and strong visual hierarchy.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-shell mt-8 sm:mt-12">
          <div className="space-y-8 rounded-[2rem] border border-[var(--border)] bg-[color:var(--bg-elevated)] p-6 shadow-[var(--shadow)] backdrop-blur-2xl lg:p-10">
            <SectionHeading
              kicker="Skills"
              title="A modern stack across frontend, backend, data, and design tools."
              copy="I keep my toolkit focused and practical, combining clean UI implementation with dependable backend and database knowledge."
            />

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {skills.map((group, index) => {
                const Icon = group.icon

                return (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className="glass-card rounded-[1.5rem] p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[var(--text)]">
                          {group.title}
                        </h3>
                        <p className="text-sm text-[var(--muted)]">Core tools and technologies</p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[var(--border-strong)] bg-white/5 px-3 py-2 text-sm font-semibold text-[var(--muted-strong)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="section-shell mt-8 sm:mt-12">
          <div className="space-y-8 rounded-[2rem] border border-[var(--border)] bg-[color:var(--bg-elevated)] p-6 shadow-[var(--shadow)] backdrop-blur-2xl lg:p-10">
            <SectionHeading
              kicker="Projects"
              title="Selected work with strong visuals, clear outcomes, and modern implementation."
              copy="Each project highlights responsive design, crisp presentation, and a developer-friendly stack."
            />

            <div className="grid gap-5 xl:grid-cols-3">
              {projects.map((project, index) => (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={{ duration: 0.6, delay: index * 0.09 }}
                  className="glass-card overflow-hidden rounded-[1.75rem]"
                >
                  <ProjectPreview palette={project.palette} image={project.image} />

                  <div className="space-y-4 p-5">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-strong)] bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted-strong)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <a href={project.github} target="_blank" rel="noreferrer" className="ghost-button">
                        <Code2 size={17} /> GitHub
                      </a>
                      {/* Live Demo removed — not deployed yet */}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section-shell mt-8 sm:mt-12">
          <div className="grid gap-8 rounded-[2rem] border border-[var(--border)] bg-[color:var(--bg-elevated)] p-6 shadow-[var(--shadow)] backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
            <SectionHeading
              kicker="Experience"
              title="Internship and freelance experience with practical product delivery."
              copy="I’ve worked in collaborative settings where clean implementation, responsive UI, and dependable handoff matter as much as the final visual result."
            />

            <div className="relative space-y-5 pl-9">
              <div className="timeline-line" />
              {experiences.map((item, index) => (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="absolute left-[-2.45rem] top-3 h-4 w-4 rounded-full border-4 border-[color:var(--bg)] bg-[var(--accent-strong)] shadow-[var(--glow)]" />
                  <div className="glass-card rounded-[1.5rem] p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
                          {item.company}
                        </p>
                      </div>
                      <span className="rounded-full border border-[var(--border-strong)] bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted-strong)]">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.details}</p>

                    <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--muted-strong)]">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent-strong)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell mt-8 sm:mt-12">
          <div className="grid gap-6 rounded-[2rem] border border-[var(--border)] bg-[color:var(--bg-elevated)] p-6 shadow-[var(--shadow)] backdrop-blur-2xl lg:grid-cols-[1fr_0.85fr] lg:p-10">
            <div className="glass-card rounded-[1.5rem] p-6">
              <span className="section-kicker">Certificates</span>
              <h3 className="mt-4 font-display text-3xl font-bold text-[var(--text)]">
                Optional credibility layer
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Add certifications, training, or workshop badges here to strengthen the portfolio
                story.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {certificateItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border-strong)] bg-white/5 px-3 py-2 text-sm font-semibold text-[var(--muted-strong)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-[1.5rem] p-6">
              <span className="section-kicker">GitHub Stats</span>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  { label: 'Repositories', value: '10+' },
                  { label: 'Deployments', value: '8+' },
                  { label: 'Languages', value: '5' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[var(--border-strong)] bg-white/5 p-4 text-center"
                  >
                    <div className="text-3xl font-black text-[var(--text)]">{stat.value}</div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[var(--muted)]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell mt-8 sm:mt-12">
          <div className="grid gap-6 rounded-[2rem] border border-[var(--border)] bg-[color:var(--bg-elevated)] p-6 shadow-[var(--shadow)] backdrop-blur-2xl lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <div className="space-y-6">
              <SectionHeading
                kicker="Contact"
                title="Let’s build something sharp, modern, and useful."
                copy="Reach out if you want a portfolio refresh, a landing page, a dashboard, or a practical web application with a polished developer aesthetic."
              />

              <div className="grid gap-3">
                {[
                  { label: 'Email', value: 'sagayocbutch@gmail.com', href: 'mailto:sagayocbutch@gmail.com', icon: Mail },
                  { label: 'GitHub', value: 'github.com/butzbreezy', href: 'https://github.com/butzbreezy', icon: Code2 },
                  { label: 'LinkedIn', value: 'linkedin.com/in/butch-sagayoc-47a020409', href: 'https://www.linkedin.com/in/butch-sagayoc-47a020409/', icon: Globe },
                ].map((item) => {
                  const Icon = item.icon

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="glass-card flex items-center justify-between gap-4 rounded-[1.4rem] p-4 transition-transform hover:-translate-y-1"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                            {item.label}
                          </div>
                          <div className="mt-1 font-semibold text-[var(--text)]">{item.value}</div>
                        </div>
                      </div>
                      <ArrowRight size={18} className="text-[var(--muted)]" />
                    </a>
                  )
                })}
              </div>
            </div>

            <form className="glass-card rounded-[1.5rem] p-6" onSubmit={handleFormSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm font-semibold text-[var(--muted-strong)]">
                  Name
                  <input
                    className="contact-input"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  />
                </label>
                <label className="space-y-2 text-sm font-semibold text-[var(--muted-strong)]">
                  Email
                  <input
                    className="contact-input"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  />
                </label>
              </div>

              <label className="mt-4 block space-y-2 text-sm font-semibold text-[var(--muted-strong)]">
                Message
                <textarea
                  className="contact-textarea"
                  placeholder="Tell me about your project, timeline, and goals."
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                />
              </label>

              <div className="mt-5 flex flex-wrap gap-3">
                <button type="submit" className="primary-button">
                  Send Message <Send size={18} />
                </button>
                <a href="mailto:sagayocbutch@gmail.com" className="secondary-button">
                  Email Directly
                </a>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[color:var(--bg-elevated)] backdrop-blur-2xl">
        <div className="section-shell flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-display text-lg font-bold text-[var(--text)]">Armando B. Sagayoc Jr.</div>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Web Developer / Software Developer focused on sleek, responsive interfaces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href="https://github.com/butzbreezy" target="_blank" rel="noreferrer" className="ghost-button">
              <Code2 size={17} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/butch-sagayoc-47a020409/" target="_blank" rel="noreferrer" className="ghost-button">
              <Globe size={17} /> LinkedIn
            </a>
            <a href="mailto:sagayocbutch@gmail.com" className="ghost-button">
              <Mail size={17} /> Email
            </a>
          </div>
        </div>

        <div className="border-t border-[var(--border)] py-4 text-center text-sm text-[var(--muted)]">
          © 2026 Armando B. Sagayoc Jr. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
