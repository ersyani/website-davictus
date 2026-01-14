import { X, Search } from 'lucide-react';
import { useState } from 'react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResult {
  title: string;
  description: string;
  section: string;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  if (!isOpen) return null;

  // Mock search data
  const searchData: SearchResult[] = [
    {
      title: 'Havana Rolled Cigar Music Café',
      description: 'A Premium Western Dining Concept Bringing Cuban Culture to Life',
      section: 'havana',
    },
    {
      title: 'Live Music Experience',
      description: 'Classical Havana-themed music creating an authentic atmosphere',
      section: 'havana',
    },
    {
      title: 'Cuban Fusion Cuisine',
      description: 'International dishes, signature fusion, and local cuisines',
      section: 'havana',
    },
    {
      title: 'Franchise Opportunity',
      description: 'Join the Havana family and bring this premium Cuban dining experience to your location',
      section: 'havana',
    },
    {
      title: 'Strategic Planning and Development',
      description: 'Business Strategy Formulation, Market Analysis, Corporate Strategy, Scenario Planning',
      section: 'bmcs',
    },
    {
      title: 'Operational Improvement',
      description: 'Process Optimization, Lean Management, Supply Chain Management, Quality Management',
      section: 'bmcs',
    },
    {
      title: 'Financial Advisory',
      description: 'Financial Planning and Analysis, Cost Reduction Strategies, Capital Structure Optimization',
      section: 'bmcs',
    },
    {
      title: 'Human Resources Consulting',
      description: 'Organizational Design, Talent Management, Performance Management, Change Management',
      section: 'bmcs',
    },
    {
      title: 'Information Technology Consulting',
      description: 'IT Strategy and Planning, Systems Integration, Cybersecurity, Digital Transformation',
      section: 'bmcs',
    },
    {
      title: 'Marketing and Sales Consulting',
      description: 'Market Entry Strategy, Brand Management, Sales Strategy, CRM Implementation',
      section: 'bmcs',
    },
    {
      title: 'Risk Management',
      description: 'Risk Assessment, Compliance, Crisis Management',
      section: 'bmcs',
    },
    {
      title: 'Sustainability and CSR',
      description: 'Sustainability Strategy, CSR Programs, Environmental Impact Assessments',
      section: 'bmcs',
    },
    {
      title: 'About Davictus',
      description: 'Incorporated in February 2015, LSE listed company focused on F&B franchises in Asia',
      section: 'about',
    },
    {
      title: 'London Stock Exchange Listing',
      description: 'Standard Listing on the London Stock Exchange Main Market since 2015',
      section: 'about',
    },
    {
      title: 'Contact Us',
      description: 'Get in touch for franchise opportunities or consultancy services',
      section: 'contact',
    },
  ];

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    
    if (searchQuery.trim() === '') {
      setResults([]);
      return;
    }

    const filtered = searchData.filter(
      (item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setResults(filtered);
  };

  const handleResultClick = (section: string) => {
    onClose();
    setQuery('');
    setResults([]);
    
    setTimeout(() => {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 pt-20">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <Search className="text-gray-400" size={24} />
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search for services, information..."
              className="flex-1 text-lg outline-none"
              autoFocus
            />
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto max-h-[60vh]">
          {query && results.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No results found for "{query}"
            </div>
          )}

          {results.length > 0 && (
            <div className="p-4">
              <div className="text-sm text-gray-500 mb-4">
                {results.length} result{results.length !== 1 ? 's' : ''} found
              </div>
              <div className="space-y-2">
                {results.map((result, index) => (
                  <button
                    key={index}
                    onClick={() => handleResultClick(result.section)}
                    className="w-full text-left p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
                  >
                    <h3 className="font-bold text-gray-900 mb-1">{result.title}</h3>
                    <p className="text-sm text-gray-600">{result.description}</p>
                    <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-900 px-2 py-1 rounded">
                      {result.section.charAt(0).toUpperCase() + result.section.slice(1)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {!query && (
            <div className="p-8 text-center text-gray-500">
              Start typing to search...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
