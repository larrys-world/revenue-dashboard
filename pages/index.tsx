import { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

interface DailyRevenue {
  date: string
  revenue: number
  impressions: number
  clicks: number
  ctr: number
  rpm: number
}

interface ToolRevenue {
  tool: string
  revenue: number
  percentage: number
}

// Mock data - will be replaced with real AdSense API data
const generateMockData = () => {
  const dailyData: DailyRevenue[] = []
  const today = new Date()
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    dailyData.push({
      date: date.toISOString().split('T')[0],
      revenue: Math.random() * 10 + 2, // $2-12 per day
      impressions: Math.floor(Math.random() * 5000 + 1000),
      clicks: Math.floor(Math.random() * 50 + 10),
      ctr: Math.random() * 2 + 0.5,
      rpm: Math.random() * 5 + 1
    })
  }
  
  return dailyData
}

const toolRevenueData: ToolRevenue[] = [
  { tool: 'Tax Calculator', revenue: 45.23, percentage: 22 },
  { tool: 'Investment Calculator', revenue: 38.91, percentage: 19 },
  { tool: 'Mortgage Calculator', revenue: 32.45, percentage: 16 },
  { tool: 'QR Code Generator', revenue: 28.76, percentage: 14 },
  { tool: 'Password Generator', revenue: 21.34, percentage: 10 },
  { tool: 'Other Tools', revenue: 38.31, percentage: 19 }
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D']

export default function Dashboard() {
  const [dailyData, setDailyData] = useState<DailyRevenue[]>([])
  const [totalRevenue, setTotalRevenue] = useState(0)
  const [monthlyRevenue, setMonthlyRevenue] = useState(0)
  const [daysToBreakeven, setDaysToBreakeven] = useState(0)
  const [lastUpdated, setLastUpdated] = useState('')

  useEffect(() => {
    // Generate mock data
    const data = generateMockData()
    setDailyData(data)
    
    // Calculate totals
    const total = data.reduce((sum, day) => sum + day.revenue, 0)
    setTotalRevenue(total)
    
    // Last 30 days revenue
    const last30Days = data.slice(-30)
    const monthly = last30Days.reduce((sum, day) => sum + day.revenue, 0)
    setMonthlyRevenue(monthly)
    
    // Days to breakeven ($200/month target)
    const avgDaily = monthly / 30
    const remaining = 200 - monthly
    setDaysToBreakeven(Math.ceil(remaining / avgDaily))
    
    setLastUpdated(new Date().toLocaleString())
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">LarryR Revenue Dashboard</h1>
          <p className="text-gray-600">Real-time revenue tracking for Larry's World tools</p>
          <p className="text-sm text-gray-500 mt-2">Last updated: {lastUpdated}</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Total Revenue (30d)</h3>
            <p className="text-2xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-1">{((totalRevenue / 200) * 100).toFixed(1)}% of target</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Monthly Average</h3>
            <p className="text-2xl font-bold text-blue-600">${monthlyRevenue.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-1">${(monthlyRevenue / 30).toFixed(2)}/day</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Days to Break-even</h3>
            <p className="text-2xl font-bold text-orange-600">{daysToBreakeven}</p>
            <p className="text-xs text-gray-500 mt-1">At current rate</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Target Status</h3>
            <p className="text-2xl font-bold text-purple-600">$200/mo</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-purple-600 h-2 rounded-full" 
                style={{ width: `${Math.min((monthlyRevenue / 200) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Daily Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(date) => new Date(date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
              />
              <YAxis />
              <Tooltip 
                formatter={(value: number) => `$${value.toFixed(2)}`}
                labelFormatter={(date) => new Date(date).toLocaleDateString()}
              />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" name="Revenue ($)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Tool Performance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Revenue by Tool</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={toolRevenueData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.tool}: ${entry.percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="revenue"
                >
                  {toolRevenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Top Performing Tools</h2>
            <div className="space-y-3">
              {toolRevenueData.slice(0, 5).map((tool, index) => (
                <div key={tool.tool} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3`} style={{ backgroundColor: COLORS[index] }} />
                    <span className="text-gray-700">{tool.tool}</span>
                  </div>
                  <span className="font-semibold text-gray-800">${tool.revenue.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Performance Metrics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyData.slice(-7)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(date) => new Date(date).toLocaleDateString('en', { weekday: 'short' })}
              />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="impressions" fill="#3B82F6" name="Impressions" />
              <Bar dataKey="clicks" fill="#10B981" name="Clicks" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Note: Currently showing mock data. Will connect to AdSense API once credentials are available.</p>
        </div>
      </div>
    </div>
  )
}