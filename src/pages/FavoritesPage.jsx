import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function FavoritesPage(){
  const [favs, setFavs] = useState([])
  useEffect(()=> setFavs(JSON.parse(localStorage.getItem('omdb_favs') || '[]')), [])
  function remove(id){ const next = JSON.parse(localStorage.getItem('omdb_favs') || '[]').filter(f=> f.imdbID !== id); localStorage.setItem('omdb_favs', JSON.stringify(next)); setFavs(next) }

  if(!favs.length) return <div>No favorites yet. Add some from the search page.</div>

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
      {favs.map(f => (
        <div key={f.imdbID} className='bg-white dark:bg-gray-800 rounded overflow-hidden shadow'>
          <Link to={`/movie/${f.imdbID}`} className='block'><div className='h-64'><img loading='lazy' src={f.Poster !== 'N/A' ? f.Poster : '/placeholder.png'} alt={f.Title} className='w-full h-full img-cover' /></div></Link>
          <div className='p-3'>
            <h3 className='font-semibold'>{f.Title}</h3>
            <p className='text-sm text-gray-500'>{f.Year}</p>
            <div className='mt-2 flex justify-between items-center'>
              <button onClick={()=> remove(f.imdbID)} className='text-red-500'>Remove</button>
              <Link to={`/movie/${f.imdbID}`} className='text-blue-500'>Details</Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
