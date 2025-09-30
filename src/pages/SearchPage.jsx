import React, { useEffect, useState } from 'react'
import { searchMovies } from '../services/omdbApi'
import useDebounce from '../hooks/useDebounce'
import MovieCard from '../components/MovieCard'
import Skeleton from '../components/Skeleton'

const TYPES = ['', 'movie', 'series', 'episode']

export default function SearchPage(){
  const [query, setQuery] = useState('inception')
  const [type, setType] = useState('')
  const debounced = useDebounce(query, 600)
  const [page, setPage] = useState(1)
  const [results, setResults] = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(()=>{
    if(!debounced) { setResults([]); setTotalResults(0); return }
    setLoading(true); setError('')
    searchMovies({ query: debounced, page, type })
      .then(data=>{
        if(data.Response === 'False'){
          setResults([]); setTotalResults(0); setError(data.Error || 'No results')
        } else {
          setResults(data.Search || []); setTotalResults(Number(data.totalResults) || 0)
        }
      }).catch(()=> setError('Failed to fetch from OMDB.')).finally(()=> setLoading(false))
  }, [debounced, page, type])

  const totalPages = Math.max(1, Math.ceil(totalResults / 10))

  return (
    <div>
      <div className='flex gap-3 mb-6'>
        <input value={query} onChange={e=>{ setQuery(e.target.value); setPage(1) }} placeholder='Search movies, e.g. Inception' className='flex-1 px-4 py-3 rounded-lg border dark:bg-gray-800 dark:border-gray-700' />
        <select value={type} onChange={e=>{ setType(e.target.value); setPage(1) }} className='px-3 py-3 rounded-lg border dark:bg-gray-800 dark:border-gray-700'>
          {TYPES.map(t=> <option key={t} value={t}>{t || 'All'}</option>)}
        </select>
      </div>

      {loading && (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {Array.from({length:8}).map((_,i)=> (
            <div key={i} className='bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow'>
              <div className='h-72'><Skeleton className='h-full' /></div>
              <div className='p-3'><Skeleton className='h-4 w-3/4 mb-2' /><Skeleton className='h-3 w-1/2' /></div>
            </div>
          ))}
        </div>
      )}

      {error && <div className='text-red-500'>{error}</div>}

      {!loading && !error && results.length === 0 && (
        <div>No results found. Try a different query.</div>
      )}

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {results.map(m => <MovieCard key={m.imdbID} movie={m} />)}
      </div>

      <div className='flex justify-center gap-3 mt-6'>
        <button disabled={page===1} onClick={()=> setPage(p => Math.max(1, p-1))} className='px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50'>Prev</button>
        <div className='px-4 py-2'>Page {page} / {totalPages}</div>
        <button disabled={page===totalPages} onClick={()=> setPage(p => Math.min(totalPages, p+1))} className='px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50'>Next</button>
      </div>
    </div>
  )
}
