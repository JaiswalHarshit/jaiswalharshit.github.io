/**
 * Harshit Jaiswal — Interactive Bento Portfolio SPA (v2)
 * Pure ES6+ Vanilla JS | Zero Dependencies | Zero External CDNs
 */
(() => {
  'use strict';

  const THEME_STORAGE_KEY = 'hj_theme_override';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     Inline Local SVG Tech Icons (100% CDN-Free)
     ------------------------------------------------------- */
  const TECH_ICONS = {
    java: `<svg viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M7 2c0 1.5 1.5 2 1.5 3.5"/><path d="M11 2c0 1.5 1.5 2 1.5 3.5"/></svg>`,
    spring: `<svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    microservices: `<svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="3" width="6" height="6" rx="1.5"/><rect x="9" y="15" width="6" height="6" rx="1.5"/><path d="M9 6h6M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9"/></svg>`,
    postgres: `<svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
    redis: `<svg viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 4.5-9 4.5-9-4.5Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 17.5 9 4.5 9-4.5"/></svg>`,
    gcp: `<svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    k8s: `<svg viewBox="0 0 24 24" fill="none" stroke="#326ce5" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7"/><circle cx="12" cy="12" r="3"/><path d="M12 2v7M12 15v7M3.5 7l6 3.5M14.5 13.5l6 3.5M20.5 7l-6 3.5M9.5 13.5l-6 3.5"/></svg>`,
    docker: `<svg viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="3.5" height="3.5"/><rect x="8.5" y="9" width="3.5" height="3.5"/><rect x="13" y="9" width="3.5" height="3.5"/><rect x="8.5" y="4.5" width="3.5" height="3.5"/><path d="M2 14h18c0 3.5-3 6-8 6H9c-4.5 0-7-2.5-7-6Z"/></svg>`,
    actions: `<svg viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="10 8 16 12 10 16 10 8"/></svg>`,
    nginx: `<svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7"/><path d="M9 16V8l6 8V8"/></svg>`,
    claude: `<svg viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"/></svg>`,
    vertex: `<svg viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 19h20L12 3Z"/><path d="M12 9v6"/><circle cx="12" cy="17" r="1"/></svg>`,
    openai: `<svg viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2a5 5 0 0 1 5 5v2"/><path d="M22 12a5 5 0 0 1-5 5h-2"/><path d="M12 22a5 5 0 0 1-5-5v-2"/><path d="M2 12a5 5 0 0 1 5-5h2"/></svg>`,
    python: `<svg viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-3 0-4 1.2-4 3.5V9h6v1.5H6.5C4.5 10.5 3 12 3 14.5S4.5 18.5 6.5 18.5H8"/><path d="M12 21c3 0 4-1.2 4-3.5V15h-6v-1.5h7.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H16"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    grafana: `<svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>`,
    pager: `<svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    angular: `<svg viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 5.5 19.5 17 12 22 4.5 17 3 5.5"/><path d="M8.5 16 12 7l3.5 9M9.8 13h4.4"/></svg>`,
    ts: `<svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10h5M10 10v6.5"/><path d="M16.5 11.2c0-.8-.7-1.2-1.5-1.2s-1.5.5-1.5 1.3c0 1.8 3.2 1.2 3.2 3.2 0 .9-.8 1.5-1.8 1.5s-1.7-.5-1.8-1.3"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`
  };

  /* -------------------------------------------------------
     Structured Resume Data
     ------------------------------------------------------- */
  const CERT_DETAILS = {
    pca: {
      kicker: 'Google Cloud Certification',
      title: 'Professional Cloud Architect',
      meta: 'Issued by Google Cloud',
      body: 'Certified for designing, developing, and managing robust, secure, scalable, and dynamic cloud solutions on Google Cloud Platform.',
      tags: ['GCP Architecture', 'Multi-Tenant SaaS', 'Security & Reliability']
    },
    genai: {
      kicker: 'Google Cloud Certification',
      title: 'Generative AI Leader',
      meta: 'Issued by Google Cloud',
      body: 'Certified for driving practical Generative AI adoption, governance, and enterprise cloud AI workflows.',
      tags: ['Generative AI', 'Vertex AI', 'Enterprise Adoption']
    },
    ace: {
      kicker: 'Google Cloud Certification',
      title: 'Associate Cloud Engineer',
      meta: 'Issued by Google Cloud',
      body: 'Certified for designing, deploying, and monitoring scalable, secure, and cost-effective cloud solutions.',
      tags: ['GCP Operations', 'Kubernetes', 'Cloud IAM']
    }
  };

  const SKILLS_DATA = {
    backend: {
      core: [
        { name: 'Java', sub: '6.5+ yrs · Core Enterprise', icon: 'java' },
        { name: 'Spring Boot / MVC', sub: 'Microservices & REST APIs', icon: 'spring' },
        { name: 'Distributed Systems', sub: 'Multi-Tenant SaaS · HLD/LLD', icon: 'microservices' },
        { name: 'PostgreSQL & SQL', sub: 'Relational Data & Tuning', icon: 'postgres' },
        { name: 'Redis Caching', sub: 'High-Throughput State', icon: 'redis' }
      ],
      secondary: [
        { name: 'Hibernate / JPA', icon: 'spring' },
        { name: 'Event-Driven Architecture', icon: 'microservices' },
        { name: 'MS SQL Server', icon: 'postgres' },
        { name: 'C# / ASP.NET MVC', icon: 'code' },
        { name: 'C++', icon: 'code' },
        { name: 'Dell Boomi', icon: 'microservices' },
        { name: 'JDBC / JSP', icon: 'java' }
      ]
    },
    cloud: {
      core: [
        { name: 'Google Cloud Platform', sub: '3x Certified · SaaS Migrations', icon: 'gcp' },
        { name: 'Kubernetes', sub: 'Multi-Service Orchestration', icon: 'k8s' },
        { name: 'Docker', sub: 'Containerized Workloads', icon: 'docker' },
        { name: 'GitHub Actions', sub: 'CI/CD Pipeline Migration', icon: 'actions' },
        { name: 'NGINX', sub: 'Load Balancing & Routing', icon: 'nginx' }
      ],
      secondary: [
        { name: 'GCP Pub/Sub', icon: 'gcp' },
        { name: 'RabbitMQ', icon: 'microservices' },
        { name: 'Jenkins', icon: 'actions' },
        { name: 'LaunchDarkly', icon: 'terminal' },
        { name: 'Liquibase', icon: 'postgres' },
        { name: 'JFrog Artifactory', icon: 'docker' },
        { name: 'Apache Tomcat', icon: 'java' }
      ]
    },
    ai: {
      core: [
        { name: 'Claude Code', sub: 'Autonomous SDLC Agents (4 teams)', icon: 'claude' },
        { name: 'Google Vertex AI', sub: 'Voice & Enterprise Gen Apps', icon: 'vertex' },
        { name: 'OpenAI Codex / API', sub: 'Automated PR Code Reviews', icon: 'openai' },
        { name: 'GitHub Copilot', sub: 'AI Tiger Team Best Practices', icon: 'code' },
        { name: 'Python', sub: 'AI Tooling & Automation', icon: 'python' }
      ],
      secondary: [
        { name: 'Agentic SDLC', icon: 'claude' },
        { name: 'Microsoft Copilot', icon: 'openai' },
        { name: 'UKG BryteHub Gen App', icon: 'vertex' },
        { name: 'Automated HLD/LLD & JUnit', icon: 'terminal' }
      ]
    },
    security: {
      core: [
        { name: 'Wiz & AppSec / CSP', sub: 'Top 10 UKG Security FY26', icon: 'shield' },
        { name: 'Auth0 & MFA', sub: 'Global Security Standards', icon: 'lock' },
        { name: 'SonarQube & Checkmarx', sub: 'Zero New Sonar Issues', icon: 'check' },
        { name: 'Grafana & Splunk', sub: 'Observability & Analytics', icon: 'grafana' },
        { name: 'PagerDuty SRE', sub: '24/7 On-Call & Rapid RCAs', icon: 'pager' }
      ],
      secondary: [
        { name: 'Black Duck (70% ↓)', icon: 'shield' },
        { name: 'Pendo Analytics', icon: 'grafana' },
        { name: 'Zero Regressions Delivery', icon: 'check' },
        { name: 'Security Advisory Committee', icon: 'lock' }
      ]
    },
    frontend: {
      core: [
        { name: 'Angular', sub: 'Enterprise Web UI', icon: 'angular' },
        { name: 'TypeScript', sub: 'Strongly Typed Frontends', icon: 'ts' },
        { name: 'JavaScript / HTML / CSS', sub: 'Zero-Build Responsive SPAs', icon: 'code' },
        { name: 'JUnit / Mockito / Selenium', sub: 'TDD, BDD & +50% Coverage', icon: 'check' }
      ],
      secondary: [
        { name: 'Serenity & Gherkin', icon: 'check' },
        { name: 'Maven & Gradle', icon: 'terminal' },
        { name: 'GitHub & Bitbucket', icon: 'code' },
        { name: 'Postman & Jira', icon: 'terminal' },
        { name: 'BrowserStack', icon: 'code' },
        { name: 'IntelliJ IDEA / Eclipse / Android Studio', icon: 'terminal' },
        { name: 'Bootstrap / AJAX / jQuery', icon: 'code' },
        { name: 'Install4j / Power BI', icon: 'grafana' },
        { name: 'Agile / Scrum Master', icon: 'check' }
      ]
    }
  };

  const IMPACT_METRICS = [
    {
      id: 'throughput',
      label: 'API Throughput Gain',
      value: '+150%',
      barPct: 100,
      role: 'Lead Software Engineer · 2025–Present',
      title: '2.5x API Throughput for Large Enterprise Customers',
      desc: 'Designed and implemented high-throughput Scheduling & HCM integration features on GCP, strengthening system stability and lifting enterprise CSAT with Zero Regressions.'
    },
    {
      id: 'sdlc',
      label: 'SDLC Authoring Time Cut',
      value: '-80%',
      barPct: 80,
      role: 'Lead Software Engineer · AI Tiger Team',
      title: 'Autonomous Claude Code SDLC Agents Across 4 Teams',
      desc: 'Built end-to-end autonomous agents and skills automating HLD/LLD designs, customer issue triage, automated test plans, and JUnit generation—adopted by 4 engineering teams.'
    },
    {
      id: 'rto',
      label: 'Ransomware Recovery Time Cut',
      value: '-80%',
      barPct: 80,
      role: 'Software Engineer · 2020–2022',
      title: '80% Faster Server Recovery Time Objective (RTO)',
      desc: 'Engineered automated server recovery utilities alongside Selenium/Serenity test suites, drastically shrinking recovery timelines during ransomware scenarios.'
    },
    {
      id: 'security',
      label: 'Black Duck Security Issues Reduced',
      value: '-70%',
      barPct: 70,
      role: 'Senior Software Engineer · 2022–2024',
      title: '99% of Critical Security Issues Remediated',
      desc: 'Resolved nearly 99% of critical product vulnerabilities, cutting Black Duck issues by 70%, driving new Sonar issues to Zero as Sonar Captain, and ranking Top 10 in FY26 UKG Security Tournament.'
    },
    {
      id: 'coverage',
      label: 'Automated Test Coverage Boost',
      value: '+50%',
      barPct: 50,
      role: 'Software Engineer · 2020–2022',
      title: '+50% Coverage & 15+ QA Hours Saved Per Sprint',
      desc: 'Built automated Selenium/Serenity test suites for core platform workflows while patching 30+ Checkmarx/Black Duck vulnerabilities and boosting AppSec compliance by 25% for 100K+ daily users.'
    }
  ];

  const ROLES_DATA = {
    lead: {
      tiles: [
        { metric: '-80% Time', title: 'Autonomous SDLC Agents', desc: 'Built Claude Code agents for HLD/LLD, triage & JUnit—adopted across 4 teams.' },
        { metric: '2.5x (+150%)', title: 'API Throughput Boost', desc: 'Scaled GCP Scheduling & HCM unification features with Zero Regressions.' },
        { metric: 'Top 10 FY26', title: 'Security Advisory & SRE', desc: 'UKG Security Advisory Committee & 24/7 PagerDuty on-call RCA leadership.' },
        { metric: 'Rank #1 FY25', title: 'Innovation & Hackathons', desc: '1st Place Aspire Hackathon 2025, AI Tiger Team & APAC Brand Champion.' },
        { metric: '10-Member', title: 'Agile Scrum Master', desc: 'Drove sprint velocity, unified integration quality, and customer escalations.' }
      ],
      notes: [
        'Led as a Unified Engineer in the Integration Team designing, developing, maintaining, and testing Scheduling products on GCP and managing unification with HCM products for large enterprise customers.',
        'Built end-to-end SDLC autonomous agents and skills leveraging Claude Code, automating HLD/LLD designs, customer issue triage, automated test plans, and JUnit generation across 4 teams (-80% authoring time).',
        'Served on the AI Tiger Team orchestrating cross-team GenAI adoption and tooling best practices.',
        'Ranked Top 10 in FY26 UKG Security Tournament and serving on the UKG Security Advisory Committee.',
        'Commanded 24/7 PagerDuty on-call shifts, spearheading RCAs and deploying rapid production hotfixes.',
        'Served as Scrum Master for a 10-member Agile team, delivering high-quality code with Zero Regressions.',
        'Boosted API throughput by 150% (2.5x), won 1st Place at Aspire 2025, Rank 1 (FY25) Innovation Leaderboard, and APAC Brand Champion.'
      ]
    },
    senior: {
      tiles: [
        { metric: '99% Fixed', title: 'Critical Security Hardening', desc: 'Cut Black Duck security issues by 70% and drove new Sonar issues to Zero.' },
        { metric: 'MFA + Auth0', title: 'Global Security Compliance', desc: 'Shipped enterprise authentication & REST APIs reducing customer Time to Value.' },
        { metric: 'GCP SaaS', title: 'Enterprise Cloud Migrations', desc: 'Migrated customers to the GCP SaaS model across Scheduling & HCM.' },
        { metric: '0 Backlog', title: 'Customer Escalations Cleared', desc: 'Reduced CE backlog to Zero in Q2/Q3 FY21 and Q3 FY24, boosting CSAT.' }
      ],
      notes: [
        'Engineered and scaled core Scheduling and HCM integration services.',
        'Developed MFA, Auth0 global security compliance, and cross-product REST APIs reducing customer Time to Value.',
        'Managed Sonar Captain responsibilities, reducing new Sonar issues to Zero; ranked 38/127 in Suite Security Tournament 2023.',
        'Migrated enterprise customers to the SaaS Model on Google Cloud Platform.',
        'Fixed nearly 99% of critical security issues (-70% Black Duck issues) and reduced CE backlog to Zero.'
      ]
    },
    se: {
      tiles: [
        { metric: '100K+ Users', title: 'Zero-Downtime AppSec (+25%)', desc: 'Patched 30+ Checkmarx/Black Duck vulnerabilities and configured CSP headers.' },
        { metric: '-80% RTO', title: 'Ransomware Recovery Utilities', desc: 'Built automated recovery tooling cutting server recovery times by 80%.' },
        { metric: '+50% Cov.', title: 'Selenium / Serenity Automation', desc: 'Saved 15+ QA hours per sprint with automated regression suites.' },
        { metric: 'Multi-Tenant', title: 'GCP Core Migration & APIs', desc: 'Migrated core services to GCP, lowering hosting costs and integration latency.' }
      ],
      notes: [
        'Migrated core platform services to a multi-tenant GCP environment and engineered high-performance REST APIs.',
        'Patched 30+ critical vulnerabilities (Checkmarx/Black Duck) and configured CSP headers, neutralizing XSS risks and boosting AppSec compliance by 25% for 100K+ daily users with zero downtime.',
        'Built automated Selenium/Serenity test suites and recovery utilities (+50% coverage, 15+ QA hrs saved/sprint, -80% ransomware RTO).',
        'Collaborated directly on complex customer escalations, measurably increasing CSAT and system stability.'
      ]
    }
  };

  const PROJECTS_DATA = [
    { title: 'SDLC Agents Portal', meta: 'UKG · 2026', tag: 'AI & Agents', cat: 'ai', featured: true, desc: 'Built end-to-end Software Development Agents for developing new features and fixing customer issues across engineering workflows.', tech: ['Claude Code', 'Spring Boot'] },
    { title: 'Rollback Crew', meta: 'UKG Aspire · Nov 2025', tag: '1st Place', cat: 'enterprise', featured: true, desc: 'Created a functioning prototype for Undo Termination—a customer-requested capability within UKG Pro Suite—judged live at UKG Aspire Conference in Las Vegas.', tech: ['.NET Framework', 'SQL Server'] },
    { title: 'UKG Co-Pilot', meta: 'UKG 48 Hours · Jun 2025', tag: '1st Place', cat: 'ai', featured: true, desc: 'Voice-assisted AI agent built into the UKG Pro mobile app, allowing users to command their entire system and execute complex tasks through voice.', tech: ['Google Vertex AI', 'Redis', 'Spring Framework'] },
    { title: 'Meeting Master', meta: 'UKG 48 Hours · Mar 2025', tag: 'AI & Agents', cat: 'ai', featured: true, desc: 'AI agent that records and transcribes meetings so users can query recordings afterward for clear, concise answers.', tech: ['Google Vertex AI', 'HTML/CSS', 'JavaScript'] },
    { title: 'Jira Buddy', meta: 'UKG 48 Hours · Mar 2025', tag: 'AI & Agents', cat: 'ai', featured: true, desc: 'AI-powered Jira assistant integrated with UKG BryteHub and Jira to automate ticket creation and eliminate redundant manual tasks.', tech: ['UKG BryteHub Gen App', 'Jira'] },
    { title: 'UKG TourMaster', meta: 'UKG 48 Hours · Oct 2024', tag: '1st Place', cat: 'enterprise', featured: true, desc: 'Analytics-driven UI wizard powered by Pendo showing interactive demos and tour videos to educate end users on product features.', tech: ['Pendo', 'Spring Framework'] },
    { title: 'Ukrew Time-Off', meta: 'UKG 48 Hours · Apr 2024', tag: 'AI & Agents', cat: 'ai', featured: false, desc: 'MS Teams chat app providing a clean conversational interface to request and approve time-off without switching apps.', tech: ['Microsoft Copilot', 'MS 365 Apps', 'Spring Framework'] },
    { title: 'Genie — GENai Experience', meta: 'UKG 48 Hours · Jan 2024', tag: 'AI & Agents', cat: 'ai', featured: false, desc: 'Interactive troubleshooting agent using Google Vertex AI to resolve user queries faster and shorten product Time To Value (TTV).', tech: ['Google Vertex AI', 'Spring Framework'] },
    { title: 'Rehire Pioneers', meta: 'UKG Aspire · Nov 2023', tag: '2nd Place', cat: 'enterprise', featured: false, desc: 'Functioning prototype for Termination History in UKG Pro Suite, built and judged live by customers at UKG Aspire Conference.', tech: ['.NET Framework', 'SQL Server'] },
    { title: 'AI Assisted Code Review', meta: 'UKG 48 Hours · Apr 2023', tag: 'AI & Agents', cat: 'ai', featured: false, desc: 'Automated Pull Request code review utility delivering actionable feedback to improve engineering code quality.', tech: ['OpenAI APIs', 'Python'] },
    { title: 'Re-Imagined Commute', meta: 'UKG 48 Hours · Jan 2023', tag: '3rd Place', cat: 'enterprise', featured: false, desc: 'Web portal automating employee transport schedules to improve engagement and provide commute analytics.', tech: ['Spring Boot', 'Bootstrap'] },
    { title: 'Smart India Hackathon Portal', meta: 'AICTE Finals · 2018', tag: 'National Finalist', cat: 'enterprise', featured: false, desc: 'Interactive web portal showcasing stories and curated information on Indian Trade History at the AICTE Software Edition Finals.', tech: ['HTML/CSS', 'JavaScript', 'SQL', 'PHP'] }
  ];

  const AWARDS_DATA = [
    { title: 'APAC Brand Champion 2026', sub: 'UKG · Global Ambassador', tier: 'gold', desc: 'Selected as a global ambassador to connect, create, and collaborate—championing brand integrity, company pride, and culture across APAC.' },
    { title: '1st Place — Aspire Live Hackathon', sub: 'Las Vegas · Nov 2025', tier: 'gold', desc: 'Secured 1st place for Rollback Crew at UKG Aspire Conference 2025, judged live by UKG customers and technical teams.' },
    { title: '1st Place — UKG Co-Pilot', sub: '48 Hours · Jun 2025', tier: 'gold', desc: 'Secured 1st place in the team hackathon for developing UKG Co-Pilot, a voice-assisted AI Agent inside UKG Pro App.' },
    { title: '1st Place — Explore Challenge', sub: '48 Hours · Oct 2024', tier: 'gold', desc: 'Secured 1st place in the individual competition leveraging Pendo analytics at UKG 48 Hours.' },
    { title: 'CelebrateU! SILVER Award', sub: 'UKG · Production SRE', tier: 'silver', desc: 'Awarded for handling multiple late-night, highly escalated customer issues and delivering rapid RCAs and immediate relief.' },
    { title: '2nd Place — Aspire Live Hackathon', sub: 'Las Vegas · Nov 2023', tier: 'silver', desc: 'Secured 2nd place for Rehire Pioneers at UKG Aspire Conference 2023, judged live by UKG customers and technical leadership.' },
    { title: '2nd Place — AI Creative Writing', sub: '48 Hours · Apr 2024', tier: 'silver', desc: 'Secured 2nd place in the individual AI Creative Writing competition using Microsoft Copilot.' },
    { title: 'CelebrateU! BRONZE — Payroll RCA', sub: 'UKG · Customer First', tier: 'bronze', desc: 'Awarded for identifying and fixing the root cause of a highly escalated, time-sensitive customer payroll issue with minimal disruption.' },
    { title: 'CelebrateU! BRONZE — GitHub Actions', sub: 'UKG · CI/CD Migration', tier: 'bronze', desc: 'Awarded for migrating WFM deployment pipelines to GitHub Actions-based workflows ensuring stability and robustness.' },
    { title: 'CelebrateU! BRONZE — GCP SaaS', sub: 'UKG · Growth Mindset', tier: 'bronze', desc: 'Awarded for single-handedly delivering a feature on a new codebase on time to accelerate customer movement to GCP SaaS.' },
    { title: '3rd Place — AI Art Competition', sub: 'Google AI Judged · Apr 2023', tier: 'bronze', desc: 'Secured 3rd place in the individual AI Art competition judged by the Google AI Innovation Team.' },
    { title: '3rd Place — Reimagined Workspaces', sub: '48 Hours · Jan 2023', tier: 'bronze', desc: 'Secured 3rd place in the team hackathon for developing a project on Reimagined Workspaces.' },
    { title: 'Smart India Hackathon Finals', sub: 'AICTE National · 2018', tier: 'bronze', desc: 'National finalist in the annual Smart India Hackathon Software Edition organized by AICTE.' }
  ];

  /* -------------------------------------------------------
     Modal Helper
     ------------------------------------------------------- */
  const modal = document.getElementById('detail-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalMeta = document.getElementById('modal-meta');
  const modalBody = document.getElementById('modal-body');
  const modalTags = document.getElementById('modal-tags');
  const modalClose = document.getElementById('modal-close');

  function openModal({ kicker, title, meta, body, tags = [] }) {
    if (!modal) return;
    modalKicker.textContent = kicker || '';
    modalTitle.textContent = title || '';
    modalMeta.textContent = meta || '';
    modalBody.textContent = body || '';
    modalTags.innerHTML = tags
      .map((t) => `<span class="tech-pill mono">${t}</span>`)
      .join('');
    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
  }

  function initModal() {
    if (!modal) return;
    if (modalClose) {
      modalClose.addEventListener('click', () => modal.close());
    }
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }

  /* -------------------------------------------------------
     1. Time-Based Dark Mode + Manual Toggle
     ------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle');

  function getTimeBasedTheme() {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6 ? 'dark' : 'light';
  }

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      const next = theme === 'dark' ? 'light' : 'dark';
      themeToggleBtn.setAttribute('aria-label', `Switch to ${next} mode`);
      themeToggleBtn.setAttribute('title', `Switch to ${next} mode`);
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (_) {}
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch (_) {}
    applyTheme(saved === 'light' || saved === 'dark' ? saved : getTimeBasedTheme(), false);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
      });
    }
  }

  /* -------------------------------------------------------
     2. Dual-Mode SPA View Switcher
     ------------------------------------------------------- */
  const viewCareer = document.getElementById('view-career');
  const viewPersonal = document.getElementById('view-personal');
  const careerSubnav = document.getElementById('career-subnav');
  const viewTabs = document.querySelectorAll('.view-tab');
  const returnCareerBtn = document.getElementById('return-career-btn');

  function setActiveView(viewName, updateHash = true) {
    const isPersonal = viewName === 'personal';
    if (viewCareer) {
      viewCareer.hidden = isPersonal;
      viewCareer.classList.toggle('is-active', !isPersonal);
    }
    if (viewPersonal) {
      viewPersonal.hidden = !isPersonal;
      viewPersonal.classList.toggle('is-active', isPersonal);
    }
    if (careerSubnav) careerSubnav.hidden = isPersonal;

    viewTabs.forEach((tab) => {
      const active = tab.dataset.view === (isPersonal ? 'personal' : 'career');
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (updateHash) {
      const targetHash = isPersonal ? '#personal' : '#career';
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function initViewSwitcher() {
    viewTabs.forEach((tab) => {
      tab.addEventListener('click', () => setActiveView(tab.dataset.view, true));
    });
    if (returnCareerBtn) {
      returnCareerBtn.addEventListener('click', () => setActiveView('career', true));
    }
    window.addEventListener('hashchange', () => {
      const hash = (window.location.hash || '').toLowerCase();
      if (hash === '#personal') {
        setActiveView('personal', false);
      } else if (viewPersonal && !viewPersonal.hidden) {
        setActiveView('career', false);
      }
    });
    if ((window.location.hash || '').toLowerCase() === '#personal') {
      setActiveView('personal', false);
    }
  }

  /* -------------------------------------------------------
     3. Back-to-Top Fix (Footer Button, Brand & Floating FAB)
     ------------------------------------------------------- */
  function scrollToPageTop(e) {
    if (e) e.preventDefault();
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
    if (window.location.hash && window.location.hash !== '#personal') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function initScrollTop() {
    document.querySelectorAll('.js-scroll-top').forEach((el) => {
      el.addEventListener('click', scrollToPageTop);
    });

    const fab = document.getElementById('fab-top');
    if (fab) {
      const onScroll = () => {
        fab.hidden = window.scrollY < 380;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  /* -------------------------------------------------------
     4. Clickable GCP Cert Chips
     ------------------------------------------------------- */
  function initCertChips() {
    document.querySelectorAll('.cert-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cert = CERT_DETAILS[btn.dataset.cert];
        if (cert) openModal(cert);
      });
    });
  }

  /* -------------------------------------------------------
     5. Interactive Skills Stage (with Inline SVG Icons)
     ------------------------------------------------------- */
  const skillsStage = document.getElementById('skills-stage');
  const skillTabs = document.querySelectorAll('[data-skill-tab]');

  function renderSkills(tabKey) {
    if (!skillsStage) return;
    const data = SKILLS_DATA[tabKey] || SKILLS_DATA.backend;

    const coreHtml = data.core
      .map(
        (s) => `
      <article class="skill-card">
        <div class="skill-card-top">
          <span class="tech-icon-box" aria-hidden="true">${TECH_ICONS[s.icon] || TECH_ICONS.code}</span>
          <div class="skill-card-meta">
            <div class="skill-card-name">${s.name}</div>
            <div class="skill-card-sub">${s.sub}</div>
          </div>
        </div>
      </article>`
      )
      .join('');

    const secondaryHtml = data.secondary
      .map(
        (s) => `
      <span class="tech-chip">
        ${TECH_ICONS[s.icon] || TECH_ICONS.code}
        <span>${s.name}</span>
      </span>`
      )
      .join('');

    skillsStage.innerHTML = `
      <div class="skills-core-grid">${coreHtml}</div>
      <div class="skill-secondary-wrap">
        <span class="skill-secondary-label mono">Ecosystem &amp; Supporting Tools</span>
        <div class="tech-chip-row">${secondaryHtml}</div>
      </div>
    `;
    skillsStage.classList.add('is-visible');
  }

  function initSkills() {
    skillTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        skillTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderSkills(tab.dataset.skillTab);
      });
    });
    renderSkills('backend');
  }

  /* -------------------------------------------------------
     6. Interactive Engineering Impact Bar Chart
     ------------------------------------------------------- */
  const impactChart = document.getElementById('impact-chart');
  const impactDetail = document.getElementById('impact-detail');

  function renderImpactDetail(metric) {
    if (!impactDetail || !metric) return;
    impactDetail.innerHTML = `
      <span class="bento-kicker mono">${metric.role}</span>
      <div class="impact-detail-val mono">${metric.value}</div>
      <h3 class="impact-detail-title">${metric.title}</h3>
      <p class="impact-detail-desc">${metric.desc}</p>
    `;
  }

  function initImpactChart() {
    if (!impactChart) return;
    impactChart.innerHTML = IMPACT_METRICS.map(
      (m, idx) => `
      <button type="button" class="impact-bar-btn ${idx === 0 ? 'is-active' : ''}" data-impact-id="${m.id}" role="listitem">
        <div class="impact-bar-head">
          <span>${m.label}</span>
          <span class="impact-bar-val mono">${m.value}</span>
        </div>
        <div class="bar-track" aria-hidden="true">
          <div class="bar-fill is-accent" style="--target: ${m.barPct}%"></div>
        </div>
      </button>`
    ).join('');

    const buttons = impactChart.querySelectorAll('.impact-bar-btn');
    buttons.forEach((btn) => {
      const activate = () => {
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        const metric = IMPACT_METRICS.find((m) => m.id === btn.dataset.impactId);
        renderImpactDetail(metric);
      };
      btn.addEventListener('click', activate);
      btn.addEventListener('mouseenter', activate);
    });

    renderImpactDetail(IMPACT_METRICS[0]);
  }

  /* -------------------------------------------------------
     7. Experience — UKG Role Stepper + Impact Tiles
     ------------------------------------------------------- */
  const roleStage = document.getElementById('role-stage');
  const roleSteps = document.querySelectorAll('[data-role]');

  function renderRole(roleKey) {
    if (!roleStage) return;
    const role = ROLES_DATA[roleKey] || ROLES_DATA.lead;

    const tilesHtml = role.tiles
      .map(
        (t) => `
      <article class="impact-tile">
        <div class="impact-tile-top">
          <span class="impact-tile-metric mono">${t.metric}</span>
        </div>
        <h3 class="impact-tile-title">${t.title}</h3>
        <p class="impact-tile-desc">${t.desc}</p>
      </article>`
      )
      .join('');

    const notesHtml = role.notes.map((n) => `<li>${n}</li>`).join('');

    roleStage.innerHTML = `
      <div class="role-tiles-grid">${tilesHtml}</div>
      <details class="role-notes-drawer">
        <summary>View full role notes (${role.notes.length} highlights)</summary>
        <ul>${notesHtml}</ul>
      </details>
    `;
  }

  function initExperience() {
    roleSteps.forEach((btn) => {
      btn.addEventListener('click', () => {
        roleSteps.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderRole(btn.dataset.role);
      });
    });
    renderRole('lead');
  }

  /* -------------------------------------------------------
     8. Projects — Compact Clickable Tiles + Modal
     ------------------------------------------------------- */
  const projectsGrid = document.getElementById('projects-grid');
  const projectFilters = document.querySelectorAll('[data-project-filter]');
  const toggleProjectsBtn = document.getElementById('toggle-projects-btn');
  const projectsExpandWrap = document.getElementById('projects-expand-wrap');

  let currentProjectFilter = 'all';
  let showAllProjects = false;

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = PROJECTS_DATA.map((p, idx) => {
      const visible =
        currentProjectFilter === 'all'
          ? showAllProjects || p.featured
          : p.cat === currentProjectFilter;
      const pills = p.tech
        .slice(0, 3)
        .map((t) => `<span class="tech-pill mono">${t}</span>`)
        .join('');
      return `
        <button type="button" class="project-tile" data-project-idx="${idx}" ${visible ? '' : 'hidden'}>
          <div class="tile-top">
            <span class="tile-meta mono">${p.meta}</span>
            <span class="bento-pill mono">${p.tag}</span>
          </div>
          <h3 class="tile-title">${p.title}</h3>
          <div class="tile-footer">
            <div class="tech-list">${pills}</div>
            <span class="tile-cta mono">Details &rarr;</span>
          </div>
        </button>`;
    }).join('');

    projectsGrid.querySelectorAll('.project-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const p = PROJECTS_DATA[Number(tile.dataset.projectIdx)];
        if (p) {
          openModal({
            kicker: p.tag,
            title: p.title,
            meta: p.meta,
            body: p.desc,
            tags: p.tech
          });
        }
      });
    });

    if (projectsExpandWrap) {
      projectsExpandWrap.hidden = currentProjectFilter !== 'all';
    }
    if (toggleProjectsBtn) {
      toggleProjectsBtn.setAttribute('aria-expanded', String(showAllProjects));
      toggleProjectsBtn.textContent = showAllProjects
        ? 'Show Featured 6 Projects'
        : `Show All ${PROJECTS_DATA.length} Projects`;
    }
  }

  function initProjects() {
    projectFilters.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentProjectFilter = btn.dataset.projectFilter || 'all';
        projectFilters.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderProjects();
      });
    });
    if (toggleProjectsBtn) {
      toggleProjectsBtn.addEventListener('click', () => {
        showAllProjects = !showAllProjects;
        renderProjects();
      });
    }
    renderProjects();
  }

  /* -------------------------------------------------------
     9. Awards — Interactive Trophy Shelf
     ------------------------------------------------------- */
  const awardsGrid = document.getElementById('awards-grid');
  const awardFilters = document.querySelectorAll('[data-award-filter]');
  let currentAwardFilter = 'all';

  const MEDAL_SVG = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;

  function renderAwards() {
    if (!awardsGrid) return;
    awardsGrid.innerHTML = AWARDS_DATA.map((a, idx) => {
      const visible = currentAwardFilter === 'all' || a.tier === currentAwardFilter;
      return `
        <button type="button" class="trophy-tile" data-award-idx="${idx}" ${visible ? '' : 'hidden'}>
          <span class="medal-badge is-${a.tier}">${MEDAL_SVG}</span>
          <span class="trophy-copy">
            <span class="trophy-title">${a.title}</span>
            <span class="trophy-sub mono">${a.sub}</span>
          </span>
        </button>`;
    }).join('');

    awardsGrid.querySelectorAll('.trophy-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const a = AWARDS_DATA[Number(tile.dataset.awardIdx)];
        if (a) {
          openModal({
            kicker: `${a.tier.toUpperCase()} Recognition`,
            title: a.title,
            meta: a.sub,
            body: a.desc
          });
        }
      });
    });
  }

  function initAwards() {
    awardFilters.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentAwardFilter = btn.dataset.awardFilter || 'all';
        awardFilters.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderAwards();
      });
    });
    renderAwards();
  }

  /* -------------------------------------------------------
     10. Scroll Reveal & Subnav Spy
     ------------------------------------------------------- */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  function initSubnavSpy() {
    const links = Array.from(document.querySelectorAll('.subnav-link'));
    if (!links.length) return;

    const sectionMap = new Map();
    links.forEach((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const section = id ? document.getElementById(id) : null;
      if (section) sectionMap.set(section, link);
    });

    const setCurrentLink = (targetLink) => {
      links.forEach((l) => l.classList.toggle('is-current', l === targetLink));
    };

    const isAtPageBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

    const contactLink = links.find((l) => l.getAttribute('href') === '#contact') || links[links.length - 1];

    // Highlight immediately on subnav click
    links.forEach((link) => {
      link.addEventListener('click', () => setCurrentLink(link));
    });

    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          if (isAtPageBottom()) {
            setCurrentLink(contactLink);
            return;
          }
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const active = sectionMap.get(entry.target);
              if (active) setCurrentLink(active);
            }
          });
        },
        { rootMargin: '-22% 0px -68% 0px', threshold: 0 }
      );
      sectionMap.forEach((_, sec) => spy.observe(sec));
    }

    // Ensure Contact highlights when scrolled to the bottom of the page
    const onScrollBottomCheck = () => {
      if (isAtPageBottom()) {
        setCurrentLink(contactLink);
      } else if (window.scrollY < 120) {
        links.forEach((l) => l.classList.remove('is-current'));
      }
    };
    window.addEventListener('scroll', onScrollBottomCheck, { passive: true });
    onScrollBottomCheck();
  }

  function initMisc() {
    const avatarFrame = document.getElementById('avatar-frame');
    const avatarImg = avatarFrame ? avatarFrame.querySelector('.avatar-img') : null;
    if (avatarImg) {
      avatarImg.addEventListener('error', () => avatarFrame.classList.add('is-fallback'));
    }
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initViewSwitcher();
    initScrollTop();
    initModal();
    initCertChips();
    initSkills();
    initImpactChart();
    initExperience();
    initProjects();
    initAwards();
    initScrollReveal();
    initSubnavSpy();
    initMisc();
  });
})();
