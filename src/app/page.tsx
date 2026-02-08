import Hero from "@/components/hero/Hero";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import Stories from "@/components/stories/Stories";
import Contact from "@/components/contact/Contact";
import SkillsSphere from "@/components/about/SkillsSphere";

export default function Home() {
  return (
    <main className="bg-deep-dark">
      <Hero />
      <ProjectShowcase />
      <SkillsSphere />
      <Stories />
      <Contact />
    </main>
  );
}
