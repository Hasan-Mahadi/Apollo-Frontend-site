import React from 'react';
import { useNavigation } from '../hooks/useNavigation';
import Banner from '../components/Home-page/Banner';
import SocialPostsMarquee from '../components/Home-page/PostCard';
import HowItWorks from '../components/Home-page/HowItWorks';
import SiPTLandingPage from '../components/SiPTLandingPage';
import ContactForm from '../components/ContactForm';
import PricingPage from '../components/PricingPage';

const NavigationContent: React.FC = () => {
  const { activeSection, isExpanded, setActiveSection, setIsExpanded } = useNavigation();

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <Banner />;
      case 'feed':
        return <SocialPostsMarquee />;
      case 'examples':
        return <HowItWorks />;
      case 'about':
        return <SiPTLandingPage />;
      case 'contact':
        return <ContactForm />;
      case 'pricing':
        return <PricingPage />;
      default:
        return null;
    }
  };

  const handleClose = () => {
    setActiveSection(null);
    setIsExpanded(false);
  };

  if (!activeSection) {
    return null;
  }

  return (
    <div
      id="nav-content-area"
      className={`
        overflow-hidden bg-gradient-to-b from-gray-50 to-white border-b border-gray-200 shadow-lg
        transition-all duration-700 ease-in-out
        ${isExpanded 
          ? 'max-h-screen opacity-100 animate-expandDown' 
          : 'max-h-0 opacity-0 animate-collapseUp'
        }
      `}
    >
      <div className="container mx-auto py-8 px-4">
        <div className={`transform transition-all duration-500 ${
          isExpanded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          {renderContent()}
        </div>
        
        {/* Close button */}
        <div className="flex justify-center mt-6">
          <button
            onClick={handleClose}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 
                     bg-white border border-gray-300 rounded-lg hover:bg-gray-50 
                     hover:text-gray-700 transition-colors duration-200 shadow-sm"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavigationContent;
