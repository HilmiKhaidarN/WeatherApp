import React, { useState, useEffect, useRef } from 'react'
import { SearchIcon } from './Icons'

const SearchBar = ({ onSearch, onCitySelect, searchCities, language = 'en' }) => {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const searchRef = useRef(null)
  const debounceRef = useRef(null)

  const texts = {
    en: {
      placeholder: 'Search for a city...',
      noResults: 'No cities found',
      searching: 'Searching...'
    },
    id: {
      placeholder: 'Cari kota...',
      noResults: 'Kota tidak ditemukan',
      searching: 'Mencari...'
    }
  }

  const t = texts[language]

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleInputChange = (e) => {
    const value = e.target.value
    setQuery(value)

    // Clear previous debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    if (value.trim().length < 2) {
      setSuggestions([])
      setIsOpen(false)
      return
    }

    setLoading(true)
    
    // Debounce search
    debounceRef.current = setTimeout(async () => {
      try {
        const results = await searchCities(value)
        setSuggestions(results)
        setIsOpen(true)
        setLoading(false)
      } catch (error) {
        console.error('Search error:', error)
        setSuggestions([])
        setLoading(false)
      }
    }, 300)
  }

  const handleCitySelect = (city) => {
    setQuery(city.name)
    setIsOpen(false)
    setSuggestions([])
    onCitySelect(city)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
      setIsOpen(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => suggestions.length > 0 && setIsOpen(true)}
            placeholder={t.placeholder}
            className="w-full px-4 py-3 pl-12 pr-4 glass-effect rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-200"
            aria-label={t.placeholder}
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <SearchIcon className="w-5 h-5 text-white/60" />
          </div>
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-effect rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-white/60">
              <div className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
              {t.searching}
            </div>
          ) : suggestions.length > 0 ? (
            <ul className="py-2">
              {suggestions.map((city, index) => (
                <li key={`${city.lat}-${city.lon}-${index}`}>
                  <button
                    onClick={() => handleCitySelect(city)}
                    className="w-full px-4 py-3 text-left hover:bg-white/10 transition-colors duration-150 text-white focus:outline-none focus:bg-white/10"
                  >
                    <div className="font-medium">{city.name}</div>
                    {city.state && (
                      <div className="text-sm text-white/60">
                        {city.state}, {city.country}
                      </div>
                    )}
                    {!city.state && city.country && (
                      <div className="text-sm text-white/60">{city.country}</div>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          ) : query.trim().length >= 2 ? (
            <div className="p-4 text-center text-white/60">
              {t.noResults}
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}

export default SearchBar