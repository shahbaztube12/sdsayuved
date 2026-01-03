import { Check } from "lucide-react"

export function HowItWorksSection() {
  const steps = [
    {
      title: "Step 1: Detox Support",
      desc: "नाभि पर लगाने से शरीर की प्राकृतिक सफाई प्रक्रिया को सपोर्ट मिलता है।",
      details: ["प्राकृतिक विषहरण", "कोशिकाओं की मरम्मत", "गहरी सफाई"],
    },
    {
      title: "Step 2: Internal Balance",
      desc: "पाचन, लिवर और किडनी सिस्टम को सपोर्ट मिलता है।",
      details: ["मेटाबॉलिज्म बूस्ट", "अंगों की सक्रियता", "हार्मोनल संतुलन"],
    },
    {
      title: "Step 3: Complete Wellness",
      desc: "ऊर्जा, रक्त संचार और समग्र वेलनेस में सुधार महसूस होता है।",
      details: ["बेहतर नींद", "तनाव में कमी", "दिन भर स्फूर्ति"],
    },
  ]

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">यह कैसे काम करता है? (How It Works)</h2>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          SDS Ayurveda नाभि पावर ऑयल प्राचीन आयुर्वेद और आधुनिक विज्ञान का एक अनूठा संगम है।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="relative p-8 bg-background rounded-3xl border border-border shadow-sm group hover:border-primary/50 transition-colors"
          >
            <div className="absolute -top-6 left-8 bg-primary text-primary-foreground w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg">
              {index + 1}
            </div>
            <h3 className="text-xl font-bold mt-4 mb-4">{step.title}</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">{step.desc}</p>
            <ul className="space-y-3">
              {step.details.map((detail, i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                  <div className="bg-primary/10 p-1 rounded-full">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 bg-earthy-brown rounded-3xl text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4">उपयोग करने का तरीका (How To Use)</h3>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm font-bold">
                  1
                </span>
                <p>रात को सोने से पहले 2–3 बूंद नाभि में डालें</p>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm font-bold">
                  2
                </span>
                <p>1–2 मिनट हल्के हाथ से मसाज करें</p>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm font-bold">
                  3
                </span>
                <p>सुबह नाभि को साफ कर लें</p>
              </li>
            </ul>
          </div>
          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20">
            <p className="text-sm italic leading-relaxed">
              &quot;नियमित उपयोग से आप 20-25 दिनों में अपने शरीर की ऊर्जा और पाचन में सकारात्मक बदलाव महसूस करेंगे।&quot;
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
