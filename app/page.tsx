import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { TrustBadges } from "@/components/trust-badges"
import { ProductHighlight } from "@/components/product-highlight"
import { BenefitsSection } from "@/components/benefits-section"
import { IngredientsSection } from "@/components/ingredients-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ConsultationForm } from "@/components/consultation-form"
import { BuyNowSection } from "@/components/buy-now-section"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section id="home">
          <HeroSection />
        </section>

        <TrustBadges />

        <section id="shop" className="py-16">
          <ProductHighlight />
        </section>

        <section id="benefits" className="py-16 bg-secondary/30">
          <BenefitsSection />
        </section>

        <section id="ingredients" className="py-16">
          <IngredientsSection />
        </section>

        <section id="how-it-works" className="py-16 bg-secondary/30">
          <HowItWorksSection />
        </section>

        <section id="testimonials" className="py-16">
          <TestimonialsSection />
        </section>

        <section id="contact" className="py-16 bg-primary/5">
          <ConsultationForm />
        </section>

        <section id="buy-now" className="py-16">
          <BuyNowSection />
        </section>
      </main>
      <Footer />
    </div>
  )
}
