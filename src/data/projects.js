export const PROJECTS = [
  {
    id: 'distributed-event-bus',
    index: '01 / 04',
    title: 'PulseMesh Event Bus',
    category: 'Distributed Systems',
    sector: 'Placeholder · Ready for your project',
    year: '2026',
    pages: 'High-Throughput Queue',
    gradient: 'linear-gradient(135deg, #111115 0%, #ff4d1c 100%)',
    summary:
      'Placeholder slot for your flagship backend project—e.g., an event-driven pipeline handling async workloads with dead-letter recovery.',
    challenge:
      'Swap this with the real bottleneck you solved (throughput limits, race conditions, or consistency guarantees).',
    outcome:
      'Swap this with your real impact metrics (e.g., p99 latency drop, throughput gain, or uptime SLA).',
    stack: ['Go / Node.js', 'Kafka', 'Redis', 'PostgreSQL'],
  },
  {
    id: 'ledger-core',
    index: '02 / 04',
    title: 'Zero-Downtime Ledger API',
    category: 'APIs & Data',
    sector: 'Placeholder · Ready for your project',
    year: '2026',
    pages: 'Idempotent Core',
    gradient: 'linear-gradient(135deg, #16213e 0%, #2e5bff 100%)',
    summary:
      'Placeholder slot for a database/API architecture project—strict idempotency, transactional outbox, and schema migrations.',
    challenge:
      'Preventing double-writes and locking contention under concurrent traffic spikes.',
    outcome:
      'Sub-15ms p95 write latency with zero data drift across replicas.',
    stack: ['PostgreSQL', 'gRPC', 'TypeScript', 'Docker'],
  },
  {
    id: 'edge-auth-gateway',
    index: '03 / 04',
    title: 'Multi-Region Auth Gateway',
    category: 'Infrastructure',
    sector: 'Placeholder · Ready for your project',
    year: '2025',
    pages: 'Security & Rate Limiting',
    gradient: 'linear-gradient(135deg, #27150f 0%, #ff8a3d 100%)',
    summary:
      'Placeholder slot for auth, rate-limiting, or gateway work—token rotation, RBAC policies, and distributed caching.',
    challenge:
      'Securing microservices at the edge without adding round-trip auth latency.',
    outcome:
      'Cached policy verification in <3ms across regional nodes.',
    stack: ['Redis Cluster', 'JWT / OAuth2', 'Kubernetes', 'Terraform'],
  },
  {
    id: 'telemetry-pipeline',
    index: '04 / 04',
    title: 'Real-Time Observability Engine',
    category: 'Distributed Systems',
    sector: 'Placeholder · Ready for your project',
    year: '2025',
    pages: 'Streaming & Metrics',
    gradient: 'linear-gradient(135deg, #18181b 0%, #c48d62 100%)',
    summary:
      'Placeholder slot for logging, tracing, or streaming analytics—structured telemetry ingestion and alerting.',
    challenge:
      'Surfacing anomalies in real time without overwhelming storage budgets.',
    outcome:
      'Cut ingestion costs by 45% while improving alert signal-to-noise.',
    stack: ['ClickHouse', 'OpenTelemetry', 'Python', 'Prometheus'],
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    num: '/01',
    name: 'Distributed Systems & Queues',
    tags: 'Idempotency · Eventual Consistency · Workers',
    metric: '99.98% Delivery',
    detail:
      'Designing fault-tolerant background workers, retry topologies, and decoupled event pipelines that stay predictable under load.',
    featured: false,
  },
  {
    num: '/02',
    name: 'APIs, Schemas & Data Modeling',
    tags: 'REST · GraphQL · gRPC · PostgreSQL',
    metric: '< 12ms p95',
    detail:
      'Clean contracts, indexed query plans, and zero-downtime migrations—because latency is a user experience problem.',
    featured: false,
  },
  {
    num: '/03',
    name: 'Caching & High-Throughput Core',
    tags: 'Redis · Read Replicas · Rate Limiting',
    metric: '10k+ req/sec',
    detail:
      'Smart cache invalidation, connection pooling, and backpressure controls that keep systems calm during traffic spikes.',
    featured: true,
  },
  {
    num: '/04',
    name: 'Cloud, CI/CD & Observability',
    tags: 'Docker · Kubernetes · OpenTelemetry',
    metric: 'Zero-Downtime',
    detail:
      'Automated rollouts, structured logs, and actionable traces so issues are caught before users ever notice.',
    featured: false,
  },
];
