import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  try {
    const { domainName, email, walletAddress } = await request.json()

    // Validate input
    if (!domainName || !email || !walletAddress) {
      return NextResponse.json({ error: "Domain name, email, and wallet address are required" }, { status: 400 })
    }

    // Check if domain already exists
    const existingDomain = await sql`
      SELECT domain_name FROM domains WHERE domain_name = ${domainName}
    `

    if (existingDomain.length > 0) {
      return NextResponse.json({ error: "Domain already registered" }, { status: 409 })
    }

    // Insert new domain registration
    const result = await sql`
      INSERT INTO domains (domain_name, email, wallet_address)
      VALUES (${domainName}, ${email}, ${walletAddress})
      RETURNING id, domain_name, email, wallet_address, created_at
    `

    return NextResponse.json({
      success: true,
      domain: result[0],
    })
  } catch (error) {
    console.error("Domain registration error:", error)
    return NextResponse.json({ error: "Failed to register domain" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const domainName = searchParams.get("domain")

    if (domainName) {
      // Check if specific domain exists
      const domain = await sql`
        SELECT domain_name FROM domains WHERE domain_name = ${domainName}
      `

      return NextResponse.json({
        available: domain.length === 0,
      })
    }

    // Get all registered domains (for admin purposes)
    const domains = await sql`
      SELECT id, domain_name, email, wallet_address, created_at
      FROM domains
      ORDER BY created_at DESC
    `

    return NextResponse.json({ domains })
  } catch (error) {
    console.error("Domain lookup error:", error)
    return NextResponse.json({ error: "Failed to lookup domain" }, { status: 500 })
  }
}
