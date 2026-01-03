import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export function IngredientsSection() {
  const ingredients = [
    { name: "Almond Oil", hint: "पोषण और चमक", icon: "almond" },
    { name: "Coconut Oil", hint: "ऊर्जा और संतुलन", icon: "coconut" },
    { name: "Mustard Oil", hint: "मसाज सपोर्ट", icon: "mustard" },
    { name: "Neem Oil", hint: "त्वचा की स्वच्छता", icon: "neem" },
    { name: "Olive Oil", hint: "पाचन सपोर्ट", icon: "olive" },
    { name: "Desi Ghee", hint: "बेहतर अवशोषण", icon: "ghee" },
    { name: "Sesame Oil", hint: "जोड़ों के लिए", icon: "sesame" },
  ]

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">प्राकृतिक सामग्री (Natural Ingredients)</h2>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6" />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Envee Nabhi Power Oil विशेष रूप से शुद्ध और जैविक तेलों के मिश्रण से बनाया गया है।
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6">
        {ingredients.map((ing, index) => (
          <Card
            key={index}
            className="border-none shadow-none bg-secondary/20 hover:bg-secondary/40 transition-colors group cursor-default"
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="relative w-16 h-16 mb-4">
                <Image
                  src={`/.jpg?height=100&width=100&query=${ing.icon} ingredient`}
                  alt={ing.name}
                  width={100}
                  height={100}
                  className="object-contain group-hover:scale-110 transition-transform"
                />
              </div>
              <h4 className="font-bold text-sm mb-1">{ing.name}</h4>
              <p className="text-[10px] text-primary font-medium">{ing.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
