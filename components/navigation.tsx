"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const scrollToSection = (id: string) => {
    if (pathname !== "/") {
      window.location.href = `/#${id}`
      return
    }

    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  const handleBuyNow = () => {
    window.open("https://dexscreener.com/bsc/0x92B17366c2499796881047D1583963767c97b220", "_blank")
  }

  return (
    <nav className="fixed top-0 w-full glass-card z-50 border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Image
                src="/layer-cake-logo.png"
                alt="Layer Cake Logo"
                width={48}
                height={48}
                className="group-hover:animate-wiggle transition-transform"
              />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:bg-primary/30 transition-colors -z-10"></div>
            </div>
            <span className="text-2xl font-bold text-gradient">Layer Cake</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {[
              { label: "About", id: "about" },
              { label: "Tokenomics", id: "tokenomics" },
              { label: "Roadmap", id: "roadmap" },
              { label: "Community", id: "community" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-foreground hover:text-primary transition-all duration-300 font-medium text-lg relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            <Link
              href="/domains"
              className="text-foreground hover:text-primary transition-all duration-300 font-medium text-lg relative group"
            >
              Domains
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Button className="btn-primary font-semibold px-6 py-2" onClick={handleBuyNow}>
              Buy $LCake
            </Button>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="hover:bg-primary/10">
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-6 space-y-2 glass-card border-t border-border/50 mt-2 rounded-lg">
              {[
                { label: "About", id: "about" },
                { label: "Tokenomics", id: "tokenomics" },
                { label: "Roadmap", id: "roadmap" },
                { label: "Community", id: "community" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-3 text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 rounded-lg font-medium"
                >
                  {item.label}
                </button>
              ))}
              <Link
                href="/domains"
                className="block px-4 py-3 text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 rounded-lg font-medium"
                onClick={() => setIsOpen(false)}
              >
                Domains
              </Link>
              <div className="px-4 py-3">
                <Button className="w-full btn-primary font-semibold" onClick={handleBuyNow}>
                  Buy $LCake
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
