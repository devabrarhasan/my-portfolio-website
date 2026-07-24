"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowUpRight, X, Sparkles, AlertTriangle, Layers, Info } from "lucide-react";

const GithubIcon = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const projects = [
  {
    id: "legalease",
    title: "LegalEase",
    subtitle: "Professional Legal Services Platform",
    description:
      "A professional legal services platform connecting users with legal professionals. Features secure authentication via Better Auth with MongoDB, polished Framer Motion animations, responsive layout with Tailwind CSS 4, and real-time toast notifications.",
    image: "/project-legalease.png",
    tags: ["Next.js", "React", "MongoDB", "Better Auth", "Framer Motion", "Tailwind CSS"],
    liveUrl: "https://legal-ease-client.vercel.app",
    githubUrl: "https://github.com/abrar12678/legal-ease-client",
    featured: true,
    challenges: [
      "Integrating Better Auth with MongoDB cleanly while managing Next.js App Router dynamic session states.",
      "Ensuring fluid, zero-jank Framer Motion layout animations across high-density modal and listing layouts.",
      "Optimizing complex database query indexes for attorney profile filtering by jurisdiction and practice area."
    ],
    futurePlans: [
      "Real-time client-attorney video consultation and chat integration via WebRTC and Socket.io.",
      "Automated legal document generator using AI templates and downloadable PDF exports.",
      "Integrated online retainer payment gateway with multi-currency support."
    ]
  },
  {
    id: "cookmate",
    title: "CookMate AI",
    subtitle: "AI Recipe & Instant Nutrition Analytics",
    description:
      "An AI-powered recipe management platform with intelligent recipe generation, instant nutrition analysis from food photos, interactive exploration with custom filtering, user reviews & ratings, and an admin dashboard with interactive Recharts analytics.",
    image: "/project-cookmate.png",
    tags: ["Next.js", "React", "TanStack Query", "Recharts", "Tailwind CSS", "Gemini AI"],
    liveUrl: "https://cookmate-client.vercel.app",
    githubUrl: "https://github.com/abrar12678/cookmate-client",
    featured: true,
    challenges: [
      "Handling image upload parsing and multi-part payload streaming for Gemini AI vision nutrition extraction.",
      "Managing optimistic state updates and caching layer using TanStack Query for fast recipe bookmarking.",
      "Building responsive custom Recharts analytics dashboards that scale effortlessly across mobile viewports."
    ],
    futurePlans: [
      "Voice-guided step-by-step hands-free cooking assistant for smart kitchen displays.",
      "Personalized weekly automated meal planner with auto-generated grocery shopping lists.",
      "Community social feed allowing home chefs to share culinary variations and rate recipes."
    ]
  },
  {
    id: "drivefleet",
    title: "DriveFleet",
    subtitle: "Premium Vehicle Rental Management Platform",
    description:
      "A premium vehicle rental platform with car browsing, booking system, and add-car management. Features secure Better Auth authentication with MongoDB, responsive HeroUI components, toast notifications, and a polished dark-themed UI built with Next.js 16 and Tailwind CSS 4.",
    image: "/project-drivefleet.png",
    tags: ["Next.js 16", "React", "MongoDB", "Better Auth", "HeroUI", "Tailwind CSS"],
    liveUrl: "https://drivefleet-client.vercel.app",
    githubUrl: "https://github.com/abrar12678/drivefleet-client",
    featured: true,
    challenges: [
      "Designing complex date-range booking availability logic to prevent double bookings across overlapping reservations.",
      "Unifying modern HeroUI component styling with Tailwind CSS 4 theme variables in dark mode.",
      "Structuring multi-step car creation forms with client-side validation and file preview handling."
    ],
    futurePlans: [
      "Live GPS fleet location simulation and real-time vehicle mileage monitoring.",
      "Stripe payment gateway integration for instant deposit and rental fee processing.",
      "Automated SMS and email booking confirmation receipts with QR code vehicle pick-up verification."
    ]
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay: 0.15 * i,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [selectedProject, setSelectedProject] = useState(null);

  // Close modal on ESC key and prevent background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Ambient glow orbs */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#00b4d8]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#7c3aed]/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#f72585]/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs uppercase tracking-[0.25em] text-[#00b4d8]/80 font-semibold mb-3 px-4 py-1.5 rounded-full border border-[#00b4d8]/20 bg-[#00b4d8]/5">
            What I&apos;ve built
          </span>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 mt-4">
            Featured <span className="gradient-text">Projects</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Showcasing real-world full-stack web applications. Click &quot;View Details&quot; on any card to view tech stack, challenges faced, and future plans.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{
                y: -10,
                boxShadow:
                  "0 0 30px rgba(0, 180, 216, 0.1), 0 20px 50px rgba(0, 0, 0, 0.3)",
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="group relative rounded-2xl overflow-hidden transition-shadow duration-500 flex flex-col justify-between"
              style={{
                background: "rgba(26, 26, 26, 0.8)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              {/* Card shimmer effect */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 shimmer rounded-2xl" />

              <div>
                {/* Project Image */}
                <div className="relative h-52 sm:h-56 overflow-hidden cursor-pointer" onClick={() => setSelectedProject(project)}>
                  <img
                    src={project.image}
                    alt={`${project.title} — Project Screenshot`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/40 to-transparent" />

                  {/* Floating quick action buttons */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-3 group-hover:translate-y-0">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 text-white/70 hover:text-white transition-all duration-300 cursor-pointer"
                      aria-label="View source code on GitHub"
                    >
                      <GithubIcon size={16} />
                    </motion.a>
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 text-white/70 hover:text-[#00b4d8] transition-all duration-300 cursor-pointer"
                      aria-label="Visit live project"
                    >
                      <ExternalLink size={16} />
                    </motion.a>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6">
                  <h4 
                    onClick={() => setSelectedProject(project)}
                    className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-[#00b4d8] transition-colors duration-300 flex items-center gap-2 cursor-pointer"
                  >
                    {project.title}
                    <ArrowUpRight
                      size={18}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
                    />
                  </h4>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.slice(0, 4).map((tag, tagIdx) => {
                      const tagColors = ["#00b4d8", "#7c3aed", "#f72585", "#64ffda"];
                      const tagColor = tagColors[tagIdx % tagColors.length];
                      return (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-lg text-xs font-medium transition-all duration-300"
                          style={{
                            background: `${tagColor}15`,
                            color: tagColor,
                            border: `1px solid ${tagColor}25`,
                          }}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Buttons: View Details & Live/GitHub */}
              <div className="p-5 sm:p-6 pt-0">
                <div className="flex flex-col gap-2 pt-4 border-t border-white/5">
                  {/* View Details Button (REQUIRED) */}
                  <motion.button
                    onClick={() => setSelectedProject(project)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-white/[0.06] border border-white/10 hover:bg-[#00b4d8]/20 hover:border-[#00b4d8]/40 hover:text-[#00b4d8] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Info size={15} /> View Details &amp; Challenges
                  </motion.button>

                  <div className="flex items-center gap-2 mt-1">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-lg text-xs font-medium border border-white/10 text-muted-foreground hover:text-white hover:bg-white/[0.05] transition-all duration-300 text-center flex items-center justify-center gap-1.5"
                    >
                      <GithubIcon size={13} /> GitHub Repo
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-lg text-xs font-medium text-[#00b4d8] hover:text-white bg-[#00b4d8]/10 hover:bg-gradient-to-r hover:from-[#00b4d8] hover:to-[#7c3aed] border border-[#00b4d8]/20 hover:border-transparent transition-all duration-300 text-center flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink size={13} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>

              {/* Accent line */}
              <div
                className="h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #00b4d8, #7c3aed, transparent)",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-14"
        >
          <motion.a
            href="https://github.com/abrar12678"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-[#00b4d8] border border-white/10 hover:border-[#00b4d8]/40 hover:bg-[#00b4d8]/8 transition-all duration-300 group cursor-pointer"
          >
            <GithubIcon size={16} />
            View more projects on GitHub
            <ArrowUpRight size={14} />
          </motion.a>
        </motion.div>
      </div>

      {/* ===================== PROJECT DETAILS MODAL ===================== */}
      <AnimatePresence>
        {selectedProject && (
          <div
            data-lenis-prevent="true"
            data-lenis-prevent-wheel="true"
            data-lenis-prevent-touch="true"
            onWheel={(e) => e.stopPropagation()}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Container */}
            <motion.div
              data-lenis-prevent="true"
              data-lenis-prevent-wheel="true"
              data-lenis-prevent-touch="true"
              onWheel={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-3xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto rounded-2xl bg-[#14141a] border border-white/10 shadow-2xl shadow-black/80 z-10 my-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white/70 hover:text-white border border-white/10 hover:bg-black/80 transition-all duration-200 z-20 cursor-pointer"
                aria-label="Close details"
              >
                <X size={20} />
              </button>

              {/* Modal Banner Image */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14141a] via-[#14141a]/50 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-block text-xs uppercase tracking-widest text-[#00b4d8] font-semibold mb-1">
                    {selectedProject.subtitle}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                {/* Tech Stack Pills */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3 flex items-center gap-2">
                    <Layers size={14} className="text-[#00b4d8]" /> Technology Stack Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#00b4d8]/10 text-[#00b4d8] border border-[#00b4d8]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                    Project Overview
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Challenges Faced */}
                <div className="p-4 sm:p-5 rounded-xl bg-amber-500/5 border border-amber-500/20">
                  <h4 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
                    <AlertTriangle size={16} /> Key Challenges Faced During Development
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.challenges.map((challenge, cIdx) => (
                      <li key={cIdx} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2.5">
                        <span className="text-amber-400 font-bold mt-0.5">•</span>
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Future Plans & Potential Improvements */}
                <div className="p-4 sm:p-5 rounded-xl bg-purple-500/5 border border-purple-500/20">
                  <h4 className="text-sm font-semibold text-purple-400 mb-3 flex items-center gap-2">
                    <Sparkles size={16} /> Potential Improvements &amp; Future Plans
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.futurePlans.map((plan, pIdx) => (
                      <li key={pIdx} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2.5">
                        <span className="text-purple-400 font-bold mt-0.5">•</span>
                        <span>{plan}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modal Footer Links */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#00b4d8] via-[#7c3aed] to-[#f72585] text-center flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#00b4d8]/20 transition-all duration-300"
                  >
                    <ExternalLink size={16} /> Visit Live Application
                  </a>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-5 rounded-xl text-sm font-semibold text-white bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] text-center flex items-center justify-center gap-2 transition-all duration-300"
                  >
                    <GithubIcon size={16} /> View GitHub Repository (Client)
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
