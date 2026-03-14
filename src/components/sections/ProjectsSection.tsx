"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Smartphone, Filter } from "lucide-react";

const projects = [
  {
    title: "TO EGY",
    description: "A comprehensive tourism guide mobile application helping users explore restaurants, beaches, museums, historical places, airports, and hotels across Egypt. Built as a graduation project during DEPI.",
    tags: ["Android Native", "Kotlin", "Jetpack Compose", "REST APIs", "Modern UI"],
    category: "android",
    github: "https://github.com/zeyadragabzaki-droid",
    featured: true,
  },
  {
    title: "E-Commerce App",
    description: "A modern mobile shopping application with robust cart functionality, secure checkout, and seamless state management.",
    tags: ["Android Native", "Kotlin", "Jetpack Compose", "Firebase"],
    category: "android",
    github: "https://github.com/zeyadragabzaki-droid",
    featured: false,
  },
  {
    title: "Task Manager",
    description: "A lightweight and powerful task management app leveraging local database for complete offline capability.",
    tags: ["Flutter", "Dart", "SQLite"],
    category: "flutter",
    github: "https://github.com/zeyadragabzaki-droid",
    featured: false,
  },
];

const filters = ["all", "android", "flutter"];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block"
        >
          Projects
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
        >
          Featured <span className="gradient-text">Work</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted text-lg max-w-2xl mb-12"
        >
          A curated selection of my best mobile application projects.
        </motion.p>

        {/* Filter Buttons */}
        <div className="flex items-center gap-3 mb-12">
          <Filter className="w-4 h-4 text-muted" />
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-300 ${
                activeFilter === f
                  ? "bg-primary text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                  : "glass text-muted hover:text-foreground border border-border/50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className={`gradient-border glass p-8 rounded-2xl group relative overflow-hidden ${
                  project.featured ? "lg:col-span-2" : ""
                }`}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {project.featured && (
                  <div className="mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                    <Smartphone className="w-3.5 h-3.5" />
                    Featured Project
                  </div>
                )}

                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors relative z-10">
                  {project.title}
                </h3>

                <p className="text-muted leading-relaxed mb-6 relative z-10 max-w-3xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                  {project.tags.map((tag, ti) => (
                    <span key={ti} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 relative z-10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-medium text-muted hover:text-primary transition-colors text-sm"
                  >
                    <Github className="w-5 h-5" /> View Code
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
