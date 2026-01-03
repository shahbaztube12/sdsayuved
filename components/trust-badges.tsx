import { CheckCircle2, Truck, Users, Leaf } from "lucide-react"

export function TrustBadges() {
  const badges = [
    { icon: Leaf, text: "100% Ayurvedic", subtext: "Pure natural extracts" },
    { icon: CheckCircle2, text: "No Side Effects", subtext: "Safe for daily use" },
    { icon: Truck, text: "Free Home Delivery", subtext: "All across India" },
    { icon: Users, text: "Happy Customers", subtext: "Thousands of reviews" },
  ]

  return (
    <div className="bg-primary py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center text-center text-primary-foreground space-y-2 group">
              <div className="p-3 bg-white/10 rounded-full group-hover:scale-110 transition-transform">
                <badge.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold text-sm lg:text-base">{badge.text}</p>
                <p className="text-[10px] lg:text-xs opacity-80">{badge.subtext}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
