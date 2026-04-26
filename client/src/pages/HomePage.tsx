import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SectionTitle } from '../components/SectionTitle';
import { services } from '../data/content';
import { fadeInUp } from '../utils/animations';
import { SEO } from '../components/SEO';

const metrics = ['+43% к конверсии', '24/7 поддержка', '99.9% SLA'];

export const HomePage = () => (
  <>
    <SEO title="HyperCC — центр эффективных продаж" description="Аутсорсинг продаж, колл-центр и автоматизация коммуникаций." />

    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-grid bg-[size:24px_24px] opacity-40" />
      <div className="section-container py-24">
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="max-w-3xl text-4xl font-bold sm:text-6xl"
        >
          HyperCC — центр эффективных продаж и коммуникаций
        </motion.h1>
        <p className="mt-6 max-w-2xl text-white/80">
          Мы строим масштабируемые команды продаж и поддержки, которые увеличивают выручку без роста операционных затрат.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/contacts" className="rounded-lg bg-accent px-5 py-3 font-semibold text-black">
            Обсудить проект
          </Link>
          <Link to="/services" className="rounded-lg border border-white/20 px-5 py-3">
            Смотреть услуги
          </Link>
        </div>
      </div>
    </section>

    <section className="section-container">
      <SectionTitle title="О компании" subtitle="HyperCC объединяет экспертизу в продажах, аналитике и клиентском сервисе." />
      <div className="glass rounded-2xl p-6 text-white/80">
        С 2018 года мы помогаем бизнесу запускать каналы продаж, усиливать команду и автоматизировать коммуникации.
      </div>
    </section>

    <section className="section-container">
      <SectionTitle title="Услуги" subtitle="Готовые решения для роста продаж и сервиса." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <motion.article
            key={service.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-5"
          >
            <div className="text-3xl">{service.icon}</div>
            <h3 className="mt-3 text-xl font-semibold">{service.title}</h3>
            <p className="mt-2 text-white/75">{service.description}</p>
          </motion.article>
        ))}
      </div>
    </section>

    <section className="section-container grid gap-6 md:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric} className="glass rounded-2xl p-6 text-center text-xl font-semibold">
          {metric}
        </div>
      ))}
    </section>

    <section className="section-container grid gap-6 lg:grid-cols-2">
      <div className="glass rounded-2xl p-6">
        <h3 className="text-2xl font-semibold">Как мы работаем</h3>
        <ol className="mt-4 space-y-3 text-white/80">
          <li>1. Диагностика текущей воронки и KPI.</li>
          <li>2. Подготовка стратегии и скриптов.</li>
          <li>3. Запуск команды и обучение.</li>
          <li>4. Еженедельная аналитика и оптимизация.</li>
        </ol>
      </div>
      <div className="glass rounded-2xl p-6">
        <h3 className="text-2xl font-semibold">Кейсы / результаты</h3>
        <p className="mt-4 text-white/80">
          Для fintech-клиента снизили стоимость лида на 27% и увеличили долю повторных продаж на 32% за 3 месяца.
        </p>
      </div>
    </section>

    <section className="section-container">
      <div className="rounded-3xl bg-gradient-to-r from-accent/30 to-transparent p-8 text-center">
        <h3 className="text-3xl font-semibold">Готовы усилить продажи?</h3>
        <Link to="/contacts" className="mt-5 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-black">
          Получить консультацию
        </Link>
      </div>
    </section>
  </>
);
