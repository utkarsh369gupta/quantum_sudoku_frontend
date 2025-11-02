import React, { useState } from 'react'
import ClassicalSolver from './ClassicalSolver'
import QuantumSolver from './QuantumSolver'
import ComparisonResults from './ComparisonResults'

const Dashboard = ({ token, onLogout }) => {
  const [puzzle, setPuzzle] = useState([
    [1, 0, 0, 0, 0, 0, 0, 0],
    [0, 2, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 0, 0, 0, 0, 0],
    [0, 0, 0, 4, 0, 0, 0, 0],
    [0, 0, 0, 0, 5, 0, 0, 0],
    [0, 0, 0, 0, 0, 6, 0, 0],
    [0, 0, 0, 0, 0, 0, 7, 0],
    [0, 0, 0, 0, 0, 0, 0, 8]
  ])
  const [classicalResult, setClassicalResult] = useState(null)
  const [quantumResult, setQuantumResult] = useState(null)
  const [comparisonResult, setComparisonResult] = useState(null)

  const handlePuzzleChange = (newPuzzle) => {
    setPuzzle(newPuzzle)
    // Clear results when puzzle changes
    setClassicalResult(null)
    setQuantumResult(null)
    setComparisonResult(null)
  }

  const handleClassicalResult = (result) => {
    setClassicalResult(result)
  }

  const handleQuantumResult = (result) => {
    setQuantumResult(result)
  }

  const handleComparisonResult = (result) => {
    setComparisonResult(result)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Solver Comparison Dashboard
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Compare classical and quantum solver performance
              </p>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Puzzle Editor */}
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Puzzle Input (8x8 Grid)
              </h3>
              <div className="grid grid-cols-8 gap-1 max-w-2xl">
                {puzzle.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <input
                      key={`${rowIndex}-${colIndex}`}
                      type="number"
                      min="0"
                      max="8"
                      value={cell || ''}
                      onChange={(e) => {
                        const newPuzzle = [...puzzle]
                        newPuzzle[rowIndex][colIndex] = parseInt(e.target.value) || 0
                        handlePuzzleChange(newPuzzle)
                      }}
                      className="w-full h-8 text-xs text-center border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  ))
                )}
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Enter numbers 1-8 for known values, 0 for empty cells
              </p>
            </div>
          </div>
        </div>

        {/* Solver Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-4 sm:px-0">
          <ClassicalSolver
            puzzle={puzzle}
            onResult={handleClassicalResult}
            result={classicalResult}
          />
          <QuantumSolver
            puzzle={puzzle}
            onResult={handleQuantumResult}
            result={quantumResult}
          />
        </div>

        {/* Comparison Section */}
        <div className="mt-6 px-4 sm:px-0">
          <ComparisonResults
            puzzle={puzzle}
            onResult={handleComparisonResult}
            result={comparisonResult}
            classicalResult={classicalResult}
            quantumResult={quantumResult}
          />
        </div>
      </main>
    </div>
  )
}

export default Dashboard


