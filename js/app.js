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
    backend: [
      {
        id: 'sk-java-spring',
        span: 'is-wide',
        icon: 'java',
        kicker: 'Core Backend · 6.5+ Years',
        title: 'Java, Spring Boot & Microservices',
        summary: 'Enterprise multi-tenant SaaS microservices and high-throughput REST APIs.',
        visual: `
          <div class="rb-node-diagram mono" aria-hidden="true">
            <span class="rb-node">REST APIs</span>
            <span>&rarr;</span>
            <span class="rb-node is-accent">Spring Boot</span>
            <span>&rarr;</span>
            <span class="rb-node">Microservices</span>
          </div>
          <div class="rb-mini-pills">
            <span class="bento-pill mono">6.5+ Yrs Java</span>
            <span class="bento-pill mono">2.5x API Throughput</span>
            <span class="bento-pill mono">Zero Regressions</span>
          </div>`,
        points: [
          'Architected and scaled core <strong>Scheduling &amp; HCM unification microservices</strong> in Java and Spring Boot across large enterprise deployments.',
          'Boosted enterprise <strong>API throughput by 150% (2.5x)</strong> while maintaining Zero Regressions in production.'
        ],
        chips: [
          { name: 'Java', icon: 'java' },
          { name: 'Spring Boot', icon: 'spring' },
          { name: 'Spring MVC', icon: 'spring' },
          { name: 'Microservices', icon: 'microservices' },
          { name: 'REST APIs', icon: 'microservices' },
          { name: 'Hibernate / JPA', icon: 'spring' }
        ]
      },
      {
        id: 'sk-sysdesign-data',
        span: 'is-wide',
        icon: 'postgres',
        kicker: 'Architecture & Data Layer',
        title: 'Distributed Systems, HLD/LLD & Databases',
        summary: 'Multi-tenant SaaS architecture, event-driven flows, relational tuning, and Redis caching.',
        visual: `
          <div class="rb-node-diagram mono" aria-hidden="true">
            <span class="rb-node">Multi-Tenant SaaS</span>
            <span>&harr;</span>
            <span class="rb-node is-accent">PostgreSQL + Redis</span>
          </div>
          <div class="rb-mini-pills">
            <span class="bento-pill mono">HLD / LLD</span>
            <span class="bento-pill mono">Event-Driven</span>
            <span class="bento-pill mono">Low Latency</span>
          </div>`,
        points: [
          'Designed <strong>HLD/LLD</strong> architectures for distributed, multi-tenant SaaS systems with <strong>PostgreSQL</strong>, <strong>MS SQL Server</strong>, and <strong>Redis</strong> caching.',
          'Built cross-product enterprise integrations using event-driven patterns and <strong>Dell Boomi</strong>.'
        ],
        chips: [
          { name: 'Distributed Systems', icon: 'microservices' },
          { name: 'Multi-Tenant / SaaS', icon: 'gcp' },
          { name: 'System Design (HLD/LLD)', icon: 'microservices' },
          { name: 'Event-Driven Architecture', icon: 'microservices' },
          { name: 'PostgreSQL', icon: 'postgres' },
          { name: 'Redis', icon: 'redis' },
          { name: 'MS SQL Server', icon: 'postgres' },
          { name: 'SQL', icon: 'postgres' },
          { name: 'Dell Boomi', icon: 'microservices' }
        ]
      },
      {
        id: 'sk-polyglot',
        span: 'is-full',
        icon: 'code',
        kicker: 'Additional Languages & Enterprise Web',
        title: 'Polyglot Engineering & Legacy Modernization',
        summary: 'C++, C# / ASP.NET MVC (Aspire Hackathon prototypes), JDBC, and JSP modernization.',
        visual: `
          <div class="rb-mini-pills">
            <span class="bento-pill mono">C# / .NET Aspire Prototypes</span>
            <span class="bento-pill mono">C++</span>
            <span class="bento-pill mono">JDBC &amp; JSP</span>
          </div>`,
        points: [
          'Shipped winning customer-facing prototypes (<strong>Rollback Crew</strong> 1st Place, <strong>Rehire Pioneers</strong> 2nd Place) using <strong>C# / .NET Framework</strong> and <strong>SQL Server</strong>.',
          'Maintained and modernized legacy enterprise <strong>JSP / JDBC</strong> modules during cloud SaaS migrations.'
        ],
        chips: [
          { name: 'C++', icon: 'code' },
          { name: 'C#', icon: 'code' },
          { name: 'ASP.NET MVC', icon: 'code' },
          { name: 'JDBC', icon: 'java' },
          { name: 'JSP', icon: 'java' }
        ]
      }
    ],

    cloud: [
      {
        id: 'sk-gcp-msg',
        span: 'is-wide',
        icon: 'gcp',
        kicker: '3x Google Cloud Certified',
        title: 'Google Cloud Platform & Event Streaming',
        summary: 'Enterprise SaaS migrations to GCP paired with Pub/Sub and RabbitMQ async messaging.',
        visual: `
          <div class="rb-stat-row">
            <span class="rb-big mono">3x <span class="bento-unit">GCP Certified</span></span>
            <span class="bento-pill mono">SaaS Migrations</span>
          </div>
          <div class="rb-mini-pills">
            <span class="bento-pill mono">Cloud Architect</span>
            <span class="bento-pill mono">GenAI Leader</span>
            <span class="bento-pill mono">Cloud Engineer</span>
          </div>`,
        points: [
          'Migrated core platform services and enterprise customers to a <strong>multi-tenant GCP SaaS</strong> environment, lowering hosting costs and integration latency.',
          'Engineered resilient asynchronous messaging pipelines using <strong>Google Cloud Pub/Sub</strong> and <strong>RabbitMQ</strong>.'
        ],
        chips: [
          { name: 'Google Cloud Platform', icon: 'gcp' },
          { name: 'Google Cloud Pub/Sub', icon: 'gcp' },
          { name: 'RabbitMQ', icon: 'microservices' }
        ]
      },
      {
        id: 'sk-k8s-infra',
        span: 'is-wide',
        icon: 'k8s',
        kicker: 'Containers & Traffic Routing',
        title: 'Kubernetes, Docker & NGINX Infrastructure',
        summary: 'Containerized multi-service deployments orchestrated on Kubernetes behind NGINX load balancers.',
        visual: `
          <div class="rb-node-diagram mono" aria-hidden="true">
            <span class="rb-node">Docker</span>
            <span>&rarr;</span>
            <span class="rb-node is-accent">Kubernetes</span>
            <span>&rarr;</span>
            <span class="rb-node">NGINX</span>
          </div>`,
        points: [
          'Deployed and operated containerized Spring Boot microservices on <strong>Kubernetes</strong> with <strong>Docker</strong> and <strong>NGINX</strong> routing.',
          'Managed artifact registries via <strong>JFrog Artifactory</strong> and servlet workloads on <strong>Apache Tomcat</strong>.'
        ],
        chips: [
          { name: 'Kubernetes', icon: 'k8s' },
          { name: 'Docker', icon: 'docker' },
          { name: 'NGINX', icon: 'nginx' },
          { name: 'JFrog Artifactory', icon: 'docker' },
          { name: 'Apache Tomcat', icon: 'java' }
        ]
      },
      {
        id: 'sk-cicd',
        span: 'is-full',
        icon: 'actions',
        kicker: 'CI/CD & Progressive Delivery',
        title: 'GitHub Actions, Jenkins, Feature Flags & Schema Migrations',
        summary: 'Award-winning WFM deployment migration to GitHub Actions, progressive rollouts, and DB migrations.',
        visual: `
          <div class="rb-mini-pills">
            <span class="bento-pill mono">CelebrateU! Bronze · CI/CD</span>
            <span class="bento-pill mono">LaunchDarkly Flags</span>
            <span class="bento-pill mono">Liquibase Migrations</span>
          </div>`,
        points: [
          'Earned a <strong>CelebrateU! Bronze Award</strong> for migrating WFM deployment pipelines to <strong>GitHub Actions</strong> for stability and robustness.',
          'Controlled safe enterprise rollouts with <strong>LaunchDarkly</strong> feature flags and versioned schema updates with <strong>Liquibase</strong>.'
        ],
        chips: [
          { name: 'GitHub Actions', icon: 'actions' },
          { name: 'Jenkins', icon: 'actions' },
          { name: 'LaunchDarkly', icon: 'terminal' },
          { name: 'Liquibase', icon: 'postgres' }
        ]
      }
    ],

    ai: [
      {
        id: 'sk-claude',
        span: 'is-wide',
        icon: 'claude',
        kicker: 'AI Tiger Team · Autonomous Engineering',
        title: 'Claude Code & Agentic SDLC Workflows',
        summary: 'Built autonomous SDLC agents cutting HLD/LLD and unit test authoring time by 80% across 4 teams.',
        visual: `
          <div class="rb-node-diagram mono" aria-hidden="true">
            <span class="rb-node">HLD / Triage</span>
            <span>&rarr;</span>
            <span class="rb-node is-accent">Claude Code</span>
            <span>&rarr;</span>
            <span class="rb-node">Tests / PR</span>
          </div>
          <div class="rb-mini-pills">
            <span class="bento-pill mono">-80% Authoring Time</span>
            <span class="bento-pill mono">4 Teams Adopted</span>
          </div>`,
        points: [
          'Built end-to-end <strong>Agentic SDLC</strong> skills and autonomous agents in <strong>Claude Code</strong> for HLD/LLD design, customer issue triage, test plans, and JUnit generation.',
          'Orchestrated cross-team generative AI tooling best practices as an active member of the <strong>AI Tiger Team</strong>.'
        ],
        chips: [
          { name: 'Claude Code', icon: 'claude' },
          { name: 'Agentic SDLC', icon: 'claude' }
        ]
      },
      {
        id: 'sk-vertex',
        span: 'is-wide',
        icon: 'vertex',
        kicker: 'Enterprise GenAI Applications',
        title: 'Google Vertex AI & Conversational Agents',
        summary: 'Powered 1st-place voice AI agents (UKG Co-Pilot), Meeting Master, Genie, and Jira Buddy.',
        visual: `
          <div class="rb-mini-pills">
            <span class="tier-tag is-gold mono">1st Place · UKG Co-Pilot</span>
            <span class="bento-pill mono">Meeting Master</span>
            <span class="bento-pill mono">Genie</span>
            <span class="bento-pill mono">Jira Buddy</span>
          </div>`,
        points: [
          'Engineered <strong>UKG Co-Pilot</strong> (1st Place voice-assisted AI agent), <strong>Meeting Master</strong> (transcription &amp; Q&amp;A), and <strong>Genie</strong> (troubleshooting agent) on <strong>Google Vertex AI</strong>.',
          'Integrated <strong>UKG BryteHub Gen App</strong> with Jira to automate ticket creation in <strong>Jira Buddy</strong>.'
        ],
        chips: [
          { name: 'Google Vertex AI', icon: 'vertex' },
          { name: 'UKG BryteHub Gen App', icon: 'vertex' }
        ]
      },
      {
        id: 'sk-openai-py',
        span: 'is-full',
        icon: 'openai',
        kicker: 'Developer Copilots & Automation',
        title: 'OpenAI Codex / API, GitHub Copilot & Python',
        summary: 'Automated PR code reviews, MS Teams time-off Copilot apps, and Python AI utilities.',
        visual: `
          <div class="rb-mini-pills">
            <span class="bento-pill mono">AI Assisted Code Review</span>
            <span class="bento-pill mono">Ukrew Time-Off</span>
            <span class="bento-pill mono">Python Tooling</span>
          </div>`,
        points: [
          'Built <strong>AI Assisted Code Review</strong> using <strong>OpenAI APIs</strong> and <strong>Python</strong> to deliver automated, actionable PR feedback.',
          'Developed <strong>Ukrew Time-Off</strong> (MS Teams chat app) with Microsoft Copilot and championed <strong>GitHub Copilot</strong> workflows.'
        ],
        chips: [
          { name: 'OpenAI Codex / API', icon: 'openai' },
          { name: 'GitHub Copilot', icon: 'code' },
          { name: 'Microsoft Copilot', icon: 'openai' },
          { name: 'Python', icon: 'python' }
        ]
      }
    ],

    security: [
      {
        id: 'sk-appsec-iam',
        span: 'is-wide',
        icon: 'shield',
        kicker: 'UKG Security Advisory Committee',
        title: 'AppSec, IAM, Wiz & Global Security Compliance',
        summary: 'Top 10 FY26 Security Tournament, +25% AppSec compliance for 100K+ daily users, Auth0 & MFA.',
        visual: `
          <div class="rb-stat-row">
            <span class="rb-big mono">Top 10 <span class="bento-unit">FY26 Security</span></span>
            <span class="rb-pulse-pill mono"><span class="rb-pulse-dot" aria-hidden="true"></span>100K+ Users</span>
          </div>
          <div class="rb-mini-pills">
            <span class="bento-pill mono">Wiz</span>
            <span class="bento-pill mono">Auth0 &amp; MFA</span>
            <span class="bento-pill mono">CSP / XSS Shield</span>
          </div>`,
        points: [
          'Shipped <strong>Multi-Factor Authentication (MFA)</strong> and <strong>Auth0</strong> integrations complying with Global Security Standards.',
          'Configured <strong>CSP headers</strong> neutralizing XSS risks and boosting AppSec compliance by <strong>25% for 100K+ daily users</strong> with zero downtime.'
        ],
        chips: [
          { name: 'Wiz', icon: 'shield' },
          { name: 'Auth0', icon: 'lock' },
          { name: 'MFA', icon: 'lock' },
          { name: 'CSP / AppSec', icon: 'shield' }
        ]
      },
      {
        id: 'sk-codequality',
        span: 'is-wide',
        icon: 'check',
        kicker: 'Sonar Captain · Vulnerability Remediation',
        title: 'SonarQube, Checkmarx & Black Duck',
        summary: 'Fixed ~99% of critical security issues, cut Black Duck alerts by 70%, and hit Zero new Sonar issues.',
        visual: `
          <div class="rb-streak-row mono" aria-hidden="true">
            <div class="rb-streak-pill">99%<span>Critical Fixed</span></div>
            <div class="rb-streak-pill">-70%<span>Black Duck</span></div>
            <div class="rb-streak-pill">Zero<span>New Sonar</span></div>
          </div>`,
        points: [
          'Served as <strong>Sonar Captain</strong> driving new <strong>SonarQube</strong> issues to Zero while remediating 30+ <strong>Checkmarx</strong> and <strong>Black Duck</strong> vulnerabilities.',
          'Reduced overall Black Duck security findings by <strong>70%</strong> across enterprise releases.'
        ],
        chips: [
          { name: 'SonarQube', icon: 'check' },
          { name: 'Checkmarx', icon: 'shield' },
          { name: 'Black Duck', icon: 'shield' }
        ]
      },
      {
        id: 'sk-obs-sre',
        span: 'is-full',
        icon: 'pager',
        kicker: 'Observability & 24/7 Production Reliability',
        title: 'Grafana, Splunk, PagerDuty & Pendo Analytics',
        summary: '24/7 PagerDuty on-call RCA command, production telemetry, and 1st-place Pendo analytics.',
        visual: `
          <div class="rb-mini-pills">
            <span class="rb-pulse-pill mono"><span class="rb-pulse-dot" aria-hidden="true"></span>24/7 PagerDuty SRE</span>
            <span class="bento-pill mono">CelebrateU! Silver</span>
            <span class="tier-tag is-gold mono">1st Place · Pendo</span>
          </div>`,
        points: [
          'Commanded <strong>24/7 PagerDuty</strong> on-call rotations using <strong>Grafana</strong> and <strong>Splunk</strong> for rapid root-cause analyses and critical customer hotfixes.',
          'Won <strong>1st Place</strong> in the 48 Hours Explore Challenge building <strong>UKG TourMaster</strong> with <strong>Pendo</strong> analytics.'
        ],
        chips: [
          { name: 'Grafana', icon: 'grafana' },
          { name: 'Splunk', icon: 'grafana' },
          { name: 'PagerDuty', icon: 'pager' },
          { name: 'Pendo', icon: 'grafana' }
        ]
      }
    ],

    frontend: [
      {
        id: 'sk-ui',
        span: 'is-wide',
        icon: 'angular',
        kicker: 'Frontend Engineering',
        title: 'Angular, TypeScript & Responsive Web UI',
        summary: 'Enterprise Angular SPAs, strongly typed TypeScript interfaces, and zero-dependency modern HTML/CSS/JS.',
        visual: `
          <div class="rb-mini-pills">
            <span class="bento-pill mono">Angular</span>
            <span class="bento-pill mono">TypeScript</span>
            <span class="bento-pill mono">HTML5 / CSS3 / ES6+</span>
          </div>`,
        points: [
          'Built responsive enterprise UIs with <strong>Angular</strong>, <strong>TypeScript</strong>, <strong>JavaScript</strong>, and modern <strong>HTML/CSS</strong>.',
          'Supported and modernized interactive web modules utilizing <strong>Bootstrap</strong>, <strong>AJAX</strong>, and <strong>jQuery</strong>.'
        ],
        chips: [
          { name: 'Angular', icon: 'angular' },
          { name: 'TypeScript', icon: 'ts' },
          { name: 'JavaScript', icon: 'code' },
          { name: 'HTML / CSS', icon: 'code' },
          { name: 'Bootstrap', icon: 'code' },
          { name: 'AJAX', icon: 'code' },
          { name: 'jQuery', icon: 'code' }
        ]
      },
      {
        id: 'sk-qa-agile',
        span: 'is-wide',
        icon: 'check',
        kicker: 'Test Automation & Agile Leadership',
        title: 'TDD, BDD Automation & Scrum Master',
        summary: '+50% automated test coverage, 15+ QA hrs/sprint saved, and Scrum Master for a 10-member team.',
        visual: `
          <div class="rb-streak-row mono" aria-hidden="true">
            <div class="rb-streak-pill">+50%<span>Coverage</span></div>
            <div class="rb-streak-pill">15+ Hrs<span>QA Saved</span></div>
            <div class="rb-streak-pill">10 Devs<span>Scrum Master</span></div>
          </div>`,
        points: [
          'Built automated <strong>Selenium / Serenity</strong> (<strong>Gherkin</strong> BDD) suites boosting coverage by <strong>50%</strong> and saving <strong>15+ QA hours per sprint</strong>, alongside <strong>JUnit / Mockito</strong> TDD suites.',
          'Served as <strong>Scrum Master</strong> for a 10-member <strong>Agile / Scrum</strong> team driving sprint velocity and ceremony execution.'
        ],
        chips: [
          { name: 'JUnit', icon: 'check' },
          { name: 'Mockito', icon: 'check' },
          { name: 'Selenium', icon: 'check' },
          { name: 'Serenity', icon: 'check' },
          { name: 'Gherkin', icon: 'check' },
          { name: 'TDD', icon: 'check' },
          { name: 'BDD', icon: 'check' },
          { name: 'Agile', icon: 'check' },
          { name: 'Scrum', icon: 'check' }
        ]
      },
      {
        id: 'sk-devtools',
        span: 'is-full',
        icon: 'terminal',
        kicker: 'Build, VCS & Developer Ecosystem',
        title: 'Build Pipelines, Version Control, IDEs & BI Tools',
        summary: 'Complete daily engineering toolchain from Maven/Gradle and GitHub/Bitbucket to IntelliJ, Postman, and Power BI.',
        visual: `
          <div class="rb-mini-pills">
            <span class="bento-pill mono">Maven &amp; Gradle</span>
            <span class="bento-pill mono">GitHub &amp; Bitbucket</span>
            <span class="bento-pill mono">Postman &amp; Jira</span>
            <span class="bento-pill mono">Power BI</span>
          </div>`,
        points: [
          'Standardized build, API testing, cross-browser validation, and installer packaging workflows across enterprise Java/Angular repositories.'
        ],
        chips: [
          { name: 'Maven', icon: 'terminal' },
          { name: 'Gradle', icon: 'terminal' },
          { name: 'GitHub', icon: 'code' },
          { name: 'Bitbucket', icon: 'code' },
          { name: 'Postman', icon: 'terminal' },
          { name: 'Jira', icon: 'terminal' },
          { name: 'BrowserStack', icon: 'code' },
          { name: 'IntelliJ IDEA', icon: 'terminal' },
          { name: 'Eclipse IDE', icon: 'terminal' },
          { name: 'Android Studio', icon: 'terminal' },
          { name: 'Install4j', icon: 'terminal' },
          { name: 'Power BI', icon: 'grafana' }
        ]
      }
    ]
  };

  const IMPACT_METRICS = [
    {
      id: 'throughput',
      cat: 'scale',
      tone: 'accent',
      icon: 'microservices',
      label: 'API Throughput Gain (2.5x)',
      value: '+150%',
      barPct: 100,
      role: 'Lead Software Engineer · 2025–Present',
      title: '2.5x API Throughput for Large Enterprise Customers',
      desc: 'Designed and implemented high-throughput Scheduling & HCM unification features on GCP, strengthening system stability and lifting enterprise CSAT with Zero Regressions.',
      tags: ['Java', 'Spring Boot', 'GCP', 'Zero Regressions']
    },
    {
      id: 'sdlc',
      cat: 'scale',
      tone: 'accent',
      icon: 'claude',
      label: 'SDLC Authoring Time Cut',
      value: '-80%',
      barPct: 80,
      role: 'Lead Software Engineer · AI Tiger Team',
      title: 'Autonomous Claude Code SDLC Agents Across 4 Teams',
      desc: 'Built end-to-end autonomous agents and skills automating HLD/LLD designs, customer issue triage, automated test plans, and JUnit generation—adopted by 4 engineering teams.',
      tags: ['Claude Code', 'Agentic SDLC', '4 Teams', 'JUnit']
    },
    {
      id: 'critsec',
      cat: 'security',
      tone: 'emerald',
      icon: 'shield',
      label: 'Critical Security Issues Fixed',
      value: '99%',
      barPct: 99,
      role: 'Senior Software Engineer · 2022–2024',
      title: '99% of Critical Product Security Vulnerabilities Remediated',
      desc: 'Led product-wide critical vulnerability remediation across Scheduling & HCM services while serving as Sonar Captain and driving new Sonar issues to Zero.',
      tags: ['AppSec', 'Black Duck', 'Sonar Captain', 'OWASP']
    },
    {
      id: 'rto',
      cat: 'security',
      tone: 'emerald',
      icon: 'pager',
      label: 'Ransomware Recovery Time (RTO) Cut',
      value: '-80%',
      barPct: 80,
      role: 'Software Engineer · 2020–2022',
      title: '80% Faster Server Recovery Time Objective (RTO)',
      desc: 'Engineered automated server recovery utilities to drastically shrink server recovery timelines during ransomware scenarios and strengthen disaster recovery.',
      tags: ['Disaster Recovery', 'RTO -80%', 'Automation']
    },
    {
      id: 'blackduck',
      cat: 'security',
      tone: 'emerald',
      icon: 'lock',
      label: 'Black Duck Security Alerts Reduced',
      value: '-70%',
      barPct: 70,
      role: 'Senior Software Engineer · 2022–2024',
      title: '70% Reduction in Black Duck Security Findings',
      desc: 'Systematically upgraded vulnerable dependencies and hardened enterprise libraries, reducing Black Duck security issues by 70% across production deployments.',
      tags: ['Black Duck', 'Dependency Hardening', 'Security Advisory']
    },
    {
      id: 'appsec',
      cat: 'security',
      tone: 'emerald',
      icon: 'shield',
      label: 'AppSec Compliance Boost (100K+ Users)',
      value: '+25%',
      barPct: 62,
      role: 'Software Engineer · 2020–2022',
      title: '+25% AppSec Compliance for 100K+ Daily Users (Zero Downtime)',
      desc: 'Patched 30+ critical Checkmarx/Black Duck vulnerabilities and configured Content Security Policy (CSP) headers to neutralize XSS risks with zero downtime.',
      tags: ['100K+ Daily Users', '30+ Patches', 'CSP / XSS', 'Zero Downtime']
    },
    {
      id: 'coverage',
      cat: 'quality',
      tone: 'amber',
      icon: 'check',
      label: 'Automated Test Coverage Boost',
      value: '+50%',
      barPct: 50,
      role: 'Software Engineer · 2020–2022',
      title: '+50% Test Coverage & 15+ QA Hours Saved Per Sprint',
      desc: 'Built automated Selenium/Serenity regression test suites for core platform workflows, boosting coverage by 50% and saving 15+ QA hours every sprint.',
      tags: ['Selenium', 'Serenity', '15+ QA Hrs/Sprint', 'BDD']
    }
  ];

  const IMPACT_BENTO_CARDS = [
    {
      id: 'imp-zero',
      wide: true,
      icon: 'check',
      kicker: 'Quality & Reliability',
      title: 'Zero-Defect Track Record',
      summary: 'Zero Regressions in Lead SE delivery, Zero new Sonar issues as Sonar Captain, and Zero CE backlog across 3 quarters.',
      visual: `
        <div class="rb-streak-row mono" aria-hidden="true">
          <div class="rb-streak-pill">0 Regressions<span>Lead SE</span></div>
          <div class="rb-streak-pill">0 New Sonar<span>Sonar Captain</span></div>
          <div class="rb-streak-pill">0 CE Backlog<span>3 Quarters</span></div>
        </div>`,
      points: [
        'Consistently led and delivered high-quality production features with <strong>Zero Regressions</strong>.',
        'Managed <strong>Sonar Captain</strong> responsibilities, reducing new SonarQube issues to <strong>Zero</strong>.',
        'Cleared Customer Escalation (CE) backlogs to <strong>Zero</strong> in <strong>Q2 &amp; Q3 FY21</strong> and <strong>Q3 FY24</strong>.'
      ],
      tags: ['Zero Regressions', 'Sonar Captain', 'Q2/Q3 FY21 & Q3 FY24']
    },
    {
      id: 'imp-scale-sec',
      wide: true,
      icon: 'shield',
      kicker: 'Enterprise Scale · AppSec',
      title: 'Enterprise Security at 100K+ Daily Users',
      summary: 'Hardened production apps for 100K+ daily users with 30+ patches, CSP/XSS defense, MFA & Auth0 — zero downtime.',
      visual: `
        <div class="rb-stat-row">
          <span class="rb-big mono">100K+ <span class="bento-unit">Daily Users</span></span>
          <span class="rb-pulse-pill mono"><span class="rb-pulse-dot" aria-hidden="true"></span>Zero Downtime</span>
        </div>
        <div class="rb-mini-pills">
          <span class="bento-pill mono">30+ Critical Patches</span>
          <span class="bento-pill mono">CSP / XSS Shield</span>
          <span class="bento-pill mono">Auth0 &amp; MFA</span>
        </div>`,
      points: [
        'Patched <strong>30+ critical vulnerabilities</strong> (Checkmarx / Black Duck) and configured <strong>CSP headers</strong> neutralizing XSS risks for <strong>100K+ daily users</strong> with zero downtime.',
        'Implemented <strong>Multi-Factor Authentication (MFA)</strong> and <strong>Auth0</strong> to comply with Global Security Standards.',
        'Commanded <strong>24/7 PagerDuty</strong> on-call rotations for rapid RCAs and critical production hotfixes.'
      ],
      tags: ['100K+ Users', 'CSP / AppSec', 'Auth0 & MFA', '24/7 PagerDuty']
    },
    {
      id: 'imp-velocity',
      wide: true,
      icon: 'claude',
      kicker: 'Engineering Velocity · Leadership',
      title: 'Operational Velocity & Team Leadership',
      summary: 'Saved 15+ QA hrs/sprint, scaled Claude Code agents to 4 teams, and served as Scrum Master for a 10-member team.',
      visual: `
        <div class="rb-streak-row mono" aria-hidden="true">
          <div class="rb-streak-pill">15+ Hrs<span>QA Saved/Sprint</span></div>
          <div class="rb-streak-pill">4 Teams<span>Claude Agents</span></div>
          <div class="rb-streak-pill">10 Devs<span>Scrum Master</span></div>
        </div>`,
      points: [
        'Saved <strong>15+ QA hours per sprint</strong> through automated Selenium/Serenity test suites (+50% coverage).',
        'Scaled autonomous <strong>Claude Code</strong> SDLC agents across <strong>4 teams</strong> (-80% HLD/LLD &amp; unit test authoring time) as part of the <strong>AI Tiger Team</strong>.',
        'Served as <strong>Scrum Master</strong> for a <strong>10-member Agile team</strong>, driving sprint velocity and ceremony execution.'
      ],
      tags: ['15+ QA Hrs/Sprint', 'AI Tiger Team', 'Scrum Master (10)']
    },
    {
      id: 'imp-trajectory',
      wide: true,
      icon: 'grafana',
      kicker: 'Org-Wide Recognition',
      title: 'Innovation & Security Ranking Trajectory',
      summary: 'Climbed to Rank #1 (FY25) on UKG Innovation Leaderboard and Top 10 (FY26) in UKG Security Tournament.',
      visual: `
        <div class="rb-dual-track mono" aria-hidden="true">
          <div class="rb-mini-track">
            <span>Innovation Leaderboard</span>
            <strong>Top 10 (FY24) &rarr; Rank #1 (FY25)</strong>
          </div>
          <div class="rb-mini-track">
            <span>UKG Security Tournament</span>
            <strong>#38/127 ('23) &rarr; Top 10 (FY26)</strong>
          </div>
        </div>`,
      points: [
        'Rose from <strong>Top 10 (FY24)</strong> to <strong>Rank #1 (FY25)</strong> on the UKG Innovation Leaderboard, winning <strong>1st Place</strong> at Aspire Live Hackathon 2025.',
        'Advanced from <strong>Rank 38 / 127 (2023)</strong> to <strong>Top 10 (FY26)</strong> in the UKG Security Tournament and joined the <strong>UKG Security Advisory Committee</strong>.',
        'Selected as <strong>APAC Brand Champion 2026</strong> and awarded the <strong>Brand Champions Special Recognition Award</strong>.'
      ],
      tags: ['Rank #1 FY25', 'Top 10 Security FY26', 'Security Advisory', 'APAC Brand Champion']
    }
  ];

  const ROLES_DATA = {
    lead: [
      {
        id: 'lead-sdlc',
        wide: true,
        icon: 'claude',
        kicker: 'Agentic SDLC · AI Tiger Team',
        title: 'Autonomous SDLC Agents & GenAI Adoption',
        summary: 'Cut HLD/LLD and unit test authoring time by 80% across 4 teams while driving org-wide GenAI practices.',
        visual: `
          <div class="gauge-row">
            <svg class="radial-gauge" viewBox="0 0 88 88" aria-hidden="true">
              <circle class="gauge-track" cx="44" cy="44" r="36"></circle>
              <circle class="gauge-fill" cx="44" cy="44" r="36" style="--dash-offset: 45.2"></circle>
            </svg>
            <div class="gauge-copy">
              <div class="rb-big mono">-80%</div>
              <div class="bento-label">Authoring Time Saved</div>
              <div class="rb-mini-pills">
                <span class="bento-pill mono">4 Teams</span>
                <span class="bento-pill mono">AI Tiger Team</span>
              </div>
            </div>
          </div>`,
        points: [
          'Built end-to-end SDLC autonomous agents and reusable skills with <strong>Claude Code</strong>, automating HLD/LLD designs, customer issue triage, automated test plans, and JUnit test generation.',
          'Adopted across <strong>4 engineering teams</strong>, reducing HLD/LLD and unit test authoring time by <strong>80%</strong>.',
          'Active member of the <strong>AI Tiger Team</strong>, orchestrating cross-team GenAI adoption, tooling best practices, and practical generative AI workflows.'
        ],
        tags: ['Claude Code', 'Agentic SDLC', 'JUnit', 'AI Tiger Team']
      },
      {
        id: 'lead-scale',
        wide: true,
        icon: 'microservices',
        kicker: 'Performance · Quality',
        title: 'API Throughput Scale & Zero Regressions',
        summary: 'Boosted enterprise API throughput by 150% (2.5x) while maintaining Zero Regressions in production.',
        visual: `
          <div class="rb-stat-row">
            <span class="rb-big mono">2.5x <span class="bento-unit">(+150%)</span></span>
            <span class="rb-pulse-pill mono"><span class="rb-pulse-dot" aria-hidden="true"></span>Zero Regressions</span>
          </div>
          <div class="compare-bars" aria-hidden="true">
            <div class="compare-row">
              <span class="mono">Before</span>
              <div class="bar-track"><div class="bar-fill is-muted" style="--target: 40%"></div></div>
              <span class="mono">1.0x</span>
            </div>
            <div class="compare-row">
              <span class="mono">After</span>
              <div class="bar-track"><div class="bar-fill is-accent" style="--target: 100%"></div></div>
              <span class="mono">2.5x</span>
            </div>
          </div>`,
        points: [
          'Designed and implemented high-impact product features boosting <strong>API throughput by 150% (2.5x)</strong> for large enterprise customers.',
          'Strengthened system stability and elevated customer satisfaction (CSAT) across enterprise deployments.',
          'Consistently led and shipped production code with <strong>Zero Regressions</strong>.'
        ],
        tags: ['Java', 'Spring Boot', 'REST APIs', 'Zero Regressions']
      },
      {
        id: 'lead-sec',
        wide: false,
        icon: 'shield',
        kicker: 'Security · 24/7 SRE',
        title: 'Security Advisory & PagerDuty On-Call',
        summary: 'Top 10 in FY26 UKG Security Tournament, Security Advisory Committee & 24/7 RCA hotfix command.',
        visual: `
          <div class="rb-stat-row">
            <span class="rb-big mono">Top 10</span>
            <span class="bento-pill mono">24/7 PagerDuty</span>
          </div>
          <div class="bar-track" aria-hidden="true"><div class="bar-fill is-emerald" style="--target: 92%"></div></div>`,
        points: [
          'Ranked <strong>Top 10 in FY26 UKG Security Tournament</strong> and serving on the <strong>UKG Security Advisory Committee</strong>.',
          'Commanded <strong>24/7 PagerDuty</strong> on-call rotations, leading deep root-cause analyses (RCAs) and deploying rapid hotfixes for critical enterprise production escalations.'
        ],
        tags: ['Security Advisory', 'PagerDuty', 'RCA', 'AppSec']
      },
      {
        id: 'lead-innovation',
        wide: false,
        icon: 'vertex',
        kicker: 'Innovation · Brand Ambassador',
        title: 'Rank #1 Innovator & APAC Brand Champion',
        summary: 'Climbed from Top 10 (FY24) to Rank #1 (FY25), won Aspire 2025 1st Place & Brand Special Recognition.',
        visual: `
          <div class="rb-rank-chart" aria-hidden="true">
            <div class="rb-rank-col">
              <div class="rb-rank-bar-wrap"><div class="rb-rank-bar" style="--h: 58%"></div></div>
              <div class="rb-rank-label mono"><span>FY24</span><strong>Top 10</strong></div>
            </div>
            <div class="rb-rank-col">
              <div class="rb-rank-bar-wrap"><div class="rb-rank-bar is-accent" style="--h: 100%"></div></div>
              <div class="rb-rank-label mono"><span>FY25</span><strong>Rank #1</strong></div>
            </div>
          </div>`,
        points: [
          'Secured <strong>1st Place</strong> at the Aspire Customer Conference Hackathon 2025 alongside multiple internal Hackathon awards.',
          'Achieved <strong>Rank 1 (FY25)</strong> after placing <strong>Top 10 (FY24)</strong> on the UKG Innovation Leaderboard.',
          'Selected as an <strong>APAC Brand Champion</strong> and earned the <strong>Brand Champions Special Recognition Award</strong>.'
        ],
        tags: ['Aspire 1st Place', 'Rank #1 FY25', 'APAC Brand Champion']
      },
      {
        id: 'lead-suite',
        wide: false,
        icon: 'gcp',
        kicker: 'Unified Integration · Agile',
        title: 'GCP Suite Unification & Scrum Master',
        summary: 'Unified Engineer bridging Scheduling & HCM on GCP while serving as Scrum Master for a 10-member team.',
        visual: `
          <div class="rb-node-diagram mono" aria-hidden="true">
            <span class="rb-node">Scheduling</span>
            <span>&harr;</span>
            <span class="rb-node is-accent">GCP Suite</span>
            <span>&harr;</span>
            <span class="rb-node">HCM</span>
          </div>`,
        points: [
          'Led as a <strong>Unified Engineer</strong> in the Integration Team designing, developing, maintaining, and testing Scheduling products deployed on <strong>Google Cloud Platform</strong>.',
          'Managed unification with <strong>HCM products</strong> to deliver a cohesive Suite Experience for large enterprise customers.',
          'Served as <strong>Scrum Master</strong> for a <strong>10-member Agile team</strong>, driving sprint velocity and ceremony execution.'
        ],
        tags: ['GCP', 'Scheduling + HCM', 'Scrum Master (10)']
      }
    ],

    senior: [
      {
        id: 'sr-security',
        wide: true,
        icon: 'shield',
        kicker: 'AppSec · Code Quality',
        title: 'Critical Security Hardening & Sonar Captain',
        summary: 'Fixed ~99% of critical security issues, cut Black Duck alerts by 70%, and drove new Sonar issues to Zero.',
        visual: `
          <div class="mini-bars">
            <div class="mini-bar-item">
              <div class="mini-bar-top"><span>Critical Security Issues Fixed</span><strong class="mono">99%</strong></div>
              <div class="bar-track"><div class="bar-fill is-emerald" style="--target: 99%"></div></div>
            </div>
            <div class="mini-bar-item">
              <div class="mini-bar-top"><span>Black Duck Vulnerabilities Cut</span><strong class="mono">-70%</strong></div>
              <div class="bar-track"><div class="bar-fill is-accent" style="--target: 70%"></div></div>
            </div>
            <div class="mini-bar-item">
              <div class="mini-bar-top"><span>New SonarQube Issues (Sonar Captain)</span><strong class="mono">Zero</strong></div>
              <div class="bar-track"><div class="bar-fill is-amber" style="--target: 100%"></div></div>
            </div>
          </div>`,
        points: [
          'Remediated nearly <strong>99% of critical security issues</strong> across the product, driving a <strong>70% reduction</strong> in Black Duck findings.',
          'Owned team code quality as <strong>Sonar Captain</strong>, reducing the count of new Sonar issues to <strong>Zero</strong>.'
        ],
        tags: ['Black Duck', 'SonarQube', 'Sonar Captain', 'AppSec']
      },
      {
        id: 'sr-tournament',
        wide: true,
        icon: 'grafana',
        kicker: 'Security Competition · 2023',
        title: 'Suite Security Tournament — Top 30%',
        summary: 'Ranked 38 out of 127 participating engineers in the 2023 UKG Suite Security Tournament.',
        visual: `
          <div class="rb-stat-row">
            <span class="rb-big mono">#38 <span class="bento-unit">/ 127 Engineers</span></span>
            <span class="bento-pill mono">Top 30%</span>
          </div>
          <div class="bar-track" aria-hidden="true"><div class="bar-fill is-accent" style="--target: 70%"></div></div>`,
        points: [
          'Ranked <strong>38 out of 127 employees</strong> who competed in the <strong>Suite Security Tournament 2023</strong>.',
          'Applied defensive coding and OWASP security best practices directly back into production Scheduling and HCM services.'
        ],
        tags: ['Suite Security 2023', 'OWASP', 'Secure Coding']
      },
      {
        id: 'sr-auth',
        wide: false,
        icon: 'lock',
        kicker: 'IAM · Enterprise APIs',
        title: 'MFA, Auth0 & Faster Time to Value',
        summary: 'Shipped Global Security Standards compliance (MFA/Auth0) and cross-product REST APIs.',
        visual: `
          <div class="rb-mini-pills">
            <span class="bento-pill mono">Auth0</span>
            <span class="bento-pill mono">MFA</span>
            <span class="bento-pill mono">REST APIs</span>
            <span class="bento-pill mono">Lower TTV</span>
          </div>`,
        points: [
          'Developed <strong>Multi-Factor Authentication (MFA)</strong> and <strong>Auth0</strong> integrations to comply with Global Security Standards.',
          'Built inter-product <strong>REST APIs</strong> and onboarding features that measurably reduced customer Time to Value (TTV).'
        ],
        tags: ['Auth0', 'MFA', 'REST APIs', 'Global Compliance']
      },
      {
        id: 'sr-backlog',
        wide: false,
        icon: 'gcp',
        kicker: 'Cloud SaaS · Customer Reliability',
        title: 'GCP SaaS Migrations & Zero CE Backlog',
        summary: 'Migrated enterprise customers to GCP SaaS and cleared Customer Escalation backlogs to Zero across 3 quarters.',
        visual: `
          <div class="rb-streak-row mono" aria-hidden="true">
            <div class="rb-streak-pill">Q2 FY21<span>0 CE</span></div>
            <div class="rb-streak-pill">Q3 FY21<span>0 CE</span></div>
            <div class="rb-streak-pill">Q3 FY24<span>0 CE</span></div>
          </div>`,
        points: [
          'Migrated enterprise customers to the <strong>SaaS Model on Google Cloud Platform</strong>.',
          'Boosted CSAT by directly resolving Customer Escalations with high-quality fixes, reducing the CE backlog to <strong>Zero</strong> in <strong>Q2 &amp; Q3 FY21</strong> and <strong>Q3 FY24</strong>.'
        ],
        tags: ['GCP SaaS', 'Zero CE Backlog', 'CSAT']
      },
      {
        id: 'sr-core',
        wide: false,
        icon: 'spring',
        kicker: 'Platform Ownership',
        title: 'Core Scheduling & HCM Unification',
        summary: 'Engineered and scaled core Scheduling services and managed end-to-end HCM product integration.',
        visual: `
          <div class="rb-node-diagram mono" aria-hidden="true">
            <span class="rb-node">Scheduling</span>
            <span>&rarr;</span>
            <span class="rb-node is-accent">Core APIs</span>
            <span>&rarr;</span>
            <span class="rb-node">HCM</span>
          </div>`,
        points: [
          'Engineered and scaled core <strong>Scheduling and HCM integration services</strong> across enterprise environments.',
          'Maintained high reliability while evolving Scheduling capabilities to unify seamlessly with the broader HCM suite.'
        ],
        tags: ['Java', 'Spring Boot', 'Integration Services']
      }
    ],

    se: [
      {
        id: 'se-appsec',
        wide: true,
        icon: 'shield',
        kicker: 'AppSec · 100K+ Daily Users',
        title: 'Zero-Downtime Vulnerability Patching & CSP',
        summary: 'Patched 30+ critical vulnerabilities and boosted AppSec compliance by 25% for 100K+ daily users.',
        visual: `
          <div class="rb-stat-row">
            <span class="rb-big mono">+25% <span class="bento-unit">AppSec Compliance</span></span>
            <span class="rb-pulse-pill mono"><span class="rb-pulse-dot" aria-hidden="true"></span>Zero Downtime</span>
          </div>
          <div class="bar-track" aria-hidden="true"><div class="bar-fill is-emerald" style="--target: 85%"></div></div>
          <div class="rb-mini-pills">
            <span class="bento-pill mono">30+ Critical Patches</span>
            <span class="bento-pill mono">CSP / XSS Shield</span>
            <span class="bento-pill mono">100K+ Daily Users</span>
          </div>`,
        points: [
          'Patched <strong>30+ critical vulnerabilities</strong> surfaced by <strong>Checkmarx and Black Duck</strong>.',
          'Configured <strong>Content Security Policy (CSP)</strong> headers to neutralize XSS risks, boosting AppSec compliance by <strong>25% for 100K+ daily users</strong> with zero downtime.'
        ],
        tags: ['Checkmarx', 'Black Duck', 'CSP Headers', 'XSS Mitigation']
      },
      {
        id: 'se-qa-rto',
        wide: true,
        icon: 'check',
        kicker: 'Test Automation · Disaster Recovery',
        title: 'Selenium Automation & Ransomware RTO Cut',
        summary: 'Boosted test coverage by 50%, saved 15+ QA hrs/sprint, and cut ransomware server recovery time by 80%.',
        visual: `
          <div class="mini-bars">
            <div class="mini-bar-item">
              <div class="mini-bar-top"><span>Ransomware Server RTO Reduced</span><strong class="mono">-80%</strong></div>
              <div class="bar-track"><div class="bar-fill is-accent" style="--target: 80%"></div></div>
            </div>
            <div class="mini-bar-item">
              <div class="mini-bar-top"><span>Automated Test Coverage Boost</span><strong class="mono">+50%</strong></div>
              <div class="bar-track"><div class="bar-fill is-emerald" style="--target: 50%"></div></div>
            </div>
          </div>`,
        points: [
          'Built automated <strong>Selenium / Serenity</strong> test suites, boosting test coverage by <strong>50%</strong> and saving <strong>15+ QA hours per sprint</strong>.',
          'Engineered automated server recovery utilities cutting <strong>Recovery Time Objective (RTO)</strong> from ransomware attacks by <strong>80%</strong>.'
        ],
        tags: ['Selenium', 'Serenity', 'RTO -80%', 'QA Automation']
      },
      {
        id: 'se-gcp',
        wide: true,
        icon: 'gcp',
        kicker: 'Cloud Foundation · APIs',
        title: 'Multi-Tenant GCP Migration & REST APIs',
        summary: 'Migrated core platform services to multi-tenant GCP, lowering hosting costs and cutting latency.',
        visual: `
          <div class="rb-mini-pills">
            <span class="bento-pill mono">Multi-Tenant GCP</span>
            <span class="bento-pill mono">Lower Hosting Cost</span>
            <span class="bento-pill mono">Reduced Latency</span>
          </div>`,
        points: [
          'Migrated core platform services into a <strong>multi-tenant Google Cloud Platform</strong> environment.',
          'Engineered high-performance <strong>REST APIs</strong> that reduced infrastructure hosting costs and cut cross-service integration latency.'
        ],
        tags: ['GCP', 'Multi-Tenant SaaS', 'REST APIs']
      },
      {
        id: 'se-csat',
        wide: true,
        icon: 'pager',
        kicker: 'Production Support · CSAT',
        title: 'Complex Customer Escalations & Stability',
        summary: 'Collaborated directly on complex customer escalations with rapid fixes lifting CSAT and stability.',
        visual: `
          <div class="rb-mini-pills">
            <span class="bento-pill mono">Rapid Code Fixes</span>
            <span class="bento-pill mono">Higher CSAT</span>
            <span class="bento-pill mono">System Stability</span>
          </div>`,
        points: [
          'Collaborated directly with support and engineering leads on complex production customer escalations.',
          'Delivered rapid, high-quality code fixes that measurably increased customer satisfaction (CSAT) and platform stability.'
        ],
        tags: ['Customer Escalations', 'Production Fixes', 'CSAT']
      }
    ]
  };

  const PROJECTS_DATA = [
    {
      id: 'proj-sdlc',
      wide: true,
      icon: 'claude',
      title: 'SDLC Agents Portal',
      meta: 'UKG · 2026',
      tag: 'AI & Agents',
      cat: 'ai',
      featured: true,
      summary: 'End-to-end Software Development Agents automating new feature delivery and customer issue fixes.',
      visual: `
        <div class="rb-node-diagram mono" aria-hidden="true">
          <span class="rb-node">Spec / Issue</span>
          <span>&rarr;</span>
          <span class="rb-node is-accent">Claude Agents</span>
          <span>&rarr;</span>
          <span class="rb-node">Feature / Fix</span>
        </div>`,
      points: [
        'Built end-to-end <strong>Software Development Agents</strong> to accelerate developing new product features and resolving production customer issues.',
        'Integrates <strong>Claude Code</strong> agent workflows with a <strong>Spring Boot</strong> backend portal.'
      ],
      tech: ['Claude Code', 'Spring Boot']
    },
    {
      id: 'proj-rollback',
      wide: true,
      icon: 'code',
      title: 'Rollback Crew',
      meta: 'UKG Aspire · Nov 2025 · Las Vegas',
      tag: '1st Place',
      cat: 'enterprise',
      featured: true,
      summary: 'Customer-requested Undo Termination prototype in UKG Pro Suite — 1st Place at Aspire Live Hackathon.',
      visual: `
        <div class="rb-stat-row">
          <span class="tier-tag is-gold mono">1st Place · Aspire Live</span>
          <span class="bento-pill mono">Judged by Customers</span>
        </div>
        <div class="rb-node-diagram mono" aria-hidden="true">
          <span class="rb-node">Termination</span>
          <span>&rarr;</span>
          <span class="rb-node is-accent">Undo Prototype</span>
          <span>&rarr;</span>
          <span class="rb-node">UKG Pro Suite</span>
        </div>`,
      points: [
        'Created a functioning prototype for <strong>Undo Termination</strong>—one of the top ideas requested by customers within <strong>UKG Pro Suite</strong>—during UKG Aspire Conference.',
        'Secured <strong>1st Place</strong> in the Aspire Live Hackathon (Las Vegas), judged live by UKG customers and UKG Technical Teams.'
      ],
      tech: ['.NET Framework', 'SQL Server']
    },
    {
      id: 'proj-copilot',
      wide: false,
      icon: 'vertex',
      title: 'UKG Co-Pilot',
      meta: 'UKG 48 Hours · Jun 2025',
      tag: '1st Place',
      cat: 'ai',
      featured: true,
      summary: 'Voice-assisted AI agent inside the UKG Pro mobile app for hands-free system commands.',
      visual: `
        <div class="rb-mini-pills">
          <span class="tier-tag is-gold mono">1st Place · Team</span>
          <span class="bento-pill mono">Voice AI Agent</span>
        </div>`,
      points: [
        'Built a voice-assisted AI agent directly into the <strong>UKG Pro mobile app</strong>, enabling users to command their entire system and execute complex tasks purely through voice.',
        'Secured <strong>1st Place</strong> in the June 2025 UKG 48 Hours Team event.'
      ],
      tech: ['Google Vertex AI Gen App', 'Redis', 'Spring Framework']
    },
    {
      id: 'proj-meeting',
      wide: false,
      icon: 'vertex',
      title: 'Meeting Master',
      meta: 'UKG 48 Hours · Mar 2025',
      tag: 'AI & Agents',
      cat: 'ai',
      featured: true,
      summary: 'AI agent that records, transcribes, and answers follow-up questions from meetings.',
      visual: `
        <div class="rb-mini-pills">
          <span class="bento-pill mono">Record &amp; Transcribe</span>
          <span class="bento-pill mono">Post-Meeting Q&amp;A</span>
        </div>`,
      points: [
        'Built an AI agent that records and transcribes conversations and meetings.',
        'Allows users to ask post-meeting questions against the recording and receive clear, concise answers.'
      ],
      tech: ['Google Vertex AI Gen App', 'HTML', 'CSS', 'JavaScript']
    },
    {
      id: 'proj-jira',
      wide: false,
      icon: 'terminal',
      title: 'Jira Buddy',
      meta: 'UKG 48 Hours · Mar 2025',
      tag: 'AI & Agents',
      cat: 'ai',
      featured: true,
      summary: 'AI-powered Jira assistant automating ticket creation via UKG BryteHub.',
      visual: `
        <div class="rb-mini-pills">
          <span class="bento-pill mono">Auto Ticket Creation</span>
          <span class="bento-pill mono">BryteHub + Jira</span>
        </div>`,
      points: [
        'Built an AI-powered Jira assistant integrated with <strong>UKG BryteHub</strong> and <strong>Jira</strong>.',
        'Automates the ticket creation process to eliminate redundant manual tasks.'
      ],
      tech: ['UKG BryteHub Gen App', 'Jira']
    },
    {
      id: 'proj-tourmaster',
      wide: false,
      icon: 'grafana',
      title: 'UKG TourMaster',
      meta: 'UKG 48 Hours · Oct 2024',
      tag: '1st Place',
      cat: 'enterprise',
      featured: true,
      summary: 'Pendo analytics-driven UI wizard delivering interactive product demos and feature tours.',
      visual: `
        <div class="rb-mini-pills">
          <span class="tier-tag is-gold mono">1st Place · Explore</span>
          <span class="bento-pill mono">Pendo UI Wizard</span>
        </div>`,
      points: [
        'Built a UI wizard powered by <strong>Pendo</strong> analytics to present guided demos and tour videos educating end users on new feature releases and existing product capabilities.',
        'Secured <strong>1st Place</strong> in the individual Explore Challenge (Oct 2024).'
      ],
      tech: ['Pendo', 'Spring Framework']
    },
    {
      id: 'proj-ukrew',
      wide: false,
      icon: 'openai',
      title: 'Ukrew Time-Off',
      meta: 'UKG 48 Hours · Apr 2024',
      tag: 'AI & Agents',
      cat: 'ai',
      featured: false,
      summary: 'MS Teams chat app for requesting and approving time-off without switching portals.',
      visual: `
        <div class="rb-mini-pills">
          <span class="bento-pill mono">MS Teams Chat App</span>
          <span class="bento-pill mono">Copilot + M365</span>
        </div>`,
      points: [
        'Created an <strong>MS Teams</strong> chat app providing a clean conversational interface to request and approve time-off.',
        'Eliminates the friction of navigating across multiple web pages and standalone apps.'
      ],
      tech: ['Microsoft Copilot', 'MS 365 Apps', 'Spring Framework']
    },
    {
      id: 'proj-genie',
      wide: false,
      icon: 'vertex',
      title: 'Genie — GENai Interactive Experience',
      meta: 'UKG 48 Hours · Jan 2024',
      tag: 'AI & Agents',
      cat: 'ai',
      featured: false,
      summary: 'Interactive Vertex AI troubleshooting agent reducing issue resolution time and Time To Value.',
      visual: `
        <div class="rb-mini-pills">
          <span class="bento-pill mono">Troubleshooting AI</span>
          <span class="bento-pill mono">Lower TTV</span>
        </div>`,
      points: [
        'Built an interactive agent using <strong>Google Vertex AI</strong> to respond efficiently to users’ troubleshooting questions.',
        'Shortens issue resolution cycles and reduces overall product <strong>Time To Value (TTV)</strong>.'
      ],
      tech: ['Google Vertex AI Gen App', 'Spring Framework']
    },
    {
      id: 'proj-rehire',
      wide: false,
      icon: 'code',
      title: 'Rehire Pioneers',
      meta: 'UKG Aspire · Nov 2023 · Las Vegas',
      tag: '2nd Place',
      cat: 'enterprise',
      featured: false,
      summary: 'Customer-requested Termination History prototype in UKG Pro Suite — 2nd Place at Aspire 2023.',
      visual: `
        <div class="rb-mini-pills">
          <span class="tier-tag is-silver mono">2nd Place · Aspire Live</span>
          <span class="bento-pill mono">Termination History</span>
        </div>`,
      points: [
        'Created a functioning prototype for <strong>Termination History</strong>—a customer-requested idea within <strong>UKG Pro Suite</strong>—at UKG Aspire Conference 2023.',
        'Secured <strong>2nd Place</strong> in Aspire Live Hackathon (Las Vegas), judged live by UKG customers and Technical Teams.'
      ],
      tech: ['.NET Framework', 'SQL Server']
    },
    {
      id: 'proj-codereview',
      wide: false,
      icon: 'openai',
      title: 'AI Assisted Code Review',
      meta: 'UKG 48 Hours · Apr 2023',
      tag: 'AI & Agents',
      cat: 'ai',
      featured: false,
      summary: 'Automated Pull Request code review utility providing actionable code quality feedback.',
      visual: `
        <div class="rb-mini-pills">
          <span class="bento-pill mono">Automated PR Reviews</span>
          <span class="bento-pill mono">OpenAI + Python</span>
        </div>`,
      points: [
        'Built a utility to perform automated code reviews on Pull Requests.',
        'Generates actionable feedback to continuously improve engineering code quality.'
      ],
      tech: ['OpenAI APIs', 'Python']
    },
    {
      id: 'proj-commute',
      wide: false,
      icon: 'spring',
      title: 'Re-Imagined Commute',
      meta: 'UKG 48 Hours · Jan 2023',
      tag: '3rd Place',
      cat: 'enterprise',
      featured: false,
      summary: 'Employee transport scheduling portal with engagement tools and commute analytics.',
      visual: `
        <div class="rb-mini-pills">
          <span class="tier-tag is-bronze mono">3rd Place · Team</span>
          <span class="bento-pill mono">Transport Analytics</span>
        </div>`,
      points: [
        'Built a web portal automating employee transport schedules to improve workplace engagement and deliver operational analytics.',
        'Developed as part of the Jan 2023 UKG 48 Hours team hackathon (Reimagined Workspaces, 3rd Place).'
      ],
      tech: ['Spring Boot', 'Bootstrap']
    },
    {
      id: 'proj-sih',
      wide: false,
      icon: 'postgres',
      title: 'Smart India Hackathon, Software Edition Finals',
      meta: 'AICTE National Finals · 2018',
      tag: 'National Finalist',
      cat: 'enterprise',
      featured: false,
      summary: 'National finalist web portal showcasing stories and records of Indian Trade History.',
      visual: `
        <div class="rb-mini-pills">
          <span class="tier-tag is-bronze mono">AICTE Finals 2018</span>
          <span class="bento-pill mono">Indian Trade History</span>
        </div>`,
      points: [
        'Built a web portal showcasing curated stories and historical information on <strong>Indian Trade History</strong>.',
        'Qualified for the national <strong>Smart India Hackathon, Software Edition Finals (2018)</strong> organized by AICTE.'
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'SQL', 'PHP']
    }
  ];

  const AWARDS_DATA = [
    {
      id: 'aw-brand',
      wide: true,
      tier: 'gold',
      title: 'APAC Brand Champion 2026',
      kicker: 'UKG · Global Ambassador',
      summary: 'Selected as an APAC Brand Champion & earned the Brand Champions Special Recognition Award.',
      pills: ['Global Ambassador', 'Brand Champions Special Recognition'],
      points: [
        'Selected as a UKG <strong>APAC Brand Champion (2026)</strong> and earned the <strong>Brand Champions Special Recognition Award</strong>.',
        'Connects, creates, and collaborates as a global ambassador to champion brand integrity, foster company pride, and represent UKG culture in every interaction.'
      ]
    },
    {
      id: 'aw-aspire25',
      wide: true,
      tier: 'gold',
      title: '1st Place — Aspire Live Hackathon 2025',
      kicker: 'UKG Aspire Conference · Nov 2025 · Las Vegas',
      summary: 'Won 1st place live in Las Vegas for Rollback Crew, judged by UKG customers and technical teams.',
      pills: ['1st Place', 'Las Vegas', 'Rollback Crew', 'Judged Live by Customers'],
      points: [
        'Secured <strong>1st Place</strong> in the "Aspire Live Hackathon" held at <strong>UKG Aspire Conference 2025 in Las Vegas</strong>.',
        'The winning project <strong>Rollback Crew</strong> (Undo Termination prototype) was judged live by UKG customers present at the conference and UKG Technical Teams.'
      ]
    },
    {
      id: 'aw-copilot',
      wide: false,
      tier: 'gold',
      title: '1st Place — 48 Hours Team Hackathon (UKG Co-Pilot)',
      kicker: 'UKG 48 Hours · Jun 2025',
      summary: '1st Place in the team event for building the voice-assisted UKG Co-Pilot AI Agent.',
      pills: ['1st Place · Team', 'Voice AI Agent'],
      points: [
        'Secured <strong>1st Place</strong> in the June 2025 UKG 48 Hours Team event.',
        'Built <strong>UKG Co-Pilot</strong>, a voice-assisted AI Agent inside the UKG Pro App.'
      ]
    },
    {
      id: 'aw-explore',
      wide: false,
      tier: 'gold',
      title: '1st Place — 48 Hours Explore Challenge',
      kicker: 'UKG 48 Hours · Oct 2024',
      summary: '1st Place in the individual Explore Challenge competition leveraging Pendo analytics.',
      pills: ['1st Place · Individual', 'Pendo Analytics'],
      points: [
        'Secured <strong>1st Place</strong> in the "Explore Challenge" individual competition using <strong>Pendo</strong> at UKG 48 Hours (Oct 2024).'
      ]
    },
    {
      id: 'aw-silver',
      wide: false,
      tier: 'silver',
      title: 'CelebrateU! SILVER Award — Production SRE',
      kicker: 'UKG · Critical Customer Escalations',
      summary: 'Recognized for resolving multiple late-night, highly escalated customer issues with rapid RCAs.',
      pills: ['CelebrateU! Silver', 'Late-Night RCA'],
      points: [
        'Awarded the <strong>CelebrateU! SILVER Award</strong> for handling multiple late-night, highly escalated customer issues.',
        'Delivered quick root-cause analyses (RCAs) and immediate relief to impacted enterprise customers.'
      ]
    },
    {
      id: 'aw-aspire23',
      wide: false,
      tier: 'silver',
      title: '2nd Place — Aspire Live Hackathon 2023',
      kicker: 'UKG Aspire Conference · Nov 2023 · Las Vegas',
      summary: '2nd place live in Las Vegas for Rehire Pioneers, judged by UKG customers and technical teams.',
      pills: ['2nd Place', 'Las Vegas', 'Rehire Pioneers'],
      points: [
        'Secured <strong>2nd Place</strong> in the "Aspire Live Hackathon" at <strong>UKG Aspire Conference 2023 in Las Vegas</strong>.',
        'The project <strong>Rehire Pioneers</strong> (Termination History) was judged live by UKG customers and UKG Technical Teams.'
      ]
    },
    {
      id: 'aw-writing',
      wide: false,
      tier: 'silver',
      title: '2nd Place — AI Creative Writing Competition',
      kicker: 'UKG 48 Hours · Apr 2024',
      summary: '2nd Place in the individual competition leveraging Microsoft Copilot.',
      pills: ['2nd Place · Individual', 'Microsoft Copilot'],
      points: [
        'Secured <strong>2nd Place</strong> in the "AI Creative Writing Competition" for individuals using <strong>Microsoft Copilot</strong> at UKG 48 Hours (Apr 2024).'
      ]
    },
    {
      id: 'aw-bronze-payroll',
      wide: false,
      tier: 'bronze',
      title: 'CelebrateU! BRONZE — Customer Payroll RCA',
      kicker: 'UKG · Customer-First Mindset',
      summary: 'Fixed a highly escalated, time-sensitive customer payroll issue with minimal disruption.',
      pills: ['CelebrateU! Bronze', 'Customer-First'],
      points: [
        'Awarded for identifying and fixing the root cause of a highly escalated, time-sensitive issue impacting <strong>customer payroll</strong>.',
        'Ensured timely resolution and minimal disruption, demonstrating a Customer-first mindset.'
      ]
    },
    {
      id: 'aw-bronze-cicd',
      wide: false,
      tier: 'bronze',
      title: 'CelebrateU! BRONZE — GitHub Actions CI/CD',
      kicker: 'UKG · WFM Deployment Migration',
      summary: 'Migrated WFM deployments to GitHub Actions-based workflows for stability and robustness.',
      pills: ['CelebrateU! Bronze', 'GitHub Actions'],
      points: [
        'Awarded for contributions toward migrating <strong>WFM deployment</strong> pipelines to <strong>GitHub Actions</strong>-based workflows.',
        'Ensured long-term deployment stability and operational robustness.'
      ]
    },
    {
      id: 'aw-bronze-saas',
      wide: false,
      tier: 'bronze',
      title: 'CelebrateU! BRONZE — GCP SaaS Delivery',
      kicker: 'UKG · Growth Mindset & Agility',
      summary: 'Single-handedly delivered a feature on a new codebase on time to accelerate GCP SaaS movement.',
      pills: ['CelebrateU! Bronze', 'Growth Mindset'],
      points: [
        'Awarded for single-handedly delivering a feature on a brand-new codebase within timelines despite multiple challenges.',
        'Accelerated customer movement to the <strong>GCP SaaS Model</strong>, demonstrating agility and a Growth mindset.'
      ]
    },
    {
      id: 'aw-aiart',
      wide: false,
      tier: 'bronze',
      title: '3rd Place — AI Art Competition',
      kicker: 'UKG 48 Hours · Apr 2023',
      summary: '3rd Place in the individual AI Art competition judged by the Google AI Innovation Team.',
      pills: ['3rd Place · Individual', 'Google AI Team Judged'],
      points: [
        'Secured <strong>3rd Place</strong> in the "AI Art Competition" for individuals at UKG 48 Hours (Apr 2023).',
        'Judged directly by the <strong>Google AI Innovation Team</strong>.'
      ]
    },
    {
      id: 'aw-workspaces',
      wide: false,
      tier: 'bronze',
      title: '3rd Place — Reimagined Workspaces',
      kicker: 'UKG 48 Hours · Jan 2023',
      summary: '3rd Place in the team hackathon for developing a project on Reimagined Workspaces.',
      pills: ['3rd Place · Team', 'Reimagined Workspaces'],
      points: [
        'Secured <strong>3rd Place</strong> for developing a project on <strong>Reimagined Workspaces</strong> in the January 2023 UKG 48 Hours Team event.'
      ]
    },
    {
      id: 'aw-sih',
      wide: false,
      tier: 'bronze',
      title: 'Smart India Hackathon — Software Edition Finals',
      kicker: 'AICTE National Event · 2018',
      summary: 'National finalist in the annual Smart India Hackathon Software Edition organized by AICTE.',
      pills: ['National Finalist', 'AICTE 2018'],
      points: [
        'Selected as a national finalist in the <strong>Smart India Hackathon, Software Edition Finals (2018)</strong>—an annual national competition held by <strong>AICTE</strong>.'
      ]
    }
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
     1. Time-Based Dark Mode + Segmented Theme Switcher
     ------------------------------------------------------- */
  const themeOptBtns = document.querySelectorAll('.theme-opt[data-theme-value]');

  function getTimeBasedTheme() {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6 ? 'dark' : 'light';
  }

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute('data-theme', theme);
    themeOptBtns.forEach((btn) => {
      const active = btn.dataset.themeValue === theme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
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

    themeOptBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.themeValue;
        if (target === 'light' || target === 'dark') {
          applyTheme(target, true);
        }
      });
    });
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
    if (typeof syncPersonalConsole === 'function') {
      syncPersonalConsole();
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
    const topSentinel = document.getElementById('top-sentinel');
    if (fab && topSentinel && 'IntersectionObserver' in window) {
      const topObs = new IntersectionObserver(
        (entries) => {
          fab.hidden = entries[0].isIntersecting;
        },
        { rootMargin: '360px 0px 0px 0px', threshold: 0 }
      );
      topObs.observe(topSentinel);
    }
  }

  /* -------------------------------------------------------
     4. Clickable GCP Cert Cards & Hero Interactions
     ------------------------------------------------------- */
  function initCertChips() {
    document.querySelectorAll('[data-cert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cert = CERT_DETAILS[btn.dataset.cert];
        if (cert) openModal(cert);
      });
    });
  }

  function initHeroInteractions() {
    // 1. Quick-jump domain pills activate the target Skills pillar tab
    document.querySelectorAll('.js-domain-jump').forEach((link) => {
      link.addEventListener('click', () => {
        const targetTab = link.dataset.jumpSkill;
        if (targetTab) activateSkillTab(targetTab);
      });
    });

    // 3. Smooth numeric count-ups on hero metrics
    const counters = Array.from(document.querySelectorAll('[data-count-to]'));
    if (!counters.length || prefersReducedMotion) return;

    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.countTo);
      if (Number.isNaN(target)) return;
      const decimals = parseInt(el.dataset.countDecimals || '0', 10);
      const prefix = el.dataset.countPrefix || '';
      const suffix = el.dataset.countSuffix || '';
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        }
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const counterObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((el) => counterObs.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* -------------------------------------------------------
     5. Interactive Skills Stage — Expandable Bento Stack
     ------------------------------------------------------- */
  const skillsStage = document.getElementById('skills-stage');
  const skillTabs = document.querySelectorAll('[data-skill-tab]');
  const skillJumpBtns = document.querySelectorAll('[data-skill-jump]');
  const toggleSkillsExpandBtn = document.getElementById('toggle-skills-expand');

  function syncSkillsExpandAll() {
    if (!toggleSkillsExpandBtn || !skillsStage) return;
    const cards = Array.from(skillsStage.querySelectorAll('.role-bento-card'));
    const allExpanded = cards.length > 0 && cards.every((c) => c.classList.contains('is-expanded'));
    toggleSkillsExpandBtn.setAttribute('aria-expanded', String(allExpanded));
    toggleSkillsExpandBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
  }

  function renderSkills(tabKey) {
    if (!skillsStage) return;
    const cardsData = SKILLS_DATA[tabKey] || SKILLS_DATA.backend;

    const cardsHtml = cardsData
      .map(
        (c, idx) => `
      <article class="role-bento-card ${c.span || 'is-wide'}" style="--i: ${idx}" data-card-id="${c.id}">
        <button type="button" class="role-bento-trigger" aria-expanded="false" aria-controls="panel-${c.id}">
          <div class="role-bento-top">
            <div class="role-bento-title-row">
              <span class="role-bento-icon" aria-hidden="true">${TECH_ICONS[c.icon] || TECH_ICONS.code}</span>
              <div>
                <span class="role-bento-kicker mono">${c.kicker}</span>
                <h3 class="role-bento-title">${c.title}</h3>
              </div>
            </div>
            <span class="role-bento-toggle" aria-hidden="true">${CHEVRON_SVG}</span>
          </div>
          <div class="role-bento-visual">${c.visual}</div>
          <p class="role-bento-summary">${c.summary}</p>
        </button>
        <div class="role-bento-collapse" id="panel-${c.id}">
          <div class="role-bento-collapse-inner">
            <div class="role-bento-details">
              <ul class="role-bento-points">
                ${c.points.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
              <div class="tech-chip-row">
                ${c.chips
                  .map(
                    (ch) => `
                  <span class="tech-chip">
                    ${TECH_ICONS[ch.icon] || TECH_ICONS.code}
                    <span>${ch.name}</span>
                  </span>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </article>`
      )
      .join('');

    skillsStage.innerHTML = `<div class="role-bento-grid is-animated">${cardsHtml}</div>`;

    skillsStage.querySelectorAll('.role-bento-card').forEach((card) => {
      const trigger = card.querySelector('.role-bento-trigger');
      if (trigger) {
        trigger.addEventListener('click', () => {
          setCardExpanded(card, !card.classList.contains('is-expanded'));
          syncSkillsExpandAll();
        });
      }
    });

    skillsStage.classList.add('is-visible');
    syncSkillsExpandAll();
  }

  function activateSkillTab(tabKey) {
    skillTabs.forEach((t) => {
      const active = t.dataset.skillTab === tabKey;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderSkills(tabKey);
  }

  function initSkills() {
    skillTabs.forEach((tab) => {
      tab.addEventListener('click', () => activateSkillTab(tab.dataset.skillTab));
    });

    skillJumpBtns.forEach((btn) => {
      btn.addEventListener('click', () => activateSkillTab(btn.dataset.skillJump));
    });

    if (toggleSkillsExpandBtn) {
      toggleSkillsExpandBtn.addEventListener('click', () => {
        if (!skillsStage) return;
        const cards = Array.from(skillsStage.querySelectorAll('.role-bento-card'));
        const shouldExpand = !cards.every((c) => c.classList.contains('is-expanded'));
        cards.forEach((c) => setCardExpanded(c, shouldExpand));
        syncSkillsExpandAll();
      });
    }

    renderSkills('backend');
  }

  /* -------------------------------------------------------
     6. Interactive Engineering Impact Hub (Chart + Bento)
     ------------------------------------------------------- */
  const impactChart = document.getElementById('impact-chart');
  const impactDetail = document.getElementById('impact-detail');
  const impactBento = document.getElementById('impact-bento');
  const impactFilters = document.querySelectorAll('[data-impact-filter]');
  const toggleImpactExpandBtn = document.getElementById('toggle-impact-expand');
  let currentImpactFilter = 'all';

  function renderImpactDetail(metric) {
    if (!impactDetail || !metric) return;
    const toneClass = metric.tone === 'emerald' ? 'is-emerald' : metric.tone === 'amber' ? 'is-amber' : '';
    impactDetail.innerHTML = `
      <div class="impact-detail-top">
        <span class="bento-kicker mono">${metric.role}</span>
        <span class="impact-bar-icon" aria-hidden="true">${TECH_ICONS[metric.icon] || TECH_ICONS.code}</span>
      </div>
      <div class="impact-detail-val mono ${toneClass}">${metric.value}</div>
      <h3 class="impact-detail-title">${metric.title}</h3>
      <p class="impact-detail-desc">${metric.desc}</p>
      <div class="tech-list">
        ${(metric.tags || []).map((t) => `<span class="tech-pill mono">${t}</span>`).join('')}
      </div>
    `;
  }

  function renderImpactChart() {
    if (!impactChart) return;
    const visibleMetrics = IMPACT_METRICS.filter(
      (m) => currentImpactFilter === 'all' || m.cat === currentImpactFilter
    );

    impactChart.innerHTML = visibleMetrics
      .map((m, idx) => {
        const barTone = m.tone === 'emerald' ? 'is-emerald' : m.tone === 'amber' ? 'is-amber' : 'is-accent';
        const valTone = m.tone === 'emerald' ? 'is-emerald' : m.tone === 'amber' ? 'is-amber' : '';
        return `
      <button type="button" class="impact-bar-btn ${idx === 0 ? 'is-active' : ''}" data-impact-id="${m.id}" role="listitem">
        <div class="impact-bar-head">
          <span class="impact-bar-label">
            <span class="impact-bar-icon" aria-hidden="true">${TECH_ICONS[m.icon] || TECH_ICONS.code}</span>
            <span>${m.label}</span>
          </span>
          <span class="impact-bar-val mono ${valTone}">${m.value}</span>
        </div>
        <div class="bar-track" aria-hidden="true">
          <div class="bar-fill ${barTone}" style="--target: ${m.barPct}%"></div>
        </div>
      </button>`;
      })
      .join('');

    const buttons = impactChart.querySelectorAll('.impact-bar-btn');
    buttons.forEach((btn) => {
      const activate = () => {
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        const metric = visibleMetrics.find((m) => m.id === btn.dataset.impactId);
        renderImpactDetail(metric);
      };
      btn.addEventListener('click', activate);
      btn.addEventListener('mouseenter', activate);
    });

    if (visibleMetrics.length) {
      renderImpactDetail(visibleMetrics[0]);
    }
  }

  function syncImpactExpandAll() {
    if (!toggleImpactExpandBtn || !impactBento) return;
    const cards = Array.from(impactBento.querySelectorAll('.role-bento-card'));
    const allExpanded = cards.length > 0 && cards.every((c) => c.classList.contains('is-expanded'));
    toggleImpactExpandBtn.setAttribute('aria-expanded', String(allExpanded));
    toggleImpactExpandBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
  }

  function renderImpactBento() {
    if (!impactBento) return;
    const cardsHtml = IMPACT_BENTO_CARDS.map(
      (c, idx) => `
      <article class="role-bento-card ${c.wide ? 'is-wide' : ''}" style="--i: ${idx}" data-card-id="${c.id}">
        <button type="button" class="role-bento-trigger" aria-expanded="false" aria-controls="panel-${c.id}">
          <div class="role-bento-top">
            <div class="role-bento-title-row">
              <span class="role-bento-icon" aria-hidden="true">${TECH_ICONS[c.icon] || TECH_ICONS.code}</span>
              <div>
                <span class="role-bento-kicker mono">${c.kicker}</span>
                <h3 class="role-bento-title">${c.title}</h3>
              </div>
            </div>
            <span class="role-bento-toggle" aria-hidden="true">${CHEVRON_SVG}</span>
          </div>
          <div class="role-bento-visual">${c.visual}</div>
          <p class="role-bento-summary">${c.summary}</p>
        </button>
        <div class="role-bento-collapse" id="panel-${c.id}">
          <div class="role-bento-collapse-inner">
            <div class="role-bento-details">
              <ul class="role-bento-points">
                ${c.points.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
              <div class="tech-list">
                ${c.tags.map((t) => `<span class="tech-pill mono">${t}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </article>`
    ).join('');

    impactBento.innerHTML = `<div class="role-bento-grid is-animated">${cardsHtml}</div>`;

    impactBento.querySelectorAll('.role-bento-card').forEach((card) => {
      const trigger = card.querySelector('.role-bento-trigger');
      if (trigger) {
        trigger.addEventListener('click', () => {
          setCardExpanded(card, !card.classList.contains('is-expanded'));
          syncImpactExpandAll();
        });
      }
    });

    syncImpactExpandAll();
  }

  function initImpactChart() {
    impactFilters.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentImpactFilter = btn.dataset.impactFilter || 'all';
        impactFilters.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderImpactChart();
      });
    });

    if (toggleImpactExpandBtn) {
      toggleImpactExpandBtn.addEventListener('click', () => {
        if (!impactBento) return;
        const cards = Array.from(impactBento.querySelectorAll('.role-bento-card'));
        const shouldExpand = !cards.every((c) => c.classList.contains('is-expanded'));
        cards.forEach((c) => setCardExpanded(c, shouldExpand));
        syncImpactExpandAll();
      });
    }

    renderImpactChart();
    renderImpactBento();
  }

  /* -------------------------------------------------------
     7. Experience — Expandable Bento Career Progression
     ------------------------------------------------------- */
  const roleStage = document.getElementById('role-stage');
  const roleSteps = document.querySelectorAll('[data-role]');
  const toggleRoleExpandBtn = document.getElementById('toggle-role-expand');
  const CHEVRON_SVG = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;

  function syncExpandAllButton() {
    if (!toggleRoleExpandBtn || !roleStage) return;
    const cards = Array.from(roleStage.querySelectorAll('.role-bento-card'));
    const allExpanded = cards.length > 0 && cards.every((c) => c.classList.contains('is-expanded'));
    toggleRoleExpandBtn.setAttribute('aria-expanded', String(allExpanded));
    toggleRoleExpandBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
  }

  function setCardExpanded(card, expanded) {
    card.classList.toggle('is-expanded', expanded);
    const trigger = card.querySelector('.role-bento-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', String(expanded));
  }

  function renderRole(roleKey) {
    if (!roleStage) return;
    const cardsData = ROLES_DATA[roleKey] || ROLES_DATA.lead;

    const cardsHtml = cardsData
      .map(
        (c, idx) => `
      <article class="role-bento-card ${c.wide ? 'is-wide' : ''}" style="--i: ${idx}" data-card-id="${c.id}">
        <button type="button" class="role-bento-trigger" aria-expanded="false" aria-controls="panel-${c.id}">
          <div class="role-bento-top">
            <div class="role-bento-title-row">
              <span class="role-bento-icon" aria-hidden="true">${TECH_ICONS[c.icon] || TECH_ICONS.code}</span>
              <div>
                <span class="role-bento-kicker mono">${c.kicker}</span>
                <h3 class="role-bento-title">${c.title}</h3>
              </div>
            </div>
            <span class="role-bento-toggle" aria-hidden="true">${CHEVRON_SVG}</span>
          </div>
          <div class="role-bento-visual">${c.visual}</div>
          <p class="role-bento-summary">${c.summary}</p>
        </button>
        <div class="role-bento-collapse" id="panel-${c.id}">
          <div class="role-bento-collapse-inner">
            <div class="role-bento-details">
              <ul class="role-bento-points">
                ${c.points.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
              <div class="tech-list">
                ${c.tags.map((t) => `<span class="tech-pill mono">${t}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </article>`
      )
      .join('');

    roleStage.innerHTML = `<div class="role-bento-grid">${cardsHtml}</div>`;

    const grid = roleStage.querySelector('.role-bento-grid');
    roleStage.querySelectorAll('.role-bento-card').forEach((card) => {
      const trigger = card.querySelector('.role-bento-trigger');
      if (trigger) {
        trigger.addEventListener('click', () => {
          const isOpen = card.classList.contains('is-expanded');
          setCardExpanded(card, !isOpen);
          syncExpandAllButton();
        });
      }
    });

    syncExpandAllButton();

    if (grid) {
      if (prefersReducedMotion) {
        grid.classList.add('is-animated');
      } else {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            grid.classList.add('is-animated');
          });
        });
      }
    }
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

    if (toggleRoleExpandBtn) {
      toggleRoleExpandBtn.addEventListener('click', () => {
        if (!roleStage) return;
        const cards = Array.from(roleStage.querySelectorAll('.role-bento-card'));
        const shouldExpand = !cards.every((c) => c.classList.contains('is-expanded'));
        cards.forEach((c) => setCardExpanded(c, shouldExpand));
        syncExpandAllButton();
      });
    }

    renderRole('lead');
  }

  /* -------------------------------------------------------
     8. Projects — Expandable Bento Showcase (All 12 Visible)
     ------------------------------------------------------- */
  const projectsGrid = document.getElementById('projects-grid');
  const projectFilters = document.querySelectorAll('[data-project-filter]');
  const toggleProjectsExpandBtn = document.getElementById('toggle-projects-expand');

  let currentProjectFilter = 'all';

  function syncProjectsExpandAll() {
    if (!toggleProjectsExpandBtn || !projectsGrid) return;
    const visibleCards = Array.from(projectsGrid.querySelectorAll('.role-bento-card:not([hidden])'));
    const allExpanded = visibleCards.length > 0 && visibleCards.every((c) => c.classList.contains('is-expanded'));
    toggleProjectsExpandBtn.setAttribute('aria-expanded', String(allExpanded));
    toggleProjectsExpandBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
  }

  function renderProjects() {
    if (!projectsGrid) return;
    let visIdx = 0;
    const cardsHtml = PROJECTS_DATA.map((p) => {
      const visible = currentProjectFilter === 'all' || p.cat === currentProjectFilter;
      const delayIdx = visible ? Math.min(visIdx++, 8) : 0;
      return `
        <article class="role-bento-card ${p.wide ? 'is-wide' : ''}" style="--i: ${delayIdx}" data-card-id="${p.id}" ${visible ? '' : 'hidden'}>
          <button type="button" class="role-bento-trigger" aria-expanded="false" aria-controls="panel-${p.id}">
            <div class="role-bento-top">
              <div class="role-bento-title-row">
                <span class="role-bento-icon" aria-hidden="true">${TECH_ICONS[p.icon] || TECH_ICONS.code}</span>
                <div>
                  <span class="role-bento-kicker mono">${p.meta}</span>
                  <h3 class="role-bento-title">${p.title}</h3>
                </div>
              </div>
              <span class="role-bento-toggle" aria-hidden="true">${CHEVRON_SVG}</span>
            </div>
            <div class="role-bento-visual">${p.visual}</div>
            <p class="role-bento-summary">${p.summary}</p>
          </button>
          <div class="role-bento-collapse" id="panel-${p.id}">
            <div class="role-bento-collapse-inner">
              <div class="role-bento-details">
                <ul class="role-bento-points">
                  ${p.points.map((pt) => `<li>${pt}</li>`).join('')}
                </ul>
                <div class="tech-list">
                  ${p.tech.map((t) => `<span class="tech-pill mono">${t}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');

    projectsGrid.innerHTML = `<div class="role-bento-grid is-animated">${cardsHtml}</div>`;

    projectsGrid.querySelectorAll('.role-bento-card').forEach((card) => {
      const trigger = card.querySelector('.role-bento-trigger');
      if (trigger) {
        trigger.addEventListener('click', () => {
          setCardExpanded(card, !card.classList.contains('is-expanded'));
          syncProjectsExpandAll();
        });
      }
    });

    syncProjectsExpandAll();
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

    if (toggleProjectsExpandBtn) {
      toggleProjectsExpandBtn.addEventListener('click', () => {
        if (!projectsGrid) return;
        const visibleCards = Array.from(projectsGrid.querySelectorAll('.role-bento-card:not([hidden])'));
        const shouldExpand = !visibleCards.every((c) => c.classList.contains('is-expanded'));
        visibleCards.forEach((c) => setCardExpanded(c, shouldExpand));
        syncProjectsExpandAll();
      });
    }

    renderProjects();
  }

  /* -------------------------------------------------------
     9. Awards — Expandable Bento Trophy Shelf
     ------------------------------------------------------- */
  const awardsGrid = document.getElementById('awards-grid');
  const awardFilters = document.querySelectorAll('[data-award-filter]');
  const toggleAwardsExpandBtn = document.getElementById('toggle-awards-expand');
  let currentAwardFilter = 'all';

  const MEDAL_SVG = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;

  function syncAwardsExpandAll() {
    if (!toggleAwardsExpandBtn || !awardsGrid) return;
    const visibleCards = Array.from(awardsGrid.querySelectorAll('.role-bento-card:not([hidden])'));
    const allExpanded = visibleCards.length > 0 && visibleCards.every((c) => c.classList.contains('is-expanded'));
    toggleAwardsExpandBtn.setAttribute('aria-expanded', String(allExpanded));
    toggleAwardsExpandBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
  }

  function renderAwards() {
    if (!awardsGrid) return;
    let visIdx = 0;
    const cardsHtml = AWARDS_DATA.map((a) => {
      const visible = currentAwardFilter === 'all' || a.tier === currentAwardFilter;
      const delayIdx = visible ? Math.min(visIdx++, 8) : 0;
      return `
        <article class="role-bento-card ${a.wide ? 'is-wide' : ''}" style="--i: ${delayIdx}" data-card-id="${a.id}" ${visible ? '' : 'hidden'}>
          <button type="button" class="role-bento-trigger" aria-expanded="false" aria-controls="panel-${a.id}">
            <div class="role-bento-top">
              <div class="role-bento-title-row">
                <span class="medal-badge is-${a.tier}" aria-hidden="true">${MEDAL_SVG}</span>
                <div>
                  <span class="role-bento-kicker mono">${a.kicker}</span>
                  <h3 class="role-bento-title">${a.title}</h3>
                </div>
              </div>
              <span class="role-bento-toggle" aria-hidden="true">${CHEVRON_SVG}</span>
            </div>
            <div class="role-bento-visual">
              <div class="rb-mini-pills">
                ${a.pills.map((pl, idx) => `<span class="${idx === 0 ? `tier-tag is-${a.tier}` : 'bento-pill'} mono">${pl}</span>`).join('')}
              </div>
            </div>
            <p class="role-bento-summary">${a.summary}</p>
          </button>
          <div class="role-bento-collapse" id="panel-${a.id}">
            <div class="role-bento-collapse-inner">
              <div class="role-bento-details">
                <ul class="role-bento-points">
                  ${a.points.map((pt) => `<li>${pt}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');

    awardsGrid.innerHTML = `<div class="role-bento-grid is-animated">${cardsHtml}</div>`;

    awardsGrid.querySelectorAll('.role-bento-card').forEach((card) => {
      const trigger = card.querySelector('.role-bento-trigger');
      if (trigger) {
        trigger.addEventListener('click', () => {
          setCardExpanded(card, !card.classList.contains('is-expanded'));
          syncAwardsExpandAll();
        });
      }
    });

    syncAwardsExpandAll();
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

    if (toggleAwardsExpandBtn) {
      toggleAwardsExpandBtn.addEventListener('click', () => {
        if (!awardsGrid) return;
        const visibleCards = Array.from(awardsGrid.querySelectorAll('.role-bento-card:not([hidden])'));
        const shouldExpand = !visibleCards.every((c) => c.classList.contains('is-expanded'));
        visibleCards.forEach((c) => setCardExpanded(c, shouldExpand));
        syncAwardsExpandAll();
      });
    }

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

    const subnavShell = document.getElementById('subnav-shell');
    const subnavNav = document.getElementById('subnav-nav');
    const prevBtn = document.getElementById('subnav-prev');
    const nextBtn = document.getElementById('subnav-next');

    const sectionMap = new Map();
    links.forEach((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const section = id ? document.getElementById(id) : null;
      if (section) sectionMap.set(section, link);
    });

    const scrollLinkIntoSubnav = (targetLink) => {
      if (!targetLink || !subnavNav) return;
      if (subnavNav.scrollWidth <= subnavNav.clientWidth + 2) return;
      const linkLeft = targetLink.offsetLeft;
      const linkRight = linkLeft + targetLink.offsetWidth;
      const viewLeft = subnavNav.scrollLeft;
      const viewRight = viewLeft + subnavNav.clientWidth;
      const pad = 34;
      if (linkLeft < viewLeft + pad || linkRight > viewRight - pad) {
        const centered = linkLeft - (subnavNav.clientWidth - targetLink.offsetWidth) / 2;
        subnavNav.scrollTo({
          left: Math.max(0, centered),
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }
    };

    const setCurrentLink = (targetLink) => {
      links.forEach((l) => l.classList.toggle('is-current', l === targetLink));
      if (targetLink) scrollLinkIntoSubnav(targetLink);
    };

    const overviewLink = links.find((l) => l.getAttribute('href') === '#overview') || links[0];
    const contactLink = links.find((l) => l.getAttribute('href') === '#contact') || links[links.length - 1];
    let atBottom = false;

    // Highlight immediately on subnav click and clear pointer focus so it doesn't linger on scroll
    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        setCurrentLink(link);
        if (e.detail > 0) link.blur();
      });
    });

    // Tappable left/right scroll buttons for overflowing mobile subnav
    if (subnavNav && prevBtn && nextBtn) {
      const nudgeSubnav = (dir) => {
        const step = Math.max(140, Math.round(subnavNav.clientWidth * 0.65));
        subnavNav.scrollBy({
          left: dir * step,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      };
      prevBtn.addEventListener('click', () => nudgeSubnav(-1));
      nextBtn.addEventListener('click', () => nudgeSubnav(1));
    }

    if (!('IntersectionObserver' in window)) return;

    // Zero-scroll-listener edge fade detection on first & last subnav items
    if (subnavShell && subnavNav && links.length > 1) {
      const firstLink = links[0];
      const lastLink = links[links.length - 1];
      const edgeObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === firstLink) {
              subnavShell.classList.toggle('has-left-fade', !entry.isIntersecting);
            } else if (entry.target === lastLink) {
              subnavShell.classList.toggle('has-right-fade', !entry.isIntersecting);
            }
          });
        },
        { root: subnavNav, threshold: 0.98 }
      );
      edgeObs.observe(firstLink);
      edgeObs.observe(lastLink);
    }

    // Zero-reflow bottom sentinel to highlight Contact at footer
    const bottomSentinel = document.getElementById('page-bottom-sentinel');
    if (bottomSentinel) {
      const bottomObs = new IntersectionObserver(
        (entries) => {
          atBottom = entries[0].isIntersecting;
          if (atBottom) setCurrentLink(contactLink);
        },
        { rootMargin: '0px 0px 40px 0px', threshold: 0 }
      );
      bottomObs.observe(bottomSentinel);
    }

    // Zero-reflow top sentinel to highlight Overview when back at hero
    const topSentinel = document.getElementById('top-sentinel');
    if (topSentinel) {
      const topClearObs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !atBottom) {
            setCurrentLink(overviewLink);
          }
        },
        { rootMargin: '120px 0px 0px 0px', threshold: 0 }
      );
      topClearObs.observe(topSentinel);
    }

    const spy = new IntersectionObserver(
      (entries) => {
        if (atBottom) {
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

  /* -------------------------------------------------------
     11. One-Click Copy Email + Toast Notification
     ------------------------------------------------------- */
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-shown'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-shown');
      setTimeout(() => {
        if (!toast.classList.contains('is-shown')) toast.hidden = true;
      }, 280);
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  function initCopyEmail() {
    document.querySelectorAll('.js-copy-email').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const email = btn.dataset.email || 'jaiswalharshit98@gmail.com';
        const copyIcon = btn.querySelector('.icon-copy');
        const copiedIcon = btn.querySelector('.icon-copied');
        const label = btn.querySelector('.copy-label');
        const origText = label ? label.textContent : '';

        try {
          await copyText(email);
          btn.classList.add('is-copied');
          if (copyIcon) copyIcon.hidden = true;
          if (copiedIcon) copiedIcon.hidden = false;
          if (label) label.textContent = 'Copied!';
          showToast(`Email copied: ${email}`);

          setTimeout(() => {
            btn.classList.remove('is-copied');
            if (copyIcon) copyIcon.hidden = false;
            if (copiedIcon) copiedIcon.hidden = true;
            if (label) label.textContent = origText;
          }, 2000);
        } catch (_) {
          window.location.href = `mailto:${email}`;
        }
      });
    });
  }

  /* -------------------------------------------------------
     12. WAI-ARIA Keyboard Navigation for All Tablists
     ------------------------------------------------------- */
  function initTablistKeyboardNav() {
    document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
      const getTabs = () => Array.from(tablist.querySelectorAll('[role="tab"]'));

      const syncTabIndex = () => {
        const tabs = getTabs();
        tabs.forEach((t) => {
          t.setAttribute('tabindex', t.getAttribute('aria-selected') === 'true' ? '0' : '-1');
        });
      };

      tablist.addEventListener('click', () => requestAnimationFrame(syncTabIndex));

      tablist.addEventListener('keydown', (e) => {
        const tabs = getTabs();
        if (!tabs.length) return;
        const currentIdx = tabs.indexOf(document.activeElement);
        if (currentIdx === -1) return;

        let nextIdx = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          nextIdx = (currentIdx + 1) % tabs.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          nextIdx = 0;
        } else if (e.key === 'End') {
          nextIdx = tabs.length - 1;
        } else {
          return;
        }

        e.preventDefault();
        tabs[nextIdx].click();
        tabs[nextIdx].focus();
        syncTabIndex();
      });

      syncTabIndex();
    });
  }

  /* -------------------------------------------------------
     13. Interactive Personal Page Sneak-Peek Console (Auto-Loop)
     ------------------------------------------------------- */
  let syncPersonalConsole = null;

  function initPersonalConsole() {
    const outputEl = document.getElementById('console-output');
    const counterEl = document.getElementById('console-counter');
    const shuffleBtn = document.getElementById('personal-shuffle-btn');
    const consoleCard = outputEl ? outputEl.closest('.personal-console') : null;
    if (!outputEl || !shuffleBtn || !consoleCard) return;

    const DURATION = 3800;
    const lines = [
      'initializing_fun_mode.sh --video-games --late-night-snacks',
      'loading curated_rabbit_holes.json ... [42 tabs open]',
      'deploying meeting_free_zone --uptime=100%',
      'brewing weekend_playlist.mix --vibes=immaculate',
      'packing visual_detours.gallery ... almost ready!'
    ];

    consoleCard.style.setProperty('--console-duration', `${DURATION}ms`);

    let idx = 0;
    let timerId = null;
    let swapTimerId = null;
    let rafA = null;
    let rafB = null;
    let startTime = 0;
    let remaining = DURATION;
    let isPaused = false;
    let isRunning = false;

    const isPersonalVisible = () =>
      !prefersReducedMotion &&
      Boolean(viewPersonal) &&
      !viewPersonal.hidden &&
      !document.hidden;

    const clearPendingRafs = () => {
      if (rafA) cancelAnimationFrame(rafA);
      if (rafB) cancelAnimationFrame(rafB);
      rafA = null;
      rafB = null;
    };

    const restartProgressBar = () => {
      clearPendingRafs();
      consoleCard.classList.remove('is-running', 'is-paused');
      // Double-rAF restarts CSS animation cleanly without forcing synchronous layout reflow
      rafA = requestAnimationFrame(() => {
        rafB = requestAnimationFrame(() => {
          if (isRunning && !isPaused) {
            consoleCard.classList.add('is-running');
          }
        });
      });
    };

    const scheduleNext = (delay) => {
      clearTimeout(timerId);
      startTime = performance.now();
      remaining = delay;
      timerId = setTimeout(() => {
        showLine(idx + 1);
      }, delay);
    };

    const stopLoop = () => {
      isRunning = false;
      isPaused = false;
      clearTimeout(timerId);
      clearPendingRafs();
      consoleCard.classList.remove('is-running', 'is-paused');
    };

    const startLoop = () => {
      if (!isPersonalVisible()) {
        stopLoop();
        return;
      }
      isRunning = true;
      isPaused = false;
      restartProgressBar();
      scheduleNext(DURATION);
    };

    const pauseLoop = () => {
      if (!isRunning || isPaused) return;
      isPaused = true;
      clearTimeout(timerId);
      remaining = Math.max(250, remaining - (performance.now() - startTime));
      consoleCard.classList.add('is-paused');
    };

    const resumeLoop = () => {
      if (!isRunning || !isPaused) return;
      isPaused = false;
      consoleCard.classList.remove('is-paused');
      if (isPersonalVisible()) {
        scheduleNext(remaining);
      } else {
        stopLoop();
      }
    };

    const updateCounter = () => {
      if (counterEl) {
        counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(lines.length).padStart(2, '0')}`;
      }
    };

    const showLine = (i) => {
      idx = i % lines.length;
      clearTimeout(swapTimerId);

      if (prefersReducedMotion) {
        outputEl.textContent = lines[idx];
        updateCounter();
        return;
      }

      outputEl.classList.add('is-swapping');
      swapTimerId = setTimeout(() => {
        outputEl.textContent = lines[idx];
        updateCounter();
        outputEl.classList.remove('is-swapping');
      }, 150);

      if (isPersonalVisible()) {
        startLoop();
      }
    };

    shuffleBtn.addEventListener('click', () => showLine(idx + 1));

    consoleCard.addEventListener('mouseenter', pauseLoop);
    consoleCard.addEventListener('mouseleave', resumeLoop);
    consoleCard.addEventListener('focusin', pauseLoop);
    consoleCard.addEventListener('focusout', resumeLoop);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopLoop();
      } else if (isPersonalVisible()) {
        startLoop();
      }
    });

    syncPersonalConsole = () => {
      if (isPersonalVisible()) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    syncPersonalConsole();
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
    initHeroInteractions();
    initSkills();
    initImpactChart();
    initExperience();
    initProjects();
    initAwards();
    initScrollReveal();
    initSubnavSpy();
    initCopyEmail();
    initTablistKeyboardNav();
    initPersonalConsole();
    initMisc();
  });
})();
