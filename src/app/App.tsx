import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Overview } from './components/Overview';
import { ServicesSection } from './components/BMCSSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InvestorDisclaimerModal } from './components/InvestorDisclaimerModal';
import { InvestorRelationsModal } from './components/InvestorRelationsModal';
import { InvestorRelationsPage } from './components/InvestorRelationsPage';
import { NewsAndAnnouncementsPage } from './components/NewsAndAnnouncementsPage';
import { LoginPage } from './components/LoginPage';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  const [showInvestorModal, setShowInvestorModal] = useState(false);
  const [showInvestorPage, setShowInvestorPage] = useState(false);
  const [showLoginPage, setShowLoginPage] = useState(false);
  const [showNewsPage, setShowNewsPage] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);

  const handleInvestorClick = () => {
    setShowDisclaimerModal(true);
  };

  const handleDisclaimerAgree = () => {
    setShowDisclaimerModal(false);
    setShowInvestorPage(true);
  };

  const handleDisclaimerDisagree = () => {
    setShowDisclaimerModal(false);
  };

  const handleInvestorAgree = () => {
    setShowInvestorModal(false);
    setShowInvestorPage(true);
  };

  const handleInvestorDisagree = () => {
    setShowInvestorModal(false);
  };

  const handleBackToHome = () => {
    setShowInvestorPage(false);
  };

  const handleLoginClick = () => {
    setShowLoginPage(true);
  };

  const handleBackFromLogin = () => {
    setShowLoginPage(false);
  };

  const handleNewsClick = () => {
    setShowNewsPage(true);
  };

  const handleBackFromNews = () => {
    setShowNewsPage(false);
  };

  const handleAnnouncementClick = (announcement: any) => {
    setSelectedAnnouncement(announcement);
    setShowNewsPage(false);
    setShowDisclaimerModal(true);
  };

  if (showNewsPage) {
    return (
      <AuthProvider>
        <LanguageProvider>
          <NewsAndAnnouncementsPage
            onBack={handleBackFromNews}
            onAnnouncementClick={handleAnnouncementClick}
          />
        </LanguageProvider>
      </AuthProvider>
    );
  }

  if (showLoginPage) {
    return (
      <AuthProvider>
        <LanguageProvider>
          <LoginPage onBack={handleBackFromLogin} />
        </LanguageProvider>
      </AuthProvider>
    );
  }

  if (showInvestorPage) {
    return (
      <AuthProvider>
        <LanguageProvider>
          <InvestorRelationsPage onBack={handleBackToHome} />
        </LanguageProvider>
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <LanguageProvider>
        <InvestorDisclaimerModal
          isOpen={showDisclaimerModal}
          onAgree={handleDisclaimerAgree}
          onDisagree={handleDisclaimerDisagree}
        />
        <InvestorRelationsModal
          isOpen={showInvestorModal}
          onAgree={handleInvestorAgree}
          onDisagree={handleInvestorDisagree}
        />
        <div className="min-h-screen bg-white">
          <Header onInvestorClick={handleInvestorClick} onLoginClick={handleLoginClick} onNewsClick={handleNewsClick} />
          <Hero />
          <Overview />
          <ServicesSection />
          <AboutSection />
          <ContactSection />
          <Footer onInvestorClick={handleInvestorClick} onNewsClick={handleNewsClick} />
        </div>
      </LanguageProvider>
    </AuthProvider>
  );
}