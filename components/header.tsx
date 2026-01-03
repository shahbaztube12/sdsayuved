"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-primary">SDS Ayurveda</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">sdsayurveda.com</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <Link href="/shop" className="transition-colors hover:text-primary">
            Shop
          </Link>
          <Link href="/ingredients" className="transition-colors hover:text-primary">
            Ingredients
          </Link>
          <Link href="/about" className="transition-colors hover:text-primary">
            About
          </Link>
          <Link href="/contact" className="transition-colors hover:text-primary">
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" className="relative bg-transparent">
            <ShoppingCart className="h-5 w-5" />
            <span className="sr-only">Cart</span>
          </Button>
          <Button asChild className="hidden sm:flex">
            <Link href="#buy-now">Buy Now</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
