import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { SectionTitle } from '../components/SectionTitle';
import { blogPosts } from '../data/content';

export const BlogPage = () => (
  <section className="section-container">
    <SEO title="Блог HyperCC" description="Материалы HyperCC про продажи, сервис и автоматизацию." />
    <SectionTitle title="Блог" subtitle="Статьи и исследования команды HyperCC." />
    <div className="space-y-4">
      {blogPosts.map((post) => (
        <article key={post.id} className="glass rounded-2xl p-5">
          <p className="text-sm text-white/60">{post.date}</p>
          <h3 className="mt-1 text-2xl font-semibold">{post.title}</h3>
          <p className="mt-3 text-white/80">{post.excerpt}</p>
          <Link className="mt-4 inline-block text-accent" to={`/blog/${post.id}`}>
            Читать статью →
          </Link>
        </article>
      ))}
    </div>
  </section>
);
