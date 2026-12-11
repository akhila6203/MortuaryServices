import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle.js";
import { SERVICES } from "../data/services.js";
import { SITE, formatPhone, telLink, whatsappLink } from "../data/site.js";
import PageBanner from "../components/common/PageBanner.jsx";

const field =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-700/20";

export default function Contact() {
  usePageTitle("Contact Us");
  const [form, setForm] = useState({ name: "", phone: "", service: SERVICES[0].title, message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Static site: the form opens WhatsApp with the message filled in
  const submit = (e) => {
    e.preventDefault();
    const text = `Hello, my name is ${form.name}.\nPhone: ${form.phone}\nService needed: ${form.service}\n${form.message}`;
    window.open(whatsappLink(SITE.phoneMain, text), "_blank", "noopener");
  };

  const cards = [
    // {
    //   icon: Phone,
    //   title: "Call us 24 x 7",
    //   lines: [{ text: formatPhone(SITE.phoneMain), href: telLink(SITE.phoneMain) }],
    // },
    {
  icon: Phone,
  title: "Call us 24 x 7",
  lines: [
    {
      text: formatPhone(SITE.phoneMain),
      href: telLink(SITE.phoneMain),
    },
    {
      text: formatPhone(SITE.phoneAlt),
      href: telLink(SITE.phoneAlt),
    },
  ],
},
    { icon: Mail, title: "Email", lines: [{ text: SITE.email, href: `mailto:${SITE.email}` }] },
    { icon: MapPin, title: "Location", lines: [{ text: SITE.address }] },
  ];

  return (
    <>
      <PageBanner title="Contact Us" subtitle="Call anytime. We are always here to help." crumbs={[{ label: "Contact Us" }]} />

      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {cards.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <Icon size={24} />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <div className="mt-2 flex flex-col">
                  {lines.map((l) =>
                    l.href ? (
                      <a key={l.text} href={l.href} className="break-all font-medium text-slate-700 hover:text-brand-600">{l.text}</a>
                    ) : (
                      <span key={l.text} className="text-slate-700">{l.text}</span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <form onSubmit={submit} className="rounded-2xl bg-slate-50 p-6 sm:p-8">
              <h2 className="text-2xl font-semibold">Send us a message</h2>
              <p className="mt-1 text-sm text-slate-600">Your message will open in WhatsApp so we can reply quickly.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Your name
                  <input required name="name" value={form.name} onChange={update} className={`${field} mt-1.5`} placeholder="Full name" />
                </label>
                <label className="block text-sm font-medium">
                  Phone number
                  <input required type="tel" name="phone" value={form.phone} onChange={update} className={`${field} mt-1.5`} placeholder="10 digit mobile" />
                </label>
                <label className="block text-sm font-medium sm:col-span-2">
                  Service needed
                  <select name="service" value={form.service} onChange={update} className={`${field} mt-1.5`}>
                    {SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}
                  </select>
                </label>
                <label className="block text-sm font-medium sm:col-span-2">
                  Message
                  <textarea name="message" rows={4} value={form.message} onChange={update} className={`${field} mt-1.5`} placeholder="Location and any details" />
                </label>
              </div>
              <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
                <Send size={18} /> Send on WhatsApp
              </button>
            </form>

            <div className="min-h-[320px] overflow-hidden rounded-2xl border border-slate-200">
              <iframe
                title="Our location on Google Maps"
                src={SITE.mapEmbed}
                loading="lazy"
                className="h-full min-h-[360px] w-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
