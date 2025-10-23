'use client'

import { useState, useEffect } from 'react'

interface Investment {
  id: number
  asset: string
  type: string
  roi: number
  risk: string
  value: number
}

export default function Investments() {
  const [investments, setInvestments] = useState<Investment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [sortField, setSortField] = useState<keyof Investment>('asset')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  
  // Investment form state
  const [formData, setFormData] = useState({
    asset: '',
    type: 'Stock',
    roi: '',
    risk: 'Low',
    value: ''
  })
  const [isAddingInvestment, setIsAddingInvestment] = useState(false)

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setInvestments([
        { id: 1, asset: 'Apple Inc.', type: 'Stocks', roi: 12.5, risk: 'Medium', value: 5000 },
        { id: 2, asset: 'Tesla Inc.', type: 'Stocks', roi: 8.2, risk: 'High', value: 3200 },
        { id: 3, asset: 'Government Bonds', type: 'Bonds', roi: 3.1, risk: 'Low', value: 10000 },
        { id: 4, asset: 'Bitcoin ETF', type: 'Crypto', roi: 25.8, risk: 'Very High', value: 2500 },
        { id: 5, asset: 'Real Estate Fund', type: 'REIT', roi: 6.7, risk: 'Medium', value: 7500 },
      ])
      setIsLoading(false)
    }, 1500)
  }, [])

  // Handle form input changes
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // Handle adding new investment
  const handleAddInvestment = (e: React.FormEvent) => {
    e.preventDefault()
    setIsAddingInvestment(true)
    
    // Simulate API delay
    setTimeout(() => {
      const newInvestment: Investment = {
        id: Date.now(),
        asset: formData.asset,
        type: formData.type,
        // BUG: ROI/Value accepts letters or invalid numbers
        roi: parseFloat(formData.roi) || 0, // Accepts letters as NaN
        risk: formData.risk,
        value: parseFloat(formData.value) || 0 // Accepts letters as NaN
      }
      
      setInvestments(prev => [...prev, newInvestment])
      setFormData({
        asset: '',
        type: 'Stock',
        roi: '',
        risk: 'Low',
        value: ''
      })
      setIsAddingInvestment(false)
    }, 1000)
  }

  // BUG: Rebalance button fails in Firefox
  const handleRebalance = () => {
    if (navigator.userAgent.includes('Firefox')) {
      return // Intentionally broken for Firefox
    }
    
    const totalValue = investments.reduce((sum, inv) => sum + inv.value, 0)
    const numInvestments = investments.length
    
    if (numInvestments === 0) return
    
    const updatedInvestments = investments.map(inv => {
      // Randomly redistribute values while maintaining total
      const randomFactor = Math.random() * 0.4 + 0.8 // 0.8 to 1.2 multiplier
      const newValue = Math.max(100, (totalValue / numInvestments) * randomFactor)
      
      return {
        ...inv,
        value: Math.round(newValue)
      }
    })
    
    setInvestments(updatedInvestments)
  }

  // BUG: Sort button doesn't work on Firefox
  const handleSort = (field: keyof Investment) => {
    if (navigator.userAgent.includes('Firefox')) {
      return // Intentionally broken for Firefox
    }
    
    const newDirection = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc'
    setSortField(field)
    setSortDirection(newDirection)
    
    const sorted = [...investments].sort((a, b) => {
      const aVal = a[field]
      const bVal = b[field]
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return newDirection === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal)
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return newDirection === 'asc' ? aVal - bVal : bVal - aVal
      }
      
      return 0
    })
    
    setInvestments(sorted)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Investment Portfolio</h1>
          <p className="text-gray-600">Manage and track your investment portfolio</p>
        </div>

        {/* Investment Form */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Add New Investment</h2>
          <form onSubmit={handleAddInvestment} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              {/* BUG: Form labels misaligned on Chrome desktop */}
              <label htmlFor="asset" className="block text-sm font-medium text-gray-700 mb-1" style={{ transform: 'translateX(2px)' }}>
                Asset
              </label>
              <input
                type="text"
                id="asset"
                name="asset"
                value={formData.asset}
                onChange={handleFormChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Apple Inc."
                required
              />
            </div>
            
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                Type
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleFormChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Stock">Stock</option>
                <option value="Bond">Bond</option>
                <option value="Mutual Fund">Mutual Fund</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="roi" className="block text-sm font-medium text-gray-700 mb-1">
                ROI (%)
              </label>
              {/* BUG: ROI/Value accepts letters or invalid numbers */}
              <input
                type="text"
                id="roi"
                name="roi"
                value={formData.roi}
                onChange={handleFormChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="12.5"
                required
              />
            </div>
            
            <div>
              <label htmlFor="risk" className="block text-sm font-medium text-gray-700 mb-1">
                Risk
              </label>
              <select
                id="risk"
                name="risk"
                value={formData.risk}
                onChange={handleFormChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="value" className="block text-sm font-medium text-gray-700 mb-1">
                Value ($)
              </label>
              {/* BUG: ROI/Value accepts letters or invalid numbers */}
              <input
                type="text"
                id="value"
                name="value"
                value={formData.value}
                onChange={handleFormChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="5000"
                required
              />
            </div>
            
            <div className="md:col-span-2 lg:col-span-5 flex justify-end">
              <button
                type="submit"
                disabled={isAddingInvestment}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isAddingInvestment ? 'Adding...' : 'Add Investment'}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-900">Your Investments</h2>
            <button
              onClick={handleRebalance}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
            >
              Rebalance Portfolio
            </button>
          </div>
          
          {/* BUG: Table headers misaligned after rebalance */}
          <div className="overflow-x-auto overflow-y-auto max-h-96 border rounded shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {/* BUG: Table headers misaligned on Safari */}
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('asset')}
                    style={{ 
                      // This causes misalignment in Safari
                      transform: 'translateX(2px)',
                      WebkitTransform: 'translateX(2px)'
                    }}
                  >
                    Asset
                    {sortField === 'asset' && (
                      <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('type')}
                  >
                    Type
                    {sortField === 'type' && (
                      <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('roi')}
                  >
                    ROI (%)
                    {sortField === 'roi' && (
                      <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('risk')}
                  >
                    Risk
                    {sortField === 'risk' && (
                      <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('value')}
                  >
                    Value ($)
                    {sortField === 'value' && (
                      <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {investments.map((investment, index) => (
                  <tr 
                    key={investment.id}
                    className={index === investments.length - 1 ? 'bg-blue-50' : ''}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {investment.asset}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {investment.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`font-medium ${investment.roi > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {investment.roi > 0 ? '+' : ''}{investment.roi}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        investment.risk === 'Low' ? 'bg-green-100 text-green-800' :
                        investment.risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        investment.risk === 'High' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {investment.risk}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${investment.value.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-4">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        Sell
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* BUG: Keyboard focus order incorrect (WCAG 2.4.3) */}
        <div className="mt-6 flex justify-end">
          <button className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition-colors">
            Export Portfolio
          </button>
        </div>
      </div>
    </div>
  )
}
