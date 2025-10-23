import { NextResponse } from 'next/server'

export async function GET() {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))

  const investments = [
    {
      id: 1,
      asset: 'Apple Inc.',
      type: 'Stocks',
      roi: 12.5,
      risk: 'Medium',
      value: 5000,
      change: '+2.3%'
    },
    {
      id: 2,
      asset: 'Tesla Inc.',
      type: 'Stocks',
      roi: 8.2,
      risk: 'High',
      value: 3200,
      change: '-1.2%'
    },
    {
      id: 3,
      asset: 'Government Bonds',
      type: 'Bonds',
      roi: 3.1,
      risk: 'Low',
      value: 10000,
      change: '+0.5%'
    },
    {
      id: 4,
      asset: 'Bitcoin ETF',
      type: 'Crypto',
      roi: 25.8,
      risk: 'Very High',
      value: 2500,
      change: '+8.7%'
    },
    {
      id: 5,
      asset: 'Real Estate Fund',
      type: 'REIT',
      roi: 6.7,
      risk: 'Medium',
      value: 7500,
      change: '+1.1%'
    }
  ]

  return NextResponse.json(investments)
}
