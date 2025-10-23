'use client'

import { useLoanContext } from '@/context/LoanContext'
import { useState, useEffect } from 'react'

export default function LoanSummaryWidget() {
  const { loans, getTotalLoanAmount } = useLoanContext()
  const [displayData, setDisplayData] = useState({
    totalAmount: 0,
    activeLoans: 0
  })

  // BUG: State sync intentionally delayed - updates only after refresh
  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayData({
        totalAmount: getTotalLoanAmount(),
        activeLoans: loans.filter(loan => loan.status === 'Pending' || loan.status === 'Approved').length
      })
    }, 1000) // Intentional delay to simulate state sync issues

    return () => clearTimeout(timer)
  }, [loans, getTotalLoanAmount])

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Loan Summary</h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Total Loans</span>
          <span className="text-lg font-semibold text-gray-900">
            ${displayData.totalAmount.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Active Loans</span>
          <span className="text-lg font-semibold text-blue-600">
            {displayData.activeLoans}
          </span>
        </div>
      </div>
    </div>
  )
}
