import React, { useEffect } from 'react'
import { fetchPhotos, fetchGIF, fetchVideos } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'

const ResultGrid = () => {
  const dispatch = useDispatch()
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search
  )

  useEffect(() => {
    if (!query) return

    const getData = async () => {
      try {
        dispatch(setLoading())
        let data = []

        if (activeTab === 'photos') {
          const res = await fetchPhotos(query)
          data = res.results.map((item) => ({
            id: item.id,
            type: 'photo',
            title: item.alt_description,
            src: item.urls.full,
            url: item.links.html,
          }))
        }

        if (activeTab === 'videos') {
          const res = await fetchVideos(query)
          data = res.videos.map((item) => ({
            id: item.id,
            type: 'video',
            title: item.user.name || 'video',
            src: item.video_files[0].link,
            url: item.url,
          }))
        }

        if (activeTab === 'gif') {
          const res = await fetchGIF(query)
          data = res.data.results.map((item) => ({
            id: item.id,
            type: 'gif',
            title: item.title || 'GIF',
            src: item.media_formats.gif.url,
            url: item.url,
          }))
        }

        dispatch(setResults(data))
      } catch (err) {
        dispatch(setError(err.message))
      }
    }

    getData()
  }, [query, activeTab, dispatch])

  if (loading)
    return (
      <h1 className="text-center py-20 text-xl text-gray-400 animate-pulse">
        Loading results...
      </h1>
    )

  if (error)
    return (
      <h1 className="text-center py-20 text-red-400">
        Something went wrong
      </h1>
    )

  return (
    <div className="px-6 md:px-10 pb-10
    grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4
    gap-6">
      {results.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  )
}

export default ResultGrid
