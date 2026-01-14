import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1717475769536-ba7cce01dbd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBidXNpbmVzcyUyMGJ1aWxkaW5nfGVufDF8fHx8MTc2ODE4MjE3OHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Corporate Building"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          {t('hero.title')}
        </h1>
        <p className="text-xl md:text-2xl text-blue-100 mb-4 max-w-3xl mx-auto">
          {t('hero.subtitle')}
        </p>
        <p className="text-lg text-blue-200 mb-8 max-w-2xl mx-auto">
          {t('hero.description')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-amber-700 px-8 py-3 rounded-md font-semibold hover:bg-amber-50 transition-colors"
          >
            {t('hero.cta2')}
          </button>
        </div>
      </div>
    </section>
  );
}