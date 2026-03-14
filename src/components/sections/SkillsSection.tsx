"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const categories = [
  {
    title: "Mobile Development",
    skills: [
      { name: "Flutter", icon: "🦋", level: 90 },
      { name: "Dart", icon: "🎯", level: 85 },
      { name: "Android Native", icon: "🤖", level: 88 },
      { name: "Kotlin", icon: "🟣", level: 82 },
      { name: "Jetpack Compose", icon: "🧩", level: 78 },
      { name: "Android XML", icon: "📐", level: 85 },
    ],
  },
  {
    title: "Architecture & Concepts",
    skills: [
      { name: "MVVM Architecture", icon: "🏗️", level: 90 },
      { name: "Clean Architecture", icon: "🧱", level: 85 },
      { name: "REST APIs", icon: "🔌", level: 92 },
      { name: "API Integration", icon: "🔗", level: 90 },
      { name: "State Management", icon: "⚙️", level: 85 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Android Studio", icon: "💻", level: 95 },
      { name: "VS Code", icon: "📝", level: 90 },
      { name: "Git", icon: "🔀", level: 88 },
      { name: "GitHub", icon: "🐙", level: 85 },
      { name: "Postman", icon: "📮", level: 88 },
      { name: "Firebase", icon: "🔥", level: 80 },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "SQLite", icon: "🗄️", level: 85 },
      { name: "Firebase Firestore", icon: "☁️", level: 80 },
    ],
  },
];

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="py-28 relative bg-surface/30">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block"
        >
          Tech Stack
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
        >
          Tools & <span className="gradient-text">Technologies</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted text-lg max-w-2xl mb-14"
        >
          My arsenal of technologies for building world-class mobile applications.
        </motion.p>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === i
                  ? "bg-primary text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                  : "glass text-muted hover:text-foreground border border-border/50"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {categories[activeCategory].skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="gradient-border glass p-6 rounded-2xl group cursor-default"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{skill.icon}</span>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{skill.name}</h4>
                  <span className="text-xs text-primary font-bold">{skill.level}%</span>
                </div>
              </div>
              <div className="w-full h-2 bg-border/30 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: "easeOut" }}
                  className="h-full rounded-full relative"
                  style={{ background: "linear-gradient(90deg, var(--gradient-start), var(--gradient-end))" }}
                >
                  <div className="absolute right-0 top-0 bottom-0 w-6 bg-white/10 blur-sm" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills */}
        <div className="mt-20">
          <h3 className="text-xl font-bold mb-8 text-center text-foreground">
            Soft Skills
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Problem Solving", "Self Learning", "Teamwork", "Communication", "Time Management", "Adaptability", "Attention to Detail"].map((s, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3, scale: 1.05 }}
                className="px-5 py-2.5 rounded-full glass border border-border/50 text-sm font-medium text-muted hover:text-primary hover:border-primary/50 transition-all duration-300 cursor-default"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
