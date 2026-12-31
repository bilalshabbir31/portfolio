import Section from './Section';

const features = [
  {
    title: 'Full-stack development',
    description:
      'I build secure APIs, microservices, and event-driven systems with Node.js, Express.js, Ruby on Rails, and React.js. I work with PostgreSQL and MongoDB, and manage deployments and infrastructure on AWS.',
  },
  {
    title: 'Real products',
    description:
      'I have worked on a fintech trading platform, an email security product, and a serverless data platform.',
  },
  {
    title: 'AI and real-time systems',
    description:
      'I build AI agents with tool calling, document search (RAG), and human approval for sensitive actions, along with real-time features such as live pricing and support chat.',
  },
];

const stats = [
  { value: '4+', label: 'years of experience' },
  { value: '100M+', label: 'records a month handled at BentPixels' },
  { value: '3', label: 'internal portals built at Save in Gold' },
];

const About = () => {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <p className="max-w-2xl text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            I&apos;m a Full Stack Software Engineer with 4+ years of experience in fintech, SaaS, and cloud systems. I think about the product as well as the code, balancing system design, user experience, and what the business needs.
          </p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="reveal flex flex-col-reverse justify-end">
                <dt className="mt-1 text-soft">{stat.label}</dt>
                <dd className="font-display text-4xl font-bold text-accent">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-8">
          {features.map((feature) => (
            <div key={feature.title} className="reveal">
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-soft">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;
