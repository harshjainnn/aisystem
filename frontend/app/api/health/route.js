import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (!apiUrl) {
      return NextResponse.json({ error: 'NEXT_PUBLIC_API_URL is not set' }, { status: 500 })
    }

    const response = await fetch(`${apiUrl}/api/health`)
    const data = await response.json()

    return NextResponse.json({ backendStatus: data, frontendTimestamp: new Date() })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
