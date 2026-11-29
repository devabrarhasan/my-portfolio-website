"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  AlertTriangle,
  Sparkles,
  Code2,
  Briefcase,
  FolderGit2,
} from "lucide-react";

const GithubIcon = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export default function ProjectDetailView({ project, otherProjects }) {
  return (
    <div className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#00b4d8]/[0.05] blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] rounded-full bg-[#7c3aed]/[0.05] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#f72585]/[0.04] blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Breadcrumb / Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground bg-white/[0.04] border border-white/10 hover:border-[#00b4d8]/40 hover:bg-[#00b4d8]/10 transition-all duration-300 group"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform duration-300"
            />
            Back to Projects
          </Link>

          <span className="text-xs uppercase tracking-[0.2em] text-[#00b4d8] font-semibold px-3.5 py-1.5 rounded-full border border-[#00b4d8]/20 bg-[#00b4d8]/5">
            {project.category}
          </span>
        </motion.div>

        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-10"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#00b4d8] font-semibold mb-2">
            {project.subtitle}
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
            <span className="gradient-text">{project.title}</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mb-7">
            {project.description}
          </p>

          {/* Primary Action Links */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#00b4d8] via-[#7c3aed] to-[#f72585] hover:shadow-lg hover:shadow-[#00b4d8]/25 transition-all duration-300"
            >
              <ExternalLink size={16} />
              Visit Live Application
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-white/[0.05] border border-white/15 hover:bg-white/[0.1] hover:border-white/25 transition-all duration-300"
            >
              <GithubIcon size={16} />
              {project.githubLabel || "View GitHub Repository (Client)"}
            </a>
          </div>
        </motion.div>

        {/* Project Showcase Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#14141a] shadow-2xl shadow-black/60 mb-10"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} — Application Preview`}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10]/70 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Quick Project Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 sm:p-6 border-t border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#00b4d8]/10 border border-[#00b4d8]/20 flex items-center justify-center text-[#00b4d8] shrink-0">
                <Briefcase size={16} />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground block">
                  Role
                </span>
                <span className="text-sm font-medium text-foreground">
                  {project.role}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#7c3aed]/10 border border-[#7c3aed]/20 flex items-center justify-center text-[#7c3aed] shrink-0">
                <Code2 size={16} />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground block">
                  Architecture
                </span>
                <span className="text-sm font-medium text-foreground">
                  {project.architecture}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#f72585]/10 border border-[#f72585]/20 flex items-center justify-center text-[#f72585] shrink-0">
                <FolderGit2 size={16} />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground block">
                  Source Repository
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#00b4d8] hover:underline truncate block"
                >
                  {project.githubUrl.replace("https://", "")}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Technology Stack Used */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="p-6 sm:p-8 rounded-2xl glass-card mb-8"
        >
          <h2 className="text-sm sm:text-base font-semibold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2.5">
            <Layers size={18} className="text-[#00b4d8]" />
            Main Technology Stack Used
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {project.tags.map((tag, idx) => {
              const colors = ["#00b4d8", "#7c3aed", "#f72585", "#64ffda"];
              const color = colors[idx % colors.length];
              return (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium"
                  style={{
                    backgroundColor: `${color}14`,
                    color,
                    border: `1px solid ${color}30`,
                  }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </motion.section>

        {/* Key Features */}
        {project.keyFeatures?.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 sm:p-8 rounded-2xl glass-card mb-8"
          >
            <h2 className="text-sm sm:text-base font-semibold text-foreground uppercase tracking-wider mb-5 flex items-center gap-2.5">
              <CheckCircle2 size={18} className="text-[#64ffda]" />
              Core Capabilities &amp; Key Features
            </h2>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {project.keyFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#00b4d8]/15 text-[#00b4d8] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Challenges Faced & Future Plans */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="p-6 sm:p-8 rounded-2xl bg-amber-500/[0.04] border border-amber-500/20"
          >
            <h2 className="text-base sm:text-lg font-semibold text-amber-400 mb-4 flex items-center gap-2.5">
              <AlertTriangle size={18} />
              Challenges Faced During Development
            </h2>
            <ul className="space-y-3.5">
              {project.challenges.map((challenge, cIdx) => (
                <li
                  key={cIdx}
                  className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex items-start gap-3"
                >
                  <span className="text-amber-400 font-bold mt-0.5">•</span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 sm:p-8 rounded-2xl bg-purple-500/[0.04] border border-purple-500/20"
          >
            <h2 className="text-base sm:text-lg font-semibold text-purple-400 mb-4 flex items-center gap-2.5">
              <Sparkles size={18} />
              Potential Improvements &amp; Future Plans
            </h2>
            <ul className="space-y-3.5">
              {project.futurePlans.map((plan, pIdx) => (
                <li
                  key={pIdx}
                  className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex items-start gap-3"
                >
                  <span className="text-purple-400 font-bold mt-0.5">•</span>
                  <span>{plan}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Explore Other Projects */}
        {otherProjects?.length > 0 && (
          <section className="pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#00b4d8] font-semibold">
                  Continue Exploring
                </span>
                <h2 className="text-2xl font-bold text-foreground mt-1">
                  More Featured <span className="gradient-text">Projects</span>
                </h2>
              </div>
              <Link
                href="/#projects"
                className="text-xs sm:text-sm font-medium text-[#00b4d8] hover:underline inline-flex items-center gap-1.5"
              >
                View All Projects <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {otherProjects.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group rounded-2xl overflow-hidden glass-card hover:border-[#00b4d8]/35 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.title} preview`}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14141a] via-[#14141a]/30 to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#00b4d8] font-medium">
                        {item.subtitle}
                      </span>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-[#00b4d8] transition-colors mt-1 mb-2 flex items-center justify-between">
                        {item.title}
                        <ArrowRight
                          size={16}
                          className="opacity-60 group-hover:translate-x-1 transition-transform"
                        />
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
