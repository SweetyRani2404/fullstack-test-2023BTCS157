import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import FeaturesSection from './components/FeaturesSection.jsx';
import FAQSection from './components/FAQSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[#efe9e2] text-gray-900">
      <Header />
      <main className="mx-auto max-w-screen-2xl px-2 sm:px-3 lg:px-4 py-8 sm:py-10 space-y-14">
        <Hero />
        <AboutSection />
        <ServicesSection />
        <FeaturesSection />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FAQSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  )
}