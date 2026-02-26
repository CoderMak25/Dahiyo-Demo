import './index.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Marquee from './components/Marquee';
import StorySection from './components/StorySection';
import MenuSection from './components/MenuSection';
import Testimonials from './components/Testimonials';
import VisitSection from './components/VisitSection';
import Footer from './components/Footer';

function App() {
    return (
        <div className="overflow-x-hidden" style={{ background: '#FFF5E6', color: '#1A0F0A' }}>
            {/* Floating Navbar */}
            <Navbar />

            {/* Hero Section with Scroll-triggered Canvas Animation */}
            <HeroSection />

            {/* First Marquee Strip */}
            <Marquee />

            {/* Our Story Section */}
            <StorySection />

            {/* Menu / Flavor Collection (Bento Grid) */}
            <MenuSection />

            {/* Second Marquee Strip (reverse) */}
            <Marquee reverse />

            {/* Testimonials */}
            <Testimonials />

            {/* Visit Us Section */}
            <VisitSection />

            {/* Footer */}
            <Footer />
        </div>
    );
}

export default App;
