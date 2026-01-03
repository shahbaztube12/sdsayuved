"use client"

import { Button } from "@/components/ui/button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, ShieldCheck, Truck, Clock } from "lucide-react"
import Image from "next/image"

export function BuyNowSection() {
  return (
    <div className="container mx-auto px-4">
      <div className="bg-secondary/20 rounded-[3rem] p-8 lg:p-16 border border-primary/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex gap-2">
              <Badge className="bg-red-500 hover:bg-red-600 border-none px-3 py-1">Limited Stock</Badge>
              <Badge variant="outline" className="border-primary text-primary px-3 py-1">
                COD Available
              </Badge>
            </div>

            <div>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-foreground mb-4 leading-tight">
                Envee Nabhi Power Oil <br />
                <span className="text-primary">Pack of 1 Bottle</span>
              </h2>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-earthy-brown">₹1800</span>
                <span className="text-xl text-muted-foreground line-through">₹2400</span>
                <Badge className="bg-accent text-accent-foreground font-bold">SAVE 25%</Badge>
              </div>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              सिर्फ एक बोतल से अपने स्वास्थ्य की नई शुरुआत करें। शुद्ध आयुर्वेदिक जड़ी-बूटियों का मिश्रण जो आपको रखेगा अंदर से स्वस्थ और बाहर से
              खुश।
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-border/50">
                <Truck className="text-primary h-6 w-6" />
                <span className="text-xs font-bold leading-tight">FREE HOME DELIVERY</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-border/50">
                <ShieldCheck className="text-primary h-6 w-6" />
                <span className="text-xs font-bold leading-tight">100% SECURE</span>
              </div>
            </div>

            <div className="space-y-3">
              <Button size="lg" className="w-full h-16 text-xl font-bold rounded-2xl shadow-xl shadow-primary/20 group">
                <ShoppingCart className="mr-2 h-6 w-6" />
                BUY NOW – ₹1800
              </Button>
              <WhatsAppButton
                productName="Envee Nabhi Power Oil - Pack of 1 Bottle"
                size="lg"
                className="w-full h-16 text-xl font-bold rounded-2xl"
              />
            </div>

            <div className="flex items-center justify-center gap-2 text-red-500 text-sm font-bold">
              <Clock size={16} />
              <span>Offer ending soon! Thousands have already ordered.</span>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity" />
            <div className="relative bg-white rounded-[2.5rem] p-4 lg:p-8 shadow-2xl border border-border/50 overflow-hidden">
              <Image
                src="/1.avif"
                alt="Product Final Offer"
                width={500}
                height={500}
                className="mx-auto transform transition-transform group-hover:scale-105"
              />
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur shadow-lg px-6 py-3 rounded-full flex gap-4 border border-border">
                <Image
                  src="/.jpg?height=40&width=40&query=visa"
                  alt="Visa"
                  width={40}
                  height={20}
                  className="grayscale"
                />
                <Image
                  src="/.jpg?height=40&width=40&query=mastercard"
                  alt="MC"
                  width={40}
                  height={20}
                  className="grayscale"
                />
                <Image
                  src="/.jpg?height=40&width=40&query=upi"
                  alt="UPI"
                  width={40}
                  height={20}
                  className="grayscale"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
