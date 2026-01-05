import { Card, CardContent } from "@/components/ui/card"
import { Clock, BadgeCheck, Wallet, HeadphonesIcon, Truck, ShieldCheck } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "Quick Response",
    description: "Same-day service with technicians available within 2-4 hours of booking.",
  },
  {
    icon: BadgeCheck,
    title: "Certified Experts",
    description: "Factory-trained technicians with expertise across all major brands.",
  },
  {
    icon: Wallet,
    title: "Fair Pricing",
    description: "Transparent quotes with no hidden charges. Pay only for what you need.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock customer support via phone, WhatsApp, and email.",
  },
  {
    icon: Truck,
    title: "Doorstep Service",
    description: "Convenient home service with fully equipped mobile repair vans.",
  },
  {
    icon: ShieldCheck,
    title: "Service Warranty",
    description: "90-day warranty on all repairs with genuine replacement parts.",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            The Premium Care Difference
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience service excellence that keeps your appliances running smoothly and efficiently.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <Card key={index} className="bg-card border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6">
                  <reason.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
