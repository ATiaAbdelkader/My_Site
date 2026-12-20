'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Publications from '@/components/Publications';
import AcademicProfiles from '@/components/AcademicProfiles';
import Talks from '@/components/Talks';
import Teaching from '@/components/Teaching';
import Grants from '@/components/Grants';
import ResearchTimeline from '@/components/ResearchTimeline';
import Services from '@/components/Services';
import Achievements from '@/components/Achievements';
import KnowledgeHub from '@/components/KnowledgeHub';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import ScrollProgress from '@/components/ScrollProgress';

// Heavy / below-the-fold widgets are code-split so the first paint only
// ships the core sections. Chatbot, onboarding and notifications are
// client-only UI, so they skip server rendering entirely.
const Onboarding = dynamic(() => import('@/components/Onboarding'), { ssr: false });
const Chatbot = dynamic(() => import('@/components/Chatbot'), { ssr: false });
const SmartNotifications = dynamic(() => import('@/components/SmartNotifications'), { ssr: false });
const InteractiveMap = dynamic(() => import('@/components/InteractiveMap'));
const ImageGallery = dynamic(() => import('@/components/ImageGallery'));
const BookingCalendar = dynamic(() => import('@/components/BookingCalendar'));

const STORAGE_KEY = 'portfolio-onboarding-completed';

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const completed = localStorage.getItem(STORAGE_KEY);
    if (!completed) {
      setShowOnboarding(true);
    }
    setMounted(true);
  }, []);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-600 focus:text-white focus:font-medium"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      {mounted && showOnboarding && (
        <Onboarding onComplete={handleOnboardingComplete} />
      )}
      <Navbar />
      <SmartNotifications />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Publications />
        <AcademicProfiles />
        <Talks />
        <Teaching />
        <Grants />
        <ResearchTimeline />
        <Services />
        <Achievements />
        <ImageGallery />
        <InteractiveMap />
        <KnowledgeHub />
        <Testimonials />
        <BookingCalendar />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <Chatbot />
    </div>
  );
}
