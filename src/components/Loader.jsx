import React from 'react'

const Loader = ({ size = 'md', text, language = 'en' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12'
  }

  const loadingText = {
    en: 'Loading weather data...',
    id: 'Memuat data cuaca...'
  }

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`${sizeClasses[size]} border-4 border-white/30 border-t-white rounded-full animate-spin`}></div>
      {text && (
        <p className="mt-4 text-white/80 text-sm animate-pulse">
          {text || loadingText[language]}
        </p>
      )}
    </div>
  )
}

export const SkeletonCard = () => {
  return (
    <div className="glass-effect rounded-2xl p-6 animate-pulse">
      <div className="space-y-4">
        <div className="h-4 bg-white/20 rounded w-3/4"></div>
        <div className="h-8 bg-white/20 rounded w-1/2"></div>
        <div className="space-y-2">
          <div className="h-3 bg-white/20 rounded w-full"></div>
          <div className="h-3 bg-white/20 rounded w-2/3"></div>
        </div>
      </div>
    </div>
  )
}

export const SkeletonForecast = () => {
  return (
    <div className="glass-effect rounded-2xl p-6 animate-pulse">
      <div className="h-6 bg-white/20 rounded w-1/3 mb-4"></div>
      <div className="flex space-x-4 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex-shrink-0 w-20">
            <div className="h-4 bg-white/20 rounded mb-2"></div>
            <div className="h-12 bg-white/20 rounded mb-2"></div>
            <div className="h-4 bg-white/20 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Loader