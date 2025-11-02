import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const QuantumHistogram = ({ counts }) => {
  // Convert counts object to array format for recharts
  const data = Object.entries(counts)
    .map(([state, count]) => ({
      state: state.length > 8 ? `${state.substring(0, 8)}...` : state,
      count,
      fullState: state
    }))
    .sort((a, b) => b.count - a.count) // Sort by count descending

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="state" 
            angle={-45}
            textAnchor="end"
            height={60}
            fontSize={12}
          />
          <YAxis />
          <Tooltip 
            formatter={(value, name, props) => [
              value, 
              'Count'
            ]}
            labelFormatter={(label, payload) => {
              if (payload && payload[0]) {
                return `State: ${payload[0].payload.fullState}`
              }
              return `State: ${label}`
            }}
          />
          <Bar dataKey="count" fill="#8b5cf6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default QuantumHistogram



