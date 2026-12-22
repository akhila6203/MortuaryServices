import usePageTitle from "../hooks/usePageTitle.js";
import { BLOGS } from "../data/blogs.js";
import PageBanner from "../components/common/PageBanner.jsx";
import BlogCard from "../components/common/BlogCard.jsx";
import CallToAction from "../components/common/CallToAction.jsx";

export default function Blogs() {
  // usePageTitle("Blogs");
    usePageTitle("Blogs", "Simple, helpful guides on what to do after a death, freezer boxes, body transportation, last rites and more.");
  return (
    <>
      <PageBanner title="Blogs" subtitle="Guides and information for families." crumbs={[{ label: "Blogs" }]} />
      <section className="section-y">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOGS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
      <CallToAction />
    </>
  );
}
