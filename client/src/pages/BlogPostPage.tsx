import { Link, useParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { blogPosts } from '../data/content';

export const BlogPostPage = () => {
  const { postId } = useParams();
  const post = blogPosts.find((entry) => entry.id === postId);

  if (!post) {
    return (
      <section className="section-container">
        <p>Статья не найдена.</p>
      </section>
    );
  }

  return (
    <section className="section-container max-w-3xl">
      <SEO title={post.title} description={post.excerpt} />
      <p className="text-sm text-white/60">{post.date}</p>
      <h1 className="mt-2 text-4xl font-bold">{post.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-white/80">{post.content}</p>
      <Link to="/blog" className="mt-8 inline-block text-accent">
        ← Назад к блогу
      </Link>
    </section>
  );
};
