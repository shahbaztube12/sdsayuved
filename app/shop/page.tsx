import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ShopPage() {
  const products = [
    {
      id: 1,
      name: "Envee Nabhi Power Oil",
      description: "नाभि थेरेपी के लिए विशेष आयुर्वेदिक तेल",
      price: 1800,
      originalPrice: 2400,
      discount: 25,
      rating: 4.8,
      reviews: 1250,
      image: "/premium-nabhi-oil-bottle-packaging.jpg",
      badge: "Best Seller",
      benefits: ["पाचन में सुधार", "ऊर्जा बढ़ाए", "तनाव कम करे"],
    },
    {
      id: 2,
      name: "Nabhi Power Oil - Pack of 2",
      description: "दो बोतलों का पैक, ज्यादा बचत करें",
      price: 3200,
      originalPrice: 4800,
      discount: 33,
      rating: 4.9,
      reviews: 890,
      image: "/premium-ayurvedic-oil-bottle-luxury-packaging.jpg",
      badge: "Popular",
      benefits: ["Family Pack", "Extra Savings", "Free Delivery"],
    },
    {
      id: 3,
      name: "Premium Nabhi Care Kit",
      description: "Complete नाभि केयर सेट",
      price: 2499,
      originalPrice: 3500,
      discount: 28,
      rating: 4.7,
      reviews: 640,
      image: "/premium-nabhi-oil-bottle-packaging.jpg",
      badge: "New Launch",
      benefits: ["Complete Kit", "Guide Included", "Premium Quality"],
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4 px-4 py-1 text-sm bg-accent/20 text-accent-foreground border-accent/20">
              Organic & Certified
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">Our Premium Products</h1>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              शुद्ध आयुर्वेदिक उत्पाद, प्रकृति के खजाने से सीधे आपके लिए। अनुभव करें प्राचीन स्वास्थ्य का रहस्य।
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-card rounded-3xl border border-border overflow-hidden shadow-lg hover:shadow-xl transition-all group"
                >
                  {/* Product Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4 z-10">
                      <Badge className="bg-accent text-accent-foreground font-bold px-3 py-1">{product.badge}</Badge>
                    </div>
                  )}

                  {/* Product Image */}
                  <div className="relative bg-secondary/20 p-8 h-64 flex items-center justify-center overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={200}
                      height={200}
                      className="object-contain group-hover:scale-110 transition-transform"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="p-6 space-y-4 flex flex-col flex-grow">
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-gray-200 text-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
                    </div>

                    {/* Benefits */}
                    <div className="flex flex-wrap gap-2">
                      {product.benefits.map((benefit, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-earthy-brown">₹{product.price}</span>
                      <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                      <Badge className="bg-red-500 hover:bg-red-600 text-white">{product.discount}% OFF</Badge>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3 pt-4">
                      <Button
                        className="w-full h-12 text-base font-semibold shadow-md hover:shadow-lg transition-all"
                        size="lg"
                      >
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Add to Cart
                      </Button>
                      <WhatsAppButton
                        productName={product.name}
                        variant="outline"
                        size="lg"
                        className="w-full h-12 border-2 hover:bg-secondary/50"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories / Ingredients Link Section */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-card rounded-[2.5rem] p-8 md:p-12 border border-border shadow-sm">
              <div className="max-w-xl text-center md:text-left">
                <h2 className="text-3xl font-bold mb-4">Want to know what's inside?</h2>
                <p className="text-muted-foreground">
                  हमारे उत्पादों में उपयोग की जाने वाली जड़ी-बूटियों की शुद्धता और उनके फायदों के बारे में विस्तार से जानें।
                </p>
              </div>
              <Button asChild size="lg" className="rounded-full px-8 h-14 text-lg">
                <Link href="/ingredients">
                  Explore Ingredients <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose SDS Ayurveda?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">🌿</span>
                </div>
                <h3 className="text-xl font-bold">100% Natural</h3>
                <p className="text-muted-foreground">शुद्ध प्राकृतिक जड़ी-बूटियों से बनाया गया</p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">✓</span>
                </div>
                <h3 className="text-xl font-bold">Lab Tested</h3>
                <p className="text-muted-foreground">प्रयोगशाला में परीक्षित और प्रमाणित</p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">🚚</span>
                </div>
                <h3 className="text-xl font-bold">Free Delivery</h3>
                <p className="text-muted-foreground">पूरे भारत में मुफ्त होम डिलीवरी</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
