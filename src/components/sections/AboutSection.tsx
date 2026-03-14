"use client";

import { motion } from "framer-motion";
import { Smartphone, Layers, Rocket, BookOpen } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    { icon: <Smartphone className="w-6 h-6" />, title: "Android Native", desc: "Kotlin, Jetpack Compose, XML — building robust, high-performance Android applications." },
    { icon: <Layers className="w-6 h-6" />, title: "Flutter Cross-Platform", desc: "Creating beautiful, natively compiled mobile apps from a single Dart codebase." },
    { icon: <Rocket className="w-6 h-6" />, title: "Clean Architecture", desc: "MVVM, state management, REST APIs — scalable applications with clean, testable code." },
    { icon: <BookOpen className="w-6 h-6" />, title: "Continuous Growth", desc: "Always learning new technologies, frameworks, and patterns to deliver better solutions." },
  ];

  return (
    <section id="about" className="py-28 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-20 items-start">

          {/* Text Column */}
          <div className="lg:w-1/2">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block"
            >
              About Me
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8"
            >
              Passionate about{" "}
              <span className="gradient-text">mobile craft</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-5 text-muted text-lg leading-relaxed"
            >
              <p>
                I am <span className="text-foreground font-semibold">Zeyad Ragab Zaki</span>, a dedicated Mobile Application Developer from Egypt.
                I specialize in <span className="text-foreground font-medium">Android Native</span> development using Kotlin and Jetpack Compose,
                as well as cross-platform development using <span className="text-foreground font-medium">Flutter</span> and Dart.
              </p>
              <p>
                Currently a second-year student at Faculty of Computers and Information, Lotus University — Minya.
                I honed my Android skills through the <span className="text-primary">Digital Egypt Pioneers Initiative (DEPI)</span> and
                am currently deepening my Flutter expertise at the <span className="text-primary">National Telecommunication Institute (NTI)</span>.
              </p>
              <p>
                I enjoy building mobile apps that combine blazing performance, beautiful interfaces,
                and real-world usability. Every pixel matters.
              </p>
            </motion.div>
          </div>

          {/* Cards Column */}
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="gradient-border glass p-7 rounded-2xl group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 text-foreground">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
