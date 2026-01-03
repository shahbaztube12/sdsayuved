import { Button } from "@/components/ui/button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import Image from "next/image"
import Link from "next/link"

export function ProductHighlight() {
  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col items-center text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Envee Nabhi Power Oil</h2>
        <div className="h-1 w-20 bg-primary rounded-full mb-6" />
        <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed italic">
          &quot;Envee Nabhi Power Oil एक विशेष आयुर्वेदिक तेल है, जिसे नाभि पर लगाने के लिए तैयार किया गया है। यह नाभि थेरेपी पर
          आधारित है और शरीर के अंदरूनी संतुलन, पाचन, ऊर्जा और वेलनेस को सपोर्ट करता है।&quot;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="bg-secondary/20 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 bg-primary text-primary-foreground rounded-bl-3xl font-bold text-sm uppercase tracking-widest">
            Best Seller
          </div>
          <Image
            src="/22.avif"
            alt="Product Detail"
            width={400}
            height={400}
            className="mx-auto drop-shadow-xl"
          />
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-primary">नाभि थेरेपी का जादू</h3>
          <p className="text-muted-foreground leading-relaxed">
            प्राचीन भारतीय आयुर्वेद के अनुसार, नाभि (Umbilicus) शरीर का केंद्र है जो 72,000 नसों से जुड़ा हुआ है। नाभि ऑयल थेरेपी शरीर के
            मुख्य अंगों तक पोषक तत्वों को पहुंचाने का सबसे प्रभावी तरीका है।
          </p>
          <ul className="space-y-4">
            {["शुद्ध प्राकृतिक अर्क से निर्मित", "त्वरित अवशोषण तकनीक", "दिन भर ऊर्जावान महसूस करें", "बिना किसी चिपचिपाहट के"].map(
              (item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  <span className="font-medium">{item}</span>
                </li>
              ),
            )}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              size="lg"
              className="w-full sm:w-auto px-10 h-14 bg-earthy-brown hover:bg-earthy-brown/90 shadow-md"
            >
              <Link href="#buy-now">Check Pricing</Link>
            </Button>
            <WhatsAppButton productName="Envee Nabhi Power Oil" size="lg" className="w-full sm:w-auto px-10 h-14" />
          </div>
        </div>
      </div>
    </div>
  )
}
