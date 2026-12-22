import { useState } from "react";
import SocialLinks from "../components/SocialLinks.jsx";
import { CONTACT_INFO } from "../utils/contactcontent.js";

const DISCORD_WEBHOOK_URL = import.meta.env.VITE_DISCORD_WEBHOOK;
const EMPTY_FORM = { name: "", email: "", message: "" };
const EMAIL = CONTACT_INFO.find((info) => info.label === "Email").value;

const STATUS = {
  sending: "Sending your message...",
  sent: "Your message has been sent!",
  failed: `Your message wasn't sent. Try again, or email ${EMAIL}.`,
};

function contactHref({ label, value }) {
  if (label === "Email") return `mailto:${value}`;
  if (label === "Phone") return `tel:${value.replace(/\s/g, "")}`;
  return null;
}

function ContactPage() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(null);

  const update = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const payload = {
      username: "Contact Form Bot",
      embeds: [
        {
          title: "New Contact Form Submission",
          color: 0x38c6d6,
          fields: [
            { name: "Name", value: formData.name || "N/A" },
            { name: "Email", value: formData.email || "N/A" },
            { name: "Message", value: formData.message || "N/A" },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    };

    try {
      if (!DISCORD_WEBHOOK_URL) throw new Error("VITE_DISCORD_WEBHOOK is not set");
      const res = await fetch(DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Webhook returned ${res.status}`);
      setStatus("sent");
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error("Error sending message:", err);
      setStatus("failed");
    }
  };

  return (
    <div data-pose="form" className="wrap flex min-h-svh items-center pt-28 pb-12">
      <div className="w-full md:ml-auto md:w-1/2">
        <h1 className="text-[clamp(3rem,7vw,5.5rem)]">Contact me</h1>
        <p className="mt-4">Have a project in mind? Let's work together to create something amazing.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block font-bold">Full name</label>
            <input id="name" name="name" type="text" autoComplete="name" required maxLength={200} className="field" value={formData.name} onChange={update} />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block font-bold">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className="field" value={formData.email} onChange={update} />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block font-bold">How can I help?</label>
            {/* Discord rejects embed fields longer than 1024 characters. */}
            <textarea id="message" name="message" rows="6" required maxLength={1024} className="field resize-y" value={formData.message} onChange={update} />
          </div>
          <button type="submit" disabled={status === "sending"} className="btn btn-solid w-full disabled:opacity-60">
            Send message
          </button>
          <p role="status" className={`min-h-6 font-semibold ${status === "failed" ? "text-[#ff8a82]" : ""}`}>
            {STATUS[status]}
          </p>
        </form>

        <dl className="mt-6 space-y-2">
          {CONTACT_INFO.map((info) => {
            const href = contactHref(info);
            return (
              <div key={info.id} className="flex flex-wrap gap-x-3">
                <dt className="text-muted">{info.label}:</dt>
                <dd className="font-semibold [overflow-wrap:anywhere]">
                  {href ? <a href={href} className="underline-offset-4 hover:underline">{info.value}</a> : info.value}
                </dd>
              </div>
            );
          })}
        </dl>
        <div className="mt-8">
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
