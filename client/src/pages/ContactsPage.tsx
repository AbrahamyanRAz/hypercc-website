import { ContactForm } from '../components/ContactForm';
import { SEO } from '../components/SEO';
import { SectionTitle } from '../components/SectionTitle';

export const ContactsPage = () => (
  <section className="section-container">
    <SEO title="Контакты HyperCC" description="Свяжитесь с командой HyperCC и получите консультацию." />
    <SectionTitle title="Контакты" subtitle="Оставьте заявку — ответим в течение рабочего дня." />

    <div className="grid gap-6 lg:grid-cols-2">
      <ContactForm />
      <div className="space-y-4">
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-semibold">Контактные данные</h3>
          <p className="mt-3 text-white/80">Телефон: +7 (800) 555-35-35</p>
          <p className="text-white/80">Email: hello@hypercc.ru</p>
          <p className="text-white/80">Адрес: Москва, Пресненская наб., 12</p>
        </div>
        <div className="glass rounded-2xl p-2">
          <iframe
            title="Карта"
            className="h-72 w-full rounded-xl"
            loading="lazy"
            src="https://maps.google.com/maps?q=Moscow%20Presnenskaya%20embankment%2012&t=&z=13&ie=UTF8&iwloc=&output=embed"
          />
        </div>
      </div>
    </div>
  </section>
);
