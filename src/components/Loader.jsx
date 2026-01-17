import React from 'react'
import { useTheme } from '../contexts/ThemeContext'

const Loader = ({ size = 'md', text, language = 'en' }) => {
  const theme = useTheme()
  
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
      <div className={`${sizeClasses[size]} border-4 rounded-full animate-spin ${theme.isDarkMode ? 'border-white/30 border-t-white' : 'border-black/30 border-t-black'}`}></div>
      {text && (
        <p className={`mt-4 text-sm animate-pulse ${theme.colors.text.secondary}`}>
          {text || loadingText[language]}
        </p>
      )}
    </div>
  )
}

export const SkeletonCard = () => {
  const theme = useTheme()
  
  return (
    <div className={`rounded-2xl p-6 animate-pulse ${theme.colors.glass}`}>
      <div className="space-y-4">
        <div className={`h-4 rounded w-3/4 ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
        <div className={`h-8 rounded w-1/2 ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
        <div className="space-y-2">
          <div className={`h-3 rounded w-full ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
          <div className={`h-3 rounded w-2/3 ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
        </div>
      </div>
    </div>
  )
}

export const SkeletonForecast = () => {
  const theme = useTheme()
  
  return (
    <div className={`rounded-2xl p-6 animate-pulse ${theme.colors.glass}`}>
      <div className={`h-6 rounded w-1/3 mb-4 ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
      <div className="flex space-x-4 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex-shrink-0 w-20">
            <div className={`h-4 rounded mb-2 ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
            <div className={`h-12 rounded mb-2 ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
            <div className={`h-4 rounded ${theme.isDarkMode ? 'bg-white/20' : 'bg-black/20'}`}></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Loader