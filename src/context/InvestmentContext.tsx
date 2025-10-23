'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface Investment {
  id: number
  asset: string
  type: string
  roi: number
  risk: string
  value: number
}

interface InvestmentContextType {
  investments: Investment[]
  addInvestment: (investment: Omit<Investment, 'id'>) => void
  updateInvestment: (id: number, updates: Partial<Investment>) => void
  deleteInvestment: (id: number) => void
  getTotalInvestmentValue: () => number
}

const InvestmentContext = createContext<InvestmentContextType | undefined>(undefined)

export const useInvestmentContext = () => {
  const context = useContext(InvestmentContext)
  if (context === undefined) {
    throw new Error('useInvestmentContext must be used within an InvestmentProvider')
  }
  return context
}

interface InvestmentProviderProps {
  children: ReactNode
}

export const InvestmentProvider: React.FC<InvestmentProviderProps> = ({ children }) => {
  const [investments, setInvestments] = useState<Investment[]>([])

  // Load investments from localStorage on mount
  useEffect(() => {
    const savedInvestments = localStorage.getItem('investments')
    if (savedInvestments) {
      try {
        setInvestments(JSON.parse(savedInvestments))
      } catch (error) {
        console.error('Error parsing investments from localStorage:', error)
      }
    } else {
      // Initialize with default investments if none exist
      const defaultInvestments: Investment[] = [
        { id: 1, asset: 'Apple Inc.', type: 'Stocks', roi: 12.5, risk: 'Medium', value: 5000 },
        { id: 2, asset: 'Tesla Inc.', type: 'Stocks', roi: 8.2, risk: 'High', value: 3200 },
        { id: 3, asset: 'Government Bonds', type: 'Bonds', roi: 3.1, risk: 'Low', value: 10000 },
        { id: 4, asset: 'Bitcoin ETF', type: 'Crypto', roi: 25.8, risk: 'Very High', value: 2500 },
        { id: 5, asset: 'Real Estate Fund', type: 'REIT', roi: 6.7, risk: 'Medium', value: 7500 },
      ]
      setInvestments(defaultInvestments)
    }
  }, [])

  // Save investments to localStorage whenever investments change
  useEffect(() => {
    localStorage.setItem('investments', JSON.stringify(investments))
  }, [investments])

  const addInvestment = (investmentData: Omit<Investment, 'id'>) => {
    const newInvestment: Investment = {
      ...investmentData,
      id: Date.now()
    }
    setInvestments(prev => [...prev, newInvestment])
  }

  const updateInvestment = (id: number, updates: Partial<Investment>) => {
    setInvestments(prev => prev.map(investment => 
      investment.id === id ? { ...investment, ...updates } : investment
    ))
  }

  const deleteInvestment = (id: number) => {
    setInvestments(prev => prev.filter(investment => investment.id !== id))
  }

  const getTotalInvestmentValue = () => {
    return investments.reduce((total, investment) => total + investment.value, 0)
  }

  const value: InvestmentContextType = {
    investments,
    addInvestment,
    updateInvestment,
    deleteInvestment,
    getTotalInvestmentValue
  }

  return (
    <InvestmentContext.Provider value={value}>
      {children}
    </InvestmentContext.Provider>
  )
}
