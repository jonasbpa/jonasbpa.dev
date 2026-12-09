import type { IconName } from './icons';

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
  messengerRelay: 'https://github.com/jonasbpa/orca-messenger-relay',
  dbBackup: 'https://github.com/jonasbpa/db-backup',
  jsonToPostgresql: 'https://github.com/jonasbpa/json-to-postgresql',
};

type Card = { title: string; body: string; tags: string[]; icon: IconName };

export type Project = {
  name: string;
  kind: string;
  body: string;
  tags: string[];
  href?: string;
  status?: string;
  brand?: Brand;
};

/**
 * A project's identity: a square tile in its brand colors per theme, holding
 * one of a monogram path (32x32 box), a local logo asset (drawn as a mask in
 * the ink color, or as-is on a white tile when `fullColor` is set) or an icon
 * from the site set. A `bare` logo drops the tile and is drawn transparent in
 * the ground color (or as-is when `fullColor`), `logoWidth` px wide.
 */
export type Brand = {
  mark?: string;
  logo?: string;
  fullColor?: boolean;
  bare?: boolean;
  logoWidth?: number;
  icon?: IconName;
  light: { ground: string; ink: string };
  dark: { ground: string; ink: string };
};

// From jonasbpa/facilitu (apps/web/public/favicon.svg and its brand tokens).
const facilituBrand: Brand = {
  mark: 'M10 7H23V11.5H14.5V14.5H21.5V18.5H14.5V25H10Z',
  light: { ground: '#0b6b4f', ink: '#ffffff' },
  dark: { ground: '#3dbb8c', ink: '#04140e' },
};

// Provided by the owner (ChatLabel's white-label logo); two colors, so it is shown as-is.
const chatlabelBrand: Brand = {
  logo: '/logos/chatlabel.png',
  fullColor: true,
  bare: true,
  light: { ground: '#0a3fd8', ink: '#ffffff' },
  dark: { ground: '#4d7dff', ink: '#ffffff' },
};

// From the Rapid frontend (apps/mkt-frontend/public/assets/images/logo/rapid-icon-outline.svg).
const rapidBrand: Brand = {
  logo: '/logos/rapid.svg',
  bare: true,
  light: { ground: '#1479ff', ink: '#ffffff' },
  dark: { ground: '#4b9bff', ink: '#061426' },
};

// From otimusclinic.com (its home-screen icon).
const otimusBrand: Brand = {
  logo: '/logos/otimusclinic.png',
  bare: true,
  light: { ground: '#0e8f78', ink: '#ffffff' },
  dark: { ground: '#2fd3b0', ink: '#03140f' },
};

// From orca.dev (logo.svg).
const orcaBrand: Brand = {
  logo: '/logos/orca.svg',
  bare: true,
  logoWidth: 30,
  light: { ground: '#111111', ink: '#ffffff' },
  dark: { ground: '#ecebe4', ink: '#111111' },
};

const backupBrand: Brand = {
  icon: 'databaseBackup',
  light: { ground: '#3f4a5a', ink: '#ffffff' },
  dark: { ground: '#a3b1c4', ink: '#0f141b' },
};

// PostgreSQL elephant (Simple Icons, CC0) in PostgreSQL blue.
const postgresBrand: Brand = {
  logo: '/logos/postgresql.svg',
  light: { ground: '#336791', ink: '#ffffff' },
  dark: { ground: '#6b9bd1', ink: '#08131f' },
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
    githubCta: string;
    linkedinCta: string;
    meta: string[];
    avatarAlt: string;
  };
  services: { label: string; title: string; lead: string; items: Card[] };
  work: { label: string; title: string; items: Project[] };
  products: { label: string; title: string; items: Project[] };
  experience: { label: string; title: string; items: Entry[]; educationLabel: string; education: School[] };
  contact: { label: string; title: string; lead: string; subject: string };
};

