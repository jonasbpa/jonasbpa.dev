export type Lang = 'en' | 'pt';

export const langs: Lang[] = ['en', 'pt'];

export const paths: Record<Lang, string> = { en: '/', pt: '/pt/' };

export const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };

export const links = {
  name: 'Jonas Berchol',
  email: 'jbpa28@gmail.com',
  github: 'https://github.com/jonasbpa',
  linkedin: 'https://www.linkedin.com/in/jonasbpa/',
  site: 'https://jonasbpa.dev',
  facilitu: 'https://github.com/jonasbpa/facilitu',
  facilituReleases: 'https://github.com/jonasbpa/facilitu/releases',
  orcaMessengerRelay: 'https://github.com/jonasbpa/orca-messenger-relay',
  orcaMessengerRelayRewrite: 'https://github.com/jonasbpa/orca-messenger-relay/pull/1',
  dbBackup: 'https://github.com/jonasbpa/db-backup',
  dbBackupImage: 'https://github.com/jonasbpa/db-backup/pull/1',
  jsonToPostgresql: 'https://github.com/jonasbpa/json-to-postgresql',
};

type Card = { title: string; body: string; tags: string[] };

export type Project = {
  name: string;
  kind: string;
  body: string;
  tags: string[];
  href?: string;
  status?: { label: string; href: string };
};

type Entry = { company: string; role: string; period: string; note: string };
type School = { school: string; degree: string; period: string };

export type Content = {
  meta: { title: string; description: string };
  nav: { services: string; work: string; products: string; experience: string; contact: string; switchLang: string };
  hero: {
    role: string;
    tagline: string;
    summary: string;
    availability: string;
    emailCta: string;
    meta: string;
    avatarAlt: string;
  };
  services: { label: string; title: string; lead: string; items: Card[] };
  work: { label: string; title: string; items: Project[] };
  products: { label: string; title: string; items: Project[] };
  experience: { label: string; title: string; items: Entry[]; educationLabel: string; education: School[] };
  contact: { label: string; title: string; lead: string; subject: string };
};

const tags = {
  backend: ['TypeScript', 'NestJS', '.NET', 'Node.js', 'Go', 'Rust', 'Python', 'Socket.IO', 'BullMQ', 'RabbitMQ'],
  frontend: ['React', 'Vite', 'TanStack', 'Redux', 'React Native', 'Expo'],
  messaging: ['WhatsApp Cloud API', 'Baileys', 'Whatsmeow', 'Telegram', 'Instagram', 'Webhooks'],
  infra: ['Docker', 'Docker Swarm', 'Kubernetes', 'k3s', 'GitHub Actions', 'AWS', 'Azure', 'Cloudflare'],
  data: ['PostgreSQL', 'MariaDB', 'MongoDB', 'Redis', 'Prisma', 'TypeORM'],
  desktop: ['C++', 'C#', 'Dear ImGui'],
  chatlabel: ['.NET', 'React', 'Node.js', 'Go', 'k3s', 'Redis'],
  rapid: ['NestJS', 'BullMQ', 'TypeORM', 'React', 'Kubernetes'],
  otimus: ['TypeScript', 'Node.js', 'REST'],
  facilitu: ['NestJS', 'React', 'Expo', 'PostgreSQL', 'AGPL-3.0-or-later'],
  relay: ['TypeScript', 'Rust', 'Go', 'Node.js'],
  backup: ['Docker', 'PostgreSQL', 'Redis', 'age', 'S3'],
  jsonPg: ['Bun', 'TypeScript', 'PostgreSQL'],
};

