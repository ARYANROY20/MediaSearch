import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items)
  const dispatch = useDispatch()

  return (
    <div className="px-6 md:px-10 py-10">
      {collection.length > 0 ? (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold">Your Collection</h2>
            <button
              onClick={() => dispatch(clearCollection())}
              className="bg-red-600 hover:bg-red-500
              px-6 py-2 rounded-full transition active:scale-95"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {collection.map((item) => (
              <CollectionCard key={item.id} item={item} />
            ))}
          </div>
        </>
      ) : (
        <h2 className="text-center text-4xl text-gray-400 py-20">
          Collection is Empty 
        </h2>
      )}
    </div>
  )
}

export default CollectionPage
