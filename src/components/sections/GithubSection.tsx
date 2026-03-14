"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, ExternalLink, Code2 } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

export default function GithubSection() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://api.github.com/users/zeyadragabzaki-droid/repos?sort=updated&per_page=6")
      .then((r) => {
        if (!r.ok) throw new Error("Failed");
        return r.json();
      })
      .then(setRepos)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const langColor: Record<string, string> = {
    Kotlin: "#A97BFF",
    Dart: "#00B4AB",
    Java: "#b07219",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
  };

  return (
    <section id="github" className="py-28 relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block"
        >
          Open Source
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
        >
          GitHub <span className="gradient-text">Repositories</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted text-lg max-w-2xl mb-14"
        >
          My latest code contributions fetched directly from GitHub.
        </motion.p>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 rounded-full border-2 border-border border-t-primary animate-spin" />
          </div>
        ) : error ? (
          <div className="text-center py-16 glass rounded-2xl border border-red-500/20 text-red-400">
            Failed to load repositories. Please try again later.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((repo, i) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="gradient-border glass p-6 rounded-2xl group block"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                    <Github className="w-5 h-5" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                </div>

                <h3 className="text-lg font-bold mb-2 truncate group-hover:text-primary transition-colors">{repo.name}</h3>
                <p className="text-muted text-sm line-clamp-2 mb-5 leading-relaxed">{repo.description || "No description."}</p>

                <div className="flex items-center justify-between text-xs text-muted font-medium">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: langColor[repo.language] || "#6e7681" }} />
                    {repo.language || "—"}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5" /> {repo.stargazers_count}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3.5 h-3.5" /> {repo.forks_count}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {/* GitHub Profile Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/zeyadragabzaki-droid"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-border/50 text-sm font-medium text-muted hover:text-primary hover:border-primary/50 transition-all duration-300"
          >
            <Github className="w-4 h-4" /> View Full GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
