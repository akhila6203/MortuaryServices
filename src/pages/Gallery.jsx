import { useState } from "react";
import usePageTitle from "../hooks/usePageTitle.js";
import { GALLERY, GALLERY_FILTERS } from "../data/gallery.js";
import PageBanner from "../components/common/PageBanner.jsx";
import Lightbox from "../components/gallery/Lightbox.jsx";
import CallToAction from "../components/common/CallToAction.jsx";

export default function Gallery() {
  // usePageTitle("Gallery");
    usePageTitle("Gallery", "Photos of our freezer boxes, mortuary vans, ambulances and funeral arrangements in Hyderabad.");
  const [filter, setFilter] = useState("All");
  const [openIndex, setOpenIndex] = useState(null);

  const items = filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter);

  return (
    <>
      <PageBanner title="Gallery" subtitle="Our freezer boxes, cold storage, vehicles and the work we do for families." crumbs={[{ label: "Gallery" }]} />
      <section className="section-y">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap justify-center gap-2.5">
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-5 py-2.5 text-base font-semibold transition-colors ${
                  filter === f ? "bg-navy-800 text-white" : "bg-slate-100 text-navy-800 hover:bg-brand-100"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Open ${item.title}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100"
              >
                <img src={item.src} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent p-3 pt-8 text-left text-base font-medium leading-snug text-white">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {openIndex !== null && (
        <Lightbox items={items} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
      )}
      <CallToAction />
    </>
  );
}












// import { useState } from "react";
// import usePageTitle from "../hooks/usePageTitle.js";
// import { GALLERY, GALLERY_FILTERS } from "../data/gallery.js";
// import PageBanner from "../components/common/PageBanner.jsx";
// import Lightbox from "../components/gallery/Lightbox.jsx";
// import CallToAction from "../components/common/CallToAction.jsx";

// export default function Gallery() {
//   usePageTitle("Gallery");
//   const [filter, setFilter] = useState("All");
//   const [openIndex, setOpenIndex] = useState(null);

//   const items = filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter);

//   return (
//     <>
//       <PageBanner title="Gallery" subtitle="Our freezer boxes, mortuary room, vehicles and the work we do for families." crumbs={[{ label: "Gallery" }]} />
//       <section className="section-y">
//         <div className="container-x">
//           <div className="mb-8 flex flex-wrap justify-center gap-2.5">
//             {GALLERY_FILTERS.map((f) => (
//               <button
//                 key={f}
//                 type="button"
//                 onClick={() => setFilter(f)}
//                 aria-pressed={filter === f}
//                 className={`rounded-full px-5 py-2.5 text-base font-semibold transition-colors ${
//                   filter === f ? "bg-navy-800 text-white" : "bg-slate-100 text-navy-800 hover:bg-brand-100"
//                 }`}
//               >
//                 {f}
//               </button>
//             ))}
//           </div>

//           <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
//             {items.map((item, i) => (
//               <button
//                 key={item.id}
//                 type="button"
//                 onClick={() => setOpenIndex(i)}
//                 aria-label={`Open ${item.title}`}
//                 className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100"
//               >
//                 <img src={item.src} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
//                 <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent p-3 pt-8 text-left text-base font-medium leading-snug text-white">
//                   {item.title}
//                 </span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {openIndex !== null && (
//         <Lightbox items={items} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
//       )}
//       <CallToAction />
//     </>
//   );
// }
