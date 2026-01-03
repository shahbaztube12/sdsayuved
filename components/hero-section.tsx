import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 to-background py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center self-center lg:self-start px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              🌿 प्राकृतिक नाभि ऑयल – वेलनेस सपोर्ट
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground text-balance">
              भारत की नंबर 1{" "}
              <span className="text-primary italic">नाभि पावर ऑयल</span>
            </h1>
            <p className="text-xl font-semibold text-earthy-brown">
              सिर्फ 20–25 दिनों में असर दिखना शुरू
            </p>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              लिवर व किडनी फ़ंक्शन, ब्लड शुगर बैलेंस और पाचन के लिए आयुर्वेदिक
              नाभि केयर। शरीर के प्राकृतिक डिटॉक्स और वेलनेस को सपोर्ट करें।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                asChild
              >
                <Link href="#buy-now">Buy Now – ₹1800</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg font-semibold border-primary/20 hover:bg-primary/5 bg-transparent"
                asChild
              >
                <Link href="#contact">Free Consultation</Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-auto lg:h-[600px] w-full max-w-[500px] mx-auto group">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity" />
            <div className="relative h-full w-full flex items-center justify-center">
              <Image
                src="/3.avif"
                alt="Envee Nabhi Power Oil"
                width={600}
                height={600}
                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                priority
              />
              {/* Product Badges */}
              <div className="absolute top-10 right-0 bg-white shadow-xl p-3 rounded-2xl animate-bounce duration-[3000ms]">
                <div className="text-primary font-bold text-center">
                  <span className="block text-2xl">₹1800</span>
                  <span className="text-[10px] uppercase tracking-wider opacity-80">
                    Best Price
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
