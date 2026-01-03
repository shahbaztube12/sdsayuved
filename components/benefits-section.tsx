import { ShieldCheck, HeartPulse, Zap, Droplets, Wind, Scale, Activity } from "lucide-react"

export function BenefitsSection() {
  const benefits = [
    {
      icon: ShieldCheck,
      title: "लिवर और किडनी सपोर्ट",
      desc: "सामान्य कार्यों को बेहतर बनाने में सहायक",
    },
    {
      icon: Activity,
      title: "ब्लड शुगर बैलेंस",
      desc: "प्राकृतिक संतुलन बनाए रखने में मदद",
    },
    {
      icon: HeartPulse,
      title: "पाचन तंत्र में सुधार",
      desc: "कब्ज और गैस जैसी समस्याओं से राहत",
    },
    {
      icon: Droplets,
      title: "रक्त संचार सपोर्ट",
      desc: "बेहतर ब्लड फ्लो को बढ़ावा देता है",
    },
    {
      icon: Zap,
      title: "डिटॉक्स प्रक्रिया",
      desc: "अंदरूनी सफाई और शुद्धिकरण में सहायक",
    },
    {
      icon: Wind,
      title: "ऊर्जा और एक्टिवनेस",
      desc: "थकान को दूर कर स्फूर्ति प्रदान करता है",
    },
    {
      icon: Scale,
      title: "वज़न प्रबंधन",
      desc: "मेटाबॉलिज्म को बूस्ट करने में सहायक",
    },
  ]

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">मुख्य लाभ (Key Benefits)</h2>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="bg-background p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow group flex flex-col items-center text-center"
          >
            <div className="p-4 bg-primary/10 rounded-2xl mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
              <benefit.icon className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{benefit.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
