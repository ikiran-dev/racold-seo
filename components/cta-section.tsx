import { Button } from "@/components/ui/button"
import { MOBILE_NUM } from "@/lib/env"
import { Phone, ArrowRight, MessageCircle } from "lucide-react"
import TrackedLink from "./track"
import Link from "next/link"

export default function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent" />
      <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-10" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 text-balance">
            Ready to Get Your Appliances Serviced?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Book your service today and experience the difference of professional care. Available 24/7 for all your
            water heater needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <TrackedLink href={`tel:${MOBILE_NUM}`}>
            <Button
              size="lg"
              className="bg-background text-primary hover:bg-background/90 rounded-full px-8 text-lg group"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
            </TrackedLink>
            <Link href="#book-service">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 rounded-full px-8 text-lg group bg-transparent"
            >
              Book Online
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
