"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPrisma,
  SiTailwindcss,
  SiGit,
  SiVercel,
} from "react-icons/si";

const categories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools & Database" },
];

const technologies = [
  {
    name: "Next.js",
    category: "frontend",
    proficiency: 90,
    level: "Advanced",
    description:
      "Creating fast, SEO-friendly full-stack web applications with App Router, SSR, and API routes.",
    icon: SiNextdotjs,
    color: "#ffffff",
  },
  {
    name: "React",
    category: "frontend",
    proficiency: 92,
    level: "Advanced",
    description:
      "Building dynamic, component-based user interfaces with hooks, state management, and modern React patterns.",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "TypeScript",
    category: "frontend",
    proficiency: 85,
    level: "Competent",
    description:
      "Writing type-safe, scalable code with TypeScript's static analysis, interfaces, and generics.",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    proficiency: 95,
    level: "Expert",
    description:
      "Crafting highly customized, fluid, and responsive user interfaces with utility-first CSS.",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "Node.js",
    category: "backend",
    proficiency: 88,
    level: "Advanced",
    description:
      "Developing robust server-side applications and RESTful APIs with the Node.js runtime environment.",
    icon: SiNodedotjs,
    color: "#339933",
  },
  {
    name: "Express.js",
    category: "backend",
    proficiency: 85,
    level: "Advanced",
    description:
      "Building scalable backend services with Express.js middleware, routing, and authentication patterns.",
    icon: SiExpress,
    color: "#ffffff",
  },
  {
    name: "PHP",
    category: "backend",
    proficiency: 86,
    level: "Advanced",
    description:
      "Engineering raw OOP PHP 8.2+ MVC applications, service-repository layers, and secure server-side systems.",
    icon: SiPhp,
    color: "#777BB4",
  },
  {
    name: "MongoDB",
    category: "tools",
    proficiency: 82,
    level: "Competent",
    description:
      "Designing flexible NoSQL database schemas with Mongoose ODM, aggregation pipelines, and indexing.",
    icon: SiMongodb,
    color: "#47A248",
  },
  {
    name: "MySQL",
    category: "tools",
    proficiency: 85,
    level: "Advanced",
    description:
      "Designing normalized relational database schemas, PDO queries, migrations, and indexed tables in MySQL.",
    icon: SiMysql,
    color: "#4479A1",
  },
  {
    name: "PostgreSQL",
    category: "tools",
    proficiency: 82,
    level: "Competent",
    description:
      "Building reliable relational data models with ACID compliance, complex joins, and query optimization.",
    icon: SiPostgresql,
    color: "#4169E1",
  },
  {
    name: "Prisma",
    category: "tools",
    proficiency: 84,
    level: "Advanced",
    description:
      "Type-safe database modeling, schema migrations, and clean relational queries with Prisma ORM.",
    icon: SiPrisma,
    color: "#2DD4BF",
  },
  {
    name: "Git & GitHub",
    category: "tools",
    proficiency: 90,
    level: "Advanced",
    description:
      "Version control management, feature branching, pull request workflows, and collaborative development.",
    icon: SiGit,
    color: "#F05032",
  },
  {
    name: "Postman & Vercel",
    category: "tools",
    proficiency: 88,
    level: "Advanced",
    description:
      "API testing, endpoint benchmarking, environment deployment, and CI/CD pipelines on Vercel.",
    icon: SiVercel,
    color: "#00b4d8",
  },
];

export default function TechStack() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("all");

  const filteredTechnologies =
    activeTab === "all"
      ? technologies
      : technologies.filter((tech) => tech.category === activeTab);

  return (
    <section
      ref={sectionRef}
      id="techstack"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-[#00b4d8]/3 blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#f72585]/3 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-sm uppercase tracking-[0.2em] text-[#00b4d8] font-medium mb-3">
            Technical Proficiency
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Skills &amp; <span className="gradient-text">Tech Stack</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            A categorized breakdown of my technical skills displayed with graphical proficiency indicators.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 relative cursor-pointer ${
                  isActive
                    ? "text-white shadow-lg shadow-[#00b4d8]/20"
                    : "text-muted-foreground hover:text-foreground bg-white/[0.03] border border-white/[0.08]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="tech-tab-active"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00b4d8] via-[#7c3aed] to-[#f72585] -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid with Graphical Progress Bars */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredTechnologies.map((tech, index) => {
            const IconComponent = tech.icon;
            return (
              <motion.div
                key={tech.name}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.05 * index }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group relative p-6 rounded-2xl bg-secondary/20 border border-border hover:border-transparent transition-all duration-500 cursor-default overflow-hidden"
              >
                {/* Radial Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${tech.color}15, transparent 70%)`,
                  }}
                />

                {/* Top Row: Icon + Name & Level Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="relative w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${tech.color}15` }}
                    >
                      <IconComponent size={24} style={{ color: tech.color }} />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-foreground group-hover:text-white transition-colors duration-300">
                        {tech.name}
                      </h4>
                      <span className="text-[11px] text-muted-foreground/70 uppercase tracking-wider font-medium">
                        {tech.category}
                      </span>
                    </div>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold border"
                    style={{
                      backgroundColor: `${tech.color}10`,
                      color: tech.color,
                      borderColor: `${tech.color}30`,
                    }}
                  >
                    {tech.proficiency}%
                  </span>
                </div>

                {/* Description */}
                <p className="relative text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                  {tech.description}
                </p>

                {/* Graphical Progress Bar */}
                <div className="relative pt-1">
                  <div className="flex justify-between items-center text-[10px] text-muted-foreground font-mono mb-1.5">
                    <span>Proficiency</span>
                    <span style={{ color: tech.color }}>{tech.level}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/[0.08] overflow-hidden p-0.5 border border-white/[0.05]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${tech.proficiency}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.1 * index, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${tech.color}80, ${tech.color})`,
                        boxShadow: `0 0 10px ${tech.color}60`,
                      }}
                    />
                  </div>
                </div>

                {/* Bottom Accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{
                    background: `linear-gradient(90deg, ${tech.color}, transparent)`,
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}