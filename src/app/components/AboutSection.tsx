import { ImageWithFallback } from './figma/ImageWithFallback';
import { Building, Calendar, MapPin, TrendingUp, Music, Flame, UtensilsCrossed, Sparkles, Globe, Users } from 'lucide-react';

export function AboutSection() {
  const milestones = [
    {
      year: '2015',
      title: 'Company Incorporation',
      description: 'Davictus incorporated on 5 February 2015',
    },
    {
      year: '2015',
      title: 'LSE Admission',
      description: 'Standard Listing on London Stock Exchange Main Market',
    },
    {
      year: '2015',
      title: 'Capital Raise',
      description: '£1,000,000 raised through placing shares with new investors',
    },
    {
      year: 'Present',
      title: 'Dual Operations',
      description: 'Operating Havana franchise and BMCS consultancy services',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            About Davictus
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A London Stock Exchange listed company with a strategic focus on premium F&B franchises and business consultancy
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Davictus was incorporated on 5 February 2015 and was established to undertake one or 
              more acquisitions of businesses (either shares or assets) which operate in or own 
              Western F&B eatery franchises in South East Asia and/or the Far East.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              The Company successfully sought admission to the Official List (by way of a Standard Listing) 
              and to the London Stock Exchange, for the Ordinary Shares to be admitted to trading on the 
              Main Market. In conjunction with this, the Company raised £1,000,000 before Transaction Costs 
              (approximately £665,000 after Transaction Costs), conditional on Admission, through the issue 
              of the Placing Shares with new investors.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Building className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-gray-900">Public Company</div>
                  <div className="text-gray-600">Listed on LSE Main Market</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-gray-900">Geographic Focus</div>
                  <div className="text-gray-600">South East Asia & Far East</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-bold text-gray-900">Strategic Focus</div>
                  <div className="text-gray-600">Western F&B Franchises & Business Consultancy</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1604712738209-8a0a8b003e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGJ1c2luZXNzJTIwY2l0eXNjYXBlfGVufDF8fHx8MTc2ODE4MjE3OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Asian Business Cityscape"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Key Milestones
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative">
                <div className="bg-blue-50 rounded-lg p-6 h-full border-l-4 border-blue-900">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-5 h-5 text-blue-900" />
                    <span className="text-2xl font-bold text-blue-900">{milestone.year}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{milestone.title}</h4>
                  <p className="text-sm text-gray-600">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Havana Franchise Section */}
        <div className="mb-16 pt-12 border-t-2 border-gray-200">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            Havana Franchise
          </h3>
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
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
              <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Premium Cuban Dining Experience
              </h4>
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

          {/* Havana Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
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
            ].map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-900 text-white rounded-full mb-4">
                  <feature.icon size={32} />
                </div>
                <h5 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h5>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-8 md:p-12 text-center">
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Franchise Opportunity
            </h4>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-6">
              Join the Havana family and bring this premium Cuban dining experience to your location. 
              We're seeking partners who share our passion for exceptional food, culture, and hospitality.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-blue-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-800 transition-colors inline-flex items-center gap-2"
            >
              Get in Touch
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-lg p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-6">
            Leadership & Expertise
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-3">Experienced Directors</h4>
              <p className="text-blue-100 leading-relaxed">
                Together, the Directors have many years of business experience in Asia, particularly 
                in the areas of acquisitions, corporate and financial management.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-3">Extensive Network</h4>
              <p className="text-blue-100 leading-relaxed">
                The Directors have established a comprehensive network of contacts within South East 
                Asia and the Far East, enabling strategic partnerships and opportunities.
              </p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-blue-700">
            <p className="text-blue-100 text-sm">
              The Company does not have a separate investment manager, although it may utilise independent 
              third parties to provide expert advice where necessary, for instance in relation to due diligence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