const tags = {
  backend: ['NestJS', '.NET', 'Node.js', 'Go', 'Rust', 'Python', 'Socket.IO', 'BullMQ', 'RabbitMQ'],
  frontend: ['React', 'Vite', 'TanStack', 'Redux', 'React Native', 'Expo'],
  messaging: ['WhatsApp Cloud API', 'Baileys', 'Whatsmeow', 'Telegram', 'Instagram', 'Webhooks'],
  infra: ['Docker', 'Docker Swarm', 'Kubernetes', 'k3s', 'GitHub Actions', 'AWS', 'Azure', 'Cloudflare'],
  data: ['PostgreSQL', 'MariaDB', 'MongoDB', 'Redis', 'Prisma', 'TypeORM'],
  desktop: ['C++', 'C#', 'Dear ImGui'],
  chatlabel: ['.NET', 'React', 'Node.js', 'Go', 'k3s', 'Redis'],
  rapid: ['NestJS', 'BullMQ', 'TypeORM', 'React', 'Kubernetes'],
  otimus: ['TypeScript', 'Node.js', 'REST'],
  facilitu: ['NestJS', 'Prisma', 'PostgreSQL', 'BullMQ', 'React', 'Expo', 'Pluggy'],
  relay: ['Rust', 'Tokio', 'SQLite', 'Telegram', 'Whatsmeow', 'Baileys', 'whisper.cpp'],
  backup: ['Docker', 'GHCR', 'PostgreSQL', 'Redis', 'age', 'rclone'],
  jsonPg: ['Bun', 'TypeScript', 'PostgreSQL'],
};

