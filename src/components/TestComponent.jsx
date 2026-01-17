import React from 'react'

const TestComponent = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
      <div className="glass-effect rounded-2xl p-8 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Weather App</h1>
        <p className="text-white/80 mb-6">Testing UI Components</p>
        <div className="space-y-4">
          <button className="btn-primary">Primary Button</button>
          <button className="btn-secondary">Secondary Button</button>
        </div>
      </div>
    </div>
  )
}

export default TestComponent