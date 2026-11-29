import Link from "next/link";
import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <main className="min-h-screen overflow-x-hidden flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 pt-28 pb-20">
        <div className="max-w-md w-full text-center p-8 rounded-2xl glass-card">
          <span className="text-xs uppercase tracking-[0.2em] text-[#00b4d8] font-semibold">
            404 — Not Found
          </span>
          <h1 className="text-3xl font-bold text-foreground mt-2 mb-3">
            Project Not Found
          </h1>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            The project details page you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
          <Link
            href="/#projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#00b4d8] via-[#7c3aed] to-[#f72585]"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
