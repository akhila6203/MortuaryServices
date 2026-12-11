
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BLOGS } from "../../data/blogs.js";
import SectionHeading from "../common/SectionHeading.jsx";
import BlogCard from "../common/BlogCard.jsx";

export default function BlogsPreview({ count = 4 }) {
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        setVisibleCount(4);
      } else {
        setVisibleCount(3);
      }
    };

    updateCount();
    window.addEventListener("resize", updateCount);

    return () => window.removeEventListener("resize", updateCount);
  }, []);

  return (
    <section className="section-y bg-slate-50">
      <div className="container-x">
        <SectionHeading
          title="Helpful reading"
          text="Simple guides to help families in difficult times."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOGS.slice(0, Math.min(visibleCount, count)).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/blogs" className="btn-navy">
            All Blogs
          </Link>
        </div>
      </div>
    </section>
  );
}










// import { Link } from "react-router-dom";
// import { BLOGS } from "../../data/blogs.js";
// import SectionHeading from "../common/SectionHeading.jsx";
// import BlogCard from "../common/BlogCard.jsx";

// export default function BlogsPreview({ count = 4 }) {
//   return (
//     <section className="section-y bg-slate-50">
//       <div className="container-x">
//         <SectionHeading title="Helpful reading" text="Simple guides to help families in difficult times." />
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {BLOGS.slice(0, count).map((post) => (
//             <BlogCard key={post.slug} post={post} />
//           ))}
//         </div>
//         <div className="mt-10 text-center">
//           <Link to="/blogs" className="btn-navy">All Blogs</Link>
//         </div>
//       </div>
//     </section>
//   );
// }
