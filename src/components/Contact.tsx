import { useState, type FormEvent } from "react";
import { FiCheckCircle, FiMail, FiMapPin, FiSend } from "react-icons/fi";

interface FormData {
  name: string;
  email: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  message: "",
};

const CONTACT_EMAIL = "dwiwahyue4@gmail.com";

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name}`,
          _template: "table",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitted(true);
      setFormData(initialForm);
    } catch {
      setError(
        "Gagal mengirim pesan. Silakan coba lagi atau kirim langsung melalui email."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-300">
          Get in Touch
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-2">Contact Me</h2>
        <p className="text-white/75 mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Have a project idea, question, or just want to say hello? Feel free to
          reach out!
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 space-y-4">
          <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-[#ff8181]/20 p-6 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-300/20 flex items-center justify-center text-rose-200 shrink-0">
                <FiMail size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-rose-200">Email</h3>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-white/85 hover:text-rose-200 transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-300/20 flex items-center justify-center text-rose-200 shrink-0">
                <FiMapPin size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-rose-200">
                  Location
                </h3>
                <p className="text-sm text-white/85">Indonesia</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 rounded-3xl bg-white/10 backdrop-blur-md border border-[#ff8181]/20 p-6 sm:p-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-8 space-y-4">
              <FiCheckCircle className="text-rose-300" size={44} />
              <h3 className="text-xl font-semibold">Message Sent!</h3>
              <p className="text-sm text-white/80 max-w-sm">
                Thank you for reaching out. I&apos;ll get back to you as soon as
                possible.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-[#ff8181]/20 text-sm font-medium transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-white/85 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-rose-300 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-white/85 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-rose-300 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-white/85 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="Write your message here..."
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-rose-300 transition-colors resize-none"
                />
              </div>

              {error && (
                <p className="text-sm text-rose-300 bg-rose-500/10 border border-rose-400/30 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full bg-rose-500 hover:bg-rose-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium text-sm transition-colors shadow-lg shadow-rose-950/40 cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <FiSend size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
