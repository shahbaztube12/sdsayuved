"use client"

import { Button, type ButtonProps } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface WhatsAppButtonProps extends ButtonProps {
  productName?: string
  phoneNumber?: string
}

export function WhatsAppButton({
  productName = "General Inquiry",
  phoneNumber = "917982891251",
  className,
  variant = "default",
  ...props
}: WhatsAppButtonProps) {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`नमस्ते! मुझे आपके उत्पाद "${productName}" के बारे में जानकारी चाहिए।`)
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      className={cn("bg-[#25D366] hover:bg-[#20BA5A] text-white border-none", className)}
      variant={variant}
      {...props}
    >
      <span className="mr-2">💬</span>
      WhatsApp पर पूछें
    </Button>
  )
}
