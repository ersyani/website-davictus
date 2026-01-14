import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Target, 
  Settings, 
  DollarSign, 
  Users, 
  Laptop, 
  TrendingUp, 
  Shield, 
  Leaf, 
  FolderKanban,
  Scale,
  Briefcase,
  ChevronDown
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface Service {
  icon: any;
  title: string;
  description: string;
  details: string[];
}

export function ServicesSection() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const { t } = useLanguage();

  const services: Service[] = [
    {
      icon: Target,
      title: 'Strategic Planning and Development',
      description: 'Define your vision, mission, and long-term objectives with expert guidance',
      details: [
        'Business Strategy Formulation: Helping organizations define their vision, mission, and long-term objectives',
        'Market Analysis: Conducting market research and competitive analysis to identify opportunities and threats',
        'Corporate Strategy: Advising on mergers, acquisitions, divestitures, and joint ventures',
        'Scenario Planning: Developing and analyzing various strategic scenarios to aid decision-making',
      ],
    },
    {
      icon: Settings,
      title: 'Operational Improvement',
      description: 'Streamline processes to enhance efficiency and reduce costs',
      details: [
        'Process Optimization: Streamlining business processes to enhance efficiency and reduce costs',
        'Lean Management: Implementing lean principles to eliminate waste and improve productivity',
        'Supply Chain Management: Enhancing supply chain performance through better logistics, inventory management, and supplier relationships',
        'Quality Management: Implementing quality control systems and continuous improvement programs',
      ],
    },
    {
      icon: DollarSign,
      title: 'Financial Advisory',
      description: 'Expert financial planning, analysis, and optimization services',
      details: [
        'Financial Planning and Analysis: Budgeting, forecasting, and financial modeling to support business decisions',
        'Cost Reduction Strategies: Identifying and implementing cost-saving measures',
        'Capital Structure Optimization: Advising on the optimal mix of debt and equity financing',
        'Valuation Services: Providing business valuations for various purposes, including mergers and acquisitions',
      ],
    },
    {
      icon: Users,
      title: 'Human Resources Consulting',
      description: 'Optimize organizational structure and talent management',
      details: [
        'Organizational Design: Advising on the optimal structure of an organization to improve efficiency and communication',
        'Talent Management: Developing strategies for talent acquisition, development, and retention',
        'Performance Management: Implementing performance appraisal systems and employee incentive programs',
        'Change Management: Guiding organizations through periods of change, such as restructuring or cultural transformation',
      ],
    },
    {
      icon: Laptop,
      title: 'Information Technology Consulting',
      description: 'Align IT strategy with business objectives for digital transformation',
      details: [
        'IT Strategy and Planning: Aligning IT strategy with business objectives',
        'Systems Integration: Integrating various IT systems and applications to improve data flow and efficiency',
        'Cybersecurity: Implementing measures to protect against data breaches and cyber attacks',
        'Digital Transformation: Advising on the adoption of digital technologies to enhance business operations',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Marketing and Sales Consulting',
      description: 'Drive growth through strategic marketing and sales optimization',
      details: [
        'Market Entry Strategy: Advising on entering new markets or launching new products',
        'Brand Management: Developing and maintaining a strong brand identity',
        'Sales Strategy: Improving sales processes and performance',
        'Customer Relationship Management (CRM): Implementing CRM systems to enhance customer engagement and loyalty',
      ],
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Identify, evaluate, and mitigate organizational risks',
      details: [
        'Risk Assessment: Identifying and evaluating risks that could impact the organization',
        'Compliance: Ensuring adherence to relevant laws, regulations, and industry standards',
        'Crisis Management: Developing plans to manage and mitigate the impact of crises',
      ],
    },
    {
      icon: Leaf,
      title: 'Sustainability and CSR',
      description: 'Build sustainable and socially responsible business practices',
      details: [
        'Sustainability Strategy: Developing strategies to improve environmental and social sustainability',
        'CSR Programs: Designing and implementing corporate social responsibility initiatives',
        'Environmental Impact Assessments: Evaluating the environmental impact of business operations and projects',
      ],
    },
    {
      icon: FolderKanban,
      title: 'Project Management',
      description: 'Manage projects from inception to completion with expert oversight',
      details: [
        'Project Planning and Execution: Managing projects from inception to completion',
        'Resource Allocation: Ensuring the optimal use of resources in project execution',
        'Risk Management in Projects: Identifying and mitigating project risks',
      ],
    },
    {
      icon: Scale,
      title: 'Legal and Regulatory Compliance',
      description: 'Navigate complex regulatory landscapes with confidence',
      details: [
        'Regulatory Advisory: Advising on compliance with industry-specific regulations',
        'Corporate Governance: Implementing best practices in corporate governance',
      ],
    },
    {
      icon: Briefcase,
      title: 'Interim Management',
      description: 'Temporary executive management during transitions or crises',
      details: [
        'Interim Executive Roles: Providing temporary executive management during transitions or crises',
        'Turnaround Management: Assisting companies in financial distress to stabilize and improve performance',
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('bmcs.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('bmcs.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 lg:order-1">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Expert Guidance Across All Business Functions
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our Business & Management Consultancy Services (BMCS) division provides end-to-end 
              support for organizations seeking to optimize their operations, enhance strategic 
              positioning, and achieve sustainable growth.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              With expertise spanning strategic planning, operational improvement, financial advisory, 
              HR consulting, IT strategy, and more, we deliver tailored solutions that address your 
              unique business challenges.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-blue-900 text-white px-6 py-3 rounded-md">
                <div className="text-2xl font-bold">11+</div>
                <div className="text-sm">Service Areas</div>
              </div>
              <div className="bg-blue-900 text-white px-6 py-3 rounded-md">
                <div className="text-2xl font-bold">360°</div>
                <div className="text-sm">Business Coverage</div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765020553734-2c050ddb9494?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjBtZWV0aW5nfGVufDF8fHx8MTc2ODA5ODgyOXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Business Consulting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <button
                onClick={() => setExpandedService(expandedService === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-900 text-white rounded-lg flex items-center justify-center">
                    <service.icon size={24} />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-bold text-gray-900">{service.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-6 h-6 text-gray-400 transition-transform ${
                    expandedService === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedService === index && (
                <div className="px-6 pb-6 pt-2">
                  <ul className="space-y-3 ml-16">
                    {service.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-blue-900 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-blue-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-800 transition-colors"
          >
            {t('bmcs.cta')}
          </button>
        </div>
      </div>
    </section>
  );
}