'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface Loan {
  id: string
  amount: number
  interestRate: number
  term: number
  purpose: string
  status: 'Pending' | 'Approved' | 'Rejected'
  createdAt: string
}

interface LoanContextType {
  loans: Loan[]
  addLoan: (loan: Omit<Loan, 'id' | 'createdAt' | 'status'>) => void
  updateLoan: (id: string, updates: Partial<Loan>) => void
  deleteLoan: (id: string) => void
  getTotalLoanAmount: () => number
}

const LoanContext = createContext<LoanContextType | undefined>(undefined)

export const useLoanContext = () => {
  const context = useContext(LoanContext)
  if (context === undefined) {
    throw new Error('useLoanContext must be used within a LoanProvider')
  }
  return context
}

interface LoanProviderProps {
  children: ReactNode
}

export const LoanProvider: React.FC<LoanProviderProps> = ({ children }) => {
  const [loans, setLoans] = useState<Loan[]>([])

  // Load loans from localStorage on mount
  useEffect(() => {
    const savedLoans = localStorage.getItem('loans')
    if (savedLoans) {
      try {
        setLoans(JSON.parse(savedLoans))
      } catch (error) {
        console.error('Error parsing loans from localStorage:', error)
      }
    }
  }, [])

  // Save loans to localStorage whenever loans change
  useEffect(() => {
    localStorage.setItem('loans', JSON.stringify(loans))
  }, [loans])

  const addLoan = (loanData: Omit<Loan, 'id' | 'createdAt' | 'status'>) => {
    const newLoan: Loan = {
      ...loanData,
      id: Date.now().toString(),
      status: 'Pending',
      createdAt: new Date().toISOString()
    }
    setLoans(prev => [...prev, newLoan])
  }

  const updateLoan = (id: string, updates: Partial<Loan>) => {
    setLoans(prev => prev.map(loan => 
      loan.id === id ? { ...loan, ...updates } : loan
    ))
  }

  const deleteLoan = (id: string) => {
    setLoans(prev => prev.filter(loan => loan.id !== id))
  }

  const getTotalLoanAmount = () => {
    return loans.reduce((total, loan) => total + loan.amount, 0)
  }

  const value: LoanContextType = {
    loans,
    addLoan,
    updateLoan,
    deleteLoan,
    getTotalLoanAmount
  }

  return (
    <LoanContext.Provider value={value}>
      {children}
    </LoanContext.Provider>
  )
}

