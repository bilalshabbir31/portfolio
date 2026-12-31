import Section from './Section';

const experiences = [
  {
    company: 'Save in Gold',
    location: 'Dubai, UAE',
    position: 'Software Engineer',
    period: 'Dec 2024 - Present',
    achievements: [
      ['Backend', 'Design and develop the backend of a fintech trading app using Node.js, Express.js, and MongoDB.'],
      ['Portals', 'Built separate admin, compliance, and sales portals with React.js, TypeScript, and Tailwind CSS, with role-based access for each team.'],
      ['Compliance', 'Developed KYC checks, AML screening, document review, transaction limits, and flagging of suspicious transactions.'],
      ['Sales', 'Developed lead tracking, customer account management, commissions, and sales reports.'],
      ['Live pricing', 'Integrated a live price feed over the FIX protocol and broadcast price ticks to connected users in real time using WebSocket.'],
      ['Payments', 'Integrated Stripe and AFS payment gateways and developed wallet, deposit, and withdrawal features.'],
      ['E-commerce', 'Developed the order flow for physical products, from product listing to order management.'],
      ['Support chat', 'Developed a real-time chat between customers and the support team, along with online user tracking.'],
      ['Background jobs', 'Set up BullMQ queues for jobs such as transaction processing, emails, push notifications, and data synchronization.'],
      ['Performance', 'Fixed slow MongoDB queries with the right indexes and aggregation pipelines, which made the app, internal portals, and reports much faster.'],
      ['Infrastructure', 'Managed the cloud infrastructure on AWS, including deployments, high availability, and security.'],
    ],
  },
  {
    company: 'Amrood Labs',
    location: 'Lahore, Pakistan',
    position: 'Software Engineer',
    period: 'Sep 2022 - Aug 2024',
    achievements: [
      ['Web apps', 'Developed and maintained full-stack web applications using Node.js, Express.js, Ruby on Rails, Hotwire, Stimulus JS, and React.js.'],
      ['APIs', 'Designed and implemented RESTful APIs, maintaining code consistency and best practices across multiple projects.'],
      ['Background jobs', 'Optimized background processing using Sidekiq with Redis, improving system performance and task handling.'],
      ['Testing', 'Performed test-driven development (TDD) using RSpec, ensuring high-quality code and reducing defects in production.'],
    ],
  },
];

const Experience = () => {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-16 md:space-y-20">
        {experiences.map((exp) => (
          <article key={exp.company} className="grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h3 className="text-2xl font-bold">{exp.company}</h3>
              <p className="mt-1 font-medium text-accent">{exp.position}</p>
              <p className="mt-3 text-soft">{exp.period}</p>
              <p className="text-soft">{exp.location}</p>
            </div>

            <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {exp.achievements.map(([label, text]) => (
                <div key={label} className="reveal">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="mt-1 leading-relaxed text-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
