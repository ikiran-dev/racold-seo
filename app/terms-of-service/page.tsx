import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { MOBILE_NUM } from "@/lib/env"

export const metadata = {
  title: "Terms of Service | Racold Service Center",
  description: "Terms of Service for Racold Service Center",
}

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-foreground text-background py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/racold-logo.png"
                alt="Racold Logo"
                width={120}
                height={40}
                className="h-8 w-auto brightness-0 invert"
              />
              <div className="border-l border-background/30 pl-3">
                <p className="text-xs font-medium text-background/80">GOOD Service</p>
              </div>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-background/80 hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">
            Last updated: {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
          </p>

          <div className="prose prose-gray max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using our services, you accept and agree to be bound by these Terms of Service. If you
                do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">2. Service Description</h2>
              <p className="text-muted-foreground mb-4">
                We provide repair, maintenance, and installation services for Racold water heaters and related
                appliances. Our services include but are not limited to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Repair and troubleshooting of water heaters</li>
                <li>Installation of new appliances</li>
                <li>Annual maintenance contracts (AMC)</li>
                <li>Warranty services (as per applicable terms)</li>
                <li>Emergency repair services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">3. Independent Service Provider</h2>
              <p className="text-muted-foreground">
                We are an independent service provider and are NOT affiliated with, authorized by, or endorsed by Racold
                Thermo Private Limited or Ariston Group. All brand names, logos, and trademarks mentioned are the
                property of their respective owners. We use genuine and compatible parts for all repairs.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">4. Service Charges</h2>
              <p className="text-muted-foreground mb-4">
                Service charges vary based on the type of service, parts required, and location. Key points regarding
                charges:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Visiting charges may apply for service calls</li>
                <li>Estimates are provided before any repair work begins</li>
                <li>Parts costs are additional to labor charges</li>
                <li>Payment is due upon completion of service</li>
                <li>We accept cash, UPI, and card payments</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">5. Warranty on Repairs</h2>
              <p className="text-muted-foreground mb-4">We provide a limited warranty on our repair services:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>6 months warranty on parts replaced (where applicable)</li>
                <li>30 days warranty on labor for the same issue</li>
                <li>Warranty does not cover damage from misuse, accidents, or power surges</li>
                <li>Original service receipt must be presented for warranty claims</li>
                <li>Warranty is void if the appliance is serviced by others after our service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">6. Service Response Time</h2>
              <p className="text-muted-foreground">
                While we strive to provide quick service (including our "2-Hour Service" offer), response times may vary
                based on location, technician availability, and demand. The advertised response times are estimates and
                not guarantees.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">7. Customer Responsibilities</h2>
              <p className="text-muted-foreground mb-4">Customers are expected to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide accurate information about the appliance and issue</li>
                <li>Ensure safe access to the appliance for our technicians</li>
                <li>Be present or have an authorized representative during service</li>
                <li>Make timely payment for services rendered</li>
                <li>Follow usage guidelines provided by our technicians</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">8. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                Our liability is limited to the cost of the service provided. We are not responsible for any indirect,
                incidental, or consequential damages arising from our services or any delays in service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">9. Cancellation Policy</h2>
              <p className="text-muted-foreground">
                You may cancel a scheduled service at least 2 hours before the appointment time without any charges.
                Late cancellations or no-shows may be subject to a cancellation fee.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">10. Promotional Offers</h2>
              <p className="text-muted-foreground">
                Promotional offers (such as discounts) are subject to terms and conditions, may be limited-time, and can
                be withdrawn without prior notice. Offers cannot be combined unless explicitly stated.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">11. Modifications to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon
                posting on our website. Continued use of our services constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">12. Governing Law</h2>
              <p className="text-muted-foreground">
                These terms are governed by the laws of India. Any disputes arising from these terms or our services
                shall be subject to the exclusive jurisdiction of the courts in [City Name].
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">13. Contact Information</h2>
              <p className="text-muted-foreground">For questions about these Terms of Service, please contact us:</p>
              <div className="mt-4 p-4 bg-secondary/50 rounded-xl">
                <p className="text-foreground">Email: service@racoldcare.com</p>
                <p className="text-foreground">Phone: {MOBILE_NUM}</p>
                <p className="text-foreground">Address: No. 5, Jp Nagar 7th phase kanakpura main road Bangalore - 560078</p>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-foreground text-background py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} Racold Service Center. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
