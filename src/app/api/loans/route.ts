import { NextResponse } from 'next/server'

export async function GET() {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  const loanOffers = [
    {
      id: 1,
      type: 'Personal Loan',
      amount: 'Up to $50,000',
      interestRate: '5.99% - 12.99%',
      term: '12-60 months',
      features: ['No prepayment penalty', 'Quick approval', 'Competitive rates']
    },
    {
      id: 2,
      type: 'Business Loan',
      amount: 'Up to $100,000',
      interestRate: '4.99% - 9.99%',
      term: '12-84 months',
      features: ['Flexible terms', 'Business support', 'Low rates']
    },
    {
      id: 3,
      type: 'Home Loan',
      amount: 'Up to $500,000',
      interestRate: '3.99% - 6.99%',
      term: '15-30 years',
      features: ['Fixed rates', 'No PMI required', 'First-time buyer programs']
    },
    {
      id: 4,
      type: 'Auto Loan',
      amount: 'Up to $75,000',
      interestRate: '2.99% - 8.99%',
      term: '12-84 months',
      features: ['New and used cars', 'Refinancing available', 'Online application']
    }
  ]

  return NextResponse.json(loanOffers)
}
