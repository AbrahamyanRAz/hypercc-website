import { motion } from 'framer-motion';
import { SEO } from '../components/SEO';
import { SectionTitle } from '../components/SectionTitle';
import { services } from '../data/content';
import { fadeInUp } from '../utils/animations';

export const ServicesPage = () => (
  <section className="section-container">
    <SEO title="Услуги HyperCC" description="Колл-центр, лидогенерация, продажи, QA и автоматизация." />
    <SectionTitle title="Наши услуги" subtitle="Выберите формат сотрудничества под ваши бизнес-цели." />
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <motion.article
          key={service.title}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          whileHover={{ scale: 1.02 }}
          className="glass rounded-2xl p-5"
        >
          <h3 className="text-xl font-semibold">{service.title}</h3>
          <p className="mt-3 text-white/80">{service.description}</p>
        </motion.article>
      ))}
    </div>
  </section>
);
