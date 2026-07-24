"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
} from "react-icons/si";

const technologies = [
  {
    name: "Next.js",
    description:
      "Creating fast, SEO-friendly full-stack web applications with App Router, server-side rendering, and API routes.",
    icon: SiNextdotjs,
    color: "#ffffff",
  },
  {
    name: "React",
    description:
      "Building dynamic, component-based user interfaces with hooks, state management, and modern React patterns.",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "TypeScript",
    description:
      "Writing type-safe, scalable code with TypeScript's static analysis, interfaces, generics, and advanced type system.",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "Node.js",
    description:
      "Developing robust server-side applications and RESTful APIs with the Node.js runtime environment.",
    icon: SiNodedotjs,
    color: "#339933",
  },
  {
    name: "Express.js",
    description:
      "Building scalable backend services with Express.js middleware, routing, and authentication patterns.",
    icon: SiExpress,
    color: "#ffffff",
  },
  {
    name: "MongoDB",
    description:
      "Designing flexible NoSQL database schemas with Mongoose ODM, aggregation pipelines, and indexing strategies.",
    icon: SiMongodb,
    color: "#47A248",
  },
];

export default function TechStack() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm uppercase tracking-[0.2em] text-[#00b4d8] font-medium mb-3">
            What I work with
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Technologies and tools I use to bring ideas to life, from concept to
            production-ready applications.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {technologies.map((tech, index) => {
            const IconComponent = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-6 rounded-2xl bg-secondary/20 border border-border hover:border-transparent transition-all duration-500 cursor-default overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${tech.color}15, transparent 70%)`,
                  }}
                />
                <div
                  className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${tech.color}15` }}
                >
                  <IconComponent size={28} style={{ color: tech.color }} />
                </div>
                <h4 className="relative text-base font-semibold text-foreground mb-2 group-hover:text-white transition-colors duration-300">
                  {tech.name}
                </h4>
                <p className="relative text-sm text-muted-foreground leading-relaxed">
                  {tech.description}
                </p>
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{
                    background: `linear-gradient(90deg, ${tech.color}, transparent)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}