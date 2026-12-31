const Section = ({ id, title, children }) => (
  <section id={id} className="border-t border-line py-16 md:py-24">
    <div className="container-page">
      <h2 className="reveal mb-10 text-3xl font-bold tracking-tight md:mb-14 md:text-5xl">{title}</h2>
      {children}
    </div>
  </section>
);

export default Section;
