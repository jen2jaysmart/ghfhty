"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Copy, ExternalLink, Sparkles } from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

export function HeroSection() {
  const [isAnimating, setIsAnimating] = useState(false)
  const { toast } = useToast()

  const contractAddress = "0x92B17366c2499796881047D1583963767c97b220"

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(contractAddress)
      toast({
        title: "Copied!",
        description: "Contract address copied to clipboard",
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the address manually",
        variant: "destructive",
      })
    }
  }

  const handleCakeClick = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 2000)
  }

  const handleBuyNow = () => {
    window.open("https://dexscreener.com/bsc/0x92B17366c2499796881047D1583963767c97b220", "_blank")
  }

  const handleJoinCommunity = () => {
    window.open("https://t.me/+1UbtnasjQyE0ZDE8", "_blank")
  }

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 gradient-bg relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
        <div
          className="absolute top-40 right-20 w-16 h-16 bg-accent/10 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-40 left-20 w-12 h-12 bg-secondary/10 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 flex justify-center">
            <div
              className={`cursor-pointer transition-all duration-500 hover:scale-110 ${
                isAnimating ? "animate-bounce-cake" : "animate-float"
              }`}
              onClick={handleCakeClick}
            >
              <div className="relative">
                <Image
                  src="/layer-cake-logo.png"
                  alt="Layer Cake Mascot"
                  width={350}
                  height={350}
                  className="mx-auto drop-shadow-2xl"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl -z-10"></div>
              </div>
            </div>
          </div>

          <div className="space-y-6 mb-12">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance leading-tight">
              Slice into Fun with{" "}
              <span className="text-gradient relative">
                Layer Cake!
                <Sparkles className="absolute -top-2 -right-8 w-8 h-8 text-accent animate-pulse" />
              </span>
            </h1>

            <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground text-balance max-w-4xl mx-auto leading-relaxed">
              The sweetest meme coin on the blockchain! Join our delicious community where every slice counts and every
              holder gets a piece of the cake!
            </p>

            <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full border border-primary/20">
              <span className="text-lg font-semibold text-primary">We don't promise lambo, but a sweet cake!</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button
              size="lg"
              className="btn-primary text-xl px-10 py-4 h-auto font-semibold hover-lift group"
              onClick={handleBuyNow}
            >
              Buy $LCake Now
              <ExternalLink className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-xl px-10 py-4 h-auto font-semibold hover-lift border-2 border-primary/30 hover:border-primary hover:bg-primary/5 bg-transparent"
              onClick={handleJoinCommunity}
            >
              Join Community
            </Button>
          </div>

          <Card className="max-w-3xl mx-auto p-8 glass-card hover-lift mb-16">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h3 className="font-bold text-xl mb-3 text-primary">Contract Address</h3>
                <p className="text-base text-muted-foreground font-mono break-all bg-muted/50 p-3 rounded-lg">
                  {contractAddress}
                </p>
              </div>
              <Button
                variant="outline"
                size="lg"
                onClick={copyToClipboard}
                className="shrink-0 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5 bg-transparent"
              >
                <Copy className="h-5 w-5 mr-2" />
                Copy
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: "🔥", value: "99%", label: "Supply Burnt", color: "text-red-500" },
              { icon: "🔒", value: "Burnt", label: "Liquidity", color: "text-accent" },
              { icon: "✅", value: "Renounced", label: "Ownership", color: "text-green-500" },
            ].map((stat, index) => (
              <Card key={index} className="p-8 glass-card hover-lift text-center group">
                <div className={`text-5xl mb-4 group-hover:scale-110 transition-transform ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-lg text-muted-foreground font-medium">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
