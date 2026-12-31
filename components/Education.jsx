import Section from './Section';

const Education = () => {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-8 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
        <div>
          <h3 className="text-2xl font-bold">University of Management and Technology</h3>
          <p className="mt-1 font-medium text-accent">BS in Computer Science</p>
          <p className="mt-3 text-soft">Sept 2018 - Nov 2022</p>
          <p className="text-soft">GPA: 3.33/4.0</p>
        </div>

        <dl className="space-y-7">
          <div>
            <dt className="font-semibold">Final year project: Pakistan Sign Language using deep learning</dt>
            <dd className="mt-1 max-w-3xl leading-relaxed text-soft">
              A research project using deep learning models to translate between English text and Pakistan Sign Language, in both directions. The models covered include LSTM, BiLSTM, GRU, BiGRU, and attention mechanisms.
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Coursework</dt>
            <dd className="mt-1 text-soft">Machine Learning, Deep Learning, Cloud Computing</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
};

export default Education;
