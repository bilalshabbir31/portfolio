import Section from './Section';

const projects = [
  {
    title: 'Save in Gold - Fintech Trading Platform',
    period: 'Dec 2024 - Present',
    description:
      'A fintech app where users buy and sell precious metals at live market prices and order physical products.',
    highlights: [
      'Built the backend and the admin, compliance, and sales portals',
      'Developed KYC checks, AML screening, document review, and transaction limits for the compliance team',
      'Integrated a live price feed over the FIX protocol and sent price updates to users through WebSocket',
      'Integrated Stripe and AFS payment gateways, with wallet, deposit, and withdrawal features',
      'Developed a real-time support chat between customers and the support team',
    ],
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'TypeScript',
      'MongoDB',
      'Redis',
      'BullMQ',
      'WebSocket',
      'Socket.IO',
      'FIX Protocol',
      'Stripe',
      'AFS',
      'Tailwind CSS',
      'AWS EC2',
      'ECS',
      'Vercel',
    ],
  },
  {
    title: 'Resolve - AI Customer Support',
    period: 'Dec 2026',
    description:
      'Personal project where AI agents answer support tickets for a demo electronics store.',
    highlights: [
      'Built a router agent that sends each ticket to a billing, technical, or refunds agent',
      'Added human approval, so refunds over $50 wait for an admin before the agent continues',
      'Built help center search using RAG with pgvector',
      'Used Claude and Gemini behind one interface, with automatic fallback between them',
      'Wrote automated tests that check the quality of the answers',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'pgvector', 'Drizzle ORM', 'Claude API', 'Gemini API'],
  },
  {
    title: 'E-commerce Store - Microservices Platform',
    period: 'Oct 2024 - Dec 2024',
    description: 'Scalable e-commerce platform using microservices architecture with independently deployed services.',
    highlights: [
      'Designed microservices architecture with Product, Order, and Auth services',
      'Implemented PostgreSQL with Prisma ORM for efficient relational data management',
      'Built event-driven workflow using Apache Kafka for reliable inter-service communication',
      'Integrated robust order tracking system with event streams',
      'Used gRPC for high-performance inter-service communication',
      'Developed frontend using React for fast and user-friendly shopping experience',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Apache Kafka', 'gRPC', 'Redis'],
  },
  {
    title: 'DMARCReport - Email Security Platform',
    period: 'Feb 2024 - Aug 2024',
    description: 'Web application leveraging DMARC, SPF, and DKIM protocols to protect domains from phishing, fraud, and impersonation.',
    highlights: [
      'Maintained platform serving large user base with extensive reporting data',
      'Developed new features for domain protection and monitoring',
      'Implemented DMARC, SPF, and DKIM protocol integrations',
      'Built comprehensive reporting dashboards for security analytics',
      'Managed AWS infrastructure with Terraform for scalability',
    ],
    tech: ['PostgreSQL', 'Sidekiq', 'AWS EC2', 'Lambda', 'S3', 'Terraform', 'Zoho Billing', 'CanCan', 'ActiveAdmin', 'RSpec', 'Redis'],
  },
  {
    title: 'BentPixels - Big Data Analytics Platform',
    period: 'Jan 2023 - Jan 2024',
    description: 'Serverless big data solution processing 100+ million YouTube records monthly.',
    highlights: [
      'Led development leveraging Ruby on Jets, AWS Lambda, Redshift, and S3',
      'Optimized data ingestion into Redshift using S3 for scalability and cost-effectiveness',
      'Created optimized summaries enabling efficient querying and analysis',
      'Developed intuitive Power BI dashboard for interactive data exploration',
      'Delivered robust solution for large-scale data handling, processing, and visualization',
    ],
    tech: ['Ruby on Rails', 'Ruby on Jets', 'PostgreSQL', 'AWS Redshift', 'S3', 'Lambda', 'ActiveAdmin', 'Swagger', 'Redis'],
  },
  {
    title: 'Sludge Reducing Bacteria - E-commerce Platform',
    period: 'Nov 2022 - Jan 2024',
    description: 'Platform for wastewater treatment solutions with integrated e-commerce and dosage calculator.',
    highlights: [
      'Designed and developed platform from ground up for sludge reduction solutions',
      'Built integrated e-commerce function for product purchasing',
      'Created custom dosage calculator with PDF generation using WickedPdf',
      'Implemented real-time updates using Hotwire and Turbo Stream',
      'Deployed on Heroku with background job processing using SuckerPunch',
    ],
    tech: ['Ruby on Rails', 'PostgreSQL', 'Tailwind CSS', 'Heroku', 'ActiveAdmin', 'SuckerPunch', 'SendGrid', 'WickedPdf', 'Hotwire', 'Turbo Stream', 'Stimulus JS'],
  },
];

const Projects = () => {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => {
          const [name, kind] = project.title.split(' - ');
          return (
            <article key={project.title} className="reveal flex flex-col rounded-xl border border-panel bg-panel p-6 transition-colors duration-300 hover:border-accent md:p-8">
              <h3 className="text-2xl font-bold">{name}</h3>
              <p className="mt-1 flex flex-wrap justify-between gap-x-4 text-soft">
                {kind && <span className="font-medium text-accent">{kind}</span>}
                <span>{project.period}</span>
              </p>

              <p className="mt-5 text-lg leading-relaxed">{project.description}</p>

              <ul className="mb-7 mt-5 list-disc space-y-2 pl-5 leading-relaxed text-soft marker:text-accent">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <p className="mt-auto border-t border-line pt-5 text-sm leading-relaxed text-soft">
                <span className="font-semibold text-ink">Built with </span>
                {project.tech.join(', ')}
              </p>
            </article>
          );
        })}
      </div>
    </Section>
  );
};

export default Projects;
