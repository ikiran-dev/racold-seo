import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Clock, Award, Phone } from "lucide-react"
import Link from "next/link"
import TrackedLink from "./track"
import { MOBILE_NUM } from "@/lib/env"

export default function HeroSection() {
  return (
    <section id="home" className="pt-24 md:pt-40 pb-12 md:pb-16 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8">
            {/* <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium">
              <Shield className="h-3 w-3 md:h-4 md:w-4" />
              Authorized Racold Service Center
            </div> */}

            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Expert Care for Your <span className="text-primary">Racold</span>{" "}
              <span className="text-accent">Water Heaters</span>
            </h1>

            <p className="text-sm md:text-lg text-muted-foreground max-w-lg leading-relaxed">
              Racold service partner providing premium installation, repair, and maintenance services. Trust
              the experts with genuine parts and certified technicians.
            </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full">
  <Link href="#book-service" className="w-full sm:w-auto">
    <Button
      size="lg"
      className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 md:px-8 text-sm md:text-lg group"
    >
      Book a Service
      <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform" />
    </Button>
  </Link>

  <TrackedLink href={`tel:${MOBILE_NUM}`} className="w-full sm:w-auto">
    <Button
      size="lg"
      variant="outline"
      className="w-full sm:w-auto rounded-full px-6 md:px-8 text-sm md:text-lg border-primary text-primary hover:bg-primary/10 bg-transparent"
    >
      <Phone className="mr-2 h-4 w-4 md:h-5 md:w-5" />
      Call Now
    </Button>
  </TrackedLink>
</div>
              


            <div className="flex flex-wrap gap-4 md:gap-8 pt-6 md:pt-8 border-t border-border">
              <div className="items-center gap-2 md:gap-3 hidden md:flex">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </div>
                <div>
                  <p className="text-lg md:text-2xl font-bold text-foreground">24/7</p>
                  <p className="text-xs md:text-sm text-muted-foreground">Support</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Award className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </div>
                <div>
                  <p className="text-lg md:text-2xl font-bold text-foreground">15+</p>
                  <p className="text-xs md:text-sm text-muted-foreground">Years Experience</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </div>
                <div>
                  <p className="text-lg md:text-2xl font-bold text-foreground">50K+</p>
                  <p className="text-xs md:text-sm text-muted-foreground">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative w-full mt-6 md:mt-0">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
            <div className="relative bg-card rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/hero.png"
                alt="Racold Water Heater"
                width={500}
                height={600}
                className="w-full h-auto object-contain"
              />
              {/* Floating Card - Hidden on smallest screens */}
              <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 bg-background/95 backdrop-blur-sm rounded-xl md:rounded-2xl p-3 md:p-4 shadow-lg">
               <TrackedLink href={`tel:${MOBILE_NUM}`}>
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-muted-foreground">Need urgent help?</p>
                    <p className="text-base md:text-lg font-bold text-foreground">{MOBILE_NUM}</p>
                  </div>
                </div>
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
