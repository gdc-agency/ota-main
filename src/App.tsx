import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { UniversityBanners } from './components/UniversityBanners';
import { PortalsSection } from './components/PortalsSection';
import { ServicesSection } from './components/ServicesSection';
import { TutorMatchingSection } from './components/TutorMatchingSection';
import { SubjectsSection } from './components/SubjectsSection';
import { SecondaryStats } from './components/SecondaryStats';
import { GradeProofGallery } from './components/GradeProofGallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { ReviewsAndFaqSection } from './components/ReviewsAndFaqSection';
import { SecurityBadgeBar } from './components/SecurityBadgeBar';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';

// Modals and Interactive Components
import { OrderModal } from './components/OrderModal';
import { LegalPagesModal, LegalTab } from './components/LegalPagesModal';
import { LiveChatWidget } from './components/LiveChatWidget';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { BrandDesignSystemModal } from './components/BrandDesignSystemModal';
import { FindTutorModal } from './components/FindTutorModal';
import { TutorProfileModal } from './components/TutorProfileModal';
import { ResourceReaderModal, ResourceArticle } from './components/ResourceReaderModal';
import { SubjectExplorerModal } from './components/SubjectExplorerModal';
import { StudentPortalModal } from './components/StudentPortalModal';

// Dedicated Sub-Pages
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TeasHelpPage } from './pages/TeasHelpPage';
import { GedHelpPage } from './pages/GedHelpPage';
import { HomeworkHelpPage } from './pages/HomeworkHelpPage';
import { AssignmentHelpPage } from './pages/AssignmentHelpPage';
import { EssayHelpPage } from './pages/EssayHelpPage';
import { TutorProfile, OrderData } from './types';