const en: Content = {
  meta: {
    title: 'Jonas Berchol · Full-stack engineer',
    description:
      'Full-stack engineer working with TypeScript, .NET, infrastructure and DevOps. Open to remote roles and freelance projects.',
  },
  nav: { services: 'Services', work: 'Work', products: 'Projects', experience: 'Experience', contact: 'Contact', switchLang: 'PT' },
  hero: {
    role: 'Full-stack engineer.',
    tagline: 'TypeScript, .NET, infrastructure and DevOps.',
    summary:
      'I build and run SaaS products end to end: APIs, real-time messaging, background queues, web and mobile frontends, and the Kubernetes clusters they run on. I have been writing code since I was nine, and I care about keeping it clean, tested and ready to scale.',
    availability: 'Open to remote roles and freelance projects',
    emailCta: 'Email me',
    meta: 'Curitiba, Brazil · UTC−3 · English and Portuguese',
    avatarAlt: 'Portrait of Jonas Berchol',
  },
  services: {
    label: '// services',
    title: 'Hire me for anything code',
    lead: 'Full-time role, contract or one-off project. If it runs on a server, a browser or a phone, I can build it, ship it and keep it running, or take over a legacy codebase and fix what is on fire.',
    items: [
      { title: 'Backend and APIs', body: 'REST and WebSocket APIs, background jobs and third-party integrations that hold up under load.', tags: tags.backend },
      { title: 'Web and mobile apps', body: 'Fast, maintainable frontends, from e-commerce and CRMs to internal dashboards and customer-facing products.', tags: tags.frontend },
      { title: 'Messaging and bots', body: 'WhatsApp, Telegram, Instagram and Facebook channels, omnichannel inboxes, chatbots and automations.', tags: tags.messaging },
      { title: 'Infrastructure and DevOps', body: 'Containers, clusters, CI/CD pipelines and cloud setups you can actually operate.', tags: tags.infra },
      { title: 'Data', body: 'Schema design, migrations, imports and query tuning across relational and document stores.', tags: tags.data },
      { title: 'Desktop and games', body: 'Native tools, overlays, game-server plugins and platform games for desktop and mobile, rooted in a technical degree in game programming.', tags: tags.desktop },
    ],
  },
  work: {
    label: '// selected work',
    title: 'Production systems',
    items: [
      {
        name: 'ChatLabel',
        kind: 'Omnichannel messaging SaaS · Hubcon',
        body: 'Hubcon’s large-scale, high-availability customer service platform. I work across the .NET backend, the React frontend, channel workers in Node.js and Go (WhatsApp, WhatsApp Cloud API, Telegram, Facebook, Infobip) and the Kubernetes infrastructure behind it.',
        tags: tags.chatlabel,
      },
      {
        name: 'Rapid',
        kind: 'Marketing platform',
        body: 'Monorepo with a NestJS REST and Socket.IO API, BullMQ workers with a Bull Board UI, a React SPA and a shared domain library. Deployed on Kubernetes with self-hosted GitHub Actions runners.',
        tags: tags.rapid,
      },
      {
        name: 'OtimusClinic API',
        kind: 'Healthcare integration',
        body: 'Integration API connecting the OtimusClinic platform to external services, rebuilt as a second version in TypeScript.',
        tags: tags.otimus,
      },
    ],
  },
  products: {
    label: '// personal projects',
    title: 'Open source and tools',
    items: [
      {
        name: 'Facilitu',
        kind: 'Household finance planner',
        status: { label: 'Releases on GHCR', href: links.facilituReleases },
        body: 'Self-hosted finance planner for Brazilian families to track spending, card bills and budgets together. Optional features include Pluggy Open Finance sync and an AI assistant.',
        tags: tags.facilitu,
        href: links.facilitu,
      },
      {
        name: 'orca-messenger-relay',
        kind: 'Messaging relay',
        status: { label: 'Rust rewrite PR', href: links.orcaMessengerRelayRewrite },
        body: 'Self-hosted relay for Telegram and WhatsApp between users and Orca bots. The current version uses NestJS and Go. A Rust rewrite is in progress with pluggable connectors, Go and Node.js examples, and Standard Webhooks signing.',
        tags: tags.relay,
        href: links.orcaMessengerRelay,
      },
      {
        name: 'db-backup',
        kind: 'Backup container',
        status: { label: 'Container PR', href: links.dbBackupImage },
        body: 'Container in development for age-encrypted PostgreSQL backups to S3-compatible storage such as Cloudflare R2. It supports optional Redis, file and S3 object backups, plus verification, retention, restore and Healthchecks.io alerts.',
        tags: tags.backup,
        href: links.dbBackup,
      },
      {
        name: 'json-to-postgresql',
        kind: 'Data import CLI',
        body: 'Imports JSON collections into PostgreSQL, auto-detecting column types and creating one table per collection.',
        tags: tags.jsonPg,
        href: links.jsonToPostgresql,
      },
    ],
  },
  experience: {
    label: '// experience',
    title: 'Where I have worked',
    items: [
      { company: 'Hubcon', role: 'Full-stack Developer', period: 'Apr 2022 – present', note: 'ChatLabel omnichannel SaaS, infrastructure and DevOps' },
      { company: 'Spannel Soluções Integradas', role: 'Full-stack Developer', period: 'Dec 2021 – present', note: 'Web platforms, marketing tools and integrations' },
      { company: 'Loupen', role: 'IT Support Analyst', period: 'Mar 2020 – May 2023', note: '' },
      { company: 'TI Solutions', role: 'IT Support Analyst', period: 'Apr 2020 – Dec 2020', note: '' },
    ],
    educationLabel: '// education',
    education: [
      { school: 'Federal University of Paraná (UFPR)', degree: 'Information Management (not completed)', period: '2020 – 2022' },
      { school: 'Federal Institute of Paraná (IFPR)', degree: 'Technical degree in Digital Game Programming', period: '2016 – 2019' },
    ],
  },
  contact: {
    label: '// contact',
    title: 'Have a role or a project in mind?',
    lead: 'Tell me what you are building. I usually reply within a day.',
    subject: 'Hello from jonasbpa.dev',
  },
};

