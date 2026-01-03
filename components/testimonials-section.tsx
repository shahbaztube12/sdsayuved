import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "नेहा वर्मा",
      city: "भोपाल",
      text: "पिछले 1 महीने से उपयोग कर रही हूँ, पाचन में बहुत सुधार हुआ है। धन्यवाद SDS Ayurveda!",
    },
    {
      name: "स्मिता रॉय",
      city: "पुणे",
      text: "मेरी स्किन और एनर्जी लेवल में बहुत बदलाव आया है। बेस्ट नाभि ऑयल!",
    },
    {
      name: "पूजा मिश्रा",
      city: "दिल्ली",
      text: "ब्लड शुगर कंट्रोल करने में यह काफी मददगार साबित हुआ है।",
    },
    {
      name: "राहुल कुमार",
      city: "पटना",
      text: "लिवर फंक्शन के लिए मैंने इसे शुरू किया था और परिणाम बहुत अच्छे हैं।",
    },
    {
      name: "रोहित शर्मा",
      city: "इंदौर",
      text: "नींद की समस्या खत्म हो गई है। बहुत ही रिलैक्सिंग महसूस होता है।",
    },
  ]

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">हमारे संतुष्ट ग्राहक (Testimonials)</h2>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6" />
        <p className="text-muted-foreground">हज़ारों खुश ग्राहकों का भरोसा</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <Card key={i} className="border-none shadow-md bg-white rounded-3xl overflow-hidden relative group">
            <div className="absolute top-4 right-4 text-primary/10 group-hover:text-primary/20 transition-colors">
              <Quote size={48} />
            </div>
            <CardContent className="p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-soft-gold text-soft-gold" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6 italic">&quot;{t.text}&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{t.name}</h4>
                  <p className="text-xs text-muted-foreground">{t.city}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
