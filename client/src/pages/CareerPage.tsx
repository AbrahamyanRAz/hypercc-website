import { SEO } from '../components/SEO';
import { SectionTitle } from '../components/SectionTitle';
import { jobs } from '../data/content';
import { ApplyForm } from '../components/ApplyForm';

export const CareerPage = () => (
  <section className="section-container">
    <SEO title="Карьера в HyperCC" description="Открытые вакансии HyperCC и форма отклика." />
    <SectionTitle title="Вакансии" subtitle="Присоединяйтесь к команде HyperCC." />

    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        {jobs.map((job) => (
          <article key={job.id} className="glass rounded-2xl p-5">
            <h3 className="text-xl font-semibold">{job.title}</h3>
            <p className="mt-1 text-sm text-accent">{job.location} • {job.employment}</p>
            <p className="mt-3 text-white/80">{job.description}</p>
          </article>
        ))}
      </div>
      <ApplyForm />
    </div>
  </section>
);
