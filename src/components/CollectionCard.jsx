import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch()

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
      from-black/80 via-black/30 to-transparent" />

      <div className="absolute bottom-0 w-full px-4 py-4
      flex justify-between items-center">
        <h2 className="text-sm font-medium line-clamp-2">
          {item.title}
        </h2>
        <button
          onClick={() => {
            dispatch(removeCollection(item.id))
            dispatch(removeToast())
          }}
          className="bg-red-600 px-4 py-1.5 rounded-full
          text-sm hover:bg-red-500 transition active:scale-95"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default CollectionCard
