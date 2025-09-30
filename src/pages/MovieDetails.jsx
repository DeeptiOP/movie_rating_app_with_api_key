import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getMovieById } from '../services/omdbApi'
import { motion } from 'framer-motion'

export default function MovieDetails(){
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('overview')

  useEffect(()=>{
    setLoading(true); setError('')
    getMovieById(id).then(data=>{
      if(data.Response === 'False') setError(data.Error || 'Not found')
      else setMovie(data)
    }).catch(()=> setError('Failed to fetch.')).finally(()=> setLoading(false))
  }, [id])

  function toggleFavorite(){
    const favs = JSON.parse(localStorage.getItem('omdb_favs') || '[]')
    const exists = favs.find(f=> f.imdbID === movie.imdbID)
    let next
    if(exists) next = favs.filter(f=> f.imdbID !== movie.imdbID)
    else next = [...favs, { imdbID: movie.imdbID, Title: movie.Title, Poster: movie.Poster, Year: movie.Year, Type: movie.Type }]
    localStorage.setItem('omdb_favs', JSON.stringify(next))
    setMovie({...movie})
  }

  const isFav = movie ? JSON.parse(localStorage.getItem('omdb_favs') || '[]').some(f=> f.imdbID === movie.imdbID) : false

  if(loading) return <div className='p-6 bg-white dark:bg-gray-800 rounded'><div className='h-72 skeleton mb-4'></div><div className='h-6 skeleton w-2/3 mb-2'></div><div className='h-4 skeleton w-1/3'></div></div>
  if(error) return <div className='text-red-600'>{error}</div>

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className='bg-white dark:bg-gray-800 p-6 rounded shadow'>
      <div className='flex flex-col md:flex-row gap-6'>
        <img src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.png'} alt={movie.Title} className='w-full md:w-1/3 img-cover rounded' />
        <div className='flex-1'>
          <h2 className='text-2xl font-bold'>{movie.Title} <span className='text-sm text-gray-500 dark:text-gray-300'>({movie.Year})</span></h2>
          <p className='mt-2 text-sm text-gray-600 dark:text-gray-300'>{movie.Genre} • {movie.Runtime}</p>
          <div className='mt-4 flex gap-3'>
            <button onClick={toggleFavorite} className='px-4 py-2 bg-brand-500 text-white rounded'>{isFav ? 'Remove Favorite' : 'Add to Favorites'}</button>
          </div>

          <div className='mt-6'>
            <div className='flex gap-3 border-b pb-2'>
              <button onClick={()=> setTab('overview')} className={`px-3 py-2 ${tab==='overview' ? 'border-b-2 border-brand-500' : ''}`}>Overview</button>
              <button onClick={()=> setTab('cast')} className={`px-3 py-2 ${tab==='cast' ? 'border-b-2 border-brand-500' : ''}`}>Cast</button>
              <button onClick={()=> setTab('ratings')} className={`px-3 py-2 ${tab==='ratings' ? 'border-b-2 border-brand-500' : ''}`}>Ratings</button>
            </div>

            <div className='mt-4'>
              {tab === 'overview' && <div>{movie.Plot}</div>}
              {tab === 'cast' && <div><strong>Actors:</strong> {movie.Actors}<br/><strong>Director:</strong> {movie.Director}</div>}
              {tab === 'ratings' && (
                movie.Ratings && movie.Ratings.length ? (
                  <ul className='list-disc ml-5'>
                    {movie.Ratings.map(r => <li key={r.Source}>{r.Source}: {r.Value}</li>)}
                  </ul>
                ) : <div>No ratings available.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
