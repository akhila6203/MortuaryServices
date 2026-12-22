import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { SLIDES } from "../../data/slides.js";
import { SITE, formatPhone, telLink } from "../../data/site.js";

const AUTO_MS = 6000;

export default function HeroSlider({ slides = SLIDES }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  // auto slide
  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(next, AUTO_MS);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Our services"
      className="relative h-[560px] overflow-hidden bg-navy-900 sm:h-[540px] md:h-[400px] lg:h-[420px] xl:h-[460px] 2xl:h-[500px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
    >
      {slides.map((slide, i) => {
        const active = i === index;
         const Heading = i === 0 ? "h1" : "h2"; // one h1 on the home page
        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ${active ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {/* image: top on mobile, right side (slanted edge) on large screens */}
            <img
              src={slide.image}
              // alt=""
             alt={slide.title}
              style={{ objectPosition: slide.imagePosition }}
              className="absolute left-0 top-0 h-48 w-full object-cover sm:h-56 md:left-auto md:right-0 md:h-full md:w-[48%] md:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)] lg:w-[54%]"
            />
            <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-transparent to-navy-900/30 sm:h-56 md:hidden" />

            <div className="container-x relative flex h-full items-start pt-[13.5rem] sm:pt-[15rem] md:items-center md:pt-0">
              <div key={active ? `a-${slide.id}` : `i-${slide.id}`} className={`max-w-xl pb-14 md:max-w-[52%] md:pb-8 lg:max-w-[46%] lg:pl-10 ${active ? "animate-fade-up motion-reduce:animate-none" : ""}`}>
                <Heading className="text-2xl font-semibold leading-[1.2] !text-white sm:text-3xl xl:text-4xl">{slide.title}</Heading>               
                {/* <h2 className="text-2xl font-semibold leading-[1.2] !text-white sm:text-3xl xl:text-4xl">{slide.title}</h2> */}
                <p className="mt-3 line-clamp-3 text-base leading-relaxed text-white/90 md:line-clamp-none md:text-lg">{slide.text}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={telLink(SITE.phoneMain)} className="btn-primary">
                    <Phone size={18} /> {formatPhone(SITE.phoneMain)}
                  </a>
                  <Link to={slide.cta.to} className="btn-outline-light">{slide.cta.label}</Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* arrows - left & right middle */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-2 top-[5.5rem] z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy-800 shadow transition-colors hover:bg-brand-500 hover:text-white sm:left-4 sm:top-[6.5rem] md:top-1/2 md:-translate-y-1/2"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2 top-[5.5rem] z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy-800 shadow transition-colors hover:bg-brand-500 hover:text-white sm:right-4 sm:top-[6.5rem] md:top-1/2 md:-translate-y-1/2"
      >
        <ChevronRight size={24} />
      </button>

      {/* pagination - bottom */}
      <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-brand-500" : "w-2.5 bg-white/60 hover:bg-white"}`}
          />
        ))}
      </div>
    </section>
  );
}
