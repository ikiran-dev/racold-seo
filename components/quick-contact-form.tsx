"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Clock, Shield, MapPin } from "lucide-react";
import { gtag_report_conversion } from "@/lib/gtag";

export default function QuickContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    address: "",
    pincode: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const result = await res.json();

    if (res.ok) {
      gtag_report_conversion()
      alert("Your service request has been sent!");
      setFormData({
        name: "",
        phone: "",
        service: "",
        address: "",
        pincode: "",
        message: "",
      });
    } else {
      alert(result.error || "Failed to send message");
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Features */}
          <div>
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              Book a Service
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
              Get Your Racold Appliance Repaired in 2 Hours!
            </h2>
            <p className="text-muted-foreground mb-8">
              Professional doorstep service with free estimate. Our certified technicians are ready to help.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">2-Hour Service</h4>
                  <p className="text-sm text-muted-foreground">Quick response time</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Doorstep Service</h4>
                  <p className="text-sm text-muted-foreground">We come to you</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-xl">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Shield className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">6 Months Warranty</h4>
                  <p className="text-sm text-muted-foreground">On all repairs</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="text-sm text-center">
                <span className="text-primary font-semibold">Limited Time:</span>{" "}
                <span className="text-foreground">Book now and get 10% off on repair charges!*</span>
              </p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-card p-8 rounded-3xl shadow-xl scroll-mt-32" id="book-service">
            <h3 className="text-xl font-bold text-foreground mb-6">Request a Service Call</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name */}
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-12 rounded-xl border-border"
                required
              />

              {/* Phone */}
              <Input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-12 rounded-xl border-border"
                required
              />

              {/* Address */}
              <Textarea
                placeholder="Your Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="min-h-[80px] rounded-xl border-border resize-none"
                required
              />

              {/* Pincode */}
              <Input
                type="number"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className="h-12 rounded-xl border-border"
                required
              />

              {/* Service Type */}
               <Select onValueChange={(value) => setFormData({ ...formData, service: value })}>
                <SelectTrigger className="h-12 rounded-xl border-border">
                  <SelectValue placeholder="Select Product" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Electric Storage Geyser">Electric Storage Geyser</SelectItem>
                  <SelectItem value="Electric Instant Geyser">Electric Instant Geyser</SelectItem>
                  <SelectItem value="Online Instantaneous">Online Instantaneous</SelectItem>
                  <SelectItem value="Gas Geyser">Gas Geyser</SelectItem>
                  <SelectItem value="Heat Pump Geyser">Heat Pump Geyser</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>

              {/* Message */}
              <Textarea
                placeholder="Describe your issue (optional)"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="min-h-[100px] rounded-xl border-border resize-none"
              />

              {/* Submit */}
              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-base font-semibold"
              >
                <Phone className="mr-2 h-5 w-5" />
                Book Service Now
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Available 24/7 • Expert technicians • Genuine parts
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
