import React, { useState } from 'react'

const ComparisonResults = ({ puzzle, onResult, result, classicalResult, quantumResult }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const runComparison = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://quantum-sodoku-backend.onrender.com/api/run/compare', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ puzzle }),
      })

      if (response.ok) {
        const data = await response.json()
        onResult(data)
      } else {
        const errorData = await response.json()
        setError(errorData.detail || 'Comparison failed')
      }
    } catch (err) {
      setError('Network error. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Solver Comparison
          </h3>
          <button
            onClick={runComparison}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            {loading ? 'Comparing...' : 'Run Both Solvers'}
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {result && (
          <div className="space-y-6">
            {/* Side-by-side results */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Classical Results */}
              <div className="border rounded-lg p-4">
                <h4 className="text-lg font-medium text-gray-900 mb-3">Classical Solver</h4>
                <div className="space-y-3">
                  <div>
                    <h5 className="text-sm font-medium text-gray-700">Solution:</h5>
                    <div className="grid grid-cols-8 gap-1 max-w-2xl mt-2">
                      {result.classical.solution?.map((row, rowIndex) =>
                        row.map((cell, colIndex) => (
                          <div
                            key={`${rowIndex}-${colIndex}`}
                            className="w-6 h-6 flex items-center justify-center bg-blue-100 border border-blue-300 rounded text-xs font-medium"
                          >
                            {cell}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-gray-700">Runtime:</h5>
                    <p className="text-sm text-gray-600">{result.classical.time?.toFixed(3)} seconds</p>
                  </div>
                </div>
              </div>

              {/* Quantum Results */}
              <div className="border rounded-lg p-4">
                <h4 className="text-lg font-medium text-gray-900 mb-3">Quantum Solver</h4>
                <div className="space-y-3">
                  <div>
                    <h5 className="text-sm font-medium text-gray-700">Quantum State:</h5>
                    <div className="bg-gray-100 p-2 rounded font-mono text-sm break-all mt-2">
                      {result.quantum.state}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-gray-700">Runtime:</h5>
                    <p className="text-sm text-gray-600">{result.quantum.time?.toFixed(3)} seconds</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Summary Table */}
            <div className="border rounded-lg p-4">
              <h4 className="text-lg font-medium text-gray-900 mb-3">Performance Comparison</h4>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Metric
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Classical
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quantum
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Difference
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        Runtime (seconds)
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.classical.time?.toFixed(3)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.quantum.time?.toFixed(3)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.comparison?.time_difference?.toFixed(3)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        Status
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          Solved
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          Measured
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {result.comparison?.both_solved ? 'Both successful' : 'Different outcomes'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {!result && !loading && (
          <div className="text-sm text-gray-500">
            Click "Run Both Solvers" to compare classical and quantum approaches
          </div>
        )}
      </div>
    </div>
  )
}

export default ComparisonResults


