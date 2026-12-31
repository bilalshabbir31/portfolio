import Section from './Section';

const links = [
  { label: 'Phone', value: '+971 56 265 6180', href: 'tel:+971562656180' },
  { label: 'LinkedIn', value: 'linkedin.com/in/bilalshabbir31', href: 'https://linkedin.com/in/bilalshabbir31' },
  { label: 'GitHub', value: 'github.com/bilalshabbir31', href: 'https://github.com/bilalshabbir31' },
];

const Contact = () => {
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <p className="max-w-xl text-lg leading-relaxed text-soft">
            <span className="text-ink">Currently available in the UAE for immediate joining.</span> Feel free to reach out if you&apos;d like to discuss opportunities or collaborate on projects.
          </p>
          <a
            href="mailto:imbilal31@gmail.com"
            className="text-link mt-8 inline-block font-display text-2xl font-bold sm:text-4xl"
          >
            imbilal31@gmail.com
          </a>
          <div className="mt-10">
            <a
              href={`${import.meta.env.BASE_URL}Muhammad_Bilal_CV.pdf`}
              download="Muhammad_Bilal_CV.pdf"
              className="btn-primary"
            >
              Download CV
            </a>
          </div>
        </div>

        <dl className="space-y-6">
          {links.map((link) => (
            <div key={link.label} className="reveal">
              <dt className="text-soft">{link.label}</dt>
              <dd className="mt-1 text-lg">
                <a
                  href={link.href}
                  {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="text-link"
                >
                  {link.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
};

export default Contact;
