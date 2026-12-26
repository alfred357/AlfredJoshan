/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PROJECTS } from './data/projects';
import { Project } from './types';
import { Navbar } from './components/Navbar';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { BackgroundSection } from './components/BackgroundSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { Footer } from './components/Footer';
import profilePhoto from './assets/images/cvprofile.jpg';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-paper text-ink font-sans">
      <Navbar profilePhoto={profilePhoto} />

      <main>
        <AboutSection profilePhoto={profilePhoto} />
        <ProjectsSection projects={PROJECTS} onSelectProject={setSelectedProject} />
        <BackgroundSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
