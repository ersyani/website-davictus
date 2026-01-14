import { ImageWithFallback } from './figma/ImageWithFallback';
import { Music, Flame, UtensilsCrossed, Sparkles, Globe, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function HavanaSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Music,
      title: 'Live Music',
      description: 'Classical Havana-themed music creating an authentic atmosphere',
    },
    {
      icon: Flame,
      title: 'Cigar Bar',
      description: 'Premium cigar selection in a sophisticated lounge setting',
    },
    {
      icon: UtensilsCrossed,
      title: 'Fusion Cuisine',
      description: 'International dishes, signature fusion, and local cuisines',
    },
    {
      icon: Sparkles,
      title: 'Unique Experience',
      description: 'Cuban socialite dining above casual American chains',
    },
    {
      icon: Globe,
      title: 'Rich Culture',
      description: "Interior capturing Havana's energy, independence, and spirit",
    },
    {
      icon: Users,
      title: 'Cozy Environment',
      description: 'Friendly, relaxing space with well-laid dining areas',
    },
  ];

  return (
    <section id="havana" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('havana.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('havana.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1738958046319-b9268a292383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWJhbiUyMHJlc3RhdXJhbnQlMjBoYXZhbmF8ZW58MXx8fHwxNzY4MTgyMTc4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Havana Restaurant Interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              {t('havana.experience')}
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              The Havana is a franchised Cuban restaurant concept that delivers a classical 
              Havana-themed music restaurant experience. We serve a combination of generally 
              accepted and popular international dishes, Havana's own signature fusion dishes, 
              as well as a combination of local cuisines.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our restaurants offer a classic Cuban socialite dining experience with well-laid 
              dining spaces, live music, cigar bars, and merchandise corners. The interior concept 
              is interlaced with rich Cuban culture, capturing Havana's restless energy, spirit 
              of independence and rebellion while providing a cozy, friendly and relaxing environment.
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-900 p-6 rounded">
              <p className="text-gray-800 font-semibold">
                "The Havana business concept is positioned above many well-known American casual dining chains"
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-900 text-white rounded-full mb-4">
                <feature.icon size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
            Franchise Opportunity
          </h3>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-8">
            Join the Havana family and bring this premium Cuban dining experience to your location. 
            We're seeking partners who share our passion for exceptional food, culture, and hospitality.
          </p>
          <div className="text-center">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-blue-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-2"
            >
              {t('havana.cta')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}