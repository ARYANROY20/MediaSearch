import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 flex justify-between items-center 
    px-6 md:px-10 py-4 
    bg-black/40 backdrop-blur-xl border-b border-white/10">

      <Link to="/" className="text-xl md:text-2xl font-semibold tracking-wide">
        MediaSearch
      </Link>

      <div className="flex gap-3">
        <Link
          to="/"
          className="px-4 py-2 rounded-full text-sm md:text-base
          bg-white/10 hover:bg-indigo-600 transition"
        >
          Search
        </Link>
        <Link
          to="/collection"
          className="px-4 py-2 rounded-full text-sm md:text-base
          bg-white/10 hover:bg-indigo-600 transition"
        >
          Collection
        </Link>
      </div>
    </div>
  )
}

export default Navbar
