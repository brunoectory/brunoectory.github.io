export type Locale = 'pt' | 'en';

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface StackGroup {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

export interface PortfolioCopy {
  nav: {
    about: string;
    projects: string;
    stack: string;
    experience: string;
    contact: string;
  };
  hero: {
    availability: string;
    role: string;
    headline: string;
    summary: string;
    ctaProjects: string;
    ctaContact: string;
    pillars: Array<{ title: string; subtitle: string }>;
  };
  sections: {
    projectsTitle: string;
    projectsSubtitle: string;
    codeButton: string;
    liveButton: string;
    privateCaseLabel: string;
    stackTitle: string;
    stackSubtitle: string;
    experienceTitle: string;
    educationTitle: string;
    contactTitle: string;
    contactSubtitle: string;
    footerNote: string;
  };
  projects: ProjectItem[];
  stackGroups: StackGroup[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

export const SOCIAL_LINKS = {
  github: 'https://github.com/brunoectory',
  linkedin: 'https://www.linkedin.com/in/bruno-ectory',
  email: 'brunoectoryy@gmail.com',
  whatsapp: 'https://wa.me/5515991878527',
  phoneDisplay: '+55 (15) 99187-8527',
  location: 'Sorocaba, SP — Brasil',
};

export const PORTFOLIO_COPY: Record<Locale, PortfolioCopy> = {
  pt: {
    nav: {
      about: 'Sobre',
      projects: 'Projetos',
      stack: 'Stack',
      experience: 'Experiência',
      contact: 'Contato',
    },
    hero: {
      availability: 'Disponível para novos desafios Full Stack',
      role: 'Desenvolvedor Full Stack',
      headline:
        'Construindo sistemas escaláveis, microsserviços e plataformas em tempo real.',
      summary:
        'Atuo de ponta a ponta no ciclo de engenharia de software — da modelagem de dados, APIs REST/WebSockets e mensageria com Redis até interfaces modernas em React e TypeScript, com foco em código limpo, testes automatizados e estabilidade em produção.',
      ctaProjects: 'Ver Projetos',
      ctaContact: 'Entrar em Contato',
      pillars: [
        {
          title: 'Microsserviços & Escala',
          subtitle: 'Node.js, Docker, Redis Pub/Sub e arquitetura modular',
        },
        {
          title: 'Tempo Real & Omnichannel',
          subtitle: 'Socket.IO, WebChat, WhatsApp e alta concorrência',
        },
        {
          title: 'Qualidade & Entrega',
          subtitle: 'TypeScript, testes (Jest/Vitest) e CI/CD automatizado',
        },
      ],
    },
    sections: {
      projectsTitle: 'Projetos em Destaque',
      projectsSubtitle:
        'Sistemas reais e repositórios públicos que demonstram arquitetura, testes automatizados e execução de ponta a ponta.',
      codeButton: 'Ver Código',
      liveButton: 'Testar ao Vivo',
      privateCaseLabel: 'Case Corporativo em Produção',
      stackTitle: 'Stack & Competências Técnicas',
      stackSubtitle:
        'Tecnologias utilizadas no dia a dia para projetar, testar e operar aplicações distribuídas.',
      experienceTitle: 'Experiência Profissional',
      educationTitle: 'Formação & Certificações',
      contactTitle: 'Vamos conversar?',
      contactSubtitle:
        'Aberto a oportunidades como Desenvolvedor Full Stack, projetos desafiadores e troca técnica sobre arquitetura e tempo real.',
      footerNote: 'Desenvolvido com React, TypeScript e Tailwind CSS.',
    },
    projects: [
      {
        id: 'realtime-messaging-hub',
        title: 'Realtime Messaging Hub',
        badge: 'Open Source • Backend',
        description:
          'Microsserviço multitenant de mensageria em tempo real com API REST, WebSockets (Socket.IO) e barramento Redis Pub/Sub para escalabilidade horizontal entre múltiplas instâncias.',
        highlights: [
          'Isolamento rigoroso por tenant e sala (tenant:{id}:room:{id})',
          'Inversão de dependência (RedisPubSubEventBus + InMemoryEventBus)',
          'Docker multi-stage, testes unitários/integração (Jest) e GitHub Actions CI',
        ],
        stack: ['Node.js', 'TypeScript', 'Socket.IO', 'Redis', 'Docker', 'Jest'],
        githubUrl: 'https://github.com/brunoectory/realtime-messaging-hub',
      },
      {
        id: 'realtime-service-desk-ui',
        title: 'Realtime Service Desk UI',
        badge: 'Open Source • Full Stack UI',
        description:
          'Painel omnichannel de atendimento em tempo real conectado via Socket.IO ao Realtime Messaging Hub, com alternância de tenants, filtros por canal, KPIs ao vivo e Modo Demo interativo.',
        highlights: [
          'Integração ao vivo via WebSockets com o Messaging Hub + Redis na VPS',
          'Interface responsiva com seletor de tenant, SLA por fila e indicador de digitação',
          'Testes automatizados (Vitest + Testing Library), Nginx em Docker e CI',
        ],
        stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Socket.IO', 'Vitest'],
        githubUrl: 'https://github.com/brunoectory/realtime-service-desk-ui',
        liveUrl: 'http://38.246.88.79:8080',
      },
      {
        id: 'lia-service-desk',
        title: 'LIA Service Desk (Grupo Oc)',
        badge: 'Produção • Arquitetura',
        description:
          'Evolução contínua de plataforma multitenant de atendimento ao cliente, suporte operacional, chat corporativo interno, bots conversacionais e gateways multicanal.',
        highlights: [
          'Microsserviços independentes com Docker, Node.js e Redis para eventos em tempo real',
          'Gateways de mensageria com WhatsApp (Baileys), WebChat dedicado e Socket.IO',
          'Otimização de consultas em MongoDB/PostgreSQL e suítes Jest de regressão zero',
        ],
        stack: ['Node.js', 'React', 'Docker', 'MongoDB', 'PostgreSQL', 'Redis'],
      },
      {
        id: 'jarvis-drive',
        title: 'J.A.R.V.I.S Drive',
        badge: 'Produto Proprietário • Mobile & IA',
        description:
          'Assistente de voz nativo para Android focado em segurança no trânsito: lê e responde WhatsApp com a tela bloqueada, cruza convites com a agenda local e executa comandos proativos.',
        highlights: [
          'App Android (Kotlin + Jetpack Compose) com wake-word offline via Vosk PT-BR e HUD animada',
          'Backend Node.js 22 + TypeScript + Docker com Google Gemini API (e fallback) + Baileys',
          'Fila FIFO com watchdog de 90s, confirmação em 3 estados, testes Jest/JUnit e CI',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'Vosk', 'Node.js', 'Gemini API', 'Docker'],
        githubUrl: 'https://github.com/brunoectory/jarvis-drive-showcase',
      },
      {
        id: 'compara-precos-ja',
        title: 'Compara Preços Já',
        badge: 'Produção • Full Stack & IA',
        description:
          'Comparador de ofertas em produção com +109 mil produtos indexados em SQLite FTS5, alertas de preço no WhatsApp, painel administrativo PWA e observabilidade 24/7 via Telegram.',
        highlights: [
          'Busca full-text instantânea (SQLite WAL + FTS5) e ranqueamento inteligente anti-acessório',
          'Análise automatizada de ofertas com Google Gemini API + fallback heurístico local',
          'Nginx + Cloudflare, conformidade LGPD e monitoramento em tempo real na VPS',
        ],
        stack: ['Node.js', 'SQLite FTS5', 'Gemini API', 'Baileys', 'PWA', 'Nginx'],
        githubUrl: 'https://github.com/brunoectory/comparaprecosja-showcase',
        liveUrl: 'https://comparaprecosja.com.br',
      },
      {
        id: 'dev-alerta',
        title: 'DevAlerta',
        badge: 'SaaS • Observabilidade & SDK',
        description:
          'Serviço SaaS para monitoramento de uptime, webhooks de deploy do GitHub Actions e picos de erro 500, com alertas diretos no WhatsApp via número central e SDK próprio (devalerta-node).',
        highlights: [
          'Worker anti-falso-positivo (3 falhas consecutivas) e verificação OTP de 6 dígitos',
          'SDK Node.js (devalerta-node) para captura de picos de erro 500 em aplicações cliente',
          'Painel React 18 + Vite + Tailwind com proxy Nginx, backend Node.js 22 + Jest em Docker',
        ],
        stack: ['Node.js', 'TypeScript', 'React', 'Baileys', 'Docker', 'Jest'],
        githubUrl: 'https://github.com/brunoectory/dev-alerta-showcase',
      },
    ],
    stackGroups: [
      {
        title: 'Backend & Tempo Real',
        items: ['Node.js', 'TypeScript', 'Express', 'Python', 'Directus', 'Socket.IO', 'APIs RESTful', 'Microsserviços'],
      },
      {
        title: 'Frontend & Mobile',
        items: ['React.js', 'Angular 20 (SSR)', 'React Native / Expo', 'TypeScript', 'Tailwind CSS', 'Vite', 'Kotlin', 'Jetpack Compose'],
      },
      {
        title: 'IA, Mensageria & Bancos',
        items: ['OpenAI / GPT & RAG', 'Google Gemini API', 'Vosk (STT offline)', 'WhatsApp Cloud / Evolution API', 'MongoDB', 'PostgreSQL', 'SQLite (FTS5)', 'Redis (Pub/Sub)'],
      },
      {
        title: 'DevOps & Qualidade',
        items: ['Docker & Compose', 'Traefik / Nginx', 'Linux', 'GitHub Actions (CI/CD)', 'Jest, Vitest & JUnit'],
      },
    ],
    experience: [
      {
        role: 'Desenvolvedor Full Stack',
        company: 'Grupo Oc — Nós Somos Pessoas',
        period: 'Fev 2025 — Atual',
        location: 'Sorocaba, SP',
        bullets: [
          'LIA Service Desk: desenvolvimento de plataforma multitenant em Node.js, TypeScript, React, Socket.IO, Redis, PostgreSQL e MongoDB em microsserviços Docker.',
          'OcHub: atuação em módulos Angular 20 (SSR) com API Node.js/Express e Directus (CRM, marketing, agentes de IA com RAG local e integrações Google).',
          'Belle Bot: plataforma de e-commerce com chatbot WhatsApp (React, Node.js/Express, MongoDB, Redis, Socket.IO, JWT/Google OAuth e deploy Docker + Traefik/SSL).',
          'OcZap: aplicativo mobile em React Native/Expo (TypeScript) integrado à LIA via API WebChat e Socket.IO em tempo real.',
          'Integrações com WhatsApp (Cloud API, Evolution API e Baileys), Telegram, gateways de pagamento, OpenAI/GPT e desenvolvimento Android nativo em Kotlin + Jetpack Compose.',
        ],
      },
    ],
    education: [
      {
        degree: 'Pós-graduação em Inteligência Artificial e Machine Learning',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: '2026 — 2027',
        status: 'Em andamento',
      },
      {
        degree: 'Bacharelado em Engenharia da Computação',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: '2026 — 2027',
        status: 'Em andamento',
      },
      {
        degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: '2023 — 2025',
        status: 'Concluído',
      },
      {
        degree: 'Processamento de Linguagem Natural: Python e Representação Vetorial (40h)',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: 'Dez 2026',
        status: 'Certificado',
      },
      {
        degree: 'Curso Web Frontend: Fundamentos HTML, CSS e JS + 10 Projetos (131,5h)',
        institution: 'Udemy — Daniel Tapias Morales / Serliv',
        period: 'Mai 2025',
        status: 'Certificado',
      },
      {
        degree: 'Extensão em Engenharia do Conhecimento (40h)',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: 'Out 2026',
        status: 'Certificado',
      },
    ],
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      stack: 'Stack',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      availability: 'Open to Full Stack opportunities',
      role: 'Full Stack Software Engineer',
      headline:
        'Building scalable systems, microservices, and real-time communication platforms.',
      summary:
        'End-to-end software engineer focused on data modeling, REST/WebSocket APIs, Redis Pub/Sub event distribution, and responsive React + TypeScript interfaces — prioritizing clean code, automated testing, and production reliability.',
      ctaProjects: 'View Projects',
      ctaContact: 'Get in Touch',
      pillars: [
        {
          title: 'Microservices & Scale',
          subtitle: 'Node.js, Docker, Redis Pub/Sub, and modular design',
        },
        {
          title: 'Real-Time & Omnichannel',
          subtitle: 'Socket.IO, WebChat, WhatsApp, and high concurrency',
        },
        {
          title: 'Quality & Delivery',
          subtitle: 'TypeScript, automated tests (Jest/Vitest), and CI/CD',
        },
      ],
    },
    sections: {
      projectsTitle: 'Featured Projects',
      projectsSubtitle:
        'Production work and open-source repositories showcasing system architecture, automated tests, and full-stack delivery.',
      codeButton: 'Source Code',
      liveButton: 'Live Demo',
      privateCaseLabel: 'Production Enterprise Case',
      stackTitle: 'Tech Stack & Skills',
      stackSubtitle:
        'Core technologies used daily to design, test, and operate distributed applications.',
      experienceTitle: 'Professional Experience',
      educationTitle: 'Education & Certifications',
      contactTitle: "Let's connect?",
      contactSubtitle:
        'Open to Full Stack Software Engineer roles, challenging architecture projects, and technical discussions.',
      footerNote: 'Built with React, TypeScript, and Tailwind CSS.',
    },
    projects: [
      {
        id: 'realtime-messaging-hub',
        title: 'Realtime Messaging Hub',
        badge: 'Open Source • Backend',
        description:
          'Multitenant real-time messaging microservice combining Express REST API, Socket.IO WebSockets, and Redis Pub/Sub for horizontal scaling across multiple Node.js instances.',
        highlights: [
          'Strict tenant & room isolation (tenant:{id}:room:{id})',
          'Dependency inversion (RedisPubSubEventBus + InMemoryEventBus)',
          'Multi-stage Docker image, Jest unit/integration suites, and GitHub Actions CI',
        ],
        stack: ['Node.js', 'TypeScript', 'Socket.IO', 'Redis', 'Docker', 'Jest'],
        githubUrl: 'https://github.com/brunoectory/realtime-messaging-hub',
      },
      {
        id: 'realtime-service-desk-ui',
        title: 'Realtime Service Desk UI',
        badge: 'Open Source • Full Stack UI',
        description:
          'Omnichannel real-time service desk interface connected via Socket.IO to Realtime Messaging Hub, featuring tenant switching, channel filters, live KPIs, and an interactive Demo Mode.',
        highlights: [
          'Live WebSocket integration with Messaging Hub + Redis running on VPS',
          'Responsive UI with tenant isolation, queue SLAs, and typing indicators',
          'Automated Vitest + Testing Library suite, Docker Nginx build, and CI',
        ],
        stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Socket.IO', 'Vitest'],
        githubUrl: 'https://github.com/brunoectory/realtime-service-desk-ui',
        liveUrl: 'http://38.246.88.79:8080',
      },
      {
        id: 'lia-service-desk',
        title: 'LIA Service Desk (Grupo Oc)',
        badge: 'Production • Architecture',
        description:
          'Continuous development of a multitenant customer support platform, corporate internal chat, conversational bots, and omnichannel messaging gateways.',
        highlights: [
          'Independent microservices using Docker, Node.js, and Redis for real-time events',
          'Messaging gateways with WhatsApp (Baileys), dedicated WebChat, and Socket.IO',
          'MongoDB/PostgreSQL query optimization and Jest regression test suites',
        ],
        stack: ['Node.js', 'React', 'Docker', 'MongoDB', 'PostgreSQL', 'Redis'],
      },
      {
        id: 'jarvis-drive',
        title: 'J.A.R.V.I.S Drive',
        badge: 'Proprietary Product • Mobile & AI',
        description:
          'Native Android voice assistant built for safe driving: reads and replies to WhatsApp with the screen locked, cross-checks invites against the device calendar, and runs voice commands.',
        highlights: [
          'Android app (Kotlin + Jetpack Compose) with offline Vosk wake-word and reactive audio HUD',
          'Node.js 22 + TypeScript + Docker backend powered by Google Gemini API (with fallback) + Baileys',
          'FIFO queue with 90s watchdog, 3-state voice confirmation, Jest/JUnit suites, and CI',
        ],
        stack: ['Kotlin', 'Jetpack Compose', 'Vosk', 'Node.js', 'Gemini API', 'Docker'],
        githubUrl: 'https://github.com/brunoectory/jarvis-drive-showcase',
      },
      {
        id: 'compara-precos-ja',
        title: 'Compara Preços Já',
        badge: 'Production • Full Stack & AI',
        description:
          'Production price comparison platform indexing 109k+ products in SQLite FTS5, featuring WhatsApp price alerts, mobile PWA admin dashboard, and 24/7 Telegram observability.',
        highlights: [
          'Instant full-text search (SQLite WAL + FTS5) with smart anti-accessory ranking',
          'Automated deal analysis using Google Gemini API + local heuristic fallback',
          'Nginx + Cloudflare edge, LGPD compliance, and live VPS monitoring',
        ],
        stack: ['Node.js', 'SQLite FTS5', 'Gemini API', 'Baileys', 'PWA', 'Nginx'],
        githubUrl: 'https://github.com/brunoectory/comparaprecosja-showcase',
        liveUrl: 'https://comparaprecosja.com.br',
      },
      {
        id: 'dev-alerta',
        title: 'DevAlerta',
        badge: 'SaaS • Observability & SDK',
        description:
          'Lean SaaS for uptime monitoring, GitHub Actions deploy webhooks, and 500 error spikes — alerting developers directly on WhatsApp via a central number and custom Node.js SDK (devalerta-node).',
        highlights: [
          'Anti-false-positive uptime worker (3 consecutive failures) and 6-digit OTP verification',
          'Custom Node.js SDK (devalerta-node) to capture 500 error spikes in client applications',
          'React 18 + Vite + Tailwind dashboard behind Nginx proxy, Node.js 22 + Jest backend in Docker',
        ],
        stack: ['Node.js', 'TypeScript', 'React', 'Baileys', 'Docker', 'Jest'],
        githubUrl: 'https://github.com/brunoectory/dev-alerta-showcase',
      },
    ],
    stackGroups: [
      {
        title: 'Backend & Real-Time',
        items: ['Node.js', 'TypeScript', 'Express', 'Python', 'Directus', 'Socket.IO', 'RESTful APIs', 'Microservices'],
      },
      {
        title: 'Frontend & Mobile',
        items: ['React.js', 'Angular 20 (SSR)', 'React Native / Expo', 'TypeScript', 'Tailwind CSS', 'Vite', 'Kotlin', 'Jetpack Compose'],
      },
      {
        title: 'AI, Messaging & Databases',
        items: ['OpenAI / GPT & RAG', 'Google Gemini API', 'Vosk (Offline STT)', 'WhatsApp Cloud / Evolution API', 'MongoDB', 'PostgreSQL', 'SQLite (FTS5)', 'Redis (Pub/Sub)'],
      },
      {
        title: 'DevOps & Quality',
        items: ['Docker & Compose', 'Traefik / Nginx', 'Linux', 'GitHub Actions (CI/CD)', 'Jest, Vitest & JUnit'],
      },
    ],
    experience: [
      {
        role: 'Full Stack Developer',
        company: 'Grupo Oc — Nós Somos Pessoas',
        period: 'Feb 2025 — Present',
        location: 'Sorocaba, Brazil',
        bullets: [
          'LIA Service Desk: multitenant customer support platform built with Node.js, TypeScript, React, Socket.IO, Redis, PostgreSQL, and MongoDB on Docker microservices.',
          'OcHub: Angular 20 (SSR) modules backed by Node.js/Express and Directus (CRM, marketing, local RAG AI agents, and Google integrations).',
          'Belle Bot: e-commerce platform with WhatsApp chatbot (React, Node.js/Express, MongoDB, Redis, Socket.IO, JWT/Google OAuth, and Docker + Traefik/SSL).',
          'OcZap: React Native/Expo (TypeScript) mobile app integrated in real time with LIA via WebChat API and Socket.IO.',
          'Integrations with WhatsApp (Cloud API, Evolution API, Baileys), Telegram, payment gateways, OpenAI/GPT, and native Android development in Kotlin + Jetpack Compose.',
        ],
      },
    ],
    education: [
      {
        degree: 'Postgraduate Specialization in AI & Machine Learning',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: '2026 — 2027',
        status: 'In progress',
      },
      {
        degree: 'B.Sc. in Computer Engineering',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: '2026 — 2027',
        status: 'In progress',
      },
      {
        degree: 'Associate Degree in Systems Analysis & Development',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: '2023 — 2025',
        status: 'Completed',
      },
      {
        degree: 'Natural Language Processing: Python & Vector Representation (40h)',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: 'Dec 2026',
        status: 'Certified',
      },
      {
        degree: 'Web Frontend Course: HTML, CSS & JS Fundamentals + 10 Projects (131.5h)',
        institution: 'Udemy — Daniel Tapias Morales / Serliv',
        period: 'May 2025',
        status: 'Certified',
      },
      {
        degree: 'Knowledge Engineering Extension Course (40h)',
        institution: 'UNICIVE — Centro Universitário Cidade Verde',
        period: 'Oct 2026',
        status: 'Certified',
      },
    ],
  },
};
