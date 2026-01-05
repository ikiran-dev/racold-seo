import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.racold.co.in"),

  title: {
    default:
      "Racold Service Center | Racold Geyser, Heater & Heat Pump Service",
    template: "%s | Racold Service Center",
  },
  verification: {
    google: "_wd66_w6uhhijW-tdnYDinZUt50ImZl1yLy-Zckf-qw",
  },

  description:
    "Authorized Racold Service Center providing Racold geyser, water heater and heat pump repair, installation & maintenance in Bangalore, Tumkur, Mysore and across Karnataka. Call Racold customer care for fast doorstep service.",

  keywords: [
    // 🔹 Brand & Core
    "Racold service center",
    "Racold geyser service",
    "Racold water heater service",
    "Racold heat pump service",
    "Racold authorized service center",
    "Racold customer care",
    "Racold customer care number",
    "Racold geyser helpline",
    "Racold service near me",

    // 🔹 Locations
    "Racold service center Bangalore",
    "Racold geyser service Bangalore",
    "Racold service center Mysore",
    "Racold service center Tumkur",
    "Racold geyser service Karnataka",

    // 🔹 Racold Storage Geyser Models
    "Racold Omnis service",
    "Racold Omnis Lux service",
    "Racold Eterno service",
    "Racold Andris service",
    "Racold Altro service",
    "Racold CDR service",
    "Racold Volta service",
    "Racold Neo service",

    // 🔹 Racold Instant Water Heaters
    "Racold Pronto service",
    "Racold Pronto Neo service",
    "Racold Pronto Pro service",
    "Racold instant geyser service",

    // 🔹 Racold Heat Pumps
    "Racold heat pump water heater service",
    "Racold domestic heat pump service",
    "Racold commercial heat pump service",
    "Racold heat pump repair",

    // 🔹 Service Intent
    "Racold geyser repair",
    "Racold geyser installation",
    "Racold geyser maintenance",
    "Racold water heater repair",
    "Racold technician near me",
  ],

  alternates: {
    canonical: "https://www.racold.co.in",
  },

  openGraph: {
    type: "website",
    url: "https://www.racold.co.in",
    title:
      "Racold Service Center | Geyser, Water Heater & Heat Pump Service",
    description:
      "Expert Racold geyser, water heater & heat pump service in Bangalore, Tumkur & Mysore. Doorstep service with genuine spare parts.",
    siteName: "Racold Service Center",
    images: [
      {
        url: "/racold-logo.png",
        width: 1200,
        height: 630,
        alt: "Racold Service Center",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Racold Geyser & Heat Pump Service Center",
    description:
      "Racold geyser, water heater & heat pump repair and service across Karnataka.",
    images: ["/racold-logo.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/racold-logo.png",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
}

const GTAG = process.env.NEXT_PUBLIC_GTAG_ID

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {GTAG && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GTAG}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GTAG}');
                `,
              }}
            />
          </>
        )}
      </head>

      <body className={`${poppins.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
