"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, AlertCircle, Search } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"

export default function DomainsPage() {
  const [domainName, setDomainName] = useState("")
  const [email, setEmail] = useState("")
  const [walletAddress, setWalletAddress] = useState("")
  const [isChecking, setIsChecking] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false)
  const [domainStatus, setDomainStatus] = useState<"available" | "taken" | null>(null)
  const [registrationStatus, setRegistrationStatus] = useState<"success" | "error" | null>(null)
  const [errorMessage, setErrorMessage] = useState("")

  const checkDomain = async () => {
    if (!domainName.trim()) return

    setIsChecking(true)
    setDomainStatus(null)

    try {
      const response = await fetch(`/api/domains?domain=${encodeURIComponent(domainName.toLowerCase())}`)
      const data = await response.json()

      if (response.ok) {
        setDomainStatus(data.available ? "available" : "taken")
      } else {
        console.error("Domain check error:", data.error)
        setDomainStatus("available") // Default to available on error
      }
    } catch (error) {
      console.error("Domain check failed:", error)
      setDomainStatus("available") // Default to available on error
    }

    setIsChecking(false)
  }

  const registerDomain = async () => {
    if (!domainName.trim() || !email.trim() || !walletAddress.trim()) return

    setIsRegistering(true)
    setRegistrationStatus(null)
    setErrorMessage("")

    try {
      const response = await fetch("/api/domains", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          domainName: domainName.toLowerCase(),
          email: email.trim(),
          walletAddress: walletAddress.trim(),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setRegistrationStatus("success")
        // Clear form
        setDomainName("")
        setEmail("")
        setWalletAddress("")
        setDomainStatus(null)
      } else {
        setRegistrationStatus("error")
        setErrorMessage(data.error || "Registration failed")
      }
    } catch (error) {
      console.error("Registration failed:", error)
      setRegistrationStatus("error")
      setErrorMessage("Network error. Please try again.")
    }

    setIsRegistering(false)
  }

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const isValidWallet = (address: string) => {
    return /^0x[a-fA-F0-9]{40}$/.test(address)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <Image
                src="/cake-chart.png"
                alt="Layer Cake Domain"
                width={120}
                height={120}
                className="animate-bounce-cake"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              Get Your <span className="text-primary">.layercake</span> Domain
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Pre-register your unique .layercake domain name and be part of the sweetest Web3 identity system!
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="border-2 border-primary/20 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Domain Registration</CardTitle>
                <CardDescription className="text-center">
                  Secure your .layercake domain before launch. Each domain can only be claimed once!
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="domain">Choose Your Domain</Label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Input
                        id="domain"
                        placeholder="yourname"
                        value={domainName}
                        onChange={(e) => setDomainName(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, ""))}
                        className="pr-24"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        .layercake
                      </span>
                    </div>
                    <Button onClick={checkDomain} disabled={!domainName.trim() || isChecking} variant="outline">
                      {isChecking ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary" />
                      ) : (
                        <Search className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {domainStatus && (
                    <Alert className={domainStatus === "available" ? "border-green-500" : "border-red-500"}>
                      {domainStatus === "available" ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                      <AlertDescription>
                        {domainStatus === "available"
                          ? `${domainName}.layercake is available!`
                          : `${domainName}.layercake is already taken.`}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>

                {domainStatus === "available" && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="wallet">EVM Wallet Address</Label>
                      <Input
                        id="wallet"
                        placeholder="0x..."
                        value={walletAddress}
                        onChange={(e) => setWalletAddress(e.target.value)}
                      />
                      <p className="text-sm text-muted-foreground">
                        Enter your Ethereum, BSC, or other EVM-compatible wallet address
                      </p>
                    </div>

                    <Button
                      onClick={registerDomain}
                      disabled={
                        !domainName.trim() || !isValidEmail(email) || !isValidWallet(walletAddress) || isRegistering
                      }
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      {isRegistering ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Registering...
                        </>
                      ) : (
                        `Pre-Register ${domainName}.layercake`
                      )}
                    </Button>
                  </>
                )}

                {registrationStatus === "success" && (
                  <Alert className="border-green-500">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <AlertDescription>
                      🎉 Congratulations! You've successfully pre-registered your .layercake domain. You'll receive
                      updates about the launch via email.
                    </AlertDescription>
                  </Alert>
                )}

                {registrationStatus === "error" && (
                  <Alert className="border-red-500">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <AlertDescription>{errorMessage || "Registration failed. Please try again."}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Why .layercake?</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Unique Web3 identity</li>
                    <li>• Community-driven namespace</li>
                    <li>• Future utility in Layer Cake ecosystem</li>
                    <li>• One domain per person</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Coming Soon</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Domain marketplace</li>
                    <li>• Subdomain creation</li>
                    <li>• Integration with wallets</li>
                    <li>• Community governance</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
