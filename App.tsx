
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Portfolio from './components/Portfolio';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from './components/Backend/Login';
import Dashboard from './components/Backend/Dashboard';
import { 
  HERO_DATA, 
  ABOUT_DATA, 
  SKILLS_DATA, 
  EXPERIENCE_DATA, 
  EDUCATION_DATA, 
  PROJECTS_DATA, 
  SERVICES_DATA, 
  CONTACT_DATA, 
  THEME_DATA, 
  NAV_LINKS 
} from './constants';

const FloatingWhatsApp = ({ whatsappUrl }: { whatsappUrl: string }) => (
  <a 
    href={whatsappUrl || '#'} 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 left-8 z-[100] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
    aria-label="Chat on WhatsApp"
  >
    <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:opacity-40"></div>
    <svg 
      viewBox="0 0 24 24" 
      width="28" 
      height="28" 
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03c0 2.12.554 4.189 1.604 6.04L0 24l6.117-1.605a11.785 11.785 0 005.93 1.588h.005c6.632 0 12.029-5.397 12.032-12.03.001-3.213-1.25-6.234-3.522-8.508z"/>
    </svg>
  </a>
);

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [targetTab, setTargetTab] = useState('overview');

  const defaultData = {
    hero: HERO_DATA,
    about: ABOUT_DATA,
    skills: SKILLS_DATA,
    experience: EXPERIENCE_DATA,
    education: EDUCATION_DATA,
    projects: PROJECTS_DATA,
    services: SERVICES_DATA,
    contact: CONTACT_DATA,
    theme: THEME_DATA,
    navLinks: NAV_LINKS
  };

  const [appData, setAppData] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_data');
      if (saved && saved !== 'undefined' && saved !== 'null') {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return { ...defaultData, ...parsed };
        }
      }
    } catch (e) {
      console.error("Failed to load saved data:", e);
    }
    return defaultData;
  });

  useEffect(() => {
    if (appData) {
      try {
        localStorage.setItem('portfolio_data', JSON.stringify(appData));
      } catch (e) {
        console.warn("Storage quota exceeded or unavailable.");
      }
      
      const root = document.documentElement;
      const { theme } = appData;
      if (theme) {
        root.style.setProperty('--primary-color', theme.primaryColor || THEME_DATA.primaryColor);
        root.style.fontSize = `${theme.baseFontSize || 16}px`;
        const fontStyleId = 'dynamic-theme-fonts';
        let fontStyle = document.getElementById(fontStyleId);
        if (!fontStyle) {
          fontStyle = document.createElement('style');
          fontStyle.id = fontStyleId;
          document.head.appendChild(fontStyle);
        }
        
        const bodyFont = theme.bodyFont ? `'${theme.bodyFont}', sans-serif` : 'sans-serif';
        const headingFont = theme.headingFont ? `'${theme.headingFont}', sans-serif` : 'sans-serif';

        fontStyle.innerHTML = `
          body { font-family: ${bodyFont} !important; }
          h1, h2, h3, h4, .font-heading { font-family: ${headingFont} !important; }
        `;
      }
    }
  }, [appData]);

  const handleUpdate = (newData: any) => {
    setAppData({ ...newData });
  };

  const openAdmin = (tab: string = 'overview') => {
    setTargetTab(tab);
    setShowLogin(true);
  };

  const socials = [
    { platform: 'facebook', url: appData.contact?.facebook },
    { platform: 'twitter', url: appData.contact?.twitter },
    { platform: 'linkedin', url: appData.contact?.linkedin },
    { platform: 'whatsapp', url: appData.contact?.whatsapp },
  ].filter(s => s.url && s.url !== '#');

  if (isAdminLoggedIn) {
    return <Dashboard data={appData} onUpdate={handleUpdate} onLogout={() => setIsAdminLoggedIn(false)} initialTab={targetTab} />;
  }

  return (
    <div className="bg-dark min-h-screen text-gray-300 font-sans selection:bg-primary selection:text-white antialiased transition-colors duration-500">
      {showLogin && <Login onLogin={() => { setIsAdminLoggedIn(true); setShowLogin(false); }} onCancel={() => setShowLogin(false)} />}
      <Navbar heroData={appData.hero} navLinks={appData.navLinks} logoText={appData.theme?.logoText} />
      <main className="overflow-x-hidden">
        <Hero data={appData.hero} socials={socials} />
        <About data={appData.about} />
        <Features 
          data={appData.services} 
          isAdmin={isAdminLoggedIn} 
          allAppData={appData}
          onUpdate={handleUpdate} 
        />
        <Portfolio data={appData.projects} />
        <Resume 
          experienceData={appData.experience} 
          educationData={appData.education} 
          skillsData={appData.skills} 
        />
        <Contact data={appData.contact} heroData={appData.hero} socials={socials} />
      </main>
      <Footer 
        heroData={appData.hero} 
        contactData={appData.contact} 
        navLinks={appData.navLinks}
        onAdminClick={() => openAdmin('overview')}
      />
      <FloatingWhatsApp whatsappUrl={appData.contact?.whatsapp || ''} />
    </div>
  );
}
export default App;
