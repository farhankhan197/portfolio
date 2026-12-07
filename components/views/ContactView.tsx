"use client";
import { useState, JSX } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { socialLinks, getSocialIcon } from "@/lib/data";

export default function ContactView(): JSX.Element {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "", website: "" });
      } else {
        const data = await response.json().catch(() => null);
        setErrorMessage(data?.error || "Failed to send message.");
        setSubmitStatus("error");
      }
    } catch {
      setErrorMessage("Network error. Please try again or email directly.");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-6 bg-transparent text-foreground">
      <NavBar />

      <main className="w-full max-w-[39rem] px-6 flex-1 mt-24 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Contact Me
          </h1>
          <p className="text-base text-muted-foreground mt-2">
            Reach out for technical advisory, collaborations, or engineering inquiries.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-3 mb-6 items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {socialLinks.map((link) => (
            <Link
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              title={link.name}
              className="p-2.5 bg-muted/70 rounded-full hover:bg-muted transition-colors"
            >
              {getSocialIcon(link.iconName)}
            </Link>
          ))}
        </motion.div>

        <Link
          href="mailto:farhankhan.code@gmail.com"
          className="inline-flex items-center gap-2 text-base font-medium hover:underline mb-4"
        >
          <Mail className="h-4 w-4" />
          <span>farhankhan.code@gmail.com</span>
        </Link>

        <span className="inline-flex mb-8 items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-full text-xs font-medium">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          Open to Advisory &amp; Collaborations
        </span>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full bg-background/55 backdrop-blur-lg border border-border/80 rounded-2xl shadow-sm p-6 sm:p-8"
        >
          <h2 className="text-lg font-semibold mb-4">Send a Message</h2>

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="name" className="block text-sm text-muted-foreground mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              maxLength={120}
              className="w-full p-2.5 border border-border rounded-lg bg-transparent text-foreground focus:outline-none focus:border-primary"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-sm text-muted-foreground mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              maxLength={200}
              className="w-full p-2.5 border border-border rounded-lg bg-transparent text-foreground focus:outline-none focus:border-primary"
            />
          </div>

          <div className="mb-5">
            <label htmlFor="message" className="block text-sm text-muted-foreground mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              maxLength={5000}
              className="w-full p-2.5 border border-border rounded-lg bg-transparent text-foreground focus:outline-none focus:border-primary"
            />
          </div>

          {submitStatus === "success" && (
            <div className="mb-4 p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-lg text-sm text-center">
              Message sent successfully! I&apos;ll get back to you soon.
            </div>
          )}
          {submitStatus === "error" && (
            <div className="mb-4 p-3 bg-red-500/15 border border-red-500/30 text-red-500 rounded-lg text-sm text-center">
              {errorMessage || "Failed to send message. Please try again or email me directly."}
            </div>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </main>

      <Footer />
    </div>
  );
}
