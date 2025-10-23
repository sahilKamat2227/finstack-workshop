'use client'

import { useLoanContext } from '@/context/LoanContext'
import { useInvestmentContext } from '@/context/InvestmentContext'
import { useState, useEffect } from 'react'

export default function DashboardSummaryCards() {
  const { loans, getTotalLoanAmount } = useLoanContext()
  const { getTotalInvestmentValue } = useInvestmentContext()
  const [summaryData, setSummaryData] = useState({
    totalBalance: 0,
    totalInvestments: 0,
    pendingLoans: 0
  })

  // BUG: State sync intentionally delayed - updates only after refresh
  useEffect(() => {
    const timer = setTimeout(() => {
      const totalLoanAmount = getTotalLoanAmount()
      const totalInvestmentValue = getTotalInvestmentValue()
      const pendingLoans = loans.filter(loan => loan.status === 'Pending').length
      
      // Calculate total balance (investments + cash - loans)
      const cashBalance = 25000 // Base cash balance
      const totalBalance = totalInvestmentValue + cashBalance - totalLoanAmount
      
      setSummaryData({
        totalBalance: Math.max(0, totalBalance), // Ensure non-negative
        totalInvestments: totalInvestmentValue,
        pendingLoans: pendingLoans
      })
    }, 1000) // Intentional delay to simulate state sync issues

    return () => clearTimeout(timer)
  }, [loans, getTotalLoanAmount, getTotalInvestmentValue])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">💰</span>
            </div>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Total Balance</p>
            {/* BUG: Contrast ratio too low for card text (WCAG 1.4.3) */}
            <p className="text-2xl font-semibold text-gray-400">
              ${summaryData.totalBalance.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">📈</span>
            </div>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Investments</p>
            <p className="text-2xl font-semibold text-gray-900">
              ${summaryData.totalInvestments.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🏦</span>
            </div>
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500">Loan Pending</p>
            <p className="text-2xl font-semibold text-gray-900">
              {summaryData.pendingLoans}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
