import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Target, Users, Award, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-16">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4 px-4 py-1 text-sm">Since 2020</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">About SDS Ayurveda</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              प्राचीन आयुर्वेद की शक्ति को आधुनिक जीवन में लाना
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">Our Story</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  SDS Ayurveda की स्थापना 2020 में हुई थी, जब हमने यह महसूस किया कि आधुनिक जीवनशैली ने लोगों को उनके स्वास्थ्य से दूर कर
                  दिया है। हमारा उद्देश्य था प्राचीन भारतीय आयुर्वेद की शक्ति को आधुनिक और सुलभ रूप में लोगों तक पहुंचाना।
                </p>
                <p>
                  नाभि थेरेपी पर आधारित हमारा Envee Nabhi Power Oil एक क्रांतिकारी उत्पाद है जो 72,000 नसों के केंद्र बिंदु, नाभि के
                  माध्यम से शरीर के सभी अंगों तक आयुर्वेदिक पोषण पहुंचाता है। यह प्राचीन भारतीय चिकित्सा पद्धति का एक अनूठा उपयोग है।
                </p>
                <p>
                  आज हजारों ग्राहक हमारे उत्पादों का उपयोग कर रहे हैं और स्वस्थ, ऊर्जावान जीवन जी रहे हैं। हम गर्व से कह सकते हैं कि हम न
                  केवल उत्पाद बेचते हैं, बल्कि लोगों के जीवन में सकारात्मक बदलाव लाते हैं।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Mission & Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-card rounded-3xl p-8 text-center space-y-4 shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Our Mission</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  हर भारतीय घर में आयुर्वेद की शक्ति पहुंचाना और लोगों को स्वस्थ जीवन जीने में मदद करना।
                </p>
              </div>

              <div className="bg-card rounded-3xl p-8 text-center space-y-4 shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Authenticity</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  100% शुद्ध और प्रामाणिक आयुर्वेदिक सामग्री का उपयोग, बिना किसी समझौते के।
                </p>
              </div>

              <div className="bg-card rounded-3xl p-8 text-center space-y-4 shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Customer First</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  ग्राहकों की संतुष्टि और स्वास्थ्य हमारी सर्वोच्च प्राथमिकता है।
                </p>
              </div>

              <div className="bg-card rounded-3xl p-8 text-center space-y-4 shadow-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Quality Assured</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  प्रत्येक उत्पाद को कठोर गुणवत्ता जांच के बाद ही बाजार में लाया जाता है।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">10,000+</div>
                <p className="text-sm text-muted-foreground font-medium">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">4.8⭐</div>
                <p className="text-sm text-muted-foreground font-medium">Average Rating</p>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">100%</div>
                <p className="text-sm text-muted-foreground font-medium">Natural Products</p>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">5+</div>
                <p className="text-sm text-muted-foreground font-medium">Years of Excellence</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Nabhi Therapy */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">Why Nabhi Therapy?</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  नाभि (Belly Button) हमारे शरीर का केंद्र बिंदु है। प्राचीन आयुर्वेद में कहा गया है कि नाभि से 72,000 नसें जुड़ी होती हैं जो
                  शरीर के हर अंग तक पहुंचती हैं।
                </p>
                <p>
                  जब आप नाभि पर तेल लगाते हैं, तो यह तेल इन नसों के माध्यम से शरीर के सभी अंगों तक पहुंचता है और उन्हें पोषण देता है। यह
                  प्रक्रिया न केवल शारीरिक बल्कि मानसिक स्वास्थ्य के लिए भी लाभकारी है।
                </p>
                <p className="font-semibold text-foreground">
                  SDS Ayurveda का Envee Nabhi Power Oil इसी प्राचीन विज्ञान पर आधारित है, जिसमें शुद्ध आयुर्वेदिक जड़ी-बूटियों का
                  संयोजन है।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-3xl p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">अपनी स्वास्थ्य यात्रा शुरू करें</h2>
              <p className="mb-8 max-w-2xl mx-auto opacity-90">
                हमारे साथ जुड़ें और अनुभव करें प्राचीन आयुर्वेद की शक्ति। किसी भी प्रश्न के लिए हमसे संपर्क करें।
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <WhatsAppButton productName="SDS Ayurveda के बारे में" size="lg" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
