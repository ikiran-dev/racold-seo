import Link from "next/link"

export default function Disclaimer() {
  return (
    <div className="bg-gray-100 border-t border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="text-xs text-gray-600 space-y-3">
          <p className="font-semibold text-gray-700">Disclaimer:</p>
          <p>
            * This is an independent service center and is not affiliated with, authorized by, or endorsed by Racold
            Thermo Private Limited or Ariston Group. We provide repair and maintenance services for Racold products as a
            third-party service provider. All brand names, logos, and trademarks mentioned on this website are the
            property of their respective owners.
          </p>
          <p>
            * The "6 Months Limited Warranty" applies only to the specific parts replaced during service and is subject
            to terms and conditions. This warranty does not cover damage caused by misuse, accidents, unauthorized
            modifications, or natural disasters.
          </p>
          <p>
            * The "10% off on repair charges" offer is valid for a limited time and may be withdrawn without prior
            notice. Terms and conditions apply. Cannot be combined with other offers.
          </p>
          <p>
            * Service response times may vary based on location, availability of technicians, and other factors. The
            "2-Hour Service" is subject to availability in your area.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/privacy-policy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-primary hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