export type AppPage = 'home' | 'about' | 'contact' | 'teas-help' | 'ged-help' | 'homework-help' | 'assignment-help' | 'essay-help';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');

  // Modals state
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderModalService, setOrderModalService] = useState<string | undefined>(undefined);

  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab>('terms');

  const [isLiveChatOpen, setIsLiveChatOpen] = useState(false);
  const [isDesignSystemOpen, setIsDesignSystemOpen] = useState(false);
  const [isFindTutorOpen, setIsFindTutorOpen] = useState(false);
  const [findTutorInitialSubject, setFindTutorInitialSubject] = useState<string | undefined>(undefined);
  
  const [isTutorProfileOpen, setIsTutorProfileOpen] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState<TutorProfile | null>(null);

  const [isResourceReaderOpen, setIsResourceReaderOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<ResourceArticle | null>(null);

  const [isSubjectExplorerOpen, setIsSubjectExplorerOpen] = useState(false);
  const [isStudentPortalOpen, setIsStudentPortalOpen] = useState(false);

  // Navigation handler
  const handleNavigateTab = (page: AppPage, sectionId?: string) => {
    setCurrentPage(page);
    if (page === 'home' && sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Order modal trigger
  const handleOpenOrderModal = (service?: string) => {
    setOrderModalService(service);
    setIsOrderModalOpen(true);
  };

  // Free quote trigger
  const handleOpenQuoteModal = () => {
    setOrderModalService('Assignment Help');
    setIsOrderModalOpen(true);
  };

  // Legal modal trigger
  const handleOpenLegalModal = (tab: LegalTab) => {
    setLegalModalTab(tab);
    setIsLegalModalOpen(true);
  };

  // Tutor Profile trigger
  const handleViewTutorProfile = (tutor: TutorProfile) => {
    setSelectedTutor(tutor);
    setIsTutorProfileOpen(true);
  };

  // Book Tutor trigger
  const handleBookTutor = (tutor: TutorProfile) => {
    setFindTutorInitialSubject(tutor.specialties?.[0] || undefined);
    setIsFindTutorOpen(true);
  };

  // Article Reader trigger
  const handleReadArticle = (article: ResourceArticle) => {
    setSelectedArticle(article);
    setIsResourceReaderOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-blue-600 selection:text-white">
      
      {/* 1. Header with top mini-announcement & main navigation */}
      <Header
        activeTab={currentPage}
        onNavigateTab={handleNavigateTab}
        onOpenOrderModal={handleOpenOrderModal}
        onOpenQuoteModal={handleOpenQuoteModal}
        onOpenLiveChat={() => setIsLiveChatOpen(true)}
        onOpenStudentPortal={() => setIsStudentPortalOpen(true)}
        onOpenDesignSystem={() => setIsDesignSystemOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <>
            {/* 2. Hero Section (Headline, CTA, Canvas LMS Laptop Mockup, Smartphone Grade 92% A+ Mockup) */}
            <Hero
              onOpenOrderModal={handleOpenOrderModal}
              onOpenQuoteModal={handleOpenQuoteModal}
              onOpenLiveChat={() => setIsLiveChatOpen(true)}
            />

            {/* 3. Trustpilot & Metrics Proof Strip */}
            <TrustStats />

            {/* 4. Universities Carousel ("Trusted by Students from Top Universities in USA & Canada") */}
            <UniversityBanners />

            {/* 5. Supported LMS Platforms ("We Work On Leading Platforms") */}
            <PortalsSection />

            {/* 6. Our Most Popular Services (4 Cards Grid + TEAS/GED Spotlight) */}
            <ServicesSection 
              onOpenOrderModal={handleOpenOrderModal} 
              onNavigateTab={handleNavigateTab}
            />

            {/* 7. Hire a Tutor / Meet Qualified Subject Specialists */}
            <TutorMatchingSection
              onViewTutorProfile={handleViewTutorProfile}
              onBookTutor={handleBookTutor}
              onOpenFindTutor={() => {
                setFindTutorInitialSubject(undefined);
                setIsFindTutorOpen(true);
              }}
            />

            {/* 8. Browse Subjects Directory Grid */}
            <SubjectsSection
              onSelectSubject={(subj) => {
                setFindTutorInitialSubject(subj);
                setIsFindTutorOpen(true);
              }}
              onOpenSubjectExplorer={() => setIsSubjectExplorerOpen(true)}
            />

            {/* 9. Secondary Stats Strip (10,000+ Assignments, 98% Success, 250+ Experts, 24/7 Support) */}
            <SecondaryStats />

            {/* 10. Verified Class Results & Grade Proofs Screenshots Showcase */}
            <GradeProofGallery 
              onOpenOrderModal={handleOpenOrderModal}
              onOpenLiveChat={() => setIsLiveChatOpen(true)}
            />

            {/* 9. Why Students Choose OnlineTutorsAssist (6 Circular Items) */}
            <WhyChooseUs />

            {/* 9. How It Works (5-Step Connected Timeline) */}
            <HowItWorks />

            {/* 10. Split Section: What Our Students Say (Left) & Frequently Asked Questions (Right) */}
            <ReviewsAndFaqSection 
              onOpenOrderModal={handleOpenOrderModal} 
              onOpenFaqModal={() => handleNavigateTab('home', 'reviews')}
            />

            {/* 11. Security Badge Bar ("Safe. Secure. Guaranteed.") */}
            <SecurityBadgeBar />

            {/* 12. Pre-Footer Deep Blue CTA Banner ("Need Help Before Your Deadline?") */}
            <CtaSection onOpenOrderModal={handleOpenOrderModal} />
          </>
        )}

        {currentPage === 'about' && (
          <AboutPage
            onOpenFindTutor={() => handleOpenOrderModal()}
            onOpenContact={() => handleNavigateTab('contact')}
            onOpenDesignSystem={() => setIsDesignSystemOpen(true)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onOpenFindTutor={() => handleOpenOrderModal()}
            onNavigateHome={() => handleNavigateTab('home')}
          />
        )}

        {currentPage === 'teas-help' && (
          <TeasHelpPage
            onOpenOrderModal={handleOpenOrderModal}
            onOpenQuoteModal={handleOpenQuoteModal}
            onOpenLiveChat={() => setIsLiveChatOpen(true)}
            onNavigateHome={() => handleNavigateTab('home')}
          />
        )}

        {currentPage === 'ged-help' && (
          <GedHelpPage
            onOpenOrderModal={handleOpenOrderModal}
            onOpenQuoteModal={handleOpenQuoteModal}
            onOpenLiveChat={() => setIsLiveChatOpen(true)}
            onNavigateHome={() => handleNavigateTab('home')}
          />
        )}

        {currentPage === 'homework-help' && (
          <HomeworkHelpPage
            onOpenOrderModal={handleOpenOrderModal}
            onOpenQuoteModal={handleOpenQuoteModal}
            onOpenLiveChat={() => setIsLiveChatOpen(true)}
            onNavigateHome={() => handleNavigateTab('home')}
            onNavigateTab={handleNavigateTab}
          />
        )}

        {currentPage === 'assignment-help' && (
          <AssignmentHelpPage
            onOpenOrderModal={handleOpenOrderModal}
            onOpenQuoteModal={handleOpenQuoteModal}
            onOpenLiveChat={() => setIsLiveChatOpen(true)}
            onNavigateHome={() => handleNavigateTab('home')}
            onNavigateTab={handleNavigateTab}
          />
        )}

        {currentPage === 'essay-help' && (
          <EssayHelpPage
            onOpenOrderModal={handleOpenOrderModal}
            onOpenQuoteModal={handleOpenQuoteModal}
            onOpenLiveChat={() => setIsLiveChatOpen(true)}
            onNavigateHome={() => handleNavigateTab('home')}
            onNavigateTab={handleNavigateTab}
          />
        )}
      </main>

      {/* 13. Rich Dark 5-Column Footer */}
      <Footer
        onNavigateTab={handleNavigateTab}
        onOpenOrderModal={handleOpenOrderModal}
        onOpenLiveChat={() => setIsLiveChatOpen(true)}
        onOpenLegalModal={handleOpenLegalModal}
        onOpenDesignSystem={() => setIsDesignSystemOpen(true)}
      />

      {/* Floating WhatsApp Quick Contact Widget */}
      <WhatsAppWidget onOpenOrderModal={handleOpenOrderModal} />

      {/* Interactive Live Chat Widget / Modal */}
      <LiveChatWidget
        isOpen={isLiveChatOpen}
        onClose={() => setIsLiveChatOpen(false)}
        onOpen={() => setIsLiveChatOpen(true)}
        onOpenOrderModal={handleOpenOrderModal}
      />

      {/* Multi-Step Order & Pricing Modal */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        selectedCurrency="USD"
        initialData={orderModalService ? { serviceType: orderModalService } : undefined}
        onOrderCreated={(order: OrderData) => {
          setIsOrderModalOpen(false);
          setIsStudentPortalOpen(true);
        }}
        onOpenTrackerModal={() => {
          setIsOrderModalOpen(false);
          setIsStudentPortalOpen(true);
        }}
      />

      {/* Legal & Policy Modals (Terms, Privacy, Refund) */}
      <LegalPagesModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        initialTab={legalModalTab}
        onOpenContact={() => {
          setIsLegalModalOpen(false);
          handleNavigateTab('contact');
        }}
      />

      {/* Student Portal Modal */}
      <StudentPortalModal
        isOpen={isStudentPortalOpen}
        onClose={() => setIsStudentPortalOpen(false)}
      />

      {/* Brand Design System Modal */}
      <BrandDesignSystemModal
        isOpen={isDesignSystemOpen}
        onClose={() => setIsDesignSystemOpen(false)}
      />

      {/* Find Tutor Modal */}
      <FindTutorModal
        isOpen={isFindTutorOpen}
        onClose={() => setIsFindTutorOpen(false)}
        initialSubject={findTutorInitialSubject}
      />

      {/* Tutor Profile Modal */}
      <TutorProfileModal
        isOpen={isTutorProfileOpen}
        onClose={() => setIsTutorProfileOpen(false)}
        tutor={selectedTutor}
        onBookTutor={handleBookTutor}
      />

      {/* Resource Reader Modal */}
      <ResourceReaderModal
        isOpen={isResourceReaderOpen}
        onClose={() => setIsResourceReaderOpen(false)}
        article={selectedArticle}
        onOpenFindTutor={() => {
          setIsResourceReaderOpen(false);
          handleOpenOrderModal();
        }}
      />

      {/* Subject Explorer Modal */}
      <SubjectExplorerModal
        isOpen={isSubjectExplorerOpen}
        onClose={() => setIsSubjectExplorerOpen(false)}
        onSelectSubject={(subjectName) => {
          setIsSubjectExplorerOpen(false);
          handleOpenOrderModal(subjectName);
        }}
      />

    </div>
  );
}
