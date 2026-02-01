import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {
  const tabs = ['photos', 'videos', 'gif']
  const dispatch = useDispatch()
  const activeTab = useSelector((state) => state.search.activeTab)

  return (
    <div className="flex gap-3 px-6 md:px-10 py-6 overflow-x-auto">
      {tabs.map((elem, idx) => (
        <button
          key={idx}
          onClick={() => dispatch(setActiveTab(elem))}
          className={`px-6 py-2 rounded-full uppercase text-sm
          transition whitespace-nowrap
          ${
            activeTab === elem
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'bg-white/10 text-gray-300 hover:bg-white/20'
          }`}
        >
          {elem}
        </button>
      ))}
    </div>
  )
}

export default Tabs
