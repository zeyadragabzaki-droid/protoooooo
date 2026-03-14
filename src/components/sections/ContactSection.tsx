"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Linkedin, MapPin, Github, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email format";
    if (!form.message.trim()) errs.message = "Message is required";
    else if (form.message.length < 10) errs.message = "Message must be at least 10 characters";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("sending");
    // Simulate sending — replace with EmailJS in production
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    }, 1500);
  };

  const contacts = [
    { icon: <Mail className="w-5 h-5" />, label: "Email", value: "zeyadragabzaki@gmail.com", href: "mailto:zeyadragabzaki@gmail.com" },
    { icon: <Github className="w-5 h-5" />, label: "GitHub", value: "zeyadragabzaki-droid", href: "https://github.com/zeyadragabzaki-droid" },
    { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", value: "zeyadragabzaki", href: "https://linkedin.com/in/zeyadragabzaki" },
    { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "Minya, Egypt", href: undefined },
  ];

  return (
    <section id="contact" className="py-28 relative bg-surface/30">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block"
        >
          Contact
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
        >
          Get In <span className="gradient-text">Touch</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted text-lg max-w-2xl mb-16"
        >
          Let&apos;s build something amazing together. Reach out for collaborations or just a friendly hello.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {contacts.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="gradient-border glass p-5 rounded-2xl flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  {c.icon}
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wider font-semibold">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-sm text-foreground hover:text-primary transition-colors font-medium">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-sm text-foreground font-medium">{c.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 gradient-border glass p-8 md:p-10 rounded-2xl"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="text-xs font-semibold text-muted uppercase tracking-wider mb-2 block">Name</label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: "" }); }}
                    className={`w-full bg-background border ${errors.name ? "border-red-500/50" : "border-border/50"} rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all placeholder:text-muted/50`}
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="text-xs font-semibold text-muted uppercase tracking-wider mb-2 block">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }); }}
                    className={`w-full bg-background border ${errors.email ? "border-red-500/50" : "border-border/50"} rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all placeholder:text-muted/50`}
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-xs font-semibold text-muted uppercase tracking-wider mb-2 block">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: "" }); }}
                  className={`w-full bg-background border ${errors.message ? "border-red-500/50" : "border-border/50"} rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none placeholder:text-muted/50`}
                  placeholder="Tell me about your project..."
                />
                {errors.message && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 py-4 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed group"
              >
                {status === "idle" && <><Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /> Send Message</>}
                {status === "sending" && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                {status === "success" && <><CheckCircle2 className="w-5 h-5" /> Sent Successfully!</>}
                {status === "error" && <>Failed to send. Try again.</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
