import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import QuickContactForm from "@/components/quick-contact-form"
import ServicesSection from "@/components/services-section"
import AboutSection from "@/components/about-section"
import WhyChooseUs from "@/components/why-choose-us"
import CTASection from "@/components/cta-section"
import ContactSection from "@/components/contact-section"
import Disclaimer from "@/components/disclaimer"
import Footer from "@/components/footer"
import ServicePopup from "@/components/service-popup"
import FloatingCallButton from "@/components/floating-call-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <QuickContactForm />
      <ServicesSection />
      <AboutSection />
      <WhyChooseUs />
      <CTASection />
      <ContactSection />
      <Disclaimer />
      <Footer />
      {/* <ServicePopup brand={""} /> */}
      <FloatingCallButton />
    </main>
  )
}