const pt: Content = {
  meta: {
    title: 'Jonas Berchol · Engenheiro full-stack',
    description:
      'Engenheiro full-stack com TypeScript, .NET, infraestrutura e DevOps. Disponível para vagas remotas e projetos freelance.',
  },
  nav: { services: 'Serviços', work: 'Trabalhos', products: 'Projetos', experience: 'Experiência', contact: 'Contato', switchLang: 'EN' },
  hero: {
    role: 'Engenheiro full-stack.',
    tagline: 'TypeScript, .NET, infraestrutura e DevOps.',
    summary:
      'Construo e opero produtos SaaS de ponta a ponta: APIs, mensageria em tempo real, filas, frontends web e mobile e os clusters Kubernetes onde tudo roda. Programo desde os nove anos e me dedico a manter o código limpo, testado e pronto para escalar.',
    availability: 'Disponível para vagas remotas e projetos freelance',
    emailCta: 'Mande um e-mail',
    meta: 'Curitiba, Brasil · UTC−3 · Português e inglês',
    avatarAlt: 'Foto de Jonas Berchol',
  },
  services: {
    label: '// serviços',
    title: 'Me contrate para qualquer coisa de código',
    lead: 'Vaga CLT ou PJ, contrato ou projeto pontual. Se roda em servidor, navegador ou celular, eu construo, coloco no ar e mantenho funcionando, ou assumo um sistema legado e apago o incêndio.',
    items: [
      { title: 'Backend e APIs', body: 'APIs REST e WebSocket, jobs em segundo plano e integrações com terceiros que aguentam carga.', tags: tags.backend },
      { title: 'Apps web e mobile', body: 'Frontends rápidos e fáceis de manter, de e-commerce e CRMs a painéis internos e produtos para o cliente final.', tags: tags.frontend },
      { title: 'Mensageria e bots', body: 'Canais de WhatsApp, Telegram, Instagram e Facebook, atendimento omnichannel, chatbots e automações.', tags: tags.messaging },
      { title: 'Infraestrutura e DevOps', body: 'Containers, clusters, pipelines de CI/CD e ambientes em nuvem que dá para operar de verdade.', tags: tags.infra },
      { title: 'Dados', body: 'Modelagem, migrações, importações e otimização de consultas em bancos relacionais e de documentos.', tags: tags.data },
      { title: 'Desktop e jogos', body: 'Ferramentas nativas, overlays, plugins para servidores de jogos e jogos de plataforma para desktop e celular, com formação técnica em programação de jogos.', tags: tags.desktop },
    ],
  },
  work: {
    label: '// trabalhos',
    title: 'Sistemas em produção',
    items: [
      {
        name: 'ChatLabel',
        kind: 'SaaS de mensageria omnichannel · Hubcon',
        body: 'Plataforma de atendimento da Hubcon, de alta escala e alta disponibilidade. Atuo no backend .NET, no frontend React, nos workers de canais em Node.js e Go (WhatsApp, WhatsApp Cloud API, Telegram, Facebook, Infobip) e na infraestrutura Kubernetes.',
        tags: tags.chatlabel,
      },
      {
        name: 'Rapid',
        kind: 'Plataforma de marketing',
        body: 'Monorepo com API NestJS REST e Socket.IO, workers BullMQ com painel Bull Board, SPA em React e uma biblioteca de domínio compartilhada. Roda em Kubernetes com runners próprios do GitHub Actions.',
        tags: tags.rapid,
      },
      {
        name: 'OtimusClinic API',
        kind: 'Integração na área da saúde',
        body: 'API que integra a plataforma OtimusClinic a serviços externos, reescrita em TypeScript na segunda versão.',
        tags: tags.otimus,
      },
    ],
  },
  products: {
    label: '// projetos pessoais',
    title: 'Código aberto e ferramentas',
    items: [
      {
        name: 'Facilitu',
        kind: 'Planejador financeiro familiar',
        status: { label: 'Versões no GHCR', href: links.facilituReleases },
        body: 'Planejador financeiro auto-hospedado para famílias brasileiras acompanharem gastos, faturas e orçamentos em conjunto. A sincronização via Open Finance da Pluggy e o assistente de IA são opcionais.',
        tags: tags.facilitu,
        href: links.facilitu,
      },
      {
        name: 'orca-messenger-relay',
        kind: 'Gateway de mensageria',
        status: { label: 'PR da reescrita em Rust', href: links.orcaMessengerRelayRewrite },
        body: 'Gateway auto-hospedado que conecta usuários do Telegram e do WhatsApp a bots do Orca. A versão atual usa NestJS e Go. A reescrita em Rust está em andamento, com conectores plugáveis, exemplos em Go e Node.js e assinatura via Standard Webhooks.',
        tags: tags.relay,
        href: links.orcaMessengerRelay,
      },
      {
        name: 'db-backup',
        kind: 'Container de backup',
        status: { label: 'PR do container', href: links.dbBackupImage },
        body: 'Container em desenvolvimento para backups do PostgreSQL criptografados com age em armazenamento compatível com S3, como Cloudflare R2. Inclui backups opcionais de Redis, arquivos e objetos S3, além de verificação, retenção, restauração e alertas do Healthchecks.io.',
        tags: tags.backup,
        href: links.dbBackup,
      },
      {
        name: 'json-to-postgresql',
        kind: 'CLI de importação de dados',
        body: 'Importa coleções JSON para o PostgreSQL, detectando os tipos das colunas e criando uma tabela por coleção.',
        tags: tags.jsonPg,
        href: links.jsonToPostgresql,
      },
    ],
  },
  experience: {
    label: '// experiência',
    title: 'Onde trabalhei',
    items: [
      { company: 'Hubcon', role: 'Desenvolvedor Full-stack', period: 'abr 2022 – atual', note: 'SaaS omnichannel ChatLabel, infraestrutura e DevOps' },
      { company: 'Spannel Soluções Integradas', role: 'Desenvolvedor Full-stack', period: 'dez 2021 – atual', note: 'Plataformas web, ferramentas de marketing e integrações' },
      { company: 'Loupen', role: 'Analista de Suporte de TI', period: 'mar 2020 – mai 2023', note: '' },
      { company: 'TI Solutions', role: 'Analista de Suporte de TI', period: 'abr 2020 – dez 2020', note: '' },
    ],
    educationLabel: '// formação',
    education: [
      { school: 'Universidade Federal do Paraná (UFPR)', degree: 'Gestão da Informação (incompleto)', period: '2020 – 2022' },
      { school: 'Instituto Federal do Paraná (IFPR)', degree: 'Técnico em Programação de Jogos Digitais', period: '2016 – 2019' },
    ],
  },
  contact: {
    label: '// contato',
    title: 'Tem uma vaga ou um projeto em mente?',
    lead: 'Me conte o que você está construindo. Costumo responder em até um dia.',
    subject: 'Olá, vim pelo jonasbpa.dev',
  },
};

export const content: Record<Lang, Content> = { en, pt };
