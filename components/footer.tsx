import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-2">SDS Ayurveda</h3>
            <p className="text-sm opacity-90 mb-2">sdsayurveda.com</p>
            <p className="text-sm opacity-80 leading-relaxed">
              Premium Ayurvedic wellness products for holistic health and natural healing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="opacity-80 hover:opacity-100 transition-opacity">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/ingredients" className="opacity-80 hover:opacity-100 transition-opacity">
                  Ingredients
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-80 hover:opacity-100 transition-opacity">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <p className="text-sm opacity-80 leading-relaxed mb-2">
              Get free consultation and home delivery across India
            </p>
            <Link href="/contact">
              <button className="mt-2 px-4 py-2 bg-primary-foreground text-primary rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                Contact Now
              </button>
            </Link>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-primary-foreground/20 pt-6 mb-6">
          <p className="text-xs opacity-70 leading-relaxed">
            <strong>Disclaimer:</strong> यह कोई दवा नहीं है, बल्कि एक आयुर्वेदिक हेल्थ सप्लीमेंट है। यह किसी रोग के इलाज, निदान या
            रोकथाम के लिए नहीं है। परिणाम व्यक्ति विशेष पर निर्भर करते हैं।
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm opacity-70">
          <p>&copy; 2025 SDS Ayurveda. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
