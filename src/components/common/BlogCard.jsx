import { Link } from "react-router-dom";
import { formatDate } from "../../data/blogs.js";

export default function BlogCard({ post }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <Link to={`/blogs/${post.slug}`} className="block overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-brand-600">{post.category}</span> | {formatDate(post.date)} | {post.readTime}
        </p>
        <h3 className="mt-2 text-xl font-semibold leading-snug">
          <Link to={`/blogs/${post.slug}`} className="hover:text-brand-600">{post.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-base leading-relaxed text-slate-600">{post.excerpt}</p>
        <Link to={`/blogs/${post.slug}`} className="mt-4 text-sm font-semibold text-navy-800 hover:text-brand-600">
          Continue reading
        </Link>
      </div>
    </article>
  );
}
