import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { GovernmentAgencies } from './components/GovernmentAgencies';
import { JobSectors } from './components/JobSectors';
import { JobSearchTips } from './components/JobSearchTips';
import { OnlinePlatforms } from './components/OnlinePlatforms';
import { DocumentsRequired } from './components/DocumentsRequired';
import { LaborLaws } from './components/LaborLaws';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white font-['Tajawal',sans-serif]">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Hero />
        <GovernmentAgencies />
        <JobSectors />
        <OnlinePlatforms />
        <JobSearchTips />
        <DocumentsRequired />
        <LaborLaws />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
