"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, User, MapPin, Send } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export function ConsultationForm() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Success!",
        description: "आपका अनुरोध प्राप्त हो गया है। हम जल्द ही आपसे संपर्क करेंगे।",
      })
    }, 1500)
  }

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-xl overflow-hidden border border-border">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 lg:p-12 bg-primary text-primary-foreground flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4">निःशुल्क परामर्श (Free Consultation)</h2>
            <p className="opacity-90 leading-relaxed mb-8">
              अपनी स्वास्थ्य समस्याओं के लिए हमारे आयुर्वेदिक विशेषज्ञों से सीधे संपर्क करें। हम आपको सही मार्गदर्शन प्रदान करेंगे।
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Phone size={20} />
                </div>
                <span className="text-sm">+91 (123) 456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <MapPin size={20} />
                </div>
                <span className="text-sm">Available Pan India</span>
              </div>
            </div>
          </div>

          <div className="p-8 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold">आपका नाम (Name)</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Full Name" className="pl-10 h-12 rounded-xl" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">फोन नंबर (Phone Number)</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input type="tel" placeholder="+91 00000 00000" className="pl-10 h-12 rounded-xl" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">आपका शहर (City)</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Your City" className="pl-10 h-12 rounded-xl" required />
                </div>
              </div>
              <Button type="submit" disabled={loading} className="w-full h-14 rounded-xl text-lg font-bold group">
                {loading ? "Processing..." : "घर बैठे निःशुल्क परामर्श प्राप्त करें"}
                <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
