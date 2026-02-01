import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {
  const dispatch = useDispatch()

  const addToCollection = () => {
    dispatch(addCollection(item))
    dispatch(addedToast())
  }

  return (
    <div className="relative h-80 rounded-2xl overflow-hidden
    bg-white/5 backdrop-blur-xl border border-white/10
    hover:scale-[1.02] transition group">

      <a href={item.url} target="_blank">
        {item.type === 'photo' && (
          <img src={item.src} className="h-full w-full object-cover" />
        )}
        {item.type === 'video' && (
          <video src={item.src} autoPlay loop muted className="h-full w-full object-cover" />
        )}
        {item.type === 'gif' && (
          <img src={item.src} className="h-full w-full object-cover" />
        )}
      </a>

      <div className="absolute inset-0 bg-linear-to-t
      from-black/80 via-black/30 to-transparent
      opacity-0 group-hover:opacity-100 transition" />

      <div className="absolute bottom-0 w-full px-4 py-4
      flex justify-between items-center text-white">
        <h2 className="text-sm font-medium line-clamp-2">
          {item.title}
        </h2>
        <button
          onClick={addToCollection}
          className="bg-indigo-600 px-4 py-1.5 rounded-full
          text-sm hover:bg-indigo-500 active:scale-95 transition"
        >
          Save
        </button>
      </div>
    </div>
  )
}

export default ResultCard
