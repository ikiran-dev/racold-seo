"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import TrackedLink from "./track"
import { MOBILE_NUM } from "@/lib/env"




export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <TrackedLink href={`tel:${MOBILE_NUM}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="h-4 w-4" />
              <span className="sm:inline">{MOBILE_NUM}</span>
            </TrackedLink>
          </div>
          <span className="text-xs sm:text-sm">24x7 Customer Support</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/racold-logo.png"
              alt="Racold Logo"
              width={140}
              height={45}
              className="h-10 w-auto"
            />
            <div className="hidden sm:block border-l border-border pl-3">
              <p className="text-sm font-semibold text-foreground">GOOD</p>
              <p className="text-xs text-primary font-medium">Service</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
            <TrackedLink href={`tel:${MOBILE_NUM}`}> <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6">
              Book Service
            </Button></TrackedLink>
           
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <TrackedLink href={`tel:${MOBILE_NUM}`}>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full mt-2">
                Book Service
              </Button>
              </TrackedLink>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
