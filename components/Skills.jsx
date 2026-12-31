import Section from './Section';
import ToolIcon from './ToolIcon';

const skillCategories = [
  {
    category: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Golang', 'Ruby', 'Python', 'Java', 'C++'],
  },
  {
    category: 'Frontend',
    skills: ['React.js', 'Redux', 'Zustand', 'RTK Query', 'Tailwind CSS', 'Stimulus JS', 'Hotwire', 'Turbo Rails'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'Ruby on Rails', 'Microservices', 'RESTful APIs', 'GraphQL', 'gRPC', 'Apache Kafka'],
  },
  {
    category: 'AI',
    skills: ['Claude API', 'Gemini API', 'AI Agents', 'MCP', 'RAG', 'Tool Calling', 'pgvector'],
  },
  {
    category: 'Fintech & Real-time',
    skills: ['FIX Protocol', 'Stripe', 'AFS', 'KYC', 'AML', 'WebSocket', 'Socket.IO', 'BullMQ'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'Mongoose', 'Prisma', 'MSSQL', 'MySQL', 'Redis', 'AWS Redshift'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'Docker', 'CI/CD', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Terraform', 'Lambda', 'S3', 'EC2', 'ECS', 'Heroku', 'Vercel', 'Ansible'],
  },
  {
    category: 'Tools & Testing',
    skills: ['Git', 'RSpec', 'Sidekiq', 'Swagger'],
  },
];

const Skills = () => {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-line">
        {skillCategories.map(({ category, skills }) => (
          <div key={category} className="reveal grid gap-2 py-5 first:pt-0 last:pb-0 md:grid-cols-[1fr_2.4fr] md:gap-12">
            <dt className="font-display text-xl font-semibold">{category}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-7 gap-y-3">
                {skills.map((skill) => (
                  <li key={skill} className="group flex items-center gap-2.5 text-lg text-soft transition-colors hover:text-ink">
                    <ToolIcon name={skill} className="h-5 w-5 transition-colors group-hover:text-accent" />
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Skills;
