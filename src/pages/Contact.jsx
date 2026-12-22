
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle.js";
import { SERVICES } from "../data/services.js";
import { SITE, formatPhone, telLink } from "../data/site.js";
import PageBanner from "../components/common/PageBanner.jsx";

const field =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-700/20";

export default function Contact() {
  // usePageTitle("Contact Us");
    usePageTitle("Contact Us", "Call or WhatsApp MortuaryServices, Hyderabad, any time of day or night for freezer box, ambulance and funeral help.");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: SERVICES[0].title,
    otherService: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const update = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("");

    const selectedService =
      form.service === "Other" ? form.otherService.trim() : form.service;

    if (form.service === "Other" && !selectedService) {
      setStatus("Please enter the service you need.");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/send-mail.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          service: selectedService,
          message: form.message,
        }),
      });

      const responseText = await response.text();

let result;

try {
  result = JSON.parse(responseText);
} catch {
  console.error("PHP Response:", responseText);

  throw new Error(
    `Server error (${response.status}). Please try again later.`
  );
}

if (!response.ok || !result.success) {
  throw new Error(
    result.message || "Unable to send your message."
  );
}

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send your message.");
      }

      // setStatus("Your message has been sent successfully. We will contact you soon.");
      setShowSuccess(true);
setStatus("");
      setForm({
        name: "",
        phone: "",
        service: SERVICES[0].title,
        otherService: "",
        message: "",
      });
    } catch (error) {
      setStatus(
        error.message ||
          "Message could not be sent. Please call us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const cards = [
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
    {
      icon: Mail,
      title: "Email",
      lines: [
        {
          text: "rajesh.maniraj666@gmail.com",
          href: "mailto:rajesh.maniraj666@gmail.com",
        },
      ],
    },
    {
      icon: MapPin,
      title: "Location",
      lines: [{ text: SITE.address }],
    },
  ];

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Call anytime. We are always here to help."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {cards.map(({ icon: Icon, title, lines }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <Icon size={24} />
                </span>

                <h3 className="mt-4 text-xl font-semibold">{title}</h3>

                <div className="mt-2 flex flex-col gap-1">
                  {lines.map((line) =>
                    line.href ? (
                      <a
                        key={line.text}
                        href={line.href}
                        className="break-all font-medium text-slate-700 hover:text-brand-600"
                      >
                        {line.text}
                      </a>
                    ) : (
                      <span key={line.text} className="text-slate-700">
                        {line.text}
                      </span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <form
              onSubmit={submit}
              className="rounded-2xl bg-slate-50 p-6 sm:p-8"
            >
              <h2 className="text-2xl font-semibold">Send us a message</h2>
              <p className="mt-1 text-sm text-slate-600">
                Fill in the details below. Your message will be sent to our
                email.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Your name
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={update}
                    className={`${field} mt-1.5`}
                    placeholder="Full name"
                  />
                </label>

                <label className="block text-sm font-medium">
                  Phone number
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    className={`${field} mt-1.5`}
                    placeholder="10 digit mobile"
                    pattern="[0-9+\s()-]{10,15}"
                    title="Enter a valid phone number"
                  />
                </label>

                <label className="block text-sm font-medium sm:col-span-2">
                  Service needed
                  <select
                    name="service"
                    value={form.service}
                    onChange={update}
                    className={`${field} mt-1.5`}
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </label>

                {form.service === "Other" && (
                  <label className="block text-sm font-medium sm:col-span-2">
                    Please specify the service
                    <input
                      required
                      name="otherService"
                      value={form.otherService}
                      onChange={update}
                      className={`${field} mt-1.5`}
                      placeholder="Enter the service you need"
                    />
                  </label>
                )}

                <label className="block text-sm font-medium sm:col-span-2">
                  Message
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={update}
                    className={`${field} mt-1.5`}
                    placeholder="Location and any details"
                  />
                </label>
              </div>


{showSuccess && (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4">
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
      className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl"
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <h2
        id="success-title"
        className="mt-5 text-2xl font-bold text-slate-900"
      >
       Enquiry Submitted Successfully!
      </h2>

      <p className="mt-3 text-slate-600">
        Thank you for contacting MortuaryServices.
        We will contact you soon.
      </p>

      <button
        type="button"
        onClick={() => setShowSuccess(false)}
        className="btn-primary mt-6 w-full justify-center"
      >
        OK
      </button>
    </div>
  </div>
)}


              {status && (
                <p
                  role="status"
                  className="mt-4 text-sm font-medium text-slate-700"
                >
                  {status}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary mt-6 w-full justify-center sm:w-auto"
              >
                <Send size={18} />
                {submitting ? "Sending..." : "Send Message"}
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





