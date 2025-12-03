import Header from '../../components/Header';
import HeroSection from '../../components/HeroSection';
import LogoCarousel from '../../components/LogoCarousel';
import HowItWorksSection from '../../components/HowItWorksSection';
import ReasonsSection from '../../components/ReasonsSection';
import ToolsSection from '../../components/ToolsSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import FaqSection from '../../components/FaqSection';
import ContentSection from '../../components/ContentSection';
import ContactSection from '../../components/ContactSection';
import Footer from '../../components/Footer';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-white" dir="rtl">
            <Header />
            <HeroSection />
            <LogoCarousel />
            <HowItWorksSection />
            <ReasonsSection />
            <ToolsSection />
            <TestimonialsSection />
            <FaqSection />
            <ContentSection />
            <ContactSection />
            <Footer />
        </div>
    );
};

export default LandingPage;
