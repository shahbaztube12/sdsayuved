import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button" // added Button import
import { Leaf, Sparkles, Heart, Droplets, Zap } from "lucide-react" // added Droplets, Zap icons
import Link from "next/link" // added Link import

export default function IngredientsPage() {
  const ingredients = [
    {
      name: "Ashwagandha (अश्वगंधा)",
      scientificName: "Withania somnifera",
      benefits: ["तनाव कम करता है", "ऊर्जा बढ़ाता है", "इम्युनिटी मजबूत करे"],
      description: "यह एक प्राचीन आयुर्वेदिक जड़ी-बूटी है जो शरीर को शक्ति और ताकत देती है।",
      icon: Sparkles,
    },
    {
      name: "Brahmi (ब्राह्मी)",
      scientificName: "Bacopa monnieri",
      benefits: ["दिमाग तेज करे", "याददाश्त बढ़ाए", "मानसिक शांति"],
      description: "मानसिक स्वास्थ्य के लिए सर्वश्रेष्ठ जड़ी-बूटी, जो एकाग्रता और स्मरण शक्ति बढ़ाती है।",
      icon: Leaf,
    },
    {
      name: "Shatavari (शतावरी)",
      scientificName: "Asparagus racemosus",
      benefits: ["हार्मोनल बैलेंस", "प्रजनन स्वास्थ्य", "शरीर को पोषण"],
      description: "महिलाओं के लिए विशेष रूप से लाभकारी, संपूर्ण शारीरिक स्वास्थ्य में सुधार करती है।",
      icon: Heart,
    },
    {
      name: "Mulethi (मुलेठी)", // Swapped Tulsi for Mulethi to better fit Nabhi Power oil context
      scientificName: "Glycyrrhiza glabra",
      benefits: ["पाचन में सुधार", "त्वचा के लिए उत्तम", "इम्युनिटी"],
      description: "नाभि के माध्यम से पाचन तंत्र को मजबूत बनाने और त्वचा की चमक बढ़ाने में सहायक।",
      icon: Droplets,
    },
    {
      name: "Shilajit (शिलाजीत)", // Swapped Amla for Shilajit for more "Power" focus
      scientificName: "Asphaltum punjabianum",
      benefits: ["ऊर्जा और स्टैमिना", "एंटी-एजिंग", "शक्ति वर्धक"],
      description: "प्रकृति का सबसे शक्तिशाली मिनरल जो शरीर को नई ऊर्जा और शक्ति प्रदान करता है।",
      icon: Zap,
    },
    {
      name: "Triphala (त्रिफला)",
      scientificName: "Herbal blend",
      benefits: ["पाचन तंत्र सुधारे", "डिटॉक्सिफिकेशन", "वजन नियंत्रण"],
      description: "तीन फलों का अद्भुत संयोजन जो शरीर को भीतर से साफ और स्वस्थ रखता है।",
      icon: Leaf,
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4 px-4 py-1 text-sm">100% Natural & Pure</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Our Sacred Ingredients</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              प्रकृति की शुद्ध और पवित्र जड़ी-बूटियां, जो हजारों सालों से भारतीय आयुर्वेद का हिस्सा रही हैं
            </p>
          </div>
        </section>

        {/* Ingredients Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ingredients.map((ingredient, index) => {
                const Icon = ingredient.icon
                return (
                  <div
                    key={index}
                    className="bg-card rounded-[2.5rem] border border-border p-8 md:p-10 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-10 -mt-10 group-hover:bg-primary/10 transition-colors" />

                    <div className="flex items-center gap-5 mb-6 relative z-10">
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-all transform group-hover:rotate-6">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{ingredient.name}</h3>
                        <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                          {ingredient.scientificName}
                        </p>
                      </div>
                    </div>

                    <p className="text-base text-muted-foreground leading-relaxed mb-8 relative z-10">
                      {ingredient.description}
                    </p>

                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-foreground mb-2">लाभ:</p>
                      <ul className="space-y-2">
                        {ingredient.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Quality Assurance Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Quality Promise</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card rounded-2xl p-6 text-center space-y-3">
                <div className="text-4xl">🌱</div>
                <h3 className="font-bold">Organic Sourcing</h3>
                <p className="text-sm text-muted-foreground">प्रमाणित जैविक खेती से प्राप्त</p>
              </div>
              <div className="bg-card rounded-2xl p-6 text-center space-y-3">
                <div className="text-4xl">🔬</div>
                <h3 className="font-bold">Lab Tested</h3>
                <p className="text-sm text-muted-foreground">गुणवत्ता जांच प्रमाणित</p>
              </div>
              <div className="bg-card rounded-2xl p-6 text-center space-y-3">
                <div className="text-4xl">✅</div>
                <h3 className="font-bold">No Chemicals</h3>
                <p className="text-sm text-muted-foreground">शून्य रसायन और कृत्रिम तत्व</p>
              </div>
              <div className="bg-card rounded-2xl p-6 text-center space-y-3">
                <div className="text-4xl">🇮🇳</div>
                <h3 className="font-bold">Made in India</h3>
                <p className="text-sm text-muted-foreground">भारत में निर्मित, भारत के लिए</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20 rounded-[3rem] p-10 md:p-20 relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6">इन प्राकृतिक तत्वों का लाभ उठाएं</h2>
                <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                  हमारे उत्पादों में इन सभी शक्तिशाली जड़ी-बूटियों का सही संतुलन है। आज ही अपने स्वास्थ्य की ओर पहला कदम बढ़ाएं।
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="rounded-full px-8 h-14 text-lg shadow-lg">
                    <Link href="/shop">Shop Now</Link>
                  </Button>
                  <WhatsAppButton
                    productName="Ingredients जानकारी"
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 h-14 text-lg border-2"
                  />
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
