import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'en' | 'zh' | 'ms';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'nav.home': 'Home',
    'nav.havana': 'Havana Franchise',
    'nav.bmcs': 'BMCS',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'nav.logout': 'Logout',
    'nav.search': 'Search',
    
    // Hero
    'hero.title': 'Davictus',
    'hero.subtitle': 'Investing in Premium F&B Franchises & Delivering World-Class Business Solutions',
    'hero.description': 'Listed on the London Stock Exchange | Focused on South East Asia & Far East Markets',
    'hero.cta1': 'Explore Havana Franchise',
    'hero.cta2': 'Our Consultancy Services',
    
    // Overview
    'overview.title': 'About Davictus',
    'overview.description': 'Incorporated in February 2015, Davictus was established to undertake strategic acquisitions of businesses operating in or owning Western F&B eatery franchises in South East Asia and the Far East.',
    'overview.lse': 'LSE Listed',
    'overview.lse.desc': 'Standard Listing on the London Stock Exchange Main Market since 2015',
    'overview.focus': 'Strategic Focus',
    'overview.focus.desc': 'Western F&B franchises in South East Asia and the Far East',
    'overview.leadership': 'Expert Leadership',
    'overview.leadership.desc': 'Experienced directors with extensive Asian market network',
    
    // Havana
    'havana.title': 'Havana Rolled Cigar Music Café',
    'havana.subtitle': 'A Premium Western Dining Concept Bringing Cuban Culture to Life',
    'havana.experience': 'The Havana Dining Experience',
    'havana.cta': 'Inquire About Franchising',
    
    // BMCS
    'bmcs.title': 'Business & Management Consultancy Services',
    'bmcs.subtitle': 'Comprehensive consultancy solutions to drive your business forward',
    'bmcs.cta': 'Discuss Your Consultancy Needs',
    
    // Contact
    'contact.title': 'Get In Touch',
    'contact.subtitle': "Whether you're interested in the Havana franchise or our consultancy services, we'd love to hear from you",
    'contact.name': 'Full Name',
    'contact.email': 'Email Address',
    'contact.company': 'Company Name',
    'contact.interest': "I'm Interested In",
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    
    // Footer
    'footer.about': 'A London Stock Exchange listed company focused on premium F&B franchises and business consultancy in Asia.',
  },
  zh: {
    // Header
    'nav.home': '首页',
    'nav.havana': '哈瓦那特许经营',
    'nav.bmcs': '商业咨询',
    'nav.about': '关于我们',
    'nav.contact': '联系我们',
    'nav.login': '登录',
    'nav.register': '注册',
    'nav.logout': '退出',
    'nav.search': '搜索',
    
    // Hero
    'hero.title': 'Davictus',
    'hero.subtitle': '投资优质餐饮特许经营并提供世界级商业解决方案',
    'hero.description': '伦敦证券交易所上市 | 专注于东南亚和远东市场',
    'hero.cta1': '探索哈瓦那特许经营',
    'hero.cta2': '我们的咨询服务',
    
    // Overview
    'overview.title': '关于 Davictus',
    'overview.description': 'Davictus 成立于2015年2月，致力于在东南亚和远东地区收购或拥有西餐连锁特许经营的企业。',
    'overview.lse': '伦敦证交所上市',
    'overview.lse.desc': '自2015年起在伦敦证券交易所主板标准上市',
    'overview.focus': '战略重点',
    'overview.focus.desc': '东南亚和远东地区的西餐特许经营',
    'overview.leadership': '专业领导团队',
    'overview.leadership.desc': '经验丰富的董事和广泛的亚洲市场网络',
    
    // Havana
    'havana.title': '哈瓦那雪茄音乐咖啡厅',
    'havana.subtitle': '将古巴文化带入生活的高端西餐概念',
    'havana.experience': '哈瓦那餐饮体验',
    'havana.cta': '咨询特许经营',
    
    // BMCS
    'bmcs.title': '商业与管理咨询服务',
    'bmcs.subtitle': '全面的咨询解决方案，推动您的业务发展',
    'bmcs.cta': '讨论您的咨询需求',
    
    // Contact
    'contact.title': '联系我们',
    'contact.subtitle': '无论您对哈瓦那特许经营还是我们的咨询服务感兴趣，我们都期待您的来信',
    'contact.name': '姓名',
    'contact.email': '电子邮箱',
    'contact.company': '公司名称',
    'contact.interest': '我感兴趣的是',
    'contact.message': '留言',
    'contact.send': '发送消息',
    
    // Footer
    'footer.about': '伦敦证券交易所上市公司，专注于亚洲优质餐饮特许经营和商业咨询。',
  },
  ms: {
    // Header
    'nav.home': 'Utama',
    'nav.havana': 'Francais Havana',
    'nav.bmcs': 'BMCS',
    'nav.about': 'Tentang',
    'nav.contact': 'Hubungi',
    'nav.login': 'Log Masuk',
    'nav.register': 'Daftar',
    'nav.logout': 'Log Keluar',
    'nav.search': 'Cari',
    
    // Hero
    'hero.title': 'Davictus',
    'hero.subtitle': 'Melabur dalam Francais F&B Premium & Menyampaikan Penyelesaian Perniagaan Bertaraf Dunia',
    'hero.description': 'Tersenarai di Bursa Saham London | Fokus pada Pasaran Asia Tenggara & Timur Jauh',
    'hero.cta1': 'Terokai Francais Havana',
    'hero.cta2': 'Perkhidmatan Perundingan Kami',
    
    // Overview
    'overview.title': 'Tentang Davictus',
    'overview.description': 'Ditubuhkan pada Februari 2015, Davictus ditubuhkan untuk menjalankan pemerolehan strategik perniagaan yang beroperasi atau memiliki francais restoran Barat di Asia Tenggara dan Timur Jauh.',
    'overview.lse': 'Tersenarai LSE',
    'overview.lse.desc': 'Penyenaraian Standard di Pasaran Utama Bursa Saham London sejak 2015',
    'overview.focus': 'Fokus Strategik',
    'overview.focus.desc': 'Francais F&B Barat di Asia Tenggara dan Timur Jauh',
    'overview.leadership': 'Kepimpinan Pakar',
    'overview.leadership.desc': 'Pengarah berpengalaman dengan rangkaian pasaran Asia yang luas',
    
    // Havana
    'havana.title': 'Havana Rolled Cigar Music Café',
    'havana.subtitle': 'Konsep Restoran Barat Premium yang Menghidupkan Budaya Cuba',
    'havana.experience': 'Pengalaman Makan Havana',
    'havana.cta': 'Tanya Tentang Francais',
    
    // BMCS
    'bmcs.title': 'Perkhidmatan Perundingan Perniagaan & Pengurusan',
    'bmcs.subtitle': 'Penyelesaian perundingan komprehensif untuk memajukan perniagaan anda',
    'bmcs.cta': 'Bincangkan Keperluan Perundingan Anda',
    
    // Contact
    'contact.title': 'Hubungi Kami',
    'contact.subtitle': 'Sama ada anda berminat dengan francais Havana atau perkhidmatan perundingan kami, kami ingin mendengar daripada anda',
    'contact.name': 'Nama Penuh',
    'contact.email': 'Alamat E-mel',
    'contact.company': 'Nama Syarikat',
    'contact.interest': 'Saya Berminat Dengan',
    'contact.message': 'Mesej',
    'contact.send': 'Hantar Mesej',
    
    // Footer
    'footer.about': 'Syarikat tersenarai Bursa Saham London yang memberi tumpuan kepada francais F&B premium dan perundingan perniagaan di Asia.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const storedLang = localStorage.getItem('davictus_language') as Language;
    if (storedLang && ['en', 'zh', 'ms'].includes(storedLang)) {
      setLanguageState(storedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('davictus_language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
