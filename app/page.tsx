import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { About } from "@/components/landing/about"
import { Advantages } from "@/components/landing/advantages"
import { ParentPains } from "@/components/landing/parent-pains"
import { Results } from "@/components/landing/results"
import { Quiz } from "@/components/landing/quiz"
import { Sessions } from "@/components/landing/sessions"
import { Activities } from "@/components/landing/activities"
import { Motivation } from "@/components/landing/motivation"
import { Trust } from "@/components/landing/trust"
import { Reviews } from "@/components/landing/reviews"
import { FAQ } from "@/components/landing/faq"
import { Promotions } from "@/components/landing/promotions"
import { Company } from "@/components/landing/company"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { StickyButton } from "@/components/landing/sticky-button"
import { PageRouteDecor } from "@/components/ui/page-route-decor"

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-background">
      <Header />
      <Hero />

      <div className="relative bg-[#f8f4ee]">
        <PageRouteDecor />

        <div className="relative z-10">
          <About />
          <Advantages />
          <ParentPains />
          <Results />
          <Quiz />
          <Sessions />
          <Activities />
          <Motivation />
          <Trust />
          <Reviews />
          <FAQ />
          <Promotions />
          <Company />
          <CTA />
          <Footer />
        </div>
      </div>

      <StickyButton />
    </main>
  )
}