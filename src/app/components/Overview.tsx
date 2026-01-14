import { Building2, TrendingUp, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Overview() {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: Building2,
      title: t('overview.lse'),
      description: t('overview.lse.desc'),
    },
    {
      icon: TrendingUp,
      title: t('overview.focus'),
      description: t('overview.focus.desc'),
    },
    {
      icon: Users,
      title: t('overview.leadership'),
      description: t('overview.leadership.desc'),
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('overview.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('overview.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {highlights.map((highlight, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <highlight.icon className="w-12 h-12 text-blue-900 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{highlight.title}</h3>
              <p className="text-gray-600">{highlight.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-blue-900 text-white rounded-lg p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-6">Our Business Divisions</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-3">Restaurant Franchising</h4>
              <p className="text-blue-100">
                Premium Western dining concept through our flagship "Havana Rolled Cigar Music Café" 
                franchise, offering a unique Cuban-themed dining experience.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-3">Business & Management Consultancy</h4>
              <p className="text-blue-100">
                Comprehensive consultancy services spanning strategic planning, operational improvement, 
                financial advisory, and more to help businesses achieve excellence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}