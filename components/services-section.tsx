import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wrench, Settings, RefreshCw, Shield, Droplets, Flame, Zap, ThermometerSun } from "lucide-react"

const services = [
  {
    icon: Wrench,
    title: "Repair Services",
    description: "Expert diagnosis and repair for all Racold water heater models with genuine parts.",
    color: "bg-primary",
  },
  {
    icon: Settings,
    title: "Installation",
    description: "Professional installation of Racold geysers and water heaters with warranty support.",
    color: "bg-accent",
  },
  {
    icon: RefreshCw,
    title: "Annual Maintenance",
    description: "Comprehensive AMC plans to keep your Racold appliances running efficiently.",
    color: "bg-primary",
  },
  {
    icon: Droplets,
    title: "Storage Water Heaters",
    description: "Specialized care for Racold Omnis, Eterno, and Andris storage water heaters.",
    color: "bg-primary",
  },
  {
    icon: Flame,
    title: "Gas Geyser Service",
    description: "Safe and efficient servicing of Racold gas-powered water heating systems.",
    color: "bg-accent",
  },
  {
    icon: ThermometerSun,
    title: "Solar Heater Service",
    description: "Expert maintenance for Racold Alpha Pro solar water heating systems.",
    color: "bg-primary",
  },
  {
    icon: Zap,
    title: "Instant Water Heaters",
    description: "Quick service for Racold Pronto and Altro instant water heaters.",
    color: "bg-accent",
  },
]

const products = [
  {
    name: "Omnis DG Wi-Fi",
    image: "/dg.png",
    type: "Storage Water Heater",
  },
  {
    name: "Eterno Pro",
    image: "/eterno.jpg",
    type: "Storage Water Heater",
  },
  {
    name: "Andris Slim",
    image: "/slim.png",
    type: "Compact Heater",
  },
  {
    name: "Alpha Pro",
    image: "/alpha.png",
    type: "Solar Water Heater",
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Comprehensive Racold Service Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From installation to repair, we provide end-to-end service solutions for all Racold water heaters and
            geysers.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group bg-card hover:shadow-xl transition-all duration-300 border-0 overflow-hidden min-h-0"
            >
              <CardContent className="p-6 h-full flex flex-col">
                <div
                  className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shrink-0`}
                >
                  <service.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-3 break-words">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed break-words">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              Products We Service
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
              All Racold Water Heater Models
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div key={index} className="group text-center">
                <div className="bg-card rounded-2xl p-6 mb-4 shadow-md group-hover:shadow-xl transition-shadow">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={200}
                    height={250}
                    className="w-full h-48 object-contain mx-auto group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-semibold text-foreground">{product.name}</h4>
                <p className="text-sm text-muted-foreground">{product.type}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
