import type { ComponentType } from 'react';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Notes from '@/components/Notes';
import SideProjects from '@/components/SideProjects';
import Signals from '@/components/Signals';
import Work from '@/components/Work';
import { notes } from '@/lib/data';

type NumberedSection = ComponentType<{ index: string }>;

const sections: NumberedSection[] = [
  Work,
  SideProjects,
  ...(notes.length > 0 ? [Notes] : []),
  Experience,
  About,
  Contact,
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Signals />
        {sections.map((SectionBlock, i) => (
          <SectionBlock
            key={SectionBlock.name}
            index={String(i + 1).padStart(2, '0')}
          />
        ))}
      </main>
      <Footer />
    </>
  );
}
