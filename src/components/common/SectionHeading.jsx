// Reusable section title.  align = "center" | "left"
export default function SectionHeading({
  title,
  text,
  align = "center",
  light = false,
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`mb-10 max-w-3xl lg:mb-12 ${alignClass}`}>
      <h2
        className={`text-3xl font-semibold leading-tight sm:text-4xl ${light ? "!text-white" : ""}`}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`mt-2 block h-1 w-16 rounded-full bg-brand-500 ${align === "center" ? "mx-auto" : ""}`}
      />
      {text && (
        <p
          className={`mt-4 text-[16px] leading-relaxed sm:text-[20px] ${light ? "text-white/80" : "text-slate-600"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
