"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin, Award } from "lucide-react";

const experience = [
  {
    title: "Freelance Mobile Developer",
    org: "El-Harefa Company",
    date: "Past Experience",
    desc: "Contributed to building and improving mobile applications. Gained real-world experience solving complex problems and collaborating with diverse clients.",
    icon: <Briefcase className="w-5 h-5" />,
  },
];

const education = [
  {
    title: "Mobile App Dev (Flutter)",
    org: "National Telecommunication Institute (NTI)",
    date: "Currently Studying",
    desc: "Intensive track focused on Flutter, Dart, Mobile UI, and REST API Integration.",
    icon: <Award className="w-5 h-5" />,
  },
  {
    title: "Android Native Development",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    date: "Completed",
    desc: "Mastered Kotlin, Jetpack Compose, Android XML, App Architecture (MVVM), and modern Android UI Development.",
    icon: <Award className="w-5 h-5" />,
  },
  {
    title: "Faculty of Computers & Information",
    org: "Lotus University — Minya",
    date: "Second Year Student",
    desc: "Studying core computer science concepts, algorithms, data structures, and software engineering principles.",
    icon: <GraduationCap className="w-5 h-5" />,
  },
];

interface CardItem {
  title: string;
  org: string;
  date: string;
  desc: string;
  icon: React.ReactNode;
}

function Card({ item, idx }: { item: CardItem; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      whileHover={{ y: -4 }}
      className="gradient-border glass p-7 rounded-2xl group"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
            {item.icon}
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
            <span className="text-sm text-muted flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3 h-3" /> {item.org}
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-border/50 text-xs font-semibold text-primary whitespace-nowrap self-start sm:self-auto">
          <Calendar className="w-3 h-3" /> {item.date}
        </span>
      </div>
      <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
    </motion.div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-28 relative bg-surface/30">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none translate-x-1/3 -translate-y-1/3" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block"
        >
          Journey
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-16"
        >
          Experience & <span className="gradient-text">Education</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px bg-border flex-1" />
              <h3 className="text-xl font-bold flex items-center gap-2.5">
                <Briefcase className="text-primary w-5 h-5" /> Experience
              </h3>
              <div className="h-px bg-border flex-1" />
            </div>
            <div className="flex flex-col gap-5">
              {experience.map((item, i) => <Card key={i} item={item} idx={i} />)}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px bg-border flex-1" />
              <h3 className="text-xl font-bold flex items-center gap-2.5">
                <GraduationCap className="text-primary w-5 h-5" /> Education
              </h3>
              <div className="h-px bg-border flex-1" />
            </div>
            <div className="flex flex-col gap-5">
              {education.map((item, i) => <Card key={i} item={item} idx={i} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
