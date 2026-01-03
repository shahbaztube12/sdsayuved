"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    const whatsappMessage = `Name: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0AMessage: ${formData.message}`
    window.open(`https://wa.me/917982891251?text=${whatsappMessage}`, "_blank")
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4 px-4 py-1 text-sm">We're Here to Help</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Contact Us</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              हमसे संपर्क करें और अपने स्वास्थ्य से जुड़े किसी भी सवाल का जवाब पाएं
            </p>
          </div>
        </section>

        {/* Contact Cards */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <div className="bg-card rounded-2xl p-6 border border-border text-center space-y-3 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">Phone</h3>
                <p className="text-sm text-muted-foreground">+91 7982891251</p>
                <p className="text-xs text-muted-foreground">Mon-Sat, 9AM-7PM</p>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border text-center space-y-3 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">Email</h3>
                <p className="text-sm text-muted-foreground break-all">support@sdsayurveda.com</p>
                <p className="text-xs text-muted-foreground">We reply within 24 hours</p>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border text-center space-y-3 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">Address</h3>
                <p className="text-sm text-muted-foreground">Delhi, India</p>
                <p className="text-xs text-muted-foreground">Free home delivery</p>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border text-center space-y-3 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold">Working Hours</h3>
                <p className="text-sm text-muted-foreground">Mon-Sat: 9AM-7PM</p>
                <p className="text-xs text-muted-foreground">Sunday closed</p>
              </div>
            </div>

            {/* Main Contact Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Contact Form */}
              <div className="bg-card rounded-3xl border border-border p-8 shadow-xl">
                <h2 className="text-2xl font-bold mb-2">Send us a Message</h2>
                <p className="text-sm text-muted-foreground mb-6">हम आपकी मदद के लिए तैयार हैं</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">आपका नाम *</label>
                    <Input
                      type="text"
                      placeholder="अपना नाम दर्ज करें"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number *</label>
                    <Input
                      type="tel"
                      placeholder="+91 98765 43210"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="h-12"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">आपका संदेश *</label>
                    <Textarea
                      placeholder="अपना संदेश यहां लिखें..."
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="min-h-[120px]"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full h-12">
                    Send Message
                  </Button>
                </form>
              </div>

              {/* WhatsApp Section */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-[#25D366]/10 to-[#20BA5A]/10 rounded-3xl border border-[#25D366]/20 p-8">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-[#25D366] rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-4xl">💬</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">WhatsApp पर तुरंत जुड़ें</h3>
                    <p className="text-sm text-muted-foreground">सबसे तेज़ और आसान तरीका हमसे जुड़ने का</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm">✓</span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Instant Response</p>
                        <p className="text-xs text-muted-foreground">तुरंत जवाब पाएं</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm">✓</span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Product Queries</p>
                        <p className="text-xs text-muted-foreground">उत्पाद की पूरी जानकारी</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm">✓</span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Order Support</p>
                        <p className="text-xs text-muted-foreground">ऑर्डर से जुड़ी मदद</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm">✓</span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Free Consultation</p>
                        <p className="text-xs text-muted-foreground">मुफ्त स्वास्थ्य सलाह</p>
                      </div>
                    </div>
                  </div>

                  <WhatsAppButton productName="सामान्य पूछताछ" size="lg" className="w-full" />
                </div>

                {/* FAQ Section */}
                <div className="bg-secondary/30 rounded-2xl p-6">
                  <h3 className="font-bold mb-4">Frequently Asked</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="font-semibold text-foreground">क्या COD उपलब्ध है?</p>
                      <p className="text-muted-foreground text-xs">हां, Cash on Delivery उपलब्ध है।</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">डिलीवरी में कितना समय लगता है?</p>
                      <p className="text-muted-foreground text-xs">3-5 कार्य दिवस में डिलीवरी।</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">क्या रिटर्न पॉलिसी है?</p>
                      <p className="text-muted-foreground text-xs">हां, 7 दिन की रिटर्न पॉलिसी।</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
