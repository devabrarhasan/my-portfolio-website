import { notFound } from "next/navigation";
import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import ProjectDetailView from "@/components/portfolio/ProjectDetailView";
import { projects, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Md Abrar Hasan",
    };
  }

  return {
    title: `${project.title} — ${project.subtitle} | Md Abrar Hasan`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <main className="min-h-screen overflow-x-hidden flex flex-col">
      <Navbar />
      <div className="flex-1">
        <ProjectDetailView project={project} otherProjects={otherProjects} />
      </div>
      <Footer />
    </main>
  );
}
