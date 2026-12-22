import { useEffect, useState } from 'react';
import { Contact } from './components/Contact';
import { ExperienceEducation } from './components/ExperienceEducation';
import { FeaturedWork } from './components/FeaturedWork';
import { Hackathons } from './components/Hackathons';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Navbar } from './components/Navbar';
import { ProjectArchive } from './components/ProjectArchive';
import { ProjectModal } from './components/ProjectModal';
import { Skills } from './components/Skills';
import { PROFILE, type FeaturedProject } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [publicRepos, setPublicRepos] = useState(PROFILE.snapshotPublicRepos);

  useEffect(() => {
    const controller = new AbortController();

    async function refreshRepoCount() {
      try {
        const res = await fetch(`https://api.github.com/users/${PROFILE.githubHandle}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const user = (await res.json()) as { public_repos?: number };
        if (typeof user.public_repos === 'number') {
          setPublicRepos(user.public_repos);
        }
      } catch {
        // Keep bundled snapshot silently when offline or rate-limited
      }
    }

    refreshRepoCount();
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-ink">
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero publicRepos={publicRepos} />
        <FeaturedWork onSelectProject={setSelectedProject} />
        <ProjectArchive />
        <Hackathons />
        <ExperienceEducation />
        <Journey />
        <Skills />
        <Contact />
      </main>
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
