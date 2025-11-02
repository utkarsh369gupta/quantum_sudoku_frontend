import React, { useState } from 'react'

const ClassicalSolver = ({ puzzle, onResult, result }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const runClassicalSolver = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://quantum-sodoku-backend.onrender.com/api/run/classical', {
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
        setError(errorData.detail || 'Classical solver failed')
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
            Classical Solver
          </h3>
          <button
            onClick={runClassicalSolver}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            {loading ? 'Running...' : 'Run'}
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {result && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Solution:</h4>
              <div className="grid grid-cols-8 gap-1 max-w-2xl">
                {result.solution?.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className="w-6 h-6 flex items-center justify-center bg-gray-100 border border-gray-300 rounded text-xs font-medium"
                    >
                      {cell}
                    </div>
                  ))
                )}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-700">Runtime:</h4>
              <p className="text-sm text-gray-600">{result.time?.toFixed(3)} seconds</p>
            </div>
          </div>
        )}

        {!result && !loading && (
          <div className="text-sm text-gray-500">
            Click "Run" to execute the classical solver
          </div>
        )}
      </div>
    </div>
  )
}

export default ClassicalSolver


