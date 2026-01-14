import {
  Menu,
  X,
  Search,
  User,
  LogOut,
  Globe,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { AuthModal } from "./AuthModal";
import { SearchModal } from "./SearchModal";

interface HeaderProps {
  onInvestorClick?: () => void;
  onLoginClick?: () => void;
  onNewsClick?: () => void;
}

export function Header({ onInvestorClick, onLoginClick, onNewsClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<
    "login" | "register"
  >("login");
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const { user, logout, isAuthenticated } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const openAuthModal = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const languages = [
    { code: "en" as const, name: "English", flag: "🇬🇧" },
    { code: "zh" as const, name: "中文", flag: "🇨🇳" },
    { code: "ms" as const, name: "Bahasa Melayu", flag: "🇲🇾" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-amber-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src="/logo.svg" alt="Davictus" className="h-12 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                {t("nav.home")}
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                {t("nav.about")}
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                {t("nav.contact")}
              </button>
              <button
                onClick={onInvestorClick}
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                Investor Relations
              </button>
              <button
                onClick={onNewsClick}
                className="text-gray-700 hover:text-amber-700 transition-colors"
              >
                News & Announcements
              </button>

              {/* Search Button */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="text-gray-700 hover:text-blue-900 transition-colors"
                title={t("nav.search")}
              >
                <Search size={20} />
              </button>

              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className="text-gray-700 hover:text-blue-900 transition-colors flex items-center gap-1"
                >
                  <Globe size={20} />
                  <span className="text-sm">
                    {language.toUpperCase()}
                  </span>
                </button>

                {langMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 ${
                          language === lang.code
                            ? "bg-blue-50 text-blue-900"
                            : "text-gray-700"
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Auth Buttons */}
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-gray-700">
                    <User size={20} />
                    <span className="text-sm">
                      {user?.name}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="text-gray-700 hover:text-blue-900 transition-colors flex items-center gap-1"
                    title={t("nav.logout")}
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={onLoginClick}
                    className="bg-blue-900 text-white px-6 py-2 rounded-md hover:bg-blue-800 transition-colors"
                  >
                    {t("nav.login")}
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left text-gray-700 hover:text-blue-900 transition-colors"
              >
                {t("nav.home")}
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left text-gray-700 hover:text-blue-900 transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left text-gray-700 hover:text-blue-900 transition-colors"
              >
                {t("nav.about")}
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left text-gray-700 hover:text-blue-900 transition-colors"
              >
                {t("nav.contact")}
              </button>
              <button
                onClick={() => {
                  onInvestorClick?.();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-blue-900 transition-colors"
              >
                Investor Relations
              </button>
              <button
                onClick={() => {
                  onNewsClick?.();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-blue-900 transition-colors"
              >
                News & Announcements
              </button>

              <button
                onClick={() => {
                  setSearchModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-blue-900 transition-colors flex items-center gap-2"
              >
                <Search size={20} />
                {t("nav.search")}
              </button>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="text-sm text-gray-500 mb-2">
                  Language
                </div>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left px-2 py-1 rounded ${
                      language === lang.code
                        ? "bg-blue-50 text-blue-900"
                        : "text-gray-700"
                    }`}
                  >
                    {lang.flag} {lang.name}
                  </button>
                ))}
              </div>

              {isAuthenticated ? (
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="text-sm text-gray-500">
                    Welcome, {user?.name}
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-red-600 hover:text-red-800"
                  >
                    {t("nav.logout")}
                  </button>
                </div>
              ) : (
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <button
                    onClick={() => {
                      onLoginClick?.();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left bg-blue-900 text-white px-6 py-2 rounded-md hover:bg-blue-800 transition-colors"
                  >
                    {t("nav.login")}
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      </header>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </>
  );
}