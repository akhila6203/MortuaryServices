import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Phone } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle.js";
import { BLOGS, formatDate } from "../data/blogs.js";
import { SITE, formatPhone, telLink } from "../data/site.js";
import PageBanner from "../components/common/PageBanner.jsx";
import CallToAction from "../components/common/CallToAction.jsx";
import NotFound from "./NotFound.jsx";

export default function BlogDetails() {
  const { slug } = useParams();
  const post = BLOGS.find((b) => b.slug === slug);
  usePageTitle(post ? post.title : "Blog not found");

  if (!post) return <NotFound />;
  // right side list: up to 5 other articles (image + heading only)
  const more = BLOGS.filter((b) => b.slug !== slug).slice(0, 5);

  return (
    <>
      <PageBanner
        title={post.title}
        subtitle={`${post.category} | ${formatDate(post.date)} | ${post.readTime}`}
        crumbs={[{ label: "Blogs", to: "/blogs" }, { label: "Article" }]}
      />
      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] xl:gap-14">
          {/* ---------- article (left) ---------- */}
          <article className="min-w-0">
            <img src={post.image} alt={post.title} className="aspect-[16/9] w-full rounded-2xl object-cover" />
            <div className="mt-8 space-y-4 text-lg leading-[1.85] text-slate-700">
              {post.content.map((block, i) => {
                if (block.type === "h") return <h2 key={i} className="!mt-9 text-2xl font-semibold sm:text-3xl">{block.text}</h2>;
                if (block.type === "ul")
                  return (
                    <ul key={i} className="list-disc space-y-2 pl-6 marker:text-brand-500">
                      {block.items.map((it) => <li key={it}>{it}</li>)}
                    </ul>
                  );
                return <p key={i}>{block.text}</p>;
              })}
            </div>
            <p className="mt-8 rounded-xl bg-slate-50 p-4 text-slate-600">
              This article is general information only. Rules and papers can differ in each case, so please call us and we will guide you.
            </p>
            <Link to="/blogs" className="mt-8 inline-flex items-center gap-2 font-semibold text-navy-800 hover:text-brand-600">
              <ArrowLeft size={20} /> Back to all blogs
            </Link>
          </article>

          {/* ---------- more to read (right) ---------- */}
          <aside className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h2 className="text-2xl font-semibold">More to read</h2>
              <span aria-hidden="true" className="mt-3 block h-1 w-14 rounded-full bg-brand-500" />
              <ul className="mt-5 space-y-4">
                {more.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/blogs/${p.slug}`} className="group flex items-center gap-4">
                      <img src={p.image} alt="" loading="lazy" className="h-20 w-24 shrink-0 rounded-xl object-cover sm:h-24 sm:w-28" />
                      <span className="font-semibold leading-snug text-navy-800 group-hover:text-brand-600">{p.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* <div className="rounded-2xl bg-navy-800 p-6 text-white">
              <h2 className="text-2xl font-semibold !text-white">Need help now?</h2>
              <p className="mt-2 text-white/85">Call us any time, day or night.</p>
              <a href={telLink(SITE.phoneMain)} className="btn-primary mt-5 w-full">
                <Phone size={20} /> {formatPhone(SITE.phoneMain)}
              </a>
            </div> */}
            {/* <div className="rounded-2xl bg-navy-800 p-6 text-white">
  <h2 className="text-2xl font-semibold !text-white">Need help now?</h2>
  <p className="mt-2 text-white/85">Call us any time, day or night.</p>

  <a href={telLink(SITE.phoneMain)} className="btn-primary mt-5 w-full">
    <Phone size={20} /> {formatPhone(SITE.phoneMain)}
  </a>

  <a href={telLink(SITE.phoneAlt)} className="btn-primary mt-3 w-full">
    <Phone size={20} /> {formatPhone(SITE.phoneAlt)}
  </a>
</div> */}
<div className="rounded-2xl bg-navy-800 p-6 text-white">
  <h2 className="text-2xl font-semibold !text-white">
    Need help now?
  </h2>

  <p className="mt-2 text-white/85">
    Call us any time, day or night.
  </p>

  <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
    <a href={telLink(SITE.phoneMain)} className="btn-primary w-full justify-center whitespace-nowrap px-2 text-sm sm:text-base">
      <Phone size={18} /> {formatPhone(SITE.phoneMain)}
    </a>

    <a href={telLink(SITE.phoneAlt)} className="btn-primary w-full justify-center whitespace-nowrap px-2 text-sm sm:text-base">
      <Phone size={18} /> {formatPhone(SITE.phoneAlt)}
    </a>
  </div>
</div>
          </aside>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
