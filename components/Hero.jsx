import TickLine from './TickLine';
import ToolOrbit from './ToolOrbit';
import TypingRole from './TypingRole';

const Hero = () => {
  return (
    <section id="home" className="pt-24 md:pt-28">
      <div className="container-page">
        <p className="fade-up inline-flex items-center gap-3 rounded-lg border border-accent px-4 py-2 font-semibold">
          <span className="status-dot h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
          Open to Full Stack and Forward Deployed Engineer roles
        </p>

        <h1 className="mt-8 text-6xl font-bold leading-none tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="word">
            <span>Muhammad</span>
          </span>{' '}
          <span className="word">
            <span style={{ animationDelay: '0.12s' }}>Bilal</span>
          </span>
        </h1>

        <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="fade-up" style={{ animationDelay: '0.3s' }}>
            <TypingRole />

            <p className="max-w-2xl text-lg leading-relaxed text-soft md:text-xl md:leading-relaxed [&_strong]:font-semibold [&_strong]:text-ink">
              I have <strong>4+ years</strong> of experience building <strong>scalable systems</strong> that run real business operations. I turn business requirements into reliable technical solutions using <strong>Node.js</strong>, <strong>React.js</strong>, <strong>Golang</strong>, <strong>Ruby on Rails</strong>, and <strong>AWS</strong>. I also handle <strong>DevOps</strong>, build <strong>AI agents</strong>, and integrate AI features into web applications.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">
                Get in touch
              </a>
              <a
                href={`${import.meta.env.BASE_URL}Muhammad_Bilal_CV.pdf`}
                download="Muhammad_Bilal_CV.pdf"
                className="btn-secondary"
              >
                Download CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <a href="https://linkedin.com/in/bilalshabbir31" target="_blank" rel="noopener noreferrer" className="text-link">
                LinkedIn
              </a>
              <a href="https://github.com/bilalshabbir31" target="_blank" rel="noopener noreferrer" className="text-link">
                GitHub
              </a>
            </div>
          </div>

          <div className="fade-up" style={{ animationDelay: '0.45s' }}>
            <ToolOrbit />
          </div>
        </div>
      </div>

      <TickLine />
    </section>
  );
};

export default Hero;