const en: Content = {
  meta: {
    title: 'Jonas Berchol · Full-stack engineer',
    description:
      'Full-stack engineer working with TypeScript, .NET, infrastructure and DevOps. Open to remote roles and freelance projects.',
  },
  nav: { services: 'Services', work: 'Work', products: 'Open source', experience: 'Experience', contact: 'Contact', switchLang: 'PT' },
  hero: {
    role: 'Full-stack engineer.',
    tagline: 'TypeScript, .NET, infrastructure and DevOps.',
    summary:
      'I build and run SaaS products end to end: APIs, real-time messaging, background queues, web and mobile frontends, and the Kubernetes clusters they run on. Outside work I build open-source projects, led by Facilitu, a household finance app. I have been writing code since I was nine, and I care about keeping it clean, tested and ready to scale.',
    availability: 'Open to remote roles and freelance projects',
    emailCta: 'Email me',
    githubCta: 'GitHub profile',
    linkedinCta: 'LinkedIn profile',
    meta: ['Curitiba, Brazil', 'UTC−3', 'English and Portuguese'],
    avatarAlt: 'Portrait of Jonas Berchol',
  },
  services: {
    label: '// services',
    title: 'Hire me for anything code',
    lead: 'Full-time role, contract or one-off project. If it runs on a server, a browser or a phone, I can build it, ship it and keep it running, or take over a legacy codebase and fix what is on fire.',
    items: [
      { title: 'Backend and APIs', body: 'REST and WebSocket APIs, background jobs and third-party integrations that hold up under load.', tags: tags.backend, icon: 'server' },
      { title: 'Web and mobile apps', body: 'Fast, maintainable frontends, from e-commerce and CRMs to internal dashboards and customer-facing products.', tags: tags.frontend, icon: 'devices' },
      { title: 'Messaging and bots', body: 'WhatsApp, Telegram, Instagram and Facebook channels, omnichannel inboxes, chatbots and automations.', tags: tags.messaging, icon: 'messages' },
      { title: 'Infrastructure and DevOps', body: 'Containers, clusters, CI/CD pipelines and cloud setups you can actually operate.', tags: tags.infra, icon: 'cloud' },
      { title: 'Data', body: 'Schema design, migrations, imports and query tuning across relational and document stores.', tags: tags.data, icon: 'database' },
      { title: 'Desktop and games', body: 'Native tools, overlays, game-server plugins and platform games for desktop and mobile, rooted in a technical degree in game programming.', tags: tags.desktop, icon: 'gamepad' },
    ],
  },
  work: {
    label: '// selected work',
    title: 'Production systems',
    items: [
      {
        name: 'ChatLabel',
        brand: chatlabelBrand,
        kind: 'Omnichannel messaging SaaS · Hubcon',
        body: 'Hubcon’s large-scale, high-availability customer service platform. I work across the .NET backend, the React frontend, channel workers in Node.js and Go (WhatsApp, WhatsApp Cloud API, Telegram, Facebook, Infobip) and the Kubernetes infrastructure behind it.',
        tags: tags.chatlabel,
      },
      {
        name: 'Rapid',
        brand: rapidBrand,
        kind: 'Marketing platform',
        body: 'Monorepo with a NestJS REST and Socket.IO API, BullMQ workers with a Bull Board UI, a React SPA and a shared domain library. Deployed on Kubernetes with self-hosted GitHub Actions runners.',
        tags: tags.rapid,
      },
      {
        name: 'OtimusClinic API',
        brand: otimusBrand,
        kind: 'Healthcare integration',
        body: 'Integration API connecting the OtimusClinic platform to external services, rebuilt as a second version in TypeScript.',
        tags: tags.otimus,
      },
    ],
  },
  products: {
    label: '// open source',
    title: 'Projects I build in the open',
    items: [
      {
        name: 'Facilitu',
        brand: facilituBrand,
        kind: 'Household finance app',
        status: 'AGPL-3.0',
        body: 'Self-hosted finance for Brazilian families: accounts, credit card bills and installments, budgets, goals and cash flow forecasts, shared within the household while private accounts stay private. Optional Open Finance sync through Pluggy and an AI assistant. Web app and Android.',
        tags: tags.facilitu,
        href: links.facilitu,
      },
      {
        name: 'orca-messenger-relay',
        brand: orcaBrand,
        kind: 'Telegram and WhatsApp relay',
        status: 'MIT',
        body: 'One Rust binary that connects Telegram and WhatsApp to an Orca bot, with WhatsApp on whatsapp-rust, whatsmeow or Baileys connectors. Messages from allowed senders reach the bot’s signed webhook in batches, with voice notes transcribed locally, and its replies, edits, deletes, stickers, locations, contacts and questions go back to the chat. Nothing is lost in a crash.',
        tags: tags.relay,
        href: links.messengerRelay,
      },
      {
        name: 'db-backup',
        brand: backupBrand,
        kind: 'Encrypted backup container',
        status: 'MIT',
        body: 'Public multi-arch image on GHCR that backs up PostgreSQL, Redis, files and S3 buckets to Cloudflare R2, AWS S3, MinIO or a local directory. Archives are encrypted with age, so the host that makes them cannot read them, and every upload is read back and verified. Daily, weekly and monthly retention, one-command restores and Healthchecks alerts.',
        tags: tags.backup,
        href: links.dbBackup,
      },
      {
        name: 'json-to-postgresql',
        brand: postgresBrand,
        kind: 'Data import CLI',
        status: 'MIT',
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
  nav: { services: 'Serviços', work: 'Trabalhos', products: 'Open source', experience: 'Experiência', contact: 'Contato', switchLang: 'EN' },
  hero: {
    role: 'Engenheiro full-stack.',
    tagline: 'TypeScript, .NET, infraestrutura e DevOps.',
    summary:
      'Construo e opero produtos SaaS de ponta a ponta: APIs, mensageria em tempo real, filas, frontends web e mobile e os clusters Kubernetes onde tudo roda. Fora do trabalho, desenvolvo projetos open source, com destaque para o Facilitu, um app de finanças da família. Programo desde os nove anos e me dedico a manter o código limpo, testado e pronto para escalar.',
    availability: 'Disponível para vagas remotas e projetos freelance',
    emailCta: 'Mande um e-mail',
    githubCta: 'Perfil no GitHub',
    linkedinCta: 'Perfil no LinkedIn',
    meta: ['Curitiba, Brasil', 'UTC−3', 'Português e inglês'],
    avatarAlt: 'Foto de Jonas Berchol',
  },
  services: {
    label: '// serviços',
    title: 'Me contrate para qualquer coisa de código',
    lead: 'Vaga CLT ou PJ, contrato ou projeto pontual. Se roda em servidor, navegador ou celular, eu construo, coloco no ar e mantenho funcionando, ou assumo um sistema legado e apago o incêndio.',
    items: [
      { title: 'Backend e APIs', body: 'APIs REST e WebSocket, jobs em segundo plano e integrações com terceiros que aguentam carga.', tags: tags.backend, icon: 'server' },
      { title: 'Apps web e mobile', body: 'Frontends rápidos e fáceis de manter, de e-commerce e CRMs a painéis internos e produtos para o cliente final.', tags: tags.frontend, icon: 'devices' },
      { title: 'Mensageria e bots', body: 'Canais de WhatsApp, Telegram, Instagram e Facebook, atendimento omnichannel, chatbots e automações.', tags: tags.messaging, icon: 'messages' },
      { title: 'Infraestrutura e DevOps', body: 'Containers, clusters, pipelines de CI/CD e ambientes em nuvem que dá para operar de verdade.', tags: tags.infra, icon: 'cloud' },
      { title: 'Dados', body: 'Modelagem, migrações, importações e otimização de consultas em bancos relacionais e de documentos.', tags: tags.data, icon: 'database' },
      { title: 'Desktop e jogos', body: 'Ferramentas nativas, overlays, plugins para servidores de jogos e jogos de plataforma para desktop e celular, com formação técnica em programação de jogos.', tags: tags.desktop, icon: 'gamepad' },
    ],
  },
  work: {
    label: '// trabalhos',
    title: 'Sistemas em produção',
    items: [
      {
        name: 'ChatLabel',
        brand: chatlabelBrand,
        kind: 'SaaS de mensageria omnichannel · Hubcon',
        body: 'Plataforma de atendimento da Hubcon, de alta escala e alta disponibilidade. Atuo no backend .NET, no frontend React, nos workers de canais em Node.js e Go (WhatsApp, WhatsApp Cloud API, Telegram, Facebook, Infobip) e na infraestrutura Kubernetes.',
        tags: tags.chatlabel,
      },
      {
        name: 'Rapid',
        brand: rapidBrand,
        kind: 'Plataforma de marketing',
        body: 'Monorepo com API NestJS REST e Socket.IO, workers BullMQ com painel Bull Board, SPA em React e uma biblioteca de domínio compartilhada. Roda em Kubernetes com runners próprios do GitHub Actions.',
        tags: tags.rapid,
      },
      {
        name: 'OtimusClinic API',
        brand: otimusBrand,
        kind: 'Integração na área da saúde',
        body: 'API que integra a plataforma OtimusClinic a serviços externos, reescrita em TypeScript na segunda versão.',
        tags: tags.otimus,
      },
    ],
  },
  products: {
    label: '// open source',
    title: 'Projetos que desenvolvo em código aberto',
    items: [
      {
        name: 'Facilitu',
        brand: facilituBrand,
        kind: 'App de finanças da família',
        status: 'AGPL-3.0',
        body: 'Finanças self-hosted para famílias brasileiras: contas, faturas e parcelas do cartão, orçamentos, metas e previsão de fluxo de caixa, compartilhados pela família sem expor as contas privadas. Sincronização opcional via Open Finance com a Pluggy e assistente de IA. App web e Android.',
        tags: tags.facilitu,
        href: links.facilitu,
      },
      {
        name: 'orca-messenger-relay',
        brand: orcaBrand,
        kind: 'Relay de Telegram e WhatsApp',
        status: 'MIT',
        body: 'Um único binário em Rust que conecta Telegram e WhatsApp a um bot do Orca, com WhatsApp via conectores whatsapp-rust, whatsmeow ou Baileys. As mensagens de remetentes autorizados chegam em lotes ao webhook assinado do bot, com áudios transcritos localmente, e as respostas, edições, exclusões, figurinhas, localizações, contatos e perguntas do bot voltam para a conversa. Nada se perde numa queda.',
        tags: tags.relay,
        href: links.messengerRelay,
      },
      {
        name: 'db-backup',
        brand: backupBrand,
        kind: 'Container de backup criptografado',
        status: 'MIT',
        body: 'Imagem pública multi-arquitetura no GHCR que faz backup de PostgreSQL, Redis, arquivos e buckets S3 para Cloudflare R2, AWS S3, MinIO ou um diretório local. Os arquivos são criptografados com age, então o host que gera o backup não consegue lê-lo, e cada upload é relido e verificado. Retenção diária, semanal e mensal, restauração com um comando e alertas do Healthchecks.',
        tags: tags.backup,
        href: links.dbBackup,
      },
      {
        name: 'json-to-postgresql',
        brand: postgresBrand,
        kind: 'CLI de importação de dados',
        status: 'MIT',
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
