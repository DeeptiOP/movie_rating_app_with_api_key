import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function MovieCard({ movie }){
  return (
    <motion.div layout whileHover={{ scale: 1.02 }} className='bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md'>
      <Link to={`/movie/${movie.imdbID}`} className='block'>
        <div className='relative h-72 bg-gray-200'>
          <img loading='lazy' src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.png'} alt={movie.Title} className='w-full h-full img-cover' />
          <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-smooth flex items-end p-3'>
            <div>
              <h3 className='text-white font-semibold'>{movie.Title}</h3>
              <p className='text-xs text-gray-200'>{movie.Year} • {movie.Type}</p>
            </div>
          </div>
        </div>
      </Link>
      <div className='p-3'>
        <h3 className='font-semibold text-sm'>{movie.Title}</h3>
        <p className='text-xs text-gray-500'>{movie.Year} • {movie.Type}</p>
      </div>
    </motion.div>
  )
}
