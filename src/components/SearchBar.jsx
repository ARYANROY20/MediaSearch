import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const submitHnadler = (e) => {
    e.preventDefault()
    dispatch(setQuery(text))
    setText('')
  }

  return (
    <form
      onSubmit={submitHnadler}
      className="flex flex-col sm:flex-row gap-4
      px-6 md:px-10 py-10
      bg-black/30 backdrop-blur-xl"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        placeholder="Search anything..."
        className="w-full bg-white/10 text-white placeholder-gray-400
        border border-white/20 rounded-full
        px-5 py-3 text-lg
        focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <button
        className="px-8 py-3 rounded-full text-lg font-medium
        bg-indigo-600 hover:bg-indigo-500 transition
        active:scale-95"
      >
        Search
      </button>
    </form>
  )
}

export default SearchBar
